export const AGENT_SLUGS = [
  "ai-call-center",
  "order-support",
  "security",
  "hr",
  "marketing",
  "data-analytics",
  "sales",
] as const

export type AgentSlug = (typeof AGENT_SLUGS)[number]

export type AgentCategory = "support" | "security" | "hr" | "marketing" | "analytics" | "sales"
export type CompanySize = "small" | "medium" | "enterprise"

export type AgentMeta = {
  accent: string
  badge: string
  categories: AgentCategory[]
  sizes: CompanySize[]
}

export type SubscriptionPlan = "monthly" | "six-month" | "yearly"

export const PLAN_MONTHS: Record<SubscriptionPlan, number> = {
  monthly: 1,
  "six-month": 6,
  yearly: 12,
}

export const PLAN_DISCOUNT: Record<SubscriptionPlan, number> = {
  monthly: 0,
  "six-month": 0.12,
  yearly: 0.25,
}

export const defaultAgentPrice: Record<AgentSlug, number> = {
  "ai-call-center": 299,
  "order-support": 249,
  security: 329,
  hr: 219,
  marketing: 279,
  "data-analytics": 349,
  sales: 299,
}

export const agentMeta: Record<AgentSlug, AgentMeta> = {
  "ai-call-center": {
    accent: "from-violet-500/50 to-indigo-500/20",
    badge: "voice automation",
    categories: ["support"],
    sizes: ["medium", "enterprise"],
  },
  "order-support": {
    accent: "from-amber-500/40 to-orange-500/10",
    badge: "commerce care",
    categories: ["support", "sales"],
    sizes: ["small", "medium"],
  },
  security: {
    accent: "from-red-500/40 to-rose-500/10",
    badge: "risk ops",
    categories: ["security"],
    sizes: ["enterprise"],
  },
  hr: {
    accent: "from-yellow-400/40 to-lime-400/10",
    badge: "talent ops",
    categories: ["hr"],
    sizes: ["small", "medium", "enterprise"],
  },
  marketing: {
    accent: "from-pink-500/40 to-purple-500/10",
    badge: "growth lab",
    categories: ["marketing", "analytics"],
    sizes: ["medium", "enterprise"],
  },
  "data-analytics": {
    accent: "from-sky-400/40 to-cyan-500/10",
    badge: "insight engine",
    categories: ["analytics"],
    sizes: ["medium", "enterprise"],
  },
  sales: {
    accent: "from-emerald-400/30 to-teal-500/10",
    badge: "pipeline",
    categories: ["sales", "support"],
    sizes: ["small", "medium"],
  },
}
