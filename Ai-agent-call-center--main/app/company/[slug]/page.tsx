"use client"

import { useState, useMemo, use } from "react"
import { MapPin, Bed, Bath, Square, Search, Phone, Mail, Globe, Facebook, Instagram, Linkedin, Building2, Calendar } from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useAuth } from "@/components/providers/auth-provider"
import { useProperties } from "@/components/providers/property-provider"

type SortOption = "price-asc" | "price-desc" | "newest" | "oldest"

export default function CompanyProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const { companies, isHydrated: authHydrated } = useAuth()
  const { properties, getPropertiesByCompany, isHydrated: propertiesHydrated } = useProperties()
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<SortOption>("newest")

  const company = useMemo(() => {
    return companies.find((c) => c.slug === resolvedParams.slug) ?? null
  }, [companies, resolvedParams.slug])

  const companyProperties = useMemo(() => {
    if (!company) return []
    const props = getPropertiesByCompany(company.id)
    // Only show published properties that are in company account or public marketplace
    return props.filter(
      (p) =>
        p.status === "published" &&
        (p.publishOption === "company_account" || p.publishOption === "public_marketplace")
    )
  }, [company, properties, getPropertiesByCompany])

  if (!authHydrated || !propertiesHydrated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!company) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Company not found</p>
        <Link href="/" className="text-primary hover:underline">
          Go to homepage
        </Link>
      </div>
    )
  }

  const filteredProperties = useMemo(() => {
    let filtered = [...companyProperties]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (property) =>
          property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.address.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Type filter (would filter by propertyType in production)
    // For now, we'll just return all

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "newest":
          return b.id.localeCompare(a.id)
        case "oldest":
          return a.id.localeCompare(b.id)
        default:
          return 0
      }
    })

    return filtered
  }, [companyProperties, searchQuery, sortBy])

  const featuredProperties = companyProperties.filter((p) => p.featured)

  return (
    <div className="flex flex-col">
      {/* Company Header */}
      <section className="border-b border-border/40 bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            <div className="flex-shrink-0">
              {company.logo ? (
                <img
                  src={company.logo}
                  alt={company.name}
                  className="h-32 w-32 rounded-lg object-cover border border-border/40"
                />
              ) : (
                <div className="flex h-32 w-32 items-center justify-center rounded-lg bg-primary/10 text-4xl font-bold text-primary border border-border/40">
                  {company.name[0]}
                </div>
              )}
            </div>
            <div className="flex-1">
              <h1 className="mb-2 text-4xl font-bold">{company.name}</h1>
              <p className="mb-6 text-lg text-muted-foreground">{company.description}</p>
              
              {/* Contact Information */}
              <div className="grid gap-4 md:grid-cols-2">
                {company.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a href={`tel:${company.phone}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {company.phone}
                    </a>
                  </div>
                )}
                {company.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href={`mailto:${company.email}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {company.email}
                    </a>
                  </div>
                )}
                {company.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-primary" />
                    <a 
                      href={company.website} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {company.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
                {company.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div className="text-sm text-muted-foreground">
                      <div>{company.address.street}</div>
                      <div>
                        {company.address.city}, {company.address.state} {company.address.zip}
                      </div>
                      <div>{company.address.country}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Social Media Links */}
              {company.socialLinks && (company.socialLinks.facebook || company.socialLinks.instagram || company.socialLinks.linkedin) && (
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">Follow us:</span>
                  <div className="flex gap-3">
                    {company.socialLinks.facebook && (
                      <a
                        href={company.socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/20"
                      >
                        <Facebook className="h-5 w-5" />
                      </a>
                    )}
                    {company.socialLinks.instagram && (
                      <a
                        href={company.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/20"
                      >
                        <Instagram className="h-5 w-5" />
                      </a>
                    )}
                    {company.socialLinks.linkedin && (
                      <a
                        href={company.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/20"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Company Information Section */}
      <section className="border-b border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Company Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm text-muted-foreground">Company Name</div>
                  <div className="font-semibold">{company.name}</div>
                </div>
                {company.email && (
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="font-semibold">{company.email}</div>
                  </div>
                )}
                {company.phone && (
                  <div>
                    <div className="text-sm text-muted-foreground">Phone</div>
                    <div className="font-semibold">{company.phone}</div>
                  </div>
                )}
                {company.website && (
                  <div>
                    <div className="text-sm text-muted-foreground">Website</div>
                    <a 
                      href={company.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-semibold text-primary hover:underline"
                    >
                      {company.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>

            {company.address && (
              <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="text-sm text-muted-foreground">
                    {company.address.street && <div>{company.address.street}</div>}
                    <div>
                      {company.address.city}, {company.address.state} {company.address.zip}
                    </div>
                    <div>{company.address.country}</div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Portfolio Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm text-muted-foreground">Total Properties</div>
                  <div className="text-2xl font-bold text-primary">{companyProperties.length}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Featured Properties</div>
                  <div className="text-2xl font-bold text-primary">{featuredProperties.length}</div>
                </div>
                {company.createdAt && (
                  <div>
                    <div className="text-sm text-muted-foreground">Member Since</div>
                    <div className="font-semibold">
                      {new Date(company.createdAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long' 
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      {featuredProperties.length > 0 && (
        <section className="border-b border-border/40 bg-muted/30">
          <div className="container mx-auto px-4 py-12">
            <h2 className="mb-6 text-2xl font-bold">Featured Properties</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProperties.map((property) => (
                <Link key={property.id} href={`/property/${property.id}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Card className="h-full overflow-hidden border border-white/10 bg-gradient-to-b from-white/5 to-transparent transition hover:border-primary/30">
                      <div className="relative h-48 w-full bg-muted">
                        {property.photo360 ? (
                          <img
                            src={property.photo360}
                            alt={property.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-muted-foreground">
                            No image
                          </div>
                        )}
                        {property.featured && (
                          <div className="absolute top-2 right-2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                            Featured
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="mb-2 font-semibold">{property.title}</h3>
                        <div className="mb-2 flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>
                            {property.address.city}, {property.address.state}
                          </span>
                        </div>
                        <div className="mb-2 text-xl font-bold text-primary">
                          {property.price.toLocaleString()} {property.currency}
                          {property.pricePerMeter && (
                            <span className="ml-2 text-sm font-normal text-muted-foreground">
                              ({property.pricePerMeter.toFixed(2)} {property.currency}/m²)
                            </span>
                          )}
                        </div>
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          {property.specs.bedrooms && (
                            <span className="flex items-center gap-1">
                              <Bed className="h-4 w-4" />
                              {property.specs.bedrooms}
                            </span>
                          )}
                          {property.specs.bathrooms && (
                            <span className="flex items-center gap-1">
                              <Bath className="h-4 w-4" />
                              {property.specs.bathrooms}
                            </span>
                          )}
                          {property.area > 0 && (
                            <span className="flex items-center gap-1">
                              <Square className="h-4 w-4" />
                              {property.area} m²
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Properties with Filters */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-2xl font-bold">All Properties</h2>
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 md:flex-initial">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search properties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            <p>No properties found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <Link key={property.id} href={`/property/${property.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Card className="h-full overflow-hidden border border-white/10 bg-gradient-to-b from-white/5 to-transparent transition hover:border-primary/30">
                    <div className="relative h-48 w-full bg-muted">
                      {property.photo360 ? (
                        <img
                          src={property.photo360}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted-foreground">
                          No image
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="mb-2 font-semibold">{property.title}</h3>
                      <div className="mb-2 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>
                          {property.address.city}, {property.address.state}
                        </span>
                      </div>
                      <div className="mb-2 text-xl font-bold text-primary">
                        {property.price.toLocaleString()} {property.currency}
                        {property.pricePerMeter && (
                          <span className="ml-2 text-sm font-normal text-muted-foreground">
                            ({property.pricePerMeter.toFixed(2)} {property.currency}/m²)
                          </span>
                        )}
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        {property.specs.bedrooms && (
                          <span className="flex items-center gap-1">
                            <Bed className="h-4 w-4" />
                            {property.specs.bedrooms}
                          </span>
                        )}
                        {property.specs.bathrooms && (
                          <span className="flex items-center gap-1">
                            <Bath className="h-4 w-4" />
                            {property.specs.bathrooms}
                          </span>
                        )}
                        {property.area > 0 && (
                          <span className="flex items-center gap-1">
                            <Square className="h-4 w-4" />
                            {property.area} m²
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
