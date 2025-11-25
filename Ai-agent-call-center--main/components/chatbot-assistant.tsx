"use client"

import { useMemo, useState } from "react"
import { MessageCircle, X } from "lucide-react"
import { useLanguage } from "@/components/providers/language-provider"
import { useChatbot } from "@/components/providers/chatbot-provider"
import { ShinyButton } from "@/components/ui/shiny-button"
import { cn } from "@/lib/utils"

type IntroMessage = {
  id: string
  sender: "bot" | "user"
  textKey?: string
  replyKey?: string
}

export default function ChatbotAssistant() {
  const { dictionary, t, dir } = useLanguage()
  const { isOpen, toggleChat } = useChatbot()
  const [messages, setMessages] = useState<IntroMessage[]>([
    { id: "greeting", sender: "bot", textKey: "chatbot.greeting" },
    { id: "subtext", sender: "bot", textKey: "chatbot.subtext" },
  ])

  const quickReplies = dictionary.chatbot.quickReplies

  const quickReplyLookup = useMemo(() => {
    const map = new Map<string, (typeof quickReplies)[number]>()
    quickReplies.forEach((reply) => {
      map.set(reply.key, reply)
    })
    return map
  }, [quickReplies])

  const handleReply = (key: string) => {
    if (!quickReplyLookup.has(key)) return
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: "user", replyKey: key },
      { id: `bot-${Date.now()}`, sender: "bot", replyKey: key },
    ])
  }

  const positionClass = dir === "rtl" ? "left-4 right-auto" : "right-4"

  return (
    <div className={cn("fixed bottom-4 z-50 flex flex-col items-end gap-3", positionClass)}>
      <div
        className={cn(
          "transition-all duration-300",
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <div className="w-80 overflow-hidden rounded-2xl border border-white/10 bg-background/80 shadow-2xl backdrop-blur-lg">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <p className="text-sm font-semibold">{t("chatbot.greeting")}</p>
              <p className="text-xs text-muted-foreground">{t("chatbot.subtext")}</p>
            </div>
            <button
              onClick={toggleChat}
              aria-label={dictionary.chatbot.closeLabel}
              className="rounded-full border border-white/10 p-1 transition hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-80 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message) => {
              const baseStyles =
                message.sender === "bot"
                  ? "bg-white/5 text-sm text-white shadow-inner"
                  : "bg-primary/80 text-sm text-black"
              const reply = message.replyKey ? quickReplyLookup.get(message.replyKey) : null
              const text =
                message.textKey && !message.replyKey
                  ? t(message.textKey)
                  : message.replyKey && reply
                    ? message.sender === "user"
                      ? reply.label
                      : reply.response
                    : ""
              return (
                <div
                  key={message.id + message.textKey}
                  className={cn(
                    "w-fit max-w-[85%] rounded-2xl px-4 py-2 transition-all",
                    message.sender === "user" ? (dir === "rtl" ? "ml-auto" : "mr-auto") : "",
                    baseStyles
                  )}
                >
                  {text}
                </div>
              )
            })}
          </div>
          <div className="border-t border-white/10 px-4 py-4">
            <p className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">
              {t("chatbot.suggestionsTitle")}
            </p>
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <ShinyButton
                  key={reply.key}
                  onClick={() => handleReply(reply.key)}
                  className="h-8 rounded-full px-3 py-1 text-xs"
                >
                  {reply.label}
                </ShinyButton>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={toggleChat}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-background/80 text-white shadow-lg backdrop-blur hover:scale-105 hover:bg-white/10 transition"
        aria-label={dictionary.chatbot.bubbleLabel}
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  )
}
