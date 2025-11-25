"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  BadgeDollarSign,
  Code2,
  Megaphone,
  Package,
  PhoneCall,
  RefreshCw,
  Shield,
  Users,
  LineChart as LineChartIcon,
} from "lucide-react"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Bar,
  BarChart,
  AreaChart,
  Area,
} from "recharts"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { ShineBorder } from "@/components/ui/shine-border"
import { ShinyButton } from "@/components/ui/shiny-button"
import { agentSettingsFields, type SettingField, type SettingValue } from "@/lib/agent-settings"
import type { AgentSlug } from "@/lib/agents"

const accentMap: Record<AgentSlug, { glow: string; stroke: string }> = {
  "ai-call-center": { glow: "#a855f7", stroke: "#a855f7" },
  "order-support": { glow: "#f97316", stroke: "#f97316" },
  security: { glow: "#ef4444", stroke: "#ef4444" },
  hr: { glow: "#facc15", stroke: "#facc15" },
  marketing: { glow: "#ec4899", stroke: "#ec4899" },
  "data-analytics": { glow: "#38bdf8", stroke: "#38bdf8" },
  sales: { glow: "#10b981", stroke: "#10b981" },
}

const timelineIcons: Record<AgentSlug, LucideIcon> = {
  "ai-call-center": PhoneCall,
  "order-support": Package,
  security: Shield,
  hr: Users,
  marketing: Megaphone,
  "data-analytics": LineChartIcon,
  sales: BadgeDollarSign,
}

type AgentDashboardProps = {
  slug: AgentSlug
}

export default function AgentDashboard({ slug }: AgentDashboardProps) {
  const router = useRouter()
  const { dictionary } = useLanguage()
  const { currentUser, generateApiKey, revokeApiKey, rotateApiKey, updateAgentSettings } = useAuth()
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null)
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null)

  const agent = dictionary.agents[slug]
  const dashboard = dictionary.dashboards[slug]
  const accent = accentMap[slug]
  const integration = dashboard.integrationGuide
  const TimelineIcon = timelineIcons[slug]
  const sparklineData = useMemo(
    () =>
      dashboard.lineChart.data.map((point, index) => ({
        ...point,
        trend: index ? point.value - dashboard.lineChart.data[index - 1].value : 0,
      })),
    [dashboard.lineChart.data]
  )

  const lineValues = dashboard.lineChart.data.map((point) => point.value)
  const firstLineValue = lineValues[0] ?? 0
  const lastLineValue = lineValues[lineValues.length - 1] ?? 0
  const barTotal = dashboard.barChart.data.reduce((sum, entry) => sum + entry.value, 0)
  const delta7 = firstLineValue ? ((lastLineValue - firstLineValue) / firstLineValue) * 100 : 0

  const timeframeCards = [
    {
      label: dictionary.dashboardExtras.last7,
      value: `${delta7 >= 0 ? "+" : ""}${delta7.toFixed(1)}%`,
      note: dictionary.dashboardExtras.last7Description,
    },
    {
      label: dictionary.dashboardExtras.last30,
      value: barTotal.toLocaleString(),
      note: dictionary.dashboardExtras.last30Description,
    },
  ]

  const handleCopyKey = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKeyId(id)
      setTimeout(() => setCopiedKeyId(null), 1500)
    } catch {
      // no-op
    }
  }

  const handleCopySnippet = async (code: string, label: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedSnippet(label)
      setTimeout(() => setCopiedSnippet(null), 1500)
    } catch {
      // ignore failures
    }
  }

  const handleGenerateKey = () => {
    generateApiKey(slug, `${agent.name} Key ${apiKeys.length + 1}`)
  }

  const handleSettingsChange = (key: string, value: SettingValue) => {
    updateAgentSettings(slug, { [key]: value })
  }

  if (!currentUser) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">{dictionary.dashboardExtras.signInPrompt}</p>
        <ShinyButton onClick={() => router.push(`/signin?next=/dashboard/${slug}`)}>{dictionary.nav.signIn}</ShinyButton>
      </div>
    )
  }

  const userConfig = currentUser.agentConfigs[slug] ?? { apiKeys: [], settings: {} }
  const apiKeys = userConfig.apiKeys
  const settingsBlueprint = agentSettingsFields[slug] ?? []

  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-background p-6 text-foreground shadow-[0_0_60px_rgba(168,85,247,0.12)] md:p-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-40 blur-3xl"
          style={{ background: `radial-gradient(circle at top, ${accent.glow}, transparent 55%)` }}
        />
        <div className="relative space-y-10">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">Flow Agent</p>
            <h1 className="text-3xl font-bold md:text-5xl">{agent.name}</h1>
            <p className="max-w-3xl text-base text-muted-foreground">{dashboard.description}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {dashboard.metrics.map((metric) => (
              <ShineBorder
                key={`${slug}-${metric.label}`}
                borderColor="rgba(255,255,255,0.2)"
                className="rounded-2xl"
                innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
              >
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{metric.label}</p>
                <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                <p className="text-xs text-emerald-400">{metric.change}</p>
              </ShineBorder>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {timeframeCards.map((card) => (
              <ShineBorder
                key={card.label}
                borderColor="rgba(255,255,255,0.2)"
                className="rounded-2xl"
                innerClassName="rounded-2xl bg-card p-6"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{card.label}</p>
                <p className="text-4xl font-semibold text-foreground">{card.value}</p>
                <p className="text-sm text-muted-foreground">{card.note}</p>
              </ShineBorder>
            ))}
            <ShineBorder
              borderColor="rgba(255,255,255,0.2)"
              className="rounded-2xl"
              innerClassName="rounded-2xl bg-card p-6"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{dictionary.dashboardExtras.sparkline}</p>
              <div className="mt-4 h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparklineData}>
                    <defs>
                      <linearGradient id="sparkline" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="5%" stopColor={accent.stroke} stopOpacity={0.7} />
                        <stop offset="95%" stopColor={accent.stroke} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke={accent.stroke} fill="url(#sparkline)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ShineBorder>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <ChartCard title={dashboard.lineChart.title} subtitle={dashboard.lineChart.subtitle} height={320}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dashboard.lineChart.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="label" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Line type="monotone" dataKey="value" stroke={accent.stroke} strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title={dashboard.barChart.title} subtitle={dashboard.barChart.subtitle} height={320}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dashboard.barChart.data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="label" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "12px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Bar dataKey="value" fill={accent.stroke} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <ShineBorder
              borderColor="rgba(255,255,255,0.2)"
              className="rounded-2xl"
              innerClassName="rounded-2xl bg-card p-6"
            >
              <h3 className="text-xl font-semibold">{dashboard.activityTitle}</h3>
              <div className="relative mt-6 space-y-6 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-border/60">
                {dashboard.activities.map((activity) => (
                  <div key={activity.title} className="relative pl-12">
                    <div className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground">
                      <TimelineIcon className="h-4 w-4" />
                    </div>
                    <div className="rounded-2xl border border-border bg-muted/80 p-4">
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                      {activity.detail && <p className="text-xs text-muted-foreground">{activity.detail}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </ShineBorder>

            <ShineBorder
              borderColor="rgba(255,255,255,0.2)"
              className="rounded-2xl"
              innerClassName="rounded-2xl bg-card p-6"
            >
              <h3 className="text-xl font-semibold">{dashboard.summaryTitle}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {dashboard.summaryLines.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/40" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </ShineBorder>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <ShineBorder
              borderColor="rgba(255,255,255,0.2)"
              className="rounded-2xl"
              innerClassName="rounded-2xl bg-card p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold">{dictionary.dashboardExtras.apiKeys}</h3>
                <ShinyButton className="px-4 py-2 text-sm" onClick={handleGenerateKey}>
                  {dictionary.dashboardExtras.generateKey}
                </ShinyButton>
              </div>
              <div className="space-y-4">
                {apiKeys.length === 0 && (
                  <p className="text-sm text-muted-foreground">{dictionary.dashboardExtras.emptyKeys}</p>
                )}
                {apiKeys.map((key) => (
                  <div key={key.id} className="rounded-2xl border border-border bg-muted p-4 text-sm text-foreground">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{key.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(key.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.3em] text-muted-foreground transition hover:border-border"
                          onClick={() => handleCopyKey(key.value, key.id)}
                        >
                          {copiedKeyId === key.id ? dictionary.dashboardExtras.copied : dictionary.dashboardExtras.copy}
                        </button>
                        <button
                          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.3em] text-muted-foreground transition hover:border-border"
                          onClick={() => rotateApiKey(slug, key.id)}
                        >
                          <RefreshCw className="h-3 w-3" />
                          {dictionary.dashboardExtras.rotate}
                        </button>
                        <button
                          className="rounded-full border border-red-400/30 px-3 py-1 text-xs uppercase tracking-[0.3em] text-red-300 transition hover:border-red-300"
                          onClick={() => revokeApiKey(slug, key.id)}
                        >
                          {dictionary.dashboardExtras.revoke}
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 font-mono text-xs tracking-wider text-foreground">
                      {key.value.slice(0, 6)}••••{key.value.slice(-4)}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span>
                        {dictionary.dashboardExtras.keyPermission}: <span className="text-foreground uppercase">{key.permission}</span>
                      </span>
                      <span>
                        {dictionary.dashboardExtras.lastUsed}: {new Date(key.lastUsed).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">{key.description}</p>
                    <div className="mt-3">
                      <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
                        {dictionary.dashboardExtras.usageHistory}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {key.usage.map((entry) => (
                          <span
                            key={`${key.id}-${entry.label}`}
                            className="rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground"
                          >
                            {entry.label}: <span className="text-foreground">{entry.calls}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ShineBorder>

            <ShineBorder
              borderColor="rgba(255,255,255,0.2)"
              className="rounded-2xl"
              innerClassName="rounded-2xl bg-card p-6"
            >
              <h3 className="text-xl font-semibold">{dictionary.dashboardExtras.settings}</h3>
              <div className="mt-4 space-y-5">
                {settingsBlueprint.map((field) => (
                  <div key={field.key} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium">{field.label}</p>
                        {field.description && <p className="text-xs text-muted-foreground">{field.description}</p>}
                      </div>
                      <span className="text-xs text-muted-foreground">{formatSettingValue(field, userConfig.settings[field.key])}</span>
                    </div>
                    {renderSettingControl(field, userConfig.settings[field.key], (value) =>
                      handleSettingsChange(field.key, value)
                    )}
                  </div>
                ))}
              </div>
            </ShineBorder>
          </div>

          {dashboard.callLogs && (
            <ShineBorder
              borderColor="rgba(255,255,255,0.2)"
              className="rounded-2xl"
              innerClassName="rounded-2xl bg-card p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{dashboard.callLogs.title}</h3>
                <div className="rounded-full border border-border px-4 py-1 text-xs uppercase tracking-wide text-muted-foreground">
                  <span className="animate-pulse">{dashboard.callLogs.loadLabel}</span>
                </div>
              </div>
              <div className="space-y-3">
                {dashboard.callLogs.entries.map((entry) => (
                  <div
                    key={entry.caller}
                    className="rounded-2xl border border-border bg-gradient-to-r from-white/10 to-transparent p-4"
                  >
                    <p className="text-sm font-semibold">{entry.caller}</p>
                    <p className="text-xs text-muted-foreground">{entry.summary}</p>
                    <p className="text-xs text-primary">{entry.duration}</p>
                  </div>
                ))}
              </div>
            </ShineBorder>
          )}

          {integration && (
            <ShineBorder
              borderColor="rgba(255,255,255,0.2)"
              className="rounded-2xl"
              innerClassName="rounded-2xl bg-card p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                    {dictionary.dashboardExtras.integrationTitle}
                  </p>
                  <h3 className="text-xl font-semibold">{integration.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{integration.description}</p>
                </div>
                <Code2 className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {integration.snippets.map((snippet) => (
                  <div key={`${slug}-${snippet.label}`} className="rounded-2xl border border-border bg-muted/70 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-foreground">{snippet.label}</p>
                      <button
                        className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.3em] text-muted-foreground"
                        onClick={() => handleCopySnippet(snippet.code, snippet.label)}
                      >
                        {copiedSnippet === snippet.label
                          ? dictionary.dashboardExtras.copied
                          : dictionary.dashboardExtras.copy}
                      </button>
                    </div>
                    <pre className="mt-3 overflow-x-auto rounded-xl bg-black/40 p-3 text-xs text-muted-foreground">{snippet.code}</pre>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                  {dictionary.dashboardExtras.integrationSteps}
                </p>
                <ol className="mt-3 space-y-3 text-sm text-muted-foreground">
                  {integration.steps.map((step, index) => (
                    <li key={`${slug}-step-${step}`} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-border text-xs font-semibold text-foreground">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </ShineBorder>
          )}
        </div>
      </div>
    </div>
  )
}

function formatSettingValue(field: SettingField, rawValue: SettingValue | undefined) {
  if (field.type === "slider") {
    const numeric = typeof rawValue === "number" ? rawValue : field.min
    if (field.max <= 1) {
      return `${Math.round(numeric * 100)}%`
    }
    return String(numeric)
  }
  if (field.type === "toggle") {
    return rawValue ? "On" : "Off"
  }
  if (field.type === "multiselect") {
    return Array.isArray(rawValue) ? rawValue.join(", ") : ""
  }
  return typeof rawValue === "string" ? rawValue : ""
}

function renderSettingControl(
  field: SettingField,
  rawValue: SettingValue | undefined,
  onChange: (value: SettingValue) => void
) {
  if (field.type === "slider") {
    const numericValue = typeof rawValue === "number" ? rawValue : field.min
    const step = field.step ?? (field.max <= 1 ? 0.05 : 1)
    return (
      <input
        type="range"
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary"
        min={field.min}
        max={field.max}
        step={step}
        value={numericValue}
        onChange={(event) => onChange(parseFloat(event.target.value))}
      />
    )
  }

  if (field.type === "select") {
    return (
      <select
        className="w-full rounded-xl border border-border bg-muted px-3 py-2 text-sm text-foreground"
        value={typeof rawValue === "string" ? rawValue : field.options[0]?.value}
        onChange={(event) => onChange(event.target.value)}
      >
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )
  }

  if (field.type === "toggle") {
    const isActive = Boolean(rawValue)
    return (
      <button
        type="button"
        className={`w-full rounded-full border px-3 py-2 text-sm transition ${
          isActive
            ? "border-primary bg-primary/10 text-primary-foreground"
            : "border-border text-muted-foreground"
        }`}
        onClick={() => onChange(!isActive)}
      >
        {isActive ? "Enabled" : "Disabled"}
      </button>
    )
  }

  if (field.type === "multiselect") {
    const values = Array.isArray(rawValue) ? rawValue : []
    return (
      <div className="flex flex-wrap gap-2">
        {field.options.map((option) => {
          const active = values.includes(option.value)
          return (
            <button
              key={option.value}
              type="button"
              className={`rounded-full border px-3 py-1 text-xs transition ${
                active
                  ? "border-primary bg-primary/10 text-primary-foreground"
                  : "border-border text-muted-foreground"
              }`}
              onClick={() => {
                if (active) {
                  onChange(values.filter((value) => value !== option.value))
                } else {
                  onChange([...values, option.value])
                }
              }}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    )
  }

  if (field.type === "text") {
    return (
      <input
        type="text"
        className="w-full rounded-xl border border-border bg-muted px-3 py-2 text-sm text-foreground"
        value={typeof rawValue === "string" ? rawValue : ""}
        placeholder={field.placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    )
  }

  return null
}

function ChartCard({
  children,
  title,
  subtitle,
  height,
}: {
  children: React.ReactNode
  title: string
  subtitle?: string
  height: number
}) {
  return (
    <ShineBorder
      borderColor="rgba(255,255,255,0.2)"
      className="h-full rounded-2xl"
      innerClassName="rounded-2xl bg-card p-6"
    >
      <div className="flex h-full flex-col gap-3">
        <div>
          <h3 className="text-xl font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="flex-1">
          <div style={{ height }}>{children}</div>
        </div>
      </div>
    </ShineBorder>
  )
}
