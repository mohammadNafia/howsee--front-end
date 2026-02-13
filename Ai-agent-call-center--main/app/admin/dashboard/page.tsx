"use client"

import { Building2, Package, Eye, DollarSign, Users, Activity, CreditCard } from "lucide-react"
import { ShineBorder } from "@/components/ui/shine-border"
import { ShinyButton } from "@/components/ui/shiny-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/providers/auth-provider"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"

// Mock data
const mockMetrics = {
  totalCompanies: 42,
  totalProperties: 1280,
  totalTours: 3420,
  mrr: 125000,
  activeSubscriptions: 38,
  systemHealth: "healthy",
}

const mockRevenue = [
  { month: "Jan", revenue: 95000 },
  { month: "Feb", revenue: 105000 },
  { month: "Mar", revenue: 112000 },
  { month: "Apr", revenue: 118000 },
  { month: "May", revenue: 125000 },
]

const mockCompanies = [
  { id: "1", name: "Demo Realty", plan: "professional", status: "active", properties: 12 },
  { id: "2", name: "Luxury Estates", plan: "enterprise", status: "active", properties: 45 },
  { id: "3", name: "Urban Properties", plan: "starter", status: "active", properties: 8 },
]

export default function AdminDashboardPage() {
  const router = useRouter()
  const { currentUser, isHydrated } = useAuth()

  // Wait for auth to hydrate before checking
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
        <p className="text-lg text-muted-foreground">
          {currentUser?.role
            ? `Access denied. Your account role is "${currentUser.role}". Admin access required.`
            : "Please sign in to access the admin dashboard."}
        </p>
        <div className="flex flex-col gap-3">
          <ShinyButton onClick={() => router.push("/signin")}>
            {currentUser?.role ? "Switch Account" : "Sign In"}
          </ShinyButton>
          {currentUser?.role && (
            <p className="text-sm text-muted-foreground">
              Try signing in with: <span className="text-primary">admin@howsee.com</span>
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-20">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Platform overview and management</p>
      </div>

      {/* Overview Metrics */}
      <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl lg:col-span-2"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Total Companies</p>
              <p className="text-3xl font-bold text-foreground">{mockMetrics.totalCompanies}</p>
            </div>
            <Building2 className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>

        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Properties</p>
              <p className="text-3xl font-bold text-foreground">{mockMetrics.totalProperties.toLocaleString()}</p>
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
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Tours</p>
              <p className="text-3xl font-bold text-foreground">{mockMetrics.totalTours.toLocaleString()}</p>
            </div>
            <Eye className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>

        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl lg:col-span-2"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Monthly Recurring Revenue</p>
              <p className="text-3xl font-bold text-foreground">${mockMetrics.mrr.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>

        <ShineBorder
          borderColor="rgba(255,255,255,0.2)"
          className="rounded-2xl"
          innerClassName="rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Active Subs</p>
              <p className="text-3xl font-bold text-foreground">{mockMetrics.activeSubscriptions}</p>
            </div>
            <Users className="h-8 w-8 text-primary" />
          </div>
        </ShineBorder>
      </div>

      {/* Revenue Chart */}
      <div className="mb-8">
        <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
          <CardHeader>
            <CardTitle>Revenue Analytics</CardTitle>
            <CardDescription>Monthly recurring revenue over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="month" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "12px",
                  }}
                />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="mb-4 text-2xl font-bold">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Link href="/admin/dashboard/users">
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent transition hover:border-primary/30 cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Users className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">User Management</h3>
                    <p className="text-sm text-muted-foreground">Manage all users, companies, and admins</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/dashboard/subscriptions">
            <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent transition hover:border-primary/30 cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <DollarSign className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">Subscriptions</h3>
                    <p className="text-sm text-muted-foreground">View subscription details and expiration dates</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      {/* Company Management */}
      <div className="mb-8">
        <h2 className="mb-4 text-2xl font-bold">Company Management</h2>
        <div className="space-y-4">
          {mockCompanies.map((company) => (
            <Card
              key={company.id}
              className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{company.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {company.plan.charAt(0).toUpperCase() + company.plan.slice(1)} Plan • {company.properties} properties
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        company.status === "active"
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {company.status}
                    </span>
                    <button className="text-sm text-muted-foreground hover:text-foreground">View</button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* System Health */}
      <Card className="border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            System Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div
              className={`h-3 w-3 rounded-full ${
                mockMetrics.systemHealth === "healthy" ? "bg-primary" : "bg-destructive"
              }`}
            />
            <span className="capitalize">{mockMetrics.systemHealth}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
