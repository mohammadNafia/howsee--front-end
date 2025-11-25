"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Phone, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useLanguage } from "@/components/providers/language-provider"
import { useSubscription } from "@/hooks/use-subscription"
import { useChatbot } from "@/components/providers/chatbot-provider"
import { AGENT_SLUGS, defaultAgentPrice } from "@/lib/agents"

const formatCurrency = (value: number) => `$${value.toLocaleString()}`

export default function Pricing() {
  const router = useRouter()
  const { dictionary } = useLanguage()
  const { focusedAgent } = useSubscription()
  const { openChat } = useChatbot()
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const agentPlans = AGENT_SLUGS.map((slug) => ({
    slug,
    name: dictionary.agents[slug].name,
    description: dictionary.agents[slug].planDescription,
    features: dictionary.agents[slug].features,
    price: formatCurrency(defaultAgentPrice[slug]),
  }))

  const customPlan = {
    title: dictionary.pricing.customPlanTitle,
    description: dictionary.pricing.customPlanDescription,
    price: dictionary.pricing.customPlanPrice,
    features: dictionary.pricing.customPlanFeatures,
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl">{dictionary.pricing.heading}</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{dictionary.pricing.subheading}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {agentPlans.map((plan, index) => (
          <Card
            key={plan.slug}
            className={cn(
              "relative flex flex-col border-white/10 bg-gradient-to-b from-white/10 to-transparent animate-fade-in transition duration-300",
              focusedAgent === plan.slug && "ring-2 ring-white/80 shadow-[0_0_35px_rgba(255,255,255,0.2)]"
            )}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4 text-4xl font-bold text-foreground">{plan.price}</div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <ul className="mb-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-sm text-muted-foreground">
                    • {feature}
                  </li>
                ))}
              </ul>
              <ShinyButton className="w-full" onClick={() => router.push(`/pricing/${plan.slug}`)}>
                {dictionary.common.seePricing}
              </ShinyButton>
            </CardContent>
          </Card>
        ))}

        <Card className="relative flex flex-col border-2 border-white/30 bg-gradient-to-b from-white/5 to-transparent animate-fade-in">
          <CardHeader>
            <CardTitle className="text-2xl">{customPlan.title}</CardTitle>
            <CardDescription>{customPlan.description}</CardDescription>
            <div className="mt-4 text-3xl font-bold text-foreground">{customPlan.price}</div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            <ul className="mb-6 flex-1 space-y-3">
              {customPlan.features.map((feature) => (
                <li key={feature} className="text-sm text-muted-foreground">
                  • {feature}
                </li>
              ))}
            </ul>
            <div className="space-y-3">
              <ShinyButton className="w-full" onClick={() => setIsContactModalOpen(true)}>
                {dictionary.common.bookMeeting}
              </ShinyButton>
              <ShinyButton className="w-full text-xs" onClick={openChat}>
                {dictionary.common.contactViaChatbot}
              </ShinyButton>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={isContactModalOpen} onOpenChange={setIsContactModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">{dictionary.pricing.dialogTitle}</DialogTitle>
            <DialogDescription>{dictionary.pricing.dialogDescription}</DialogDescription>
          </DialogHeader>
          <div className="mt-6 space-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">{dictionary.contact.phone}:</span>
              <a href="tel:+9640000000" className="transition-colors hover:text-primary">
                +9640000000
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">{dictionary.contact.email}:</span>
              <a href="mailto:flow@gmail.com" className="transition-colors hover:text-primary">
                flow@gmail.com
              </a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
