"use client"

import { useCallback } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth, type AgentSubscription } from "@/components/providers/auth-provider"
import { useLanguage } from "@/components/providers/language-provider"
import type { AgentSlug, SubscriptionPlan } from "@/lib/agents"

const buildNextParam = (path: string) => `/signin?next=${encodeURIComponent(path)}`

export function useSubscription() {
  const { currentUser, subscribeToAgent } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()
  const params = useSearchParams()

  const focusedAgent = params?.get("agent") as AgentSlug | null

  const isAuthenticated = Boolean(currentUser)
  const userSubscriptions = currentUser?.subscriptions ?? []

  const subscribeToPlan = useCallback(
    (slug: AgentSlug, plan: SubscriptionPlan): AgentSubscription | null => {
      if (!isAuthenticated) {
        return null
      }
      return subscribeToAgent(slug, plan)
    },
    [isAuthenticated, subscribeToAgent]
  )

  const startAgentJourney = useCallback(
    (slug: AgentSlug) => {
      if (!isAuthenticated) {
        alert(t("auth.signInToSubscribe"))
        router.push(buildNextParam(`/pricing/${slug}`))
        return
      }

      if (!userSubscriptions.some((sub) => sub.agent === slug)) {
        router.push(`/pricing/${slug}`)
        return
      }

      router.push(`/dashboard/${slug}`)
    },
    [isAuthenticated, router, t, userSubscriptions]
  )

  const isSubscribed = useCallback(
    (slug: AgentSlug) => userSubscriptions.some((sub) => sub.agent === slug),
    [userSubscriptions]
  )

  const getSubscription = useCallback(
    (slug: AgentSlug) => userSubscriptions.find((sub) => sub.agent === slug) ?? null,
    [userSubscriptions]
  )

  return {
    isAuthenticated,
    focusedAgent,
    subscribeToPlan,
    startAgentJourney,
    isSubscribed,
    getSubscription,
  }
}
