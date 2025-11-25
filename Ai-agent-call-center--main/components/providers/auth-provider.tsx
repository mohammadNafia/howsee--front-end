"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { AGENT_SLUGS, PLAN_MONTHS, type AgentSlug, type SubscriptionPlan } from "@/lib/agents"
import { defaultAgentSettings, type SettingValue } from "@/lib/agent-settings"

type AgentConfiguration = {
  apiKeys: ApiKey[]
  settings: Record<string, SettingValue>
}

type ApiKeyUsageEntry = {
  label: string
  calls: number
}

export type ApiKey = {
  id: string
  label: string
  description: string
  permission: "read" | "write" | "admin"
  value: string
  createdAt: string
  lastUsed: string
  usage: ApiKeyUsageEntry[]
}

export type AgentSubscription = {
  agent: AgentSlug
  plan: SubscriptionPlan
  startedAt: string
  expiresAt: string
}

export type StoredUser = {
  email: string
  password: string
  displayName?: string
  subscriptions: AgentSubscription[]
  agentConfigs: Record<AgentSlug, AgentConfiguration>
}

type AuthResult = { success: true } | { success: false; error: string }

type AuthContextValue = {
  users: StoredUser[]
  currentUser: StoredUser | null
  isHydrated: boolean
  signIn: (email: string, password: string) => Promise<AuthResult>
  signUp: (payload: Pick<StoredUser, "email" | "password" | "displayName">) => Promise<AuthResult>
  signOut: () => void
  subscribeToAgent: (slug: AgentSlug, plan: SubscriptionPlan) => AgentSubscription | null
  unsubscribeFromAgent: (slug: AgentSlug) => void
  updateAgentSettings: (slug: AgentSlug, updates: Record<string, SettingValue>) => void
  generateApiKey: (slug: AgentSlug, label?: string) => ApiKey | null
  rotateApiKey: (slug: AgentSlug, keyId: string) => void
  revokeApiKey: (slug: AgentSlug, keyId: string) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
const USERS_KEY = "flow-users"
const SESSION_KEY = "flow-session-email"

const permissionVariants: ApiKey["permission"][] = ["read", "write", "admin"]
const planVariants = Object.keys(PLAN_MONTHS) as SubscriptionPlan[]

const createDefaultConfigs = (): Record<AgentSlug, AgentConfiguration> =>
  AGENT_SLUGS.reduce((acc, slug) => {
    acc[slug] = {
      apiKeys: [],
      settings: { ...(defaultAgentSettings[slug] ?? {}) },
    }
    return acc
  }, {} as Record<AgentSlug, AgentConfiguration>)

const nowIso = () => new Date().toISOString()

const cloneDateAndAddMonths = (date: Date, months: number) => {
  const copy = new Date(date)
  copy.setMonth(copy.getMonth() + months)
  return copy
}

const createSubscriptionRecord = (
  agent: AgentSlug,
  plan: SubscriptionPlan,
  startedAt?: string,
  expiresAt?: string
): AgentSubscription => {
  const start = startedAt ? new Date(startedAt) : new Date()
  const end = expiresAt ? new Date(expiresAt) : cloneDateAndAddMonths(start, PLAN_MONTHS[plan] ?? 1)
  return {
    agent,
    plan,
    startedAt: start.toISOString(),
    expiresAt: end.toISOString(),
  }
}

const generateUsageSamples = (): ApiKeyUsageEntry[] => [
  { label: "24h", calls: Math.floor(Math.random() * 400) + 120 },
  { label: "7d", calls: Math.floor(Math.random() * 1400) + 600 },
  { label: "30d", calls: Math.floor(Math.random() * 4200) + 2400 },
]

const normalizeApiKeys = (rawKeys: unknown): ApiKey[] => {
  if (!Array.isArray(rawKeys)) return []
  return rawKeys
    .map((key) => {
      if (!key || typeof key !== "object") return null
      const safeKey = key as Partial<ApiKey>
      const permission = permissionVariants.includes((safeKey.permission as ApiKey["permission"]) ?? "read")
        ? (safeKey.permission as ApiKey["permission"])
        : "read"
      const generatedId =
        typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`
      return {
        id: safeKey.id ?? generatedId,
        label: safeKey.label ?? "Imported key",
        description: safeKey.description ?? "Migrated credential",
        permission,
        value: safeKey.value ?? generateKeyValue(),
        createdAt: safeKey.createdAt ?? nowIso(),
        lastUsed: safeKey.lastUsed ?? safeKey.createdAt ?? nowIso(),
        usage: Array.isArray(safeKey.usage) && safeKey.usage.length
          ? (safeKey.usage as ApiKeyUsageEntry[])
          : generateUsageSamples(),
      }
    })
    .filter(Boolean) as ApiKey[]
}

const normalizeAgentConfigs = (rawConfigs: unknown): Record<AgentSlug, AgentConfiguration> => {
  const withDefaults = createDefaultConfigs()
  if (!rawConfigs || typeof rawConfigs !== "object") {
    return withDefaults
  }
  AGENT_SLUGS.forEach((slug) => {
    const config = (rawConfigs as Record<string, AgentConfiguration>)[slug]
    if (config) {
      withDefaults[slug] = {
        apiKeys: normalizeApiKeys(config.apiKeys),
        settings: { ...withDefaults[slug].settings, ...(config.settings ?? {}) },
      }
    }
  })
  return withDefaults
}

const normalizeSubscriptions = (raw: unknown): AgentSubscription[] => {
  if (!Array.isArray(raw)) return []
  return raw
    .map((entry) => {
      if (typeof entry === "string" && AGENT_SLUGS.includes(entry as AgentSlug)) {
        return createSubscriptionRecord(entry as AgentSlug, "monthly")
      }
      if (entry && typeof entry === "object" && "agent" in entry) {
        const candidate = entry as Partial<AgentSubscription>
        const agent = AGENT_SLUGS.includes(candidate.agent as AgentSlug)
          ? (candidate.agent as AgentSlug)
          : null
        const plan = planVariants.includes(candidate.plan as SubscriptionPlan)
          ? (candidate.plan as SubscriptionPlan)
          : "monthly"
        if (!agent) return null
        return createSubscriptionRecord(agent, plan, candidate.startedAt, candidate.expiresAt)
      }
      return null
    })
    .filter(Boolean) as AgentSubscription[]
}

const normalizeUser = (raw: Partial<StoredUser>): StoredUser => {
  const email = raw.email ?? "user@flow.ai"
  return {
    email,
    password: raw.password ?? "",
    displayName: raw.displayName ?? email.split("@")[0],
    subscriptions: normalizeSubscriptions(raw.subscriptions),
    agentConfigs: normalizeAgentConfigs(raw.agentConfigs),
  }
}

const seedUser: StoredUser = normalizeUser({
  email: "demo@flow.ai",
  password: "flowdemo",
  displayName: "Demo Ops",
  subscriptions: [
    createSubscriptionRecord("ai-call-center", "monthly"),
    createSubscriptionRecord("hr", "six-month"),
  ],
  agentConfigs: createDefaultConfigs(),
})

seedUser.agentConfigs["ai-call-center"].apiKeys = [
  {
    id: "seed-call-center",
    label: "Production",
    description: "Live voice assistant key",
    permission: "write",
    value: "sk_live_CC7F29A43B1",
    createdAt: nowIso(),
    lastUsed: nowIso(),
    usage: generateUsageSamples(),
  },
]

const generateKeyValue = () => {
  const fragment = () => Math.random().toString(36).slice(2, 8)
  return `sk_live_${fragment()}${fragment()}`.toUpperCase()
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<StoredUser[]>([])
  const [sessionEmail, setSessionEmail] = useState<string | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const storedUsers = window.localStorage.getItem(USERS_KEY)
    if (storedUsers) {
      try {
        const parsed: unknown = JSON.parse(storedUsers)
        const normalized = Array.isArray(parsed)
          ? (parsed as Partial<StoredUser>[]).map((user) => normalizeUser(user))
          : []
        setUsers(normalized.length ? normalized : [seedUser])
      } catch {
        setUsers([seedUser])
      }
    } else {
      setUsers([seedUser])
    }

    const storedSession = window.sessionStorage.getItem(SESSION_KEY)
    setSessionEmail(storedSession)
    setIsHydrated(true)
  }, [])

  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users, isHydrated])

  const currentUser = useMemo(() => users.find((user) => user.email === sessionEmail) ?? null, [
    users,
    sessionEmail,
  ])

  const updateUserList = useCallback((updater: (prev: StoredUser[]) => StoredUser[]) => {
    setUsers((prev) => updater(prev))
  }, [])

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      const matched = users.find((user) => user.email.toLowerCase() === email.toLowerCase())
      if (!matched || matched.password !== password) {
        return { success: false, error: "Invalid credentials" }
      }
      setSessionEmail(matched.email)
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(SESSION_KEY, matched.email)
      }
      return { success: true }
    },
    [users]
  )

  const signUp = useCallback(
    async ({
      email,
      password,
      displayName,
    }: Pick<StoredUser, "email" | "password" | "displayName">): Promise<AuthResult> => {
      const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase())
      if (exists) {
        return { success: false, error: "Account already exists" }
      }
      const newUser = normalizeUser({
        email,
        password,
        displayName: displayName || email.split("@")[0],
        subscriptions: [],
        agentConfigs: createDefaultConfigs(),
      })
      updateUserList((prev) => [...prev, newUser])
      setSessionEmail(email)
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(SESSION_KEY, email)
      }
      return { success: true }
    },
    [updateUserList, users]
  )

  const signOut = useCallback(() => {
    setSessionEmail(null)
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(SESSION_KEY)
    }
  }, [])

  const subscribeToAgent = useCallback(
    (slug: AgentSlug, plan: SubscriptionPlan): AgentSubscription | null => {
      if (!currentUser) return null
      let created: AgentSubscription | null = null
      updateUserList((prev) =>
        prev.map((user) => {
          if (user.email !== currentUser.email) return user
          const record = createSubscriptionRecord(slug, plan)
          created = record
          const existingIndex = user.subscriptions.findIndex((sub) => sub.agent === slug)
          const nextSubscriptions = existingIndex >= 0
            ? user.subscriptions.map((sub, index) => (index === existingIndex ? record : sub))
            : [...user.subscriptions, record]
          return { ...user, subscriptions: nextSubscriptions }
        })
      )
      return created
    },
    [currentUser, updateUserList]
  )

  const unsubscribeFromAgent = useCallback(
    (slug: AgentSlug) => {
      if (!currentUser) return
      updateUserList((prev) =>
        prev.map((user) =>
          user.email === currentUser.email
            ? { ...user, subscriptions: user.subscriptions.filter((sub) => sub.agent !== slug) }
            : user
        )
      )
    },
    [currentUser, updateUserList]
  )

  const updateAgentSettings = useCallback(
    (slug: AgentSlug, updates: Record<string, SettingValue>) => {
      if (!currentUser) return
      updateUserList((prev) =>
        prev.map((user) => {
          if (user.email !== currentUser.email) return user
          const agentConfig = user.agentConfigs[slug] ?? { apiKeys: [], settings: {} }
          return {
            ...user,
            agentConfigs: {
              ...user.agentConfigs,
              [slug]: {
                ...agentConfig,
                settings: { ...agentConfig.settings, ...updates },
              },
            },
          }
        })
      )
    },
    [currentUser, updateUserList]
  )

  const generateApiKey = useCallback(
    (slug: AgentSlug, label?: string): ApiKey | null => {
      if (!currentUser) return null
      const createdAt = nowIso()
      const generatedId =
        typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}${Math.random()}`
      const permission = permissionVariants[Math.floor(Math.random() * permissionVariants.length)]
      const newKey: ApiKey = {
        id: generatedId,
        label: label || "New Key",
        description: "Created from dashboard",
        permission,
        value: generateKeyValue(),
        createdAt,
        lastUsed: createdAt,
        usage: generateUsageSamples(),
      }
      updateUserList((prev) =>
        prev.map((user) => {
          if (user.email !== currentUser.email) return user
          const agentConfig = user.agentConfigs[slug] ?? { apiKeys: [], settings: {} }
          return {
            ...user,
            agentConfigs: {
              ...user.agentConfigs,
              [slug]: {
                ...agentConfig,
                apiKeys: [...agentConfig.apiKeys, newKey],
              },
            },
          }
        })
      )
      return newKey
    },
    [currentUser, updateUserList]
  )

  const revokeApiKey = useCallback(
    (slug: AgentSlug, keyId: string) => {
      if (!currentUser) return
      updateUserList((prev) =>
        prev.map((user) => {
          if (user.email !== currentUser.email) return user
          const agentConfig = user.agentConfigs[slug]
          if (!agentConfig) return user
          return {
            ...user,
            agentConfigs: {
              ...user.agentConfigs,
              [slug]: { ...agentConfig, apiKeys: agentConfig.apiKeys.filter((key) => key.id !== keyId) },
            },
          }
        })
      )
    },
    [currentUser, updateUserList]
  )

  const rotateApiKey = useCallback(
    (slug: AgentSlug, keyId: string) => {
      if (!currentUser) return
      updateUserList((prev) =>
        prev.map((user) => {
          if (user.email !== currentUser.email) return user
          const agentConfig = user.agentConfigs[slug]
          if (!agentConfig) return user
          return {
            ...user,
            agentConfigs: {
              ...user.agentConfigs,
              [slug]: {
                ...agentConfig,
                apiKeys: agentConfig.apiKeys.map((key) =>
                  key.id === keyId
                    ? {
                        ...key,
                        value: generateKeyValue(),
                        createdAt: nowIso(),
                        lastUsed: nowIso(),
                        usage: generateUsageSamples(),
                      }
                    : key
                ),
              },
            },
          }
        })
      )
    },
    [currentUser, updateUserList]
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      users,
      currentUser,
      isHydrated,
      signIn,
      signUp,
      signOut,
      subscribeToAgent,
      unsubscribeFromAgent,
      updateAgentSettings,
      generateApiKey,
      rotateApiKey,
      revokeApiKey,
    }),
    [
      currentUser,
      generateApiKey,
      rotateApiKey,
      isHydrated,
      revokeApiKey,
      signIn,
      signOut,
      signUp,
      subscribeToAgent,
      unsubscribeFromAgent,
      updateAgentSettings,
      users,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
