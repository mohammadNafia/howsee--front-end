"use client"

import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { useLanguage } from "@/components/providers/language-provider"

export default function Footer() {
  const { dictionary } = useLanguage()

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Flow</h3>
            <p className="text-sm text-muted-foreground">{dictionary.footer.tagline}</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold">{dictionary.footer.contact}</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+9640000000" className="transition-colors hover:text-foreground">
                  +9640000000
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:flow@gmail.com" className="transition-colors hover:text-foreground">
                  flow@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{dictionary.footer.location}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold">{dictionary.footer.quickLinks}</h4>
            <div className="space-y-2 text-sm">
              <Link href="/" className="block text-muted-foreground transition-colors hover:text-foreground">
                {dictionary.nav.home}
              </Link>
              <Link
                href="/features"
                className="block text-muted-foreground transition-colors hover:text-foreground"
              >
                {dictionary.nav.features}
              </Link>
              <Link
                href="/pricing"
                className="block text-muted-foreground transition-colors hover:text-foreground"
              >
                {dictionary.nav.pricing}
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold">{dictionary.footer.about}</h4>
            <p className="text-sm text-muted-foreground">{dictionary.footer.since}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>{dictionary.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
