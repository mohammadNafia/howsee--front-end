"use client"

import { Languages } from "lucide-react"
import { useLanguage } from "@/components/providers/language-provider"
import { Button } from "@/components/ui/button"

export default function LanguageToggle() {
  const { language, toggleLanguage, dictionary } = useLanguage()
  const label = language === "en" ? dictionary.common.arabic : dictionary.common.english

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2 rounded-full border-white/20 bg-white/5 text-xs font-semibold uppercase tracking-wide text-foreground hover:bg-white/10"
      aria-label={dictionary.common.languageToggleLabel}
    >
      <Languages className="h-4 w-4" />
      {label}
    </Button>
  )
}
