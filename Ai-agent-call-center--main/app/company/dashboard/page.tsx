"use client"

import { useState, useMemo } from "react"
import { Plus, Upload, Eye, Users, TrendingUp, Package, Settings, Edit, Trash2, EyeOff, Globe, Calendar } from "lucide-react"
import { motion } from "framer-motion"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShineBorder } from "@/components/ui/shine-border"
import { useAuth } from "@/components/providers/auth-provider"
import { useProperties } from "@/components/providers/property-provider"
import { useRouter } from "next/navigation"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts"

// Mock data
const mockMetrics = {
  totalProperties: 12,
  activeTours: 8,
  totalViews: 3420,
  leadsGenerated: 45,
}

const mockAnalytics = {
  propertyViews: [
    { date: "Jan", views: 420 },
    { date: "Feb", views: 580 },
    { date: "Mar", views: 720 },
    { date: "Apr", views: 890 },
    { date: "May", views: 810 },
  ],
  leads: [
    { date: "Jan", count: 8 },
    { date: "Feb", count: 12 },
    { date: "Mar", count: 15 },
    { date: "Apr", count: 18 },
    { date: "May", count: 10 },
  ],
}


const mockSubscription = {
  plan: "professional",
  propertiesUsed: 12,
  propertiesLimit: 50,
  toursUsed: 8,
  toursLimit: 100,
  status: "active",
}

export default function CompanyDashboardPage() {
  const router = useRouter()
  const { currentUser, currentCompany, isHydrated } = useAuth()
  const { properties, getPropertiesByCompany, updateProperty, deleteProperty, isHydrated: propertiesHydrated } = useProperties()
  
  const companyProperties = useMemo(() => {
    if (!currentCompany) return []
    return getPropertiesByCompany(currentCompany.id)
  }, [currentCompany, properties, getPropertiesByCompany])

  const handleTogglePublish = (propertyId: string, currentStatus: string) => {
    const newStatus = currentStatus === "published" ? "hidden" : "published"
    updateProperty(propertyId, { status: newStatus })
  }

  const handleDelete = (propertyId: string) => {
    if (confirm("Are you sure you want to delete this property?")) {
      deleteProperty(propertyId)
    }
  }

  // Wait for auth to hydrate before checking
  if (!isHydrated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!currentUser || currentUser.role !== "company") {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">
          {!currentUser 
            ? "Please sign in to access your dashboard." 
            : `Access denied. Your account role is "${currentUser.role}". Company access required.`}
        </p>
        <div className="flex flex-col gap-3">
          <ShinyButton onClick={() => router.push("/signin")}>
            {!currentUser ? "Sign In" : "Switch Account"}
          </ShinyButton>
          {currentUser && (
            <p className="text-sm text-muted-foreground">
              Try signing in with: <span className="text-primary">company@howsee.com</span>
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Company Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Welcome back, {currentCompany?.name || currentUser.displayName}
        </p>
      </div>

      {/* Overview Metrics */}
      <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Properties</p>
              <p className="text-3xl font-bold text-foreground">{companyProperties.length}</p>
            </div>
            <Package className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>

        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Active Tours</p>
              <p className="text-3xl font-bold text-foreground">{mockMetrics.activeTours}</p>
            </div>
            <Eye className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>

        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Total Views</p>
              <p className="text-3xl font-bold text-foreground">{mockMetrics.totalViews.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>

        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Leads</p>
              <p className="text-3xl font-bold text-foreground">{mockMetrics.leadsGenerated}</p>
            </div>
            <Users className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>
      </div>

      {/* Property Management */}
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Properties</h2>
          <ShinyButton onClick={() => router.push("/company/dashboard/properties/new")}>
            <Plus className="mr-2 h-4 w-4" />
            Add Property
          </ShinyButton>
        </div>
        {companyProperties.length === 0 ? (
          <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">No properties yet. Add your first property to get started.</p>
              <ShinyButton onClick={() => router.push("/company/dashboard/properties/new")}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Property
              </ShinyButton>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {companyProperties.map((property) => (
              <Card
                key={property.id}
                className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent hover:border-primary/30 transition-colors"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{property.title}</CardTitle>
                      <CardDescription className="mt-1">
                        <span className="capitalize">{property.status}</span>
                        {property.publishOption === "public_marketplace" && (
                          <span className="ml-2 text-primary">• Public</span>
                        )}
                        {property.publishOption === "company_account" && (
                          <span className="ml-2 text-primary">• Company</span>
                        )}
                        {property.publishOption === "private" && (
                          <span className="ml-2 text-muted-foreground">• Private</span>
                        )}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    {property.address.city}, {property.address.state}
                  </div>
                  {property.publishedAt && (
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      Published: {new Date(property.publishedAt).toLocaleDateString()}
                    </div>
                  )}
                  {property.tourUrl && (
                    <div className="text-xs text-primary break-all">
                      <Globe className="h-3 w-3 inline mr-1" />
                      {property.tourUrl}
                    </div>
                  )}
                  <div className="flex gap-2 pt-2 border-t border-white/10">
                    <button
                      onClick={() => router.push(`/company/dashboard/properties/${property.id}/edit`)}
                      className="flex-1 px-3 py-2 text-sm border border-white/10 rounded hover:border-primary/50 hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
                    >
                      <Edit className="h-4 w-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleTogglePublish(property.id, property.status)}
                      className="flex-1 px-3 py-2 text-sm border border-white/10 rounded hover:border-primary/50 hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
                    >
                      {property.status === "published" ? (
                        <>
                          <EyeOff className="h-4 w-4" />
                          Hide
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4" />
                          Publish
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(property.id)}
                      className="px-3 py-2 text-sm border border-destructive/30 rounded hover:border-destructive hover:bg-destructive/10 transition-colors text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Analytics */}
      <div className="mb-8 grid gap-8 lg:grid-cols-2">
        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardHeader>
            <CardTitle>Property Views</CardTitle>
            <CardDescription>Views over the last 5 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockAnalytics.propertyViews}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="date" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                  }}
                />
                <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardHeader>
            <CardTitle>Leads Generated</CardTitle>
            <CardDescription>Leads over the last 5 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockAnalytics.leads}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="date" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Subscription Panel */}
      <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Subscription</CardTitle>
              <CardDescription>
                {mockSubscription.plan.charAt(0).toUpperCase() + mockSubscription.plan.slice(1)} Plan
              </CardDescription>
            </div>
            <ShinyButton onClick={() => router.push("/pricing")}>Upgrade</ShinyButton>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Properties</span>
              <span>
                {mockSubscription.propertiesUsed} / {mockSubscription.propertiesLimit === Infinity ? "∞" : mockSubscription.propertiesLimit}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all"
                style={{
                  width: `${(mockSubscription.propertiesUsed / mockSubscription.propertiesLimit) * 100}%`,
                }}
              />
            </div>
          </div>
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Tours</span>
              <span>
                {mockSubscription.toursUsed} / {mockSubscription.toursLimit === Infinity ? "∞" : mockSubscription.toursLimit}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all"
                style={{
                  width: `${(mockSubscription.toursUsed / mockSubscription.toursLimit) * 100}%`,
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
