"use client"

import { useState, useMemo } from "react"
import { MapPin, Bed, Bath, Square, Search, Building2 } from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useProperties } from "@/components/providers/property-provider"
import { useAuth } from "@/components/providers/auth-provider"

type PropertyType = "all" | "residential" | "commercial" | "land"
type SortOption = "price-asc" | "price-desc" | "newest" | "oldest"

export default function MarketplacePage() {
  const { getPublicProperties, isHydrated } = useProperties()
  const { companies } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [propertyType, setPropertyType] = useState<PropertyType>("all")
  const [sortBy, setSortBy] = useState<SortOption>("newest")

  const publicProperties = useMemo(() => {
    if (!isHydrated) return []
    return getPublicProperties()
  }, [isHydrated, getPublicProperties])

  const filteredProperties = useMemo(() => {
    let filtered = [...publicProperties]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (property) =>
          property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.address.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.address.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Type filter
    if (propertyType !== "all") {
      filtered = filtered.filter((property) => property.propertyType === propertyType)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        default:
          return 0
      }
    })

    return filtered
  }, [publicProperties, searchQuery, propertyType, sortBy])

  const getCompanyName = (companyId: string) => {
    const company = companies.find((c) => c.id === companyId)
    return company?.name || "Unknown Company"
  }

  if (!isHydrated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-border/40 bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="mb-4 text-5xl font-bold">Property Marketplace</h1>
            <p className="text-xl text-muted-foreground">
              Browse all available properties from verified real estate companies
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-border/40 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search properties by name, location, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-4">
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">All Types</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="land">Land</option>
              </select>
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
        </div>
      </section>

      {/* Properties Grid */}
      <section className="container mx-auto px-4 py-12">
        {filteredProperties.length === 0 ? (
          <div className="py-12 text-center">
            <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg text-muted-foreground mb-2">
              {publicProperties.length === 0
                ? "No properties available in the marketplace yet."
                : "No properties found matching your criteria."}
            </p>
            {publicProperties.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Companies can publish their properties to make them visible here.
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="mb-6 text-sm text-muted-foreground">
              Showing {filteredProperties.length} of {publicProperties.length} properties
            </div>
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
                        {property.featured && (
                          <div className="absolute top-2 right-2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                            Featured
                          </div>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                          <Building2 className="h-3 w-3" />
                          <span>{getCompanyName(property.companyId)}</span>
                        </div>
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
          </>
        )}
      </section>
    </div>
  )
}
