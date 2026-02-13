"use client"

import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"
import { useLanguage } from "@/components/providers/language-provider"

export default function Footer() {
  const { dictionary } = useLanguage()

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="HOWSEE"
              width={120}
              height={40}
              className="h-8 w-auto object-contain"
            />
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
                <a href="mailto:info@howsee.com" className="transition-colors hover:text-foreground">
                  info@howsee.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>{dictionary.footer.location}</span>
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  Contact Us
                </Link>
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
                href="/marketplace"
                className="block text-muted-foreground transition-colors hover:text-foreground"
              >
                Marketplace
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
