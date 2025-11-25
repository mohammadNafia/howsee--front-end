"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShinyButton } from "@/components/ui/shiny-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import SplineWrapper from "@/components/spline-wrapper";
import { useLanguage } from "@/components/providers/language-provider";
import {
  AGENT_SLUGS,
  agentMeta,
  type AgentSlug,
  type AgentCategory,
  type CompanySize,
} from "@/lib/agents";
import { useSubscription } from "@/hooks/use-subscription";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

type FilterCategory = AgentCategory | "all";
type FilterSize = CompanySize | "all";

export default function Features() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { dictionary } = useLanguage();
  const { startAgentJourney, isSubscribed } = useSubscription();
  const { scrollTo } = useSmoothScroll();

  const [category, setCategory] = useState<FilterCategory>("all");
  const [size, setSize] = useState<FilterSize>("all");
  const [expandedAgent, setExpandedAgent] = useState<AgentSlug | null>(null);

  const highlightAgent = searchParams?.get("agent") as AgentSlug | null;

  useEffect(() => {
    if (highlightAgent && AGENT_SLUGS.includes(highlightAgent)) {
      setExpandedAgent(highlightAgent);
      scrollTo(`#feature-card-${highlightAgent}`, { offset: -140 });
    }
  }, [highlightAgent, scrollTo]);

  const filters = dictionary.featuresPage.filters;
  const categoryOptions = useMemo(
    () => Object.entries(filters.categories) as Array<[FilterCategory, string]>,
    [filters.categories]
  );
  const sizeOptions = useMemo(
    () => Object.entries(filters.sizes) as Array<[FilterSize, string]>,
    [filters.sizes]
  );

  const filteredAgents = AGENT_SLUGS.filter((slug) => {
    const meta = agentMeta[slug];
    const matchesCategory =
      category === "all" || meta.categories.includes(category);
    const matchesSize = size === "all" || meta.sizes.includes(size);
    return matchesCategory && matchesSize;
  });

  const agentDetails = dictionary.featuresPage.agentDetails;

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.4 }}
      >
        <div className="absolute left-1/3 top-0 h-[280px] w-[280px] rounded-full bg-violet-500/30 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[220px] w-[220px] rounded-full bg-cyan-500/20 blur-[120px]" />
      </motion.div>
      <div className="container relative mx-auto space-y-20 px-4 py-20">
        <header className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.5em] text-muted-foreground">
            {dictionary.featuresPage.kicker}
          </p>
          <motion.h1
            className="text-5xl font-semibold tracking-tight md:text-6xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {dictionary.featuresPage.heading}
          </motion.h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {dictionary.featuresPage.subheading}
          </p>
        </header>

        <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            className="space-y-6 rounded-3xl border border-white/10 bg-background/60 p-8 shadow-2xl backdrop-blur-xl"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-semibold tracking-tight">
              {dictionary.featuresPage.overviewTitle}
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              {dictionary.featuresPage.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <SplineWrapper scene="/3d/features-experience.splinecode" />
          </motion.div>
        </section>

        <motion.section
          className="space-y-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                {filters.label}
              </p>
              <h3 className="text-3xl font-semibold tracking-tight">
                {dictionary.featuresPage.agentsTitle}
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                {dictionary.featuresPage.scrollHint}
              </span>
              <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {categoryOptions.map(([key, label]) => (
              <button
                key={key}
                onClick={() => setCategory(key)}
                className={`rounded-full border border-border px-4 py-2 text-sm transition ${
                  category === key
                    ? "border-primary bg-primary/10 text-primary-foreground dark:border-white/70 dark:text-white"
                    : "border-border text-muted-foreground hover:border-primary/40"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              {filters.sizeLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {sizeOptions.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSize(key)}
                  className={`rounded-full border border-border px-3 py-1.5 text-xs transition ${
                    size === key
                      ? "border-primary bg-primary/10 text-primary-foreground dark:border-white/70 dark:text-white"
                      : "border-border text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredAgents.map((slug) => {
              const agent = dictionary.agents[slug];
              const details = agentDetails[slug];
              const meta = agentMeta[slug];
              const selected = expandedAgent === slug;
              return (
                <motion.div
                  key={slug}
                  id={`feature-card-${slug}`}
                  layout
                  className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-0.5"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 120, damping: 14 }}
                >
                  <div className="rounded-3xl bg-background/80 p-6 shadow-[0_0_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                    <div
                      className={`mb-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${meta.accent} px-4 py-1 text-xs uppercase tracking-[0.4em] text-foreground`}
                    >
                      {meta.badge}
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-2xl font-semibold">
                            {agent.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {agent.shortDescription}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setExpandedAgent(selected ? null : slug)
                          }
                          className="rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.3em] text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                        >
                          {selected
                            ? dictionary.featuresPage.collapse
                            : dictionary.featuresPage.expand}
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {agent.longDescription}
                      </p>
                    </div>
                    <div className="mt-5 grid gap-2 text-sm text-foreground">
                      {details.highlights.map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-2"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-foreground/50" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                    <AnimatePresence initial={false}>
                      {selected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-6 space-y-6 overflow-hidden"
                        >
                          <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
                              {dictionary.featuresPage.detailBlocks.workflows}
                            </p>
                            <div className="mt-3 grid gap-3 text-sm text-foreground">
                              {details.workflows.map((workflow) => (
                                <div
                                  key={workflow}
                                  className="rounded-2xl border border-border bg-muted px-3 py-2 text-sm text-foreground"
                                >
                                  {workflow}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
                              {
                                dictionary.featuresPage.detailBlocks
                                  .integrations
                              }
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                              {details.integrations.map((integration) => (
                                <span
                                  key={integration}
                                  className="rounded-full border border-border px-3 py-1"
                                >
                                  {integration}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <ShinyButton onClick={() => startAgentJourney(slug)}>
                        {isSubscribed(slug)
                          ? dictionary.common.viewDashboard
                          : dictionary.common.subscribe}
                      </ShinyButton>
                      <button
                        onClick={() => router.push(`/pricing/${slug}`)}
                        className="rounded-xl border border-border px-4 py-3 text-sm text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                      >
                        {dictionary.common.seePricing}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="space-y-8 rounded-3xl border border-white/10 bg-background/70 p-8 shadow-2xl backdrop-blur-xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                {dictionary.featuresPage.compare}
              </p>
              <h3 className="text-3xl font-semibold">
                {dictionary.featuresPage.compareTitle}
              </h3>
            </div>
            <ShinyButton onClick={() => router.push("/pricing")}>
              {dictionary.featuresPage.cta}
            </ShinyButton>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {AGENT_SLUGS.map((slug) => (
              <Card
                key={`compare-${slug}`}
                className="border-white/10 bg-gradient-to-b from-white/5 to-transparent"
              >
                <CardHeader>
                  <CardTitle className="text-xl">
                    {dictionary.agents[slug].name}
                  </CardTitle>
                  <CardDescription>
                    {dictionary.agents[slug].planDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  {agentDetails[slug].highlights
                    .slice(0, 2)
                    .map((highlight) => (
                      <div
                        key={`${slug}-${highlight}`}
                        className="flex items-center gap-2"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
