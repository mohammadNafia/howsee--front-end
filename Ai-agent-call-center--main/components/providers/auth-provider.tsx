"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import type { User, UserRole } from "@/lib/types/user"
import type { Company } from "@/lib/types/company"
import type { Subscription, SubscriptionPlan } from "@/lib/types/subscription"

type AuthResult = { success: true } | { success: false; error: string }

type AuthContextValue = {
  users: User[]
  companies: Company[]
  subscriptions: Subscription[]
  currentUser: User | null
  currentCompany: Company | null
  isHydrated: boolean
  signIn: (email: string, password: string) => Promise<AuthResult>
  signUp: (payload: { email: string; password: string; displayName?: string; role?: UserRole }) => Promise<AuthResult>
  signOut: () => void
  createCompany: (companyData: Omit<Company, "id" | "createdAt" | "updatedAt" | "subscriptionId">) => Company | null
  updateCompany: (companyId: string, updates: Partial<Company>) => void
  subscribeCompany: (companyId: string, plan: SubscriptionPlan) => Subscription | null
  updateSubscription: (subscriptionId: string, updates: Partial<Subscription>) => void
  updateUser: (userId: string, updates: Partial<User>) => void
  deleteUser: (userId: string) => void
  createUser: (userData: Omit<User, "id" | "createdAt">) => User | null
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)
const USERS_KEY = "howsee-users"
const COMPANIES_KEY = "howsee-companies"
const SUBSCRIPTIONS_KEY = "howsee-subscriptions"
const SESSION_KEY = "howsee-session-email"

const nowIso = () => new Date().toISOString()

const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

const normalizeUser = (raw: Partial<User>): User => {
  const email = raw.email ?? "user@howsee.com"
  return {
    id: raw.id ?? generateId(),
    email,
    displayName: raw.displayName ?? email.split("@")[0],
    role: raw.role ?? "user",
    companyId: raw.companyId,
    createdAt: raw.createdAt ?? nowIso(),
  }
}

const normalizeCompany = (raw: Partial<Company>): Company => {
  return {
    id: raw.id ?? generateId(),
    slug: raw.slug ?? raw.name?.toLowerCase().replace(/\s+/g, "-") ?? "company",
    name: raw.name ?? "Company",
    logo: raw.logo,
    description: raw.description ?? "",
    website: raw.website,
    phone: raw.phone,
    email: raw.email ?? "",
    address: raw.address,
    socialLinks: raw.socialLinks,
    subscriptionId: raw.subscriptionId ?? "",
    createdAt: raw.createdAt ?? nowIso(),
    updatedAt: raw.updatedAt ?? nowIso(),
  }
}

const createSubscription = (
  companyId: string,
  plan: SubscriptionPlan
): Subscription => {
  const now = new Date()
  const endDate = new Date(now)
  
  // Set period end based on plan
  if (plan === "starter" || plan === "professional") {
    endDate.setMonth(endDate.getMonth() + 1) // Monthly
  } else {
    endDate.setFullYear(endDate.getFullYear() + 1) // Enterprise yearly
  }

  const limits = {
    starter: { properties: 10, tours: 20 },
    professional: { properties: 50, tours: 100 },
    enterprise: { properties: Infinity, tours: Infinity },
  }

  return {
    id: generateId(),
    companyId,
    plan,
    status: "trial",
    currentPeriodStart: now.toISOString(),
    currentPeriodEnd: endDate.toISOString(),
    cancelAtPeriodEnd: false,
    propertiesUsed: 0,
    toursUsed: 0,
    propertiesLimit: limits[plan].properties,
    toursLimit: limits[plan].tours,
  }
}

// Seed data
const seedAdmin: User = normalizeUser({
  id: "admin-1",
  email: "admin@howsee.com",
  displayName: "Admin User",
  role: "admin",
  createdAt: nowIso(),
})

const seedCompanyUser: User = normalizeUser({
  id: "company-user-1",
  email: "company@howsee.com",
  displayName: "Company User",
  role: "company",
  companyId: "company-1",
  createdAt: nowIso(),
})

// Additional mock companies
const seedCompany2User: User = normalizeUser({
  id: "company-user-2",
  email: "luxury@howsee.com",
  displayName: "Luxury Homes Agent",
  role: "company",
  companyId: "company-2",
  createdAt: nowIso(),
})

const seedCompany3User: User = normalizeUser({
  id: "company-user-3",
  email: "coastal@howsee.com",
  displayName: "Coastal Properties Agent",
  role: "company",
  companyId: "company-3",
  createdAt: nowIso(),
})

const seedCompany4User: User = normalizeUser({
  id: "company-user-4",
  email: "urban@howsee.com",
  displayName: "Urban Living Agent",
  role: "company",
  companyId: "company-4",
  createdAt: nowIso(),
})

// Additional mock users for testing
const mockUser1: User = normalizeUser({
  id: "mock-user-1",
  email: "john.doe@example.com",
  displayName: "John Doe",
  role: "user",
  createdAt: nowIso(),
})

const mockUser2: User = normalizeUser({
  id: "mock-user-2",
  email: "sarah.smith@example.com",
  displayName: "Sarah Smith",
  role: "user",
  createdAt: nowIso(),
})

const mockUser3: User = normalizeUser({
  id: "mock-user-3",
  email: "michael.brown@example.com",
  displayName: "Michael Brown",
  role: "user",
  createdAt: nowIso(),
})

const mockUser4: User = normalizeUser({
  id: "mock-user-4",
  email: "emily.johnson@example.com",
  displayName: "Emily Johnson",
  role: "user",
  createdAt: nowIso(),
})

const mockUser5: User = normalizeUser({
  id: "mock-user-5",
  email: "david.wilson@example.com",
  displayName: "David Wilson",
  role: "user",
  createdAt: nowIso(),
})

const mockAdmin2: User = normalizeUser({
  id: "admin-2",
  email: "admin2@howsee.com",
  displayName: "Admin User 2",
  role: "admin",
  createdAt: nowIso(),
})

const mockCompanyUser5: User = normalizeUser({
  id: "company-user-5",
  email: "construction@howsee.com",
  displayName: "Construction Company Agent",
  role: "company",
  companyId: "company-1",
  createdAt: nowIso(),
})

const mockCompanyUser6: User = normalizeUser({
  id: "company-user-6",
  email: "developer@howsee.com",
  displayName: "Real Estate Developer",
  role: "company",
  companyId: "company-2",
  createdAt: nowIso(),
})

const seedCompany: Company = normalizeCompany({
  id: "company-1",
  slug: "demo-realty",
  name: "Demo Realty",
  description: "وكالة عقارية رائدة متخصصة في العقارات الفاخرة وخدمة استثنائية",
  email: "info@demorealty.iq",
  phone: "+96478000000001",
  website: "https://demorealty.iq",
  address: {
    street: "شارع الكرادة الداخلية",
    city: "بغداد",
    state: "بغداد",
    zip: "10001",
    country: "العراق",
  },
  socialLinks: {
    facebook: "https://facebook.com/demorealty",
    instagram: "https://instagram.com/demorealty",
    linkedin: "https://linkedin.com/company/demorealty",
  },
  subscriptionId: "sub-1",
})

const seedCompany2: Company = normalizeCompany({
  id: "company-2",
  slug: "luxury-homes-group",
  name: "Luxury Homes Group",
  description: "خدمات عقارية متميزة للعملاء المميزين. متخصصون في العقارات السكنية عالية الجودة",
  email: "contact@luxuryhomes.iq",
  phone: "+96478000000002",
  website: "https://luxuryhomes.iq",
  address: {
    street: "منطقة المنصور",
    city: "بغداد",
    state: "بغداد",
    zip: "10003",
    country: "العراق",
  },
  socialLinks: {
    facebook: "https://facebook.com/luxuryhomes",
    instagram: "https://instagram.com/luxuryhomes",
    linkedin: "https://linkedin.com/company/luxuryhomes",
  },
  subscriptionId: "sub-2",
})

const seedCompany3: Company = normalizeCompany({
  id: "company-3",
  slug: "coastal-properties",
  name: "Coastal Properties",
  description: "شريكك الموثوق للعقارات المطلة على الشاطئ والمياه. اختبر الحياة الساحلية بأفضل ما يمكن",
  email: "info@coastalproperties.iq",
  phone: "+96478000000003",
  website: "https://coastalproperties.iq",
  address: {
    street: "شارع الكورنيش",
    city: "البصرة",
    state: "البصرة",
    zip: "61001",
    country: "العراق",
  },
  socialLinks: {
    facebook: "https://facebook.com/coastalproperties",
    instagram: "https://instagram.com/coastalproperties",
  },
  subscriptionId: "sub-3",
})

const seedCompany4: Company = normalizeCompany({
  id: "company-4",
  slug: "urban-living-realty",
  name: "Urban Living Realty",
  description: "عقارات حضرية حديثة في قلب المدينة. ابحث عن منزلك المثالي في وسط المدينة أو عقار استثماري",
  email: "hello@urbanliving.iq",
  phone: "+96478000000004",
  website: "https://urbanliving.iq",
  address: {
    street: "شارع السعدون",
    city: "بغداد",
    state: "بغداد",
    zip: "10005",
    country: "العراق",
  },
  socialLinks: {
    facebook: "https://facebook.com/urbanliving",
    linkedin: "https://linkedin.com/company/urbanliving",
  },
  subscriptionId: "sub-4",
})

const seedSubscription = createSubscription("company-1", "professional")
seedSubscription.status = "active"
seedSubscription.id = "sub-1"

const seedSubscription2 = createSubscription("company-2", "professional")
seedSubscription2.status = "active"
seedSubscription2.id = "sub-2"

const seedSubscription3 = createSubscription("company-3", "professional")
seedSubscription3.status = "active"
seedSubscription3.id = "sub-3"

const seedSubscription4 = createSubscription("company-4", "professional")
seedSubscription4.status = "active"
seedSubscription4.id = "sub-4"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([])
  const [companies, setCompanies] = useState<Company[]>([])
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [sessionEmail, setSessionEmail] = useState<string | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // Initialize from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return

    // Load users
    const storedUsers = window.localStorage.getItem(USERS_KEY)
    if (storedUsers) {
      try {
        const parsed: unknown = JSON.parse(storedUsers)
        const normalized = Array.isArray(parsed)
          ? (parsed as Partial<User>[]).map((user) => normalizeUser(user))
          : [seedAdmin, seedCompanyUser]
        // Ensure seed users exist
        const seedUsers = [
          seedAdmin, 
          seedCompanyUser, 
          seedCompany2User, 
          seedCompany3User, 
          seedCompany4User,
          mockUser1,
          mockUser2,
          mockUser3,
          mockUser4,
          mockUser5,
          mockAdmin2,
          mockCompanyUser5,
          mockCompanyUser6,
        ]
        const finalUsers = [...normalized]
        seedUsers.forEach(seedUser => {
          if (!finalUsers.some(u => u.email === seedUser.email)) {
            finalUsers.push(seedUser)
          }
        })
        setUsers(finalUsers.length ? finalUsers : seedUsers)
      } catch {
        setUsers([
          seedAdmin, 
          seedCompanyUser, 
          seedCompany2User, 
          seedCompany3User, 
          seedCompany4User,
          mockUser1,
          mockUser2,
          mockUser3,
          mockUser4,
          mockUser5,
          mockAdmin2,
          mockCompanyUser5,
          mockCompanyUser6,
        ])
      }
    } else {
      setUsers([
        seedAdmin, 
        seedCompanyUser, 
        seedCompany2User, 
        seedCompany3User, 
        seedCompany4User,
        mockUser1,
        mockUser2,
        mockUser3,
        mockUser4,
        mockUser5,
        mockAdmin2,
        mockCompanyUser5,
        mockCompanyUser6,
      ])
    }

    // Load companies
    const storedCompanies = window.localStorage.getItem(COMPANIES_KEY)
    if (storedCompanies) {
      try {
        const parsed: unknown = JSON.parse(storedCompanies)
        const normalized = Array.isArray(parsed)
          ? (parsed as Partial<Company>[]).map((company) => normalizeCompany(company))
          : [seedCompany, seedCompany2, seedCompany3, seedCompany4]
        const seedCompanies = [seedCompany, seedCompany2, seedCompany3, seedCompany4]
        const finalCompanies = [...normalized]
        seedCompanies.forEach(seedComp => {
          if (!finalCompanies.some(c => c.id === seedComp.id)) {
            finalCompanies.push(seedComp)
          }
        })
        setCompanies(finalCompanies.length ? finalCompanies : seedCompanies)
      } catch {
        setCompanies([seedCompany, seedCompany2, seedCompany3, seedCompany4])
      }
    } else {
      setCompanies([seedCompany, seedCompany2, seedCompany3, seedCompany4])
    }

    // Load subscriptions
    const storedSubscriptions = window.localStorage.getItem(SUBSCRIPTIONS_KEY)
    if (storedSubscriptions) {
      try {
        const parsed: unknown = JSON.parse(storedSubscriptions)
        const seedSubs = [seedSubscription, seedSubscription2, seedSubscription3, seedSubscription4]
        const normalized = Array.isArray(parsed) ? (parsed as Subscription[]) : seedSubs
        const finalSubs = [...normalized]
        seedSubs.forEach(seedSub => {
          if (!finalSubs.some(s => s.id === seedSub.id)) {
            finalSubs.push(seedSub)
          }
        })
        setSubscriptions(finalSubs.length ? finalSubs : seedSubs)
      } catch {
        setSubscriptions([seedSubscription, seedSubscription2, seedSubscription3, seedSubscription4])
      }
    } else {
      setSubscriptions([seedSubscription, seedSubscription2, seedSubscription3, seedSubscription4])
    }

    // Load session
    const storedSession = window.sessionStorage.getItem(SESSION_KEY)
    setSessionEmail(storedSession)
    setIsHydrated(true)
  }, [])

  // Persist to localStorage
  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users, isHydrated])

  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return
    window.localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies))
  }, [companies, isHydrated])

  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return
    window.localStorage.setItem(SUBSCRIPTIONS_KEY, JSON.stringify(subscriptions))
  }, [subscriptions, isHydrated])

  const currentUser = useMemo(
    () => users.find((user) => user.email === sessionEmail) ?? null,
    [users, sessionEmail]
  )

  const currentCompany = useMemo(() => {
    if (!currentUser?.companyId) return null
    return companies.find((company) => company.id === currentUser.companyId) ?? null
  }, [currentUser, companies])

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      // For MVP, accept any password (will be replaced with real auth)
      const matched = users.find((user) => user.email.toLowerCase() === email.toLowerCase())
      if (!matched) {
        return { success: false, error: "Invalid credentials" }
      }
      setSessionEmail(matched.email)
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(SESSION_KEY, matched.email)
      }
      return { success: true }
    },
    [users]
  )

  const signUp = useCallback(
    async ({
      email,
      password,
      displayName,
      role = "user",
    }: {
      email: string
      password: string
      displayName?: string
      role?: UserRole
    }): Promise<AuthResult> => {
      const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase())
      if (exists) {
        return { success: false, error: "Account already exists" }
      }
      const newUser = normalizeUser({
        email,
        displayName: displayName || email.split("@")[0],
        role,
      })
      setUsers((prev) => [...prev, newUser])
      setSessionEmail(email)
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(SESSION_KEY, email)
      }
      return { success: true }
    },
    [users]
  )

  const signOut = useCallback(() => {
    setSessionEmail(null)
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(SESSION_KEY)
    }
  }, [])

  const createCompany = useCallback(
    (companyData: Omit<Company, "id" | "createdAt" | "updatedAt" | "subscriptionId">): Company | null => {
      if (!currentUser || currentUser.role !== "admin") return null

      const newCompany = normalizeCompany({
        ...companyData,
        subscriptionId: "", // Will be set when subscription is created
      })
      setCompanies((prev) => [...prev, newCompany])
      return newCompany
    },
    [currentUser]
  )

  const updateCompany = useCallback(
    (companyId: string, updates: Partial<Company>) => {
      if (!currentUser) return
      // Only admin or company owner can update
      if (currentUser.role !== "admin" && currentUser.companyId !== companyId) return

      setCompanies((prev) =>
        prev.map((company) =>
          company.id === companyId
            ? { ...company, ...updates, updatedAt: nowIso() }
            : company
        )
      )
    },
    [currentUser]
  )

  const subscribeCompany = useCallback(
    (companyId: string, plan: SubscriptionPlan): Subscription | null => {
      if (!currentUser || currentUser.role !== "admin") return null

      const newSubscription = createSubscription(companyId, plan)
      newSubscription.status = "active"
      setSubscriptions((prev) => [...prev, newSubscription])

      // Update company with subscription ID
      setCompanies((prev) =>
        prev.map((company) =>
          company.id === companyId ? { ...company, subscriptionId: newSubscription.id } : company
        )
      )

      return newSubscription
    },
    [currentUser]
  )

  const updateSubscription = useCallback(
    (subscriptionId: string, updates: Partial<Subscription>) => {
      if (!currentUser || currentUser.role !== "admin") return
      setSubscriptions((prev) =>
        prev.map((sub) => (sub.id === subscriptionId ? { ...sub, ...updates } : sub))
      )
    },
    [currentUser]
  )

  const updateUser = useCallback(
    (userId: string, updates: Partial<User>) => {
      if (!currentUser || currentUser.role !== "admin") return
      setUsers((prev) =>
        prev.map((user) => (user.id === userId ? { ...user, ...updates } : user))
      )
    },
    [currentUser]
  )

  const deleteUser = useCallback(
    (userId: string) => {
      if (!currentUser || currentUser.role !== "admin") return
      if (userId === currentUser.id) {
        alert("You cannot delete your own account")
        return
      }
      setUsers((prev) => prev.filter((user) => user.id !== userId))
    },
    [currentUser]
  )

  const createUser = useCallback(
    (userData: Omit<User, "id" | "createdAt">): User | null => {
      if (!currentUser || currentUser.role !== "admin") return null

      const newUser = normalizeUser({
        ...userData,
        createdAt: nowIso(),
      })

      setUsers((prev) => [...prev, newUser])
      return newUser
    },
    [currentUser]
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      users,
      companies,
      subscriptions,
      currentUser,
      currentCompany,
      isHydrated,
      signIn,
      signUp,
      signOut,
      createCompany,
      updateCompany,
      subscribeCompany,
      updateSubscription,
      updateUser,
      deleteUser,
      createUser,
    }),
    [
      users,
      companies,
      subscriptions,
      currentUser,
      currentCompany,
      isHydrated,
      signIn,
      signUp,
      signOut,
      createCompany,
      updateCompany,
      subscribeCompany,
      updateSubscription,
      updateUser,
      deleteUser,
      createUser,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
