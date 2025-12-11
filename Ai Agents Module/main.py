from LanguageAgents import LangAgent

def main():

    agent = LangAgent(
        language="english",
        model_key="Mistral",
        use_quant=True,
        voice=True,
        agent_name="FullAgent"
    )

    print("Say 'hey assistant' to activate voice.")
    agent.start_hotword_thread("hey assistant")

    # start voice chat
    agent.voice_chat(use_vad=True)

if __name__ == "__main__":
    main()
