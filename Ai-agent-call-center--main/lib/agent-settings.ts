import type { AgentSlug } from "@/lib/agents"

export type SettingValue = string | number | boolean | string[]

export type SettingField =
  | {
      key: string
      label: string
      description?: string
      type: "slider"
      min: number
      max: number
      step?: number
      unit?: string
    }
  | {
      key: string
      label: string
      description?: string
      type: "select"
      options: { value: string; label: string }[]
    }
  | {
      key: string
      label: string
      description?: string
      type: "toggle"
    }
  | {
      key: string
      label: string
      description?: string
      type: "multiselect"
      options: { value: string; label: string }[]
    }
  | {
      key: string
      label: string
      description?: string
      type: "text"
      placeholder?: string
    }

export const agentSettingsFields: Record<AgentSlug, SettingField[]> = {
  "ai-call-center": [
    { key: "maxConcurrentCalls", label: "Max concurrent calls", type: "slider", min: 2, max: 20, step: 1 },
    { key: "maxCallLength", label: "Max call length (min)", type: "slider", min: 2, max: 15, step: 1 },
    {
      key: "language",
      label: "Language preference",
      type: "select",
      options: [
        { value: "english", label: "English" },
        { value: "arabic", label: "Arabic" },
        { value: "bilingual", label: "Bilingual" },
      ],
    },
    {
      key: "tone",
      label: "Tone",
      type: "select",
      options: [
        { value: "friendly", label: "Friendly" },
        { value: "formal", label: "Formal" },
        { value: "technical", label: "Technical" },
      ],
    },
    {
      key: "voiceProfile",
      label: "Voice personality",
      type: "select",
      options: [
        { value: "calm", label: "Calm" },
        { value: "energetic", label: "Energetic" },
        { value: "executive", label: "Executive" },
      ],
    },
    {
      key: "wakeWord",
      label: "Wake word",
      type: "text",
      placeholder: "Hey Flow",
    },
    {
      key: "autoSummaries",
      label: "Auto-summary",
      type: "toggle",
    },
  ],
  "order-support": [
    {
      key: "escalationThreshold",
      label: "Escalation threshold",
      type: "slider",
      min: 0.4,
      max: 0.95,
      step: 0.05,
    },
    {
      key: "proactivePings",
      label: "Proactive updates",
      type: "toggle",
    },
  ],
  security: [
    {
      key: "sensitivity",
      label: "Sensitivity",
      type: "select",
      options: [
        { value: "low", label: "Low" },
        { value: "medium", label: "Medium" },
        { value: "high", label: "High" },
      ],
    },
    {
      key: "alertChannel",
      label: "Alert channel",
      type: "select",
      options: [
        { value: "email", label: "Email" },
        { value: "dashboard", label: "Dashboard" },
        { value: "pager", label: "Pager" },
      ],
    },
  ],
  hr: [
    {
      key: "hiringMode",
      label: "Hiring mode",
      type: "select",
      options: [
        { value: "active", label: "Active" },
        { value: "passive", label: "Passive" },
      ],
    },
    {
      key: "autoRespond",
      label: "Auto-respond to candidates",
      type: "toggle",
    },
    {
      key: "screeningStrictness",
      label: "Screening strictness",
      type: "slider",
      min: 1,
      max: 5,
      step: 1,
    },
    {
      key: "allowedDocuments",
      label: "Allowed documents",
      type: "multiselect",
      options: [
        { value: "cv", label: "CV" },
        { value: "portfolio", label: "Portfolio" },
        { value: "video", label: "Intro video" },
        { value: "references", label: "References" },
      ],
    },
  ],
  marketing: [
    {
      key: "campaignFocus",
      label: "Campaign focus",
      type: "select",
      options: [
        { value: "brand", label: "Brand Awareness" },
        { value: "conversion", label: "Conversion" },
        { value: "retargeting", label: "Retargeting" },
      ],
    },
    {
      key: "dailyReports",
      label: "Send daily reports",
      type: "toggle",
    },
    {
      key: "adSpendCeiling",
      label: "Ad spend ceiling",
      type: "slider",
      min: 1000,
      max: 25000,
      step: 500,
    },
  ],
  "data-analytics": [
    {
      key: "refreshRate",
      label: "Refresh cadence",
      type: "select",
      options: [
        { value: "5min", label: "Every 5 min" },
        { value: "15min", label: "Every 15 min" },
        { value: "hourly", label: "Hourly" },
      ],
    },
    {
      key: "highlightedMetrics",
      label: "Highlight metrics",
      type: "multiselect",
      options: [
        { value: "revenue", label: "Revenue" },
        { value: "nps", label: "NPS" },
        { value: "customers", label: "Customers" },
        { value: "tickets", label: "Tickets" },
      ],
    },
    {
      key: "reportFrequency",
      label: "Report frequency",
      type: "select",
      options: [
        { value: "daily", label: "Daily" },
        { value: "weekly", label: "Weekly" },
        { value: "monthly", label: "Monthly" },
      ],
    },
  ],
  sales: [
    {
      key: "territory",
      label: "Territory focus",
      type: "select",
      options: [
        { value: "global", label: "Global" },
        { value: "emea", label: "EMEA" },
        { value: "amer", label: "AMER" },
      ],
    },
    {
      key: "autoSummaries",
      label: "Auto meeting summaries",
      type: "toggle",
    },
    {
      key: "handoffMode",
      label: "Handoff mode",
      type: "select",
      options: [
        { value: "instant", label: "Instant" },
        { value: "queued", label: "Queued" },
        { value: "digest", label: "Digest" },
      ],
    },
  ],
}

export const defaultAgentSettings: Record<AgentSlug, Record<string, SettingValue>> = {
  "ai-call-center": {
    maxConcurrentCalls: 8,
    maxCallLength: 6,
    language: "english",
    tone: "friendly",
    voiceProfile: "calm",
    wakeWord: "Hey Flow",
    autoSummaries: true,
  },
  "order-support": {
    escalationThreshold: 0.75,
    proactivePings: true,
  },
  security: {
    sensitivity: "high",
    alertChannel: "email",
  },
  hr: {
    hiringMode: "active",
    autoRespond: true,
    screeningStrictness: 3,
    allowedDocuments: ["cv", "portfolio"],
  },
  marketing: {
    campaignFocus: "brand",
    dailyReports: true,
    adSpendCeiling: 15000,
  },
  "data-analytics": {
    refreshRate: "15min",
    highlightedMetrics: ["revenue", "nps"],
    reportFrequency: "weekly",
  },
  sales: {
    territory: "global",
    autoSummaries: true,
    handoffMode: "instant",
  },
}
