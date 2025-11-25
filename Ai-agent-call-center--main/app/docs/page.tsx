"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useLanguage } from "@/components/providers/language-provider"
import { ShinyButton } from "@/components/ui/shiny-button"
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider"

export default function DocsPage() {
  const { dictionary } = useLanguage()
  const docs = dictionary.docsPage
  const [activeSection, setActiveSection] = useState(docs.sections[0]?.id ?? "")
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-40% 0px -50% 0px" }
    )

    docs.sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [docs.sections])

  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <motion.header
        className="mb-16 space-y-4 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-xs uppercase tracking-[0.5em] text-muted-foreground">{docs.heroKicker}</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{docs.heroTitle}</h1>
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">{docs.heroSubtitle}</p>
      </motion.header>

      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-3xl border border-white/10 bg-background/70 p-6 text-sm shadow-xl backdrop-blur">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">{docs.tocTitle}</p>
          <nav className="space-y-2">
            {docs.sections.map((section) => (
              <button
                key={`toc-${section.id}`}
                onClick={() => {
                  scrollTo(`#${section.id}`)
                }}
                className={`w-full rounded-xl px-3 py-2 text-left transition ${
                  activeSection === section.id
                    ? "bg-primary/10 text-primary-foreground dark:bg-white/10 dark:text-white"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {section.title}
              </button>
            ))}
          </nav>
        </aside>

        <div className="space-y-10">
          {docs.sections.map((section) => (
            <motion.section
              key={section.id}
              id={section.id}
              className="scroll-mt-32 rounded-3xl border border-white/10 bg-background/70 p-6 shadow-xl backdrop-blur"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-semibold">{section.title}</h2>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2 text-sm text-foreground">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-baseline gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.callout && (
                <div className="mt-4 rounded-2xl border border-border bg-muted p-4 text-sm text-foreground">
                  {section.callout}
                </div>
              )}
            </motion.section>
          ))}
        </div>
      </div>

      <section className="mt-16 space-y-6 rounded-3xl border border-white/10 bg-background/70 p-6 shadow-xl backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{docs.faqTitle}</p>
            <h3 className="text-3xl font-semibold">{docs.faqHeading}</h3>
          </div>
          <ShinyButton onClick={() => scrollTo(0, { offset: 0 })}>
            {docs.backToTop}
          </ShinyButton>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {docs.faq.map((item) => (
            <div key={item.question} className="rounded-2xl border border-border bg-muted p-4">
              <p className="text-sm font-semibold text-foreground">{item.question}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
