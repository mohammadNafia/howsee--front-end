# Updated to work with Transformers 4.46+ (GenerationConfig) and to gracefully handle quantization absence.
import threading
import queue
import time
import re
import warnings
from huggingface_hub import login
import torch
from transformers import (
    AutoTokenizer,
    AutoModelForCausalLM,
    AutoModelForSpeechSeq2Seq,
    AutoProcessor,
    GenerationConfig,
)
# Optional imports for quantization; we attempt to import but will fallback if not available
try:
    from transformers import BitsAndBytesConfig  # type: ignore
    _HAS_BNB = True
except Exception:
    BitsAndBytesConfig = None
    _HAS_BNB = False

import sounddevice as sd
import numpy as np
import tempfile
import keyboard
import soundfile as sf
import os
from TTS.api import TTS as TTSAPI


class LangAgent:
    def __init__(self, language="Arabic", model_key=None, use_quant=True, voice=False, agent_name="Agent"):
        # device & dtype selection
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self.torch_dtype = torch.bfloat16 if (torch.cuda.is_available() and torch.cuda.is_bf16_supported()) else (
            torch.float16 if torch.cuda.is_available() else torch.float32
        )

        self.chat_history = []
        self.max_output_length = 150
        self.agent_name = agent_name

        # keep your language packs unchanged
        self.language_models = {
            "arabic": {
                "models": {"Mistral": "mistralai/Mistral-7B-Instruct-v0.3"},
                "asr": "openai/whisper-large-v3",
                "tts": "coqui/XTTS-v2",
                "system_prompt": "أنت مساعد ذكي ومفيد. أجب بإيجاز وبأسلوب طبيعي.",
            },
            "english": {
                "models": {"Mistral": "mistralai/Mistral-7B-Instruct-v0.3"},
                "asr": "openai/whisper-large-v3",
                "tts": "coqui/XTTS-v2",
                "system_prompt": "You are a helpful and intelligent assistant. Answer concisely.",
            },
            "multilingual": {
                "models": {"Mistral": "mistralai/Mistral-7B-Instruct-v0.3"},
                "asr": "openai/whisper-large-v3",
                "tts": "coqui/XTTS-v2",
                "system_prompt": "[EN] You are a helpful and intelligent assistant. Answer concisely and clearly.\n[AR]أنت مساعد ذكي ومفيد. أجب بإيجاز وبأسلوب طبيعي.",
            },
        }

        # Validate language
        if language.lower() not in self.language_models:
            raise ValueError("Invalid language.")

        self.language = language.lower()
        self.lang_pack = self.language_models[self.language]

        if model_key is None:
            model_key = list(self.lang_pack["models"].keys())[0]

        self.model_name = self.lang_pack["models"][model_key]
        self.system_prompt = self.lang_pack["system_prompt"]

        print(f"Loading {self.language.upper()} model: {model_key} ({self.model_name})...")

        # Prepare quantization config only if requested and available; otherwise fallback
        quant_config = None
        if use_quant:
            if _HAS_BNB:
                # keep the same settings you previously used but ensure they exist
                quant_config = BitsAndBytesConfig(
                    load_in_4bit=True,
                    bnb_4bit_quant_type="nf4",
                    bnb_4bit_use_double_quant=True,
                    bnb_4bit_compute_dtype=self.torch_dtype,
                )
                print("Using bitsandbytes 4-bit quantization (BitsAndBytesConfig).")
            else:
                warnings.warn(
                    "bitsandbytes/BitsAndBytesConfig not available in this environment. "
                    "Falling back to non-quantized load. Install bitsandbytes + accelerate to enable quantization."
                )
                quant_config = None

        # Load tokenizer
        self.tokenizer = AutoTokenizer.from_pretrained(self.model_name, use_fast=True)
        # Ensure pad token exists
        if self.tokenizer.pad_token is None:
            if self.tokenizer.eos_token is not None:
                self.tokenizer.pad_token = self.tokenizer.eos_token
            else:
                # create a pad token if rare case
                self.tokenizer.add_special_tokens({"pad_token": "[PAD]"})
        # Load model - try to keep to modern device_map and dtype
        # If quant_config is provided, pass quantization_config, else use device_map="auto"
        model_load_kwargs = {"torch_dtype": self.torch_dtype}
        if quant_config is not None:
            model_load_kwargs["quantization_config"] = quant_config
            # don't force device_map; let HF decide or assume it will work on GPU
            try:
                self.model = AutoModelForCausalLM.from_pretrained(self.model_name, **model_load_kwargs)
            except Exception as e:
                warnings.warn(f"Quantized load failed ({e}), falling back to non-quantized load.")
                model_load_kwargs.pop("quantization_config", None)
                model_load_kwargs["device_map"] = "auto"
                self.model = AutoModelForCausalLM.from_pretrained(self.model_name, **model_load_kwargs)
        else:
            model_load_kwargs["device_map"] = "auto" if torch.cuda.is_available() else None
            # if device_map None, HF will load on CPU
            self.model = AutoModelForCausalLM.from_pretrained(self.model_name, **{k: v for k, v in model_load_kwargs.items() if v is not None})

        # move model to device if device_map wasn't used
        try:
            if not getattr(self.model, "is_loaded_in_8bit", False) and getattr(self.model, "device", None) is None:
                self.model.to(self.device)
        except Exception:
            # model may already be on device_map
            pass

        # -------------------------
        # Voice-related configuration (kept from your design but corrected)
        # -------------------------
        if voice:
            print("Loading speech models...")

            # ASR
            self.ASR = AutoModelForSpeechSeq2Seq.from_pretrained(
                self.lang_pack["asr"],
                torch_dtype=self.torch_dtype,
                low_cpu_mem_usage=True,
                use_safetensors=True
            ).to(self.device)
            self.ASR_Processor = AutoProcessor.from_pretrained(self.lang_pack["asr"])

            # TTS (coqui TTS API)
            self.TTS = TTSAPI("tts_models/multilingual/multi-dataset/xtts_v2")

            # -------------------------
            # Core recording (push-to-talk)
            # -------------------------
            def recordAudio(sample_rate=16000, push_button="shift"):
                print(f"Hold {push_button} To Talk!")
                keyboard.wait(push_button)
                print("Recording...")

                tmp = tempfile.NamedTemporaryFile(suffix=".wav", delete=False)
                tmp_name = tmp.name
                tmp.close()

                audio_frames = []

                def callback(indata, frame_count, time_info, status):
                    audio_frames.append(indata.copy())

                stream = sd.InputStream(callback=callback, samplerate=sample_rate, channels=1)
                stream.start()

                keyboard.wait(push_button, trigger_on_release=True)
                stream.stop()
                print("Stopped recording.")

                audio_np = np.concatenate(audio_frames, axis=0)
                sf.write(tmp_name, audio_np, sample_rate)
                return tmp_name

            # -------------------------
            # ASR function (path or (np,sr))
            # -------------------------
            def ASR(input_audio):
                if isinstance(input_audio, str):
                    speech, sr = sf.read(input_audio)
                else:
                    speech, sr = input_audio

                if speech.ndim > 1:
                    speech = np.mean(speech, axis=1)

                inputs = self.ASR_Processor(
                    speech,
                    sampling_rate=sr,
                    return_tensors="pt"
                ).to(self.device)

                with torch.no_grad():
                    # Whisper-like models accept input_features named accordingly
                    ids = self.ASR.generate(
                        inputs["input_features"],
                        max_length=1024
                    )
                text = self.ASR_Processor.batch_decode(ids, skip_special_tokens=True)[0]
                return text

            # -------------------------
            # TTS function (plays immediately)
            # -------------------------
            def TTS(text, speaker="female", language="en"):
                try:
                    audio = self.TTS.tts(
                        text=text,
                        speaker=speaker,
                        language=language,
                    )
                    audio_np = np.array(audio, dtype=np.float32)
                    sd.play(audio_np, samplerate=24000)
                    sd.wait()
                except Exception as e:
                    print("[TTS ERROR]", e)

            # -------------------------
            # Streamed TTS: chunk playback
            # -------------------------
            def TTS_stream(text, speaker="female", language="en", chunk_size=1024):
                try:
                    audio = self.TTS.tts(
                        text=text,
                        speaker=speaker,
                        language=language,
                    )
                    audio_np = np.array(audio, dtype=np.float32)
                    for i in range(0, len(audio_np), chunk_size):
                        sd.play(audio_np[i:i + chunk_size], samplerate=24000)
                        sd.wait()
                except Exception as e:
                    print("[TTS STREAM ERROR]", e)

            # -------------------------
            # Energy-based VAD helper
            # -------------------------
            def vad_listen(threshold=0.01, frame_length_ms=30, min_speech_seconds=0.25, sample_rate=16000, timeout=None):
                frame_len = int(sample_rate * (frame_length_ms / 1000.0))
                buf = []
                speech_started = False
                silent_frames = 0
                required_speech_frames = int((min_speech_seconds * 1000) / frame_length_ms)

                q_frames = queue.Queue()

                def callback(indata, frames_count, time_info, status):
                    q_frames.put(indata.copy())

                stream = sd.InputStream(callback=callback, channels=1, samplerate=sample_rate, blocksize=frame_len)
                stream.start()
                start_time = time.time()
                try:
                    while True:
                        try:
                            data = q_frames.get(timeout=0.5)
                        except queue.Empty:
                            if timeout and (time.time() - start_time) > timeout:
                                stream.stop()
                                return None
                            continue
                        frame = np.mean(data, axis=1) if data.ndim > 1 else data
                        rms = np.sqrt(np.mean(frame ** 2))
                        buf.append(frame)
                        if not speech_started:
                            if rms > threshold:
                                speech_started = True
                                silent_frames = 0
                        else:
                            if rms < threshold:
                                silent_frames += 1
                                if silent_frames * frame_length_ms / 1000.0 > 0.5:
                                    stream.stop()
                                    audio = np.concatenate(buf, axis=0)
                                    return audio, sample_rate
                            else:
                                silent_frames = 0

                        if len(buf) * frame_length_ms / 1000.0 > 30:
                            stream.stop()
                            audio = np.concatenate(buf, axis=0)
                            return audio, sample_rate

                        if timeout and (time.time() - start_time) > timeout:
                            stream.stop()
                            return None
                finally:
                    try:
                        stream.stop()
                    except:
                        pass

            # -------------------------
            # Streaming ASR (incremental)
            # -------------------------
            def streaming_ASR(numpy_audio, sr, chunk_size_s=4.0, overlap_s=0.5):
                if numpy_audio.ndim > 1:
                    numpy_audio = np.mean(numpy_audio, axis=1)
                step = int((chunk_size_s - overlap_s) * sr)
                chunk_samples = int(chunk_size_s * sr)
                pos = 0
                partial_texts = []
                while pos < len(numpy_audio):
                    chunk = numpy_audio[max(0, pos - int(overlap_s * sr)): pos - int(overlap_s * sr) + chunk_samples]
                    if len(chunk) == 0:
                        break
                    try:
                        text = ASR((chunk, sr))
                    except Exception:
                        text = ""
                    yield text
                    partial_texts.append(text)
                    pos += step
                final = " ".join([t for t in partial_texts if t])
                return final

            # -------------------------
            # Hotword detection
            # -------------------------
            self.wake_word = None
            self._hotword_thread = None
            self._hotword_stop = threading.Event()
            self.hotword_callback = None

            def _hotword_worker(sample_rate=16000, vad_threshold=0.01):
                print("Hotword thread started.")
                while not self._hotword_stop.is_set():
                    res = vad_listen(threshold=vad_threshold, frame_length_ms=30, min_speech_seconds=0.05, sample_rate=sample_rate, timeout=5)
                    if res is None:
                        continue
                    audio_np, sr = res
                    try:
                        text = ASR((audio_np, sr))
                    except Exception:
                        text = ""
                    if self.wake_word and text:
                        if self.wake_word.lower() in text.lower():
                            print(f"[Hotword] Detected '{self.wake_word}' in: {text}")
                            if callable(self.hotword_callback):
                                try:
                                    self.hotword_callback()
                                except Exception as e:
                                    print("Hotword callback error:", e)
                            else:
                                self._hotword_triggered = True
                    time.sleep(0.1)
                print("Hotword thread stopping.")

            def start_hotword_thread(wake_word="hey assistant", callback=None):
                self.wake_word = wake_word
                self.hotword_callback = callback
                self._hotword_stop.clear()
                self._hotword_triggered = False
                self._hotword_thread = threading.Thread(target=_hotword_worker, daemon=True)
                self._hotword_thread.start()

            def stop_hotword_thread():
                self._hotword_stop.set()
                if self._hotword_thread:
                    self._hotword_thread.join(timeout=1)
                    self._hotword_thread = None

            # -------------------------
            # expose functions onto instance (preserve architecture)
            # -------------------------
            self.recordAudio = recordAudio
            self.ASR_fn = ASR
            self.TTS_fn = TTS
            self.TTS_stream = TTS_stream
            self.vad_listen = vad_listen
            self.streaming_ASR = streaming_ASR
            self.start_hotword_thread = start_hotword_thread
            self.stop_hotword_thread = stop_hotword_thread

            # -------------------------
            # Minimal text chat (modern generate usage)
            # -------------------------
            def chat(user_text):
                full_prompt = self.system_prompt + "\n"
                for u, a in self.chat_history:
                    full_prompt += f"User: {u}\nAssistant: {a}\n"
                full_prompt += f"User: {user_text}\nAssistant:"

                inputs = self.tokenizer(
                    full_prompt,
                    return_tensors="pt",
                    truncation=True,
                    max_length=2048  # adjust per model context
                ).to(self.device)

                # use GenerationConfig instead of BeamSearchScorer
                gen_cfg = GenerationConfig(
                    max_new_tokens=self.max_output_length,
                    temperature=0.7,
                    do_sample=True,
                    num_beams=1,  # keep single beam by default; change if you want beam search
                    eos_token_id=self.tokenizer.eos_token_id,
                    pad_token_id=self.tokenizer.pad_token_id,
                )

                with torch.no_grad():
                    outputs = self.model.generate(
                        input_ids=inputs.get("input_ids"),
                        attention_mask=inputs.get("attention_mask"),
                        generation_config=gen_cfg
                    )

                reply = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
                if "Assistant:" in reply:
                    reply = reply.split("Assistant:")[-1].strip()

                self.chat_history.append((user_text, reply))
                return reply

            self.chat = chat

            # -------------------------
            # Voice chat loop
            # -------------------------
            def voice_chat(push_button=None, use_vad=True, vad_threshold=0.015, chunked_asr=True, tts_streaming=True):
                print("Voice chat started. Press Ctrl+C to quit.")
                print("Instructions:")
                if push_button:
                    print(f" - Hold '{push_button}' to talk (push-to-talk).")
                else:
                    print(" - Listening with VAD (no push-to-talk).")
                print(" - To use wakeword, call start_hotword_thread(wake_word) from code.")

                try:
                    while True:
                        if self.wake_word:
                            if not getattr(self, "_hotword_triggered", False):
                                time.sleep(0.2)
                                continue
                            else:
                                self._hotword_triggered = False
                                print("[Hotword] Proceed to capture user utterance...")

                        # capture audio
                        if push_button:
                            audio_file = recordAudio()
                            user_audio, sr = sf.read(audio_file)
                            os.remove(audio_file)
                        else:
                            vad_res = vad_listen(threshold=vad_threshold, timeout=None)
                            if vad_res is None:
                                continue
                            user_audio, sr = vad_res

                        # streaming or single ASR
                        print("Transcribing...")
                        text_pieces = []
                        if chunked_asr:
                            for partial in streaming_ASR(user_audio, sr, chunk_size_s=3.0, overlap_s=0.5):
                                if partial:
                                    print("PARTIAL:", partial)
                                    text_pieces.append(partial)
                            user_text = " ".join([p for p in text_pieces if p]).strip()
                        else:
                            user_text = ASR((user_audio, sr))

                        if not user_text:
                            print("No speech detected / empty transcription.")
                            continue

                        print("USER:", user_text)

                        # LLM chat
                        reply = self.chat(user_text)
                        print("AGENT:", reply)

                        # TTS playback
                        if tts_streaming:
                            TTS_stream(reply)
                        else:
                            self.TTS_fn(reply)

                except KeyboardInterrupt:
                    print("\nVoice chat ended by user.")
                finally:
                    try:
                        stop_hotword_thread()
                    except:
                        pass

            self.voice_chat = voice_chat
        else:
            # if voice disabled, still provide chat method
            def chat(user_text):
                full_prompt = self.system_prompt + "\n"
                for u, a in self.chat_history:
                    full_prompt += f"User: {u}\nAssistant: {a}\n"
                full_prompt += f"User: {user_text}\nAssistant:"

                inputs = self.tokenizer(
                    full_prompt,
                    return_tensors="pt",
                    truncation=True,
                    max_length=2048
                ).to(self.device)

                gen_cfg = GenerationConfig(
                    max_new_tokens=self.max_output_length,
                    temperature=0.7,
                    do_sample=True,
                    num_beams=1,
                    eos_token_id=self.tokenizer.eos_token_id,
                    pad_token_id=self.tokenizer.pad_token_id,
                )

                with torch.no_grad():
                    outputs = self.model.generate(
                        input_ids=inputs.get("input_ids"),
                        attention_mask=inputs.get("attention_mask"),
                        generation_config=gen_cfg
                    )

                reply = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
                if "Assistant:" in reply:
                    reply = reply.split("Assistant:")[-1].strip()

                self.chat_history.append((user_text, reply))
                return reply

            self.chat = chat
            # voice_chat not available if voice=False
            self.voice_chat = None

# End of LangAgent class
