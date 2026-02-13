"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { 
  CreditCard, Search, Filter, Calendar, TrendingUp, AlertCircle,
  CheckCircle, XCircle, Clock, Building2, Package, Eye
} from "lucide-react"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/providers/auth-provider"
import { useProperties } from "@/components/providers/property-provider"
import type { Subscription, SubscriptionPlan } from "@/lib/types/subscription"
import Link from "next/link"

type StatusFilter = "all" | "active" | "trial" | "cancelled" | "expired"
type PlanFilter = "all" | "starter" | "professional" | "enterprise"

export default function AdminSubscriptionsPage() {
  const router = useRouter()
  const { subscriptions, companies, currentUser, isHydrated, updateSubscription } = useAuth()
  const { properties } = useProperties()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all")
  const [planFilter, setPlanFilter] = useState<PlanFilter>("all")

  // Helper functions (defined before useMemo hooks)
  const getDaysUntilExpiration = (endDate: string) => {
    const end = new Date(endDate)
    const now = new Date()
    const diffTime = end.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const isExpired = (endDate: string) => {
    return getDaysUntilExpiration(endDate) < 0
  }

  const isExpiringSoon = (endDate: string) => {
    return getDaysUntilExpiration(endDate) <= 7 && getDaysUntilExpiration(endDate) > 0
  }

  // Filter subscriptions (must be called before any conditional returns)
  const filteredSubscriptions = useMemo(() => {
    if (!subscriptions || !Array.isArray(subscriptions)) {
      return []
    }
    let filtered = [...subscriptions]

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((sub) => {
        if (statusFilter === "expired") {
          return isExpired(sub.currentPeriodEnd)
        }
        return sub.status === statusFilter
      })
    }

    // Plan filter
    if (planFilter !== "all") {
      filtered = filtered.filter((sub) => sub.plan === planFilter)
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((sub) => {
        const companyInfo = getCompanyInfo(sub.companyId)
        return (
          companyInfo.name.toLowerCase().includes(query) ||
          sub.plan.toLowerCase().includes(query) ||
          sub.status.toLowerCase().includes(query)
        )
      })
    }

    return filtered.sort((a, b) => {
      // Sort by expiration date (soonest first)
      return new Date(a.currentPeriodEnd).getTime() - new Date(b.currentPeriodEnd).getTime()
    })
  }, [subscriptions, statusFilter, planFilter, searchQuery, companies, properties])

  // Statistics (must be called before any conditional returns)
  const stats = useMemo(() => {
    if (!subscriptions || !Array.isArray(subscriptions)) {
      return { active: 0, expiringSoon: 0, expired: 0, totalRevenue: 0 }
    }
    const active = subscriptions.filter((s) => s.status === "active" && !isExpired(s.currentPeriodEnd)).length
    const expiringSoon = subscriptions.filter((s) => isExpiringSoon(s.currentPeriodEnd)).length
    const expired = subscriptions.filter((s) => isExpired(s.currentPeriodEnd)).length
    const totalRevenue = subscriptions
      .filter((s) => s.status === "active" && !isExpired(s.currentPeriodEnd))
      .reduce((sum, s) => {
        const prices: Record<SubscriptionPlan, number> = {
          starter: 29,
          professional: 99,
          enterprise: 299,
        }
        return sum + (prices[s.plan] || 0)
      }, 0)

    return { active, expiringSoon, expired, totalRevenue }
  }, [subscriptions])

  // Now safe to do conditional returns after all hooks
  if (!isHydrated) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!currentUser?.role || currentUser.role !== "admin") {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 py-20 text-center">
        <p className="text-lg text-muted-foreground">Access denied. Admin access required.</p>
        <ShinyButton onClick={() => router.push("/signin")}>Sign In</ShinyButton>
      </div>
    )
  }

  // Get company name and property count
  const getCompanyInfo = (companyId: string) => {
    const company = companies.find((c) => c.id === companyId)
    const companyProperties = properties.filter((p) => p.companyId === companyId)
    return {
      name: company?.name || "Unknown Company",
      slug: company?.slug,
      propertyCount: companyProperties.length,
    }
  }

  const getStatusIcon = (subscription: Subscription) => {
    if (isExpired(subscription.currentPeriodEnd)) {
      return <XCircle className="h-4 w-4 text-destructive" />
    }
    if (isExpiringSoon(subscription.currentPeriodEnd)) {
      return <AlertCircle className="h-4 w-4 text-yellow-500" />
    }
    if (subscription.status === "active") {
      return <CheckCircle className="h-4 w-4 text-primary" />
    }
    if (subscription.status === "trial") {
      return <Clock className="h-4 w-4 text-blue-500" />
    }
    return <XCircle className="h-4 w-4 text-muted-foreground" />
  }

  const getStatusBadgeColor = (subscription: Subscription) => {
    if (isExpired(subscription.currentPeriodEnd)) {
      return "bg-destructive/20 text-destructive"
    }
    if (isExpiringSoon(subscription.currentPeriodEnd)) {
      return "bg-yellow-500/20 text-yellow-500"
    }
    if (subscription.status === "active") {
      return "bg-primary/20 text-primary"
    }
    if (subscription.status === "trial") {
      return "bg-blue-500/20 text-blue-400"
    }
    return "bg-muted text-muted-foreground"
  }

  const getPlanPrice = (plan: SubscriptionPlan) => {
    const prices: Record<SubscriptionPlan, number> = {
      starter: 29,
      professional: 99,
      enterprise: 299,
    }
    return prices[plan] || 0
  }

  const handleUpdateStatus = (subscriptionId: string, newStatus: Subscription["status"]) => {
    updateSubscription(subscriptionId, { status: newStatus })
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Subscription Management</h1>
        <p className="mt-2 text-muted-foreground">Manage all company subscriptions and billing</p>
      </div>

      {/* Statistics Cards */}
      <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Active Subscriptions</p>
                <p className="text-3xl font-bold text-foreground">{stats.active}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Expiring Soon</p>
                <p className="text-3xl font-bold text-foreground">{stats.expiringSoon}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Expired</p>
                <p className="text-3xl font-bold text-foreground">{stats.expired}</p>
              </div>
              <XCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Monthly Revenue</p>
                <p className="text-3xl font-bold text-foreground">${stats.totalRevenue.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6 border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by company name, plan, or status..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="trial">Trial</option>
                <option value="cancelled">Cancelled</option>
                <option value="expired">Expired</option>
              </select>
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value as PlanFilter)}
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">All Plans</option>
                <option value="starter">Starter</option>
                <option value="professional">Professional</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subscriptions Table */}
      <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Subscriptions ({filteredSubscriptions.length})
          </CardTitle>
          <CardDescription>
            Showing {filteredSubscriptions.length} of {subscriptions?.length || 0} total subscriptions
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border/40 bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Company</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Plan</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Period</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Expires</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Usage</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Price</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubscriptions.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">
                      No subscriptions found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredSubscriptions.map((subscription) => {
                    const companyInfo = getCompanyInfo(subscription.companyId)
                    const daysUntilExpiration = getDaysUntilExpiration(subscription.currentPeriodEnd)
                    const usagePercent =
                      subscription.propertiesLimit === Infinity
                        ? 0
                        : (subscription.propertiesUsed / subscription.propertiesLimit) * 100

                    return (
                      <tr
                        key={subscription.id}
                        className="border-b border-border/20 transition hover:bg-muted/20"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{companyInfo.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {companyInfo.propertyCount} properties
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary capitalize">
                            {subscription.plan}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(subscription)}
                            <span
                              className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusBadgeColor(
                                subscription
                              )}`}
                            >
                              {isExpired(subscription.currentPeriodEnd)
                                ? "Expired"
                                : isExpiringSoon(subscription.currentPeriodEnd)
                                  ? "Expiring Soon"
                                  : subscription.status}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <div>
                              <div>{new Date(subscription.currentPeriodStart).toLocaleDateString()}</div>
                              <div className="text-xs">to</div>
                              <div>{new Date(subscription.currentPeriodEnd).toLocaleDateString()}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm">
                            {isExpired(subscription.currentPeriodEnd) ? (
                              <span className="text-destructive">Expired</span>
                            ) : daysUntilExpiration <= 7 ? (
                              <span className="text-yellow-500 font-semibold">
                                {daysUntilExpiration} day{daysUntilExpiration !== 1 ? "s" : ""} left
                              </span>
                            ) : (
                              <span className="text-muted-foreground">
                                {daysUntilExpiration} day{daysUntilExpiration !== 1 ? "s" : ""} left
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm">
                            <div className="mb-1 flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">Properties</span>
                              <span>
                                {subscription.propertiesUsed} /{" "}
                                {subscription.propertiesLimit === Infinity ? "∞" : subscription.propertiesLimit}
                              </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                              <div
                                className={`h-full ${
                                  usagePercent > 90 ? "bg-destructive" : usagePercent > 70 ? "bg-yellow-500" : "bg-primary"
                                }`}
                                style={{ width: `${Math.min(usagePercent, 100)}%` }}
                              />
                            </div>
                            <div className="mt-1 text-xs text-muted-foreground">
                              Tours: {subscription.toursUsed} /{" "}
                              {subscription.toursLimit === Infinity ? "∞" : subscription.toursLimit}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm font-semibold">${getPlanPrice(subscription.plan)}/mo</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            {companyInfo.slug && (
                              <Link
                                href={`/company/${companyInfo.slug}`}
                                target="_blank"
                                className="rounded-md bg-blue-500/20 p-1.5 text-blue-400 transition hover:bg-blue-500/30"
                                title="View Company Portfolio"
                              >
                                <Eye className="h-4 w-4" />
                              </Link>
                            )}
                            <select
                              value={subscription.status}
                              onChange={(e) =>
                                handleUpdateStatus(subscription.id, e.target.value as Subscription["status"])
                              }
                              className="rounded-md border border-input bg-background px-2 py-1 text-xs"
                            >
                              <option value="active">Active</option>
                              <option value="trial">Trial</option>
                              <option value="cancelled">Cancelled</option>
                              <option value="expired">Expired</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
