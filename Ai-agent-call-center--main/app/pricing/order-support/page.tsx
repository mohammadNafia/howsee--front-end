"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, TrendingUp, Eye } from "lucide-react"
import { ShinyButton } from "@/components/ui/shiny-button"
import { RainbowButton } from "@/components/ui/rainbow-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider"

const plans = [
  {
    id: "base",
    name: "Base Plan",
    price: "50,000",
    currency: "IQD",
    period: "per month",
    description: "Perfect for getting started with essential features.",
    billing: "BILLED MONTHLY",
    tours: 5,
    uploads: 5,
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro Plan",
    price: "88,000",
    currency: "IQD",
    period: "per month",
    description: "Ideal for growing businesses with advanced features.",
    billing: "BILLED MONTHLY",
    avgPerMonth: "88,000 AVG PER MONTH",
    tours: 10,
    uploads: 10,
    highlight: true,
  },
  {
    id: "unlimited",
    name: "Unlimited Plan",
    price: "250,000",
    currency: "IQD",
    period: "per month",
    description: "Best rate plus premium support and advanced features.",
    billing: "BILLED MONTHLY",
    avgPerMonth: "250,000 AVG PER MONTH",
    tours: "Unlimited",
    uploads: "Up to 50",
    highlight: false,
  },
]

const perks = [
  "Dedicated account for your properties",
  "Full dashboard + API key access",
  "English & Arabic support",
  "Priority roadmap feedback loop",
]

const metrics = [
  {
    label: "TOURS CREATED",
    value: "312",
    change: "+18 today",
    positive: true,
  },
  {
    label: "ACTIVE PROPERTIES",
    value: "14",
    change: "-6 vs yesterday",
    positive: false,
  },
]

export default function OrderSupportPage() {
  const router = useRouter()
  const { scrollTo } = useSmoothScroll()

  const handleSelectPlan = (planId: string) => {
    router.push(`/payment?plan=${planId}`)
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
            <p className="text-xs uppercase tracking-[0.5em] text-muted-foreground">PRO PLAN SUBSCRIPTION</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="rounded-full border border-border px-4 py-1 text-xs uppercase tracking-[0.4em] text-muted-foreground">
                CONTRACTORS & SMALL COMPANIES
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-semibold">Pro Plan for Real Estate Professionals</h1>
            <p className="mt-3 text-base text-muted-foreground">
              Give your clients instant access to immersive 3D property tours. This plan helps contractors and small companies showcase properties through secure, branded virtual tours without exposing sensitive location details.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ShinyButton onClick={() => scrollTo("#plan-grid")}>
              Browse plans
            </ShinyButton>
            <RainbowButton onClick={() => router.push("/pricing")}>
              View on Features
            </RainbowButton>
            <button
              className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground"
              onClick={() => router.push("/pricing")}
            >
              <ArrowLeft className="mr-2 inline h-4 w-4" />
              All pricing
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-border bg-muted/60 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-semibold">{metric.value}</p>
                <p className={`text-xs ${metric.positive ? "text-emerald-400" : "text-red-400"}`}>
                  {metric.change}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4 rounded-3xl border border-white/10 bg-background/80 p-6 shadow-inner">
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">WHAT YOU UNLOCK</p>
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
            }`}
          >
            {plan.highlight && (
              <span className="absolute right-4 top-4 rounded-full border border-amber-400/40 bg-amber-500/20 px-3 py-1 text-xs uppercase tracking-[0.3em] text-amber-100">
                BEST VALUE
              </span>
            )}
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-6">
              <div>
                <p className="text-4xl font-semibold">
                  {plan.price} <span className="text-lg text-muted-foreground">{plan.currency}</span>
                </p>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mt-1">
                  {plan.avgPerMonth || plan.billing}
                </p>
              </div>
              <ShinyButton className="w-full" onClick={() => handleSelectPlan(plan.id)}>
                Subscribe & launch
              </ShinyButton>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
