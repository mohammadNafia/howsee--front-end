import { notFound } from "next/navigation"
import AgentDashboard from "@/components/dashboard/agent-dashboard"
import { AGENT_SLUGS, type AgentSlug } from "@/lib/agents"

export function generateStaticParams() {
  return AGENT_SLUGS.map((slug) => ({ agent: slug }))
}

export default function DashboardPage({ params }: { params: { agent: string } }) {
  const slug = params.agent as AgentSlug
  if (!AGENT_SLUGS.includes(slug)) {
    notFound()
  }

  return <AgentDashboard slug={slug} />
}
