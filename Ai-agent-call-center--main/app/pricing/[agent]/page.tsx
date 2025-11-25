import { notFound } from "next/navigation"
import { AgentPricingScreen } from "@/components/pricing/agent-pricing-screen"
import { AGENT_SLUGS, type AgentSlug } from "@/lib/agents"

export function generateStaticParams() {
  return AGENT_SLUGS.map((slug) => ({ agent: slug }))
}

export default function AgentPricingPage({ params }: { params: { agent: string } }) {
  const slug = params.agent as AgentSlug
  if (!AGENT_SLUGS.includes(slug)) {
    notFound()
  }

  return <AgentPricingScreen slug={slug} />
}
