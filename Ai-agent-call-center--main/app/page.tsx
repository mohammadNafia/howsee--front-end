"use client"

import { useMemo } from "react"
import { useRouter } from "next/navigation"
import { ArrowDown } from "lucide-react"
import { motion } from "framer-motion"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Carousel } from "@/components/ui/carousel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import SplineWrapper from "@/components/spline-wrapper"
import { useLanguage } from "@/components/providers/language-provider"
import { AGENT_SLUGS, type AgentSlug } from "@/lib/agents"
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider"
import { useSubscription } from "@/hooks/use-subscription"

const fadeIn = {
  hidden: { opacity: 0, y: 64 },
  visible: { opacity: 1, y: 0 },
}

export default function Home() {
  const router = useRouter()
  const { dictionary } = useLanguage()
  const { startAgentJourney, isSubscribed } = useSubscription()
  const { scrollTo } = useSmoothScroll()

  const agents = useMemo(
    () =>
      AGENT_SLUGS.map((slug) => ({
        slug,
        ...dictionary.agents[slug],
      })),
    [dictionary.agents]
  )

  const handleLearnMore = (slug: AgentSlug) => {
    router.push(`/features?agent=${slug}#agent-${slug}`)
  }

  return (
    <div className="flex flex-col gap-20 scroll-smooth lg:snap-y lg:snap-mandatory">
      <motion.section
        className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 py-20 lg:snap-start"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]" />
        <div className="container relative mx-auto text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.6em] text-muted-foreground">{dictionary.home.heroKicker}</p>
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-[length:200%_auto] bg-clip-text text-transparent animate-[shiny-button_3s_linear_infinite]">
              {dictionary.home.heroHeadline}
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-muted-foreground md:text-2xl">{dictionary.home.heroDescription}</p>
          <div className="flex items-center justify-center gap-4">
            <ShinyButton onClick={() => router.push("/pricing")}>{dictionary.home.learnMore}</ShinyButton>
            <button
              onClick={() => scrollTo("#main-info")}
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2 text-sm text-muted-foreground transition hover:border-white/30 hover:text-foreground"
            >
              <span>{dictionary.home.scrollLabel}</span>
              <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />
            </button>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="main-info"
        className="container mx-auto grid gap-12 px-4 py-12 md:grid-cols-2 md:items-center lg:snap-start"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeIn}
        transition={{ duration: 0.8 }}
      >
        <div className="space-y-6">
          <h2 className="text-4xl font-bold tracking-tight">{dictionary.home.mainHeading}</h2>
          <p className="text-lg text-muted-foreground">{dictionary.home.mainDescription}</p>
          <ShinyButton onClick={() => router.push("/features")}>{dictionary.common.learnMore}</ShinyButton>
        </div>
        <div className="relative h-[420px] w-full">
          <div className="absolute inset-0 rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent p-1">
            <div className="h-full w-full rounded-3xl bg-black/30">
              <SplineWrapper scene="/3d/home-hero.splinecode" />
            </div>
          </div>
        </div>
      </motion.section>

      <section className="container mx-auto px-4 py-20 lg:snap-start">
        <motion.div
          className="mb-12 text-center space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeIn}
        >
          <p className="text-xs uppercase tracking-[0.5em] text-muted-foreground">{dictionary.home.carouselKicker}</p>
          <h2 className="text-4xl font-semibold tracking-tight">{dictionary.home.agentsTitle}</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">{dictionary.home.agentsDescription}</p>
        </motion.div>
        <Carousel autoplay indicators className="mx-auto max-w-5xl">
          {agents.map((agent) => {
            const subscribed = isSubscribed(agent.slug)
            return (
              <Card
                key={agent.slug}
                id={`agent-${agent.slug}`}
                className="mx-4 h-full min-h-[440px] border border-white/10 bg-gradient-to-b from-white/10 to-transparent shadow-2xl"
              >
                <motion.div
                  whileHover={{ rotateX: 3, rotateY: -3, y: -8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="h-full"
                >
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-3xl">{agent.name}</CardTitle>
                      <span className="rounded-full border border-black/10 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground dark:border-white/10">
                        {dictionary.home.agentCardLabel}
                      </span>
                    </div>
                    <CardDescription className="text-base text-muted-foreground">
                      {agent.shortDescription}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-6">
                    <p className="text-sm text-muted-foreground">{agent.planDescription}</p>
                    <div className="grid gap-3">
                      <ShinyButton onClick={() => startAgentJourney(agent.slug)}>
                        {subscribed ? dictionary.common.viewDashboard : dictionary.home.getStarted}
                      </ShinyButton>
                      <button
                        onClick={() => handleLearnMore(agent.slug)}
                        className="group inline-flex items-center justify-center gap-2 rounded-md border border-black/10 px-6 py-3 text-sm font-medium text-foreground transition hover:border-black/30 hover:bg-muted dark:border-white/10 dark:hover:border-white/30"
                      >
                        {dictionary.home.viewFeatures}
                        <span className="transition group-hover:translate-x-1">→</span>
                      </button>
                    </div>
                  </CardContent>
                </motion.div>
              </Card>
            )
          })}
        </Carousel>
      </section>
    </div>
  )
}
