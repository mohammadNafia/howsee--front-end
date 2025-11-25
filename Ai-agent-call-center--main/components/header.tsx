"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { RainbowButton } from "@/components/ui/rainbow-button"
import { ShinyButton } from "@/components/ui/shiny-button"
import LanguageToggle from "@/components/language-toggle"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { dictionary } = useLanguage()
  const { currentUser, signOut } = useAuth()

  const isAuthenticated = Boolean(currentUser)

  const navLinks = [
    { href: "/", label: dictionary.nav.home },
    { href: "/features", label: dictionary.nav.features },
    { href: "/pricing", label: dictionary.nav.pricing },
    { href: "/docs", label: dictionary.nav.docs },
  ]

  const primaryCta = isAuthenticated ? dictionary.nav.dashboards : dictionary.nav.signIn
  const primaryHref = isAuthenticated ? "/dashboard/ai-call-center" : "/signin"

  const handleCta = () => {
    router.push(primaryHref)
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }

  const initial = currentUser?.displayName?.[0] ?? currentUser?.email?.[0] ?? "F"
  const dashLink = currentUser?.subscriptions[0]?.agent ?? "ai-call-center"

  const handleMobileCta = () => {
    handleCta()
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-2xl font-bold text-transparent">
            Flow
          </span>
        </Link>

        <nav className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === link.href ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-3">
          <LanguageToggle />
          <AnimatedThemeToggler />
          {!isAuthenticated ? (
            <div className="hidden md:block">
              <RainbowButton onClick={handleCta}>{primaryCta}</RainbowButton>
            </div>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <button
                onClick={() => router.push(`/dashboard/${dashLink}`)}
                className="flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1 text-sm text-foreground transition hover:border-primary/40 hover:bg-muted/70"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-transparent text-sm font-semibold text-foreground">
                  {initial.toUpperCase()}
                </span>
                <span className="text-xs text-muted-foreground">{currentUser?.displayName ?? currentUser?.email}</span>
              </button>
              <ShinyButton className="px-5 py-2" onClick={handleSignOut}>
                {dictionary.common.signOut}
              </ShinyButton>
            </div>
          )}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={dictionary.common.menuToggle}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border/40 bg-background md:hidden">
          <nav className="container flex flex-col space-y-4 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === link.href ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {!isAuthenticated ? (
              <RainbowButton onClick={handleMobileCta} className="w-full">
                {primaryCta}
              </RainbowButton>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => {
                    router.push(`/dashboard/${dashLink}`)
                    setMobileMenuOpen(false)
                  }}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-3 text-left text-foreground"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-transparent text-lg font-semibold text-foreground">
                    {initial.toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{currentUser?.displayName ?? currentUser?.email}</p>
                    <p className="text-xs text-muted-foreground">{dictionary.nav.dashboards}</p>
                  </div>
                </button>
                <ShinyButton className="w-full" onClick={handleSignOut}>
                  {dictionary.common.signOut}
                </ShinyButton>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
