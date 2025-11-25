"use client"

import { useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { ShinyButton } from "@/components/ui/shiny-button"
import { RainbowButton } from "@/components/ui/rainbow-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/providers/language-provider"
import { useSubscription } from "@/hooks/use-subscription"
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider"
import {
  PLAN_DISCOUNT,
  PLAN_MONTHS,
  defaultAgentPrice,
  agentMeta,
  type AgentSlug,
  type SubscriptionPlan,
} from "@/lib/agents"

const PLAN_ORDER: SubscriptionPlan[] = ["monthly", "six-month", "yearly"]
const formatCurrency = (value: number) => `$${value.toLocaleString()}`

export function AgentPricingScreen({ slug }: { slug: AgentSlug }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { dictionary } = useLanguage()
  const { isAuthenticated, isSubscribed, subscribeToPlan, getSubscription } = useSubscription()
  const { scrollTo } = useSmoothScroll()

  const planCopy = dictionary.pricing.agentPage
  const agentCopy = dictionary.agents[slug]
  const dashboardMetrics = dictionary.dashboards[slug].metrics.slice(0, 2)
  const meta = agentMeta[slug]
  const currentPlan = getSubscription(slug)
  const subscribed = isSubscribed(slug)
  const focusedPlan = (searchParams?.get("plan") as SubscriptionPlan) ?? "monthly"

  const plans = useMemo(
    () =>
      PLAN_ORDER.map((plan) => {
        const base = defaultAgentPrice[slug]
        const months = PLAN_MONTHS[plan]
        const discount = PLAN_DISCOUNT[plan] ?? 0
        const total = Math.round(base * months * (1 - discount))
        const monthly = Math.max(Math.round(total / months), 1)
        return {
          id: plan,
          label: planCopy.planLabels[plan],
          description: planCopy.planDescriptions[plan],
          total: formatCurrency(total),
          perMonth: plan === "monthly" ? planCopy.monthlyPerks : `${formatCurrency(monthly)} ${planCopy.perMonthSuffix}`,
          highlight: plan === "yearly",
        }
      }),
    [planCopy, slug]
  )

  const perks = planCopy.perks

  const handleSelectPlan = (plan: SubscriptionPlan) => {
    if (!isAuthenticated) {
      router.push(`/signin?next=${encodeURIComponent(`/pricing/${slug}?plan=${plan}`)}`)
      return
    }
    if (subscribed) {
      router.push(`/dashboard/${slug}`)
      return
    }
    const record = subscribeToPlan(slug, plan)
    if (record) {
      router.push(`/dashboard/${slug}`)
    }
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-20">
      <motion.div
        className="grid gap-8 rounded-3xl border border-white/10 bg-background/70 p-8 shadow-2xl backdrop-blur xl:grid-cols-[1.1fr_0.9fr]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-muted-foreground">{planCopy.kicker}</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="rounded-full border border-border px-4 py-1 text-xs uppercase tracking-[0.4em] text-muted-foreground">
                {meta.badge}
              </span>
              <span className="text-3xl font-semibold">{agentCopy.name}</span>
            </div>
            <p className="mt-3 text-base text-muted-foreground">{agentCopy.longDescription}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ShinyButton onClick={() => scrollTo("#plan-grid")}>
              {planCopy.scrollToPlans}
            </ShinyButton>
            <RainbowButton onClick={() => router.push(`/features?agent=${slug}#feature-card-${slug}`)}>
              {planCopy.viewFeatures}
            </RainbowButton>
            <button
              className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground"
              onClick={() => router.push("/pricing")}
            >
              ← {planCopy.backLabel}
            </button>
          </div>
          {subscribed && currentPlan && (
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-400/10 p-4 text-sm text-emerald-200">
              <p className="font-semibold">{planCopy.alreadySubscribed}</p>
              <p className="text-xs opacity-80">
                {planCopy.activePlanLabel} {planCopy.planLabels[currentPlan.plan]} · {planCopy.renewsLabel}{" "}
                {new Date(currentPlan.expiresAt).toLocaleDateString()}
              </p>
              <ShinyButton className="mt-3" onClick={() => router.push(`/dashboard/${slug}`)}>
                {planCopy.goToDashboard}
              </ShinyButton>
            </div>
          )}
          {!subscribed && !isAuthenticated && (
            <div className="rounded-2xl border border-white/10 bg-muted/70 p-4 text-sm text-muted-foreground">
              {planCopy.authHint}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {dashboardMetrics.map((metric) => (
              <div key={`${slug}-${metric.label}`} className="rounded-2xl border border-border bg-muted/60 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-semibold">{metric.value}</p>
                <p className="text-xs text-emerald-400">{metric.change}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4 rounded-3xl border border-white/10 bg-background/80 p-6 shadow-inner">
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{planCopy.perksTitle}</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-foreground/40" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <section id="plan-grid" className="mt-14 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            className={`relative flex h-full flex-col border ${
              plan.highlight ? "border-white/60 bg-gradient-to-b from-white/10 to-transparent" : "border-white/10"
            } ${focusedPlan === plan.id ? "ring-2 ring-white/70" : ""}`}
          >
            {plan.highlight && (
              <span className="absolute right-4 top-4 rounded-full border border-amber-400/40 bg-amber-500/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-amber-100">
                {planCopy.bestValue}
              </span>
            )}
            <CardHeader>
              <CardTitle className="text-2xl">{plan.label}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-6">
              <div>
                <p className="text-4xl font-semibold">{plan.total}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{plan.perMonth}</p>
              </div>
              <ShinyButton onClick={() => handleSelectPlan(plan.id)}>{planCopy.subscribeCta}</ShinyButton>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
