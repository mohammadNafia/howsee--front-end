"use client"

import { createContext, useContext, useEffect, useMemo, useRef, useCallback, type ReactNode } from "react"
import Lenis, { type ScrollToOptions } from "lenis"

type ScrollTarget = number | string | HTMLElement

type SmoothScrollContextValue = {
  scrollTo: (target: ScrollTarget, options?: ScrollToOptions) => void
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null)

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const prefersReducedMotion = useRef(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    const root = document.documentElement
    const previousBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = "auto"

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    prefersReducedMotion.current = mediaQuery.matches

    if (mediaQuery.matches) {
      return () => {
        root.style.scrollBehavior = previousBehavior
      }
    }

    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.15,
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.25,
      syncTouch: true,
    })
    lenisRef.current = lenis

    let rafId = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    })

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
      root.style.scrollBehavior = previousBehavior
    }
  }, [])

  const fallbackScroll = useCallback((target: ScrollTarget) => {
    if (typeof window === "undefined") return

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" })
      return
    }

    const element = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target
    element?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  const scrollTo = useCallback(
    (target: ScrollTarget, options?: ScrollToOptions) => {
      const lenis = lenisRef.current
      if (!lenis || prefersReducedMotion.current) {
        fallbackScroll(target)
        return
      }
      lenis.scrollTo(target, {
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        offset: options?.offset ?? -110,
        ...options,
      })
    },
    [fallbackScroll]
  )

  const value = useMemo(() => ({ scrollTo }), [scrollTo])

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>
}

export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext)
  if (!context) {
    throw new Error("useSmoothScroll must be used within a SmoothScrollProvider")
  }
  return context
}
