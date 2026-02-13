"use client"

import { useState, use } from "react"
import { MapPin, Bed, Bath, Square, Calendar, Share2, Mail, Phone } from "lucide-react"
import { motion } from "framer-motion"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import SplineWrapper from "@/components/spline-wrapper"
import { Carousel } from "@/components/ui/carousel"
import { useProperties } from "@/components/providers/property-provider"
import { useAuth } from "@/components/providers/auth-provider"

export default function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const { getPropertyById, isHydrated } = useProperties()
  const { companies } = useAuth()
  const property = getPropertyById(resolvedParams.id)
  const [leadFormData, setLeadFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isHydrated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Property not found</p>
      </div>
    )
  }

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // In production, this would submit to an API
    setTimeout(() => {
      setIsSubmitting(false)
      alert("Thank you! We'll contact you soon.")
      setLeadFormData({ name: "", email: "", phone: "", message: "" })
    }, 1000)
  }

  const fullAddress = `${property.address.street}, ${property.address.city}, ${property.address.state} ${property.address.zip}`
  const company = companies.find((c) => c.id === property.companyId)

  return (
    <div className="flex flex-col">
      {/* 3D Viewer Container - Full Width at Top */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          {property.photo360 ? (
            <div className="h-full w-full">
              <img
                src={property.photo360}
                alt={property.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : property.tourEmbedCode ? (
            <SplineWrapper scene={property.tourEmbedCode} />
          ) : (
            <div className="flex h-full items-center justify-center bg-muted">
              <p className="text-muted-foreground">3D Tour Coming Soon</p>
            </div>
          )}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm text-white backdrop-blur">
            <span>3D Virtual Tour</span>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full border border-white/20 bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/60">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Property Details */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Header */}
            <div>
              <h1 className="mb-2 text-4xl font-bold">{property.title}</h1>
              <div className="mb-4 flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{fullAddress}</span>
              </div>
              <div className="text-3xl font-bold text-primary">
                {property.price.toLocaleString()} {property.currency}
                {property.pricePerMeter && (
                  <span className="ml-2 text-lg font-normal text-muted-foreground">
                    ({property.pricePerMeter.toFixed(2)} {property.currency}/m²)
                  </span>
                )}
              </div>
            </div>

            {/* Specs Grid */}
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
                  {property.specs.bedrooms && (
                    <div className="text-center">
                      <Bed className="mx-auto mb-2 h-6 w-6 text-primary" />
                      <div className="text-2xl font-bold">{property.specs.bedrooms}</div>
                      <div className="text-sm text-muted-foreground">Bedrooms</div>
                    </div>
                  )}
                  {property.specs.bathrooms && (
                    <div className="text-center">
                      <Bath className="mx-auto mb-2 h-6 w-6 text-primary" />
                      <div className="text-2xl font-bold">{property.specs.bathrooms}</div>
                      <div className="text-sm text-muted-foreground">Bathrooms</div>
                    </div>
                  )}
                  {property.area > 0 && (
                    <div className="text-center">
                      <Square className="mx-auto mb-2 h-6 w-6 text-primary" />
                      <div className="text-2xl font-bold">{property.area}</div>
                      <div className="text-sm text-muted-foreground">m²</div>
                    </div>
                  )}
                  {property.specs.lotSize && (
                    <div className="text-center">
                      <div className="mx-auto mb-2 h-6 w-6" />
                      <div className="text-2xl font-bold">{property.specs.lotSize}</div>
                      <div className="text-sm text-muted-foreground">Acres</div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardHeader>
                <CardTitle>About This Property</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line text-muted-foreground">{property.description}</p>
              </CardContent>
            </Card>

            {/* Amenities */}
            {property.amenities && property.amenities.length > 0 && (
              <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
                <CardHeader>
                  <CardTitle>Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span className="text-sm text-muted-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Media Gallery */}
            {property.images && property.images.length > 0 && (
              <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
                <CardHeader>
                  <CardTitle>Photo Gallery</CardTitle>
                </CardHeader>
                <CardContent>
                  <Carousel autoplay={false} indicators className="w-full">
                    {property.images.map((image, index) => (
                      <div key={index} className="relative h-96 w-full">
                        <img
                          src={image}
                          alt={`${property.title} - Image ${index + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </Carousel>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar - Lead Capture */}
          <div className="space-y-6">
            <Card className="sticky top-24 border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardHeader>
                <CardTitle>Schedule a Viewing</CardTitle>
                <CardDescription>Get in touch to schedule a private tour</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      placeholder="Your Name"
                      value={leadFormData.name}
                      onChange={(e) => setLeadFormData({ ...leadFormData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Email Address"
                      value={leadFormData.email}
                      onChange={(e) => setLeadFormData({ ...leadFormData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      placeholder="Phone Number"
                      value={leadFormData.phone}
                      onChange={(e) => setLeadFormData({ ...leadFormData, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <textarea
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      placeholder="Message (optional)"
                      rows={4}
                      value={leadFormData.message}
                      onChange={(e) => setLeadFormData({ ...leadFormData, message: e.target.value })}
                    />
                  </div>
                  <ShinyButton type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Request Information"}
                  </ShinyButton>
                </form>
              </CardContent>
            </Card>

            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {property.contactNumber && (
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <a href={`tel:${property.contactNumber}`} className="text-sm text-muted-foreground hover:text-foreground">
                        {property.contactNumber}
                      </a>
                    </div>
                  )}
                  {company?.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <a href={`mailto:${company.email}`} className="text-sm text-muted-foreground hover:text-foreground">
                        {company.email}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">Available for tours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
