"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import type { Property } from "@/lib/types/property"
import { useAuth } from "./auth-provider"

type PropertyContextValue = {
  properties: Property[]
  isHydrated: boolean
  createProperty: (propertyData: Omit<Property, "id" | "createdAt" | "updatedAt">) => Property | null
  updateProperty: (propertyId: string, updates: Partial<Property>) => void
  deleteProperty: (propertyId: string) => void
  getPropertyById: (propertyId: string) => Property | null
  getPropertiesByCompany: (companyId: string) => Property[]
  getPublicProperties: () => Property[]
}

const PropertyContext = createContext<PropertyContextValue | undefined>(undefined)
const PROPERTIES_KEY = "howsee-properties"

const nowIso = () => new Date().toISOString()

const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

const normalizeProperty = (raw: Partial<Property>): Property => {
    return {
      id: raw.id ?? generateId(),
      companyId: raw.companyId ?? "",
      title: raw.title ?? "",
      address: raw.address ?? {
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "",
      },
      location: raw.location,
      price: raw.price ?? 0,
      pricePerMeter: raw.pricePerMeter,
      currency: raw.currency ?? "IQD",
      propertyType: raw.propertyType ?? "residential",
      area: raw.area ?? 0,
      specs: raw.specs ?? {},
      description: raw.description ?? "",
      amenities: raw.amenities ?? [],
      images: raw.images ?? [],
      photo360: raw.photo360,
      floorPlans: raw.floorPlans,
      tourId: raw.tourId,
      tourEmbedCode: raw.tourEmbedCode,
      tourUrl: raw.tourUrl,
      contactNumber: raw.contactNumber,
      publishOption: raw.publishOption ?? "private",
      status: raw.status ?? "draft",
      featured: raw.featured ?? false,
      publishedAt: raw.publishedAt,
      createdAt: raw.createdAt ?? nowIso(),
      updatedAt: raw.updatedAt ?? nowIso(),
    }
  }

// Seed properties
const seedProperties: Property[] = [
  // Demo Realty properties
  normalizeProperty({
    id: "prop-1",
    companyId: "company-1",
    title: "فيلا فاخرة حديثة",
    address: {
      street: "شارع الكرادة الداخلية",
      city: "بغداد",
      state: "بغداد",
      zip: "10001",
      country: "العراق",
    },
    location: { latitude: 33.3152, longitude: 44.3661 },
    price: 250000,
    pricePerMeter: 416.67,
    currency: "IQD",
    propertyType: "residential",
    area: 600,
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      squareFeet: 3500,
      lotSize: 0.5,
      yearBuilt: 2020,
    },
    description: "فيلا حديثة مذهلة مع إطلالة رائعة، تتميز بتصميم مفتوح، تشطيبات عالية الجودة، وبركة سباحة خاصة. مثالية للترفيه مع مساحات معيشة واسعة ومطبخ راقي.",
    amenities: ["بركة سباحة", "إطلالة", "كراج", "حديقة", "منزل ذكي"],
    photo360: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
    tourUrl: "/property/prop-1",
    contactNumber: "+96478000000001",
    publishOption: "public_marketplace",
    status: "published",
    featured: true,
    publishedAt: nowIso(),
  }),
  normalizeProperty({
    id: "prop-2",
    companyId: "company-1",
    title: "شقة راقية في وسط المدينة",
    address: {
      street: "شارع الرشيد",
      city: "بغداد",
      state: "بغداد",
      zip: "10002",
      country: "العراق",
    },
    location: { latitude: 33.3406, longitude: 44.4009 },
    price: 180000,
    pricePerMeter: 600,
    currency: "IQD",
    propertyType: "residential",
    area: 300,
    specs: {
      bedrooms: 3,
      bathrooms: 2,
      squareFeet: 2800,
      yearBuilt: 2018,
    },
    description: "شقة أنيقة في قلب بغداد مع إطلالة بانورامية على المدينة. تشمل الميزات نوافذ من الأرض إلى السقف، أجهزة عالية الجودة، وإمكانية الوصول إلى مرافق المبنى.",
    amenities: ["إطلالة على المدينة", "بواب", "صالة ألعاب", "سطح"],
    photo360: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    tourUrl: "/property/prop-2",
    contactNumber: "+96478000000001",
    publishOption: "public_marketplace",
    status: "published",
    featured: true,
    publishedAt: nowIso(),
  }),
  // Luxury Homes Group properties
  normalizeProperty({
    id: "prop-3",
    companyId: "company-2",
    title: "قصر فاخر",
    address: {
      street: "منطقة المنصور",
      city: "بغداد",
      state: "بغداد",
      zip: "10003",
      country: "العراق",
    },
    location: { latitude: 33.3152, longitude: 44.3661 },
    price: 850000,
    pricePerMeter: 1416.67,
    currency: "IQD",
    propertyType: "residential",
    area: 600,
    specs: {
      bedrooms: 6,
      bathrooms: 5,
      squareFeet: 8500,
      lotSize: 2.5,
      yearBuilt: 2019,
    },
    description: "قصر رائع مع ملعب تنس خاص، قبو نبيذ، ومسرح منزلي. هذه العقار الفاخر يقدم أقصى درجات العيش المتطور مع تصميم وحرفية لا تشوبها شائبة.",
    amenities: ["ملعب تنس", "قبو نبيذ", "مسرح منزلي", "بركة سباحة", "بيت ضيوف", "نظام أمني"],
    photo360: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    tourUrl: "/property/prop-3",
    contactNumber: "+96478000000002",
    publishOption: "public_marketplace",
    status: "published",
    featured: true,
    publishedAt: nowIso(),
  }),
  normalizeProperty({
    id: "prop-4",
    companyId: "company-2",
    title: "منزل حديث على التل",
    address: {
      street: "منطقة الكرادة",
      city: "بغداد",
      state: "بغداد",
      zip: "10004",
      country: "العراق",
    },
    location: { latitude: 33.3152, longitude: 44.3661 },
    price: 320000,
    pricePerMeter: 533.33,
    currency: "IQD",
    propertyType: "residential",
    area: 600,
    specs: {
      bedrooms: 5,
      bathrooms: 4,
      squareFeet: 4500,
      lotSize: 1.2,
      yearBuilt: 2021,
    },
    description: "تحفة معمارية مع إطلالات خلابة على التلال. تشمل الميزات بركة سباحة لا نهاية لها، مطبخ خارجي، ومساحات معيشة داخلية-خارجية سلسة.",
    amenities: ["بركة سباحة لا نهاية لها", "مطبخ خارجي", "إطلالة على الجبال", "منزل ذكي", "كراج"],
    photo360: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    tourUrl: "/property/prop-4",
    contactNumber: "+96478000000002",
    publishOption: "company_account",
    status: "published",
    featured: false,
    publishedAt: nowIso(),
  }),
  // Coastal Properties
  normalizeProperty({
    id: "prop-5",
    companyId: "company-3",
    title: "شقة مطلة على النهر",
    address: {
      street: "شارع الكورنيش",
      city: "البصرة",
      state: "البصرة",
      zip: "61001",
      country: "العراق",
    },
    location: { latitude: 30.5083, longitude: 47.7804 },
    price: 95000,
    pricePerMeter: 316.67,
    currency: "IQD",
    propertyType: "residential",
    area: 300,
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      squareFeet: 1800,
      yearBuilt: 2020,
    },
    description: "شقة جميلة مطلة على النهر مع وصول مباشر إلى الواجهة المائية. استيقظ على إطلالة النهر كل صباح. مثالية لمنزل عطلة أو العيش على الواجهة المائية على مدار السنة.",
    amenities: ["وصول إلى النهر", "إطلالة على النهر", "شرفة", "موقف سيارات"],
    photo360: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    tourUrl: "/property/prop-5",
    contactNumber: "+96478000000003",
    publishOption: "public_marketplace",
    status: "published",
    featured: true,
    publishedAt: nowIso(),
  }),
  normalizeProperty({
    id: "prop-6",
    companyId: "company-3",
    title: "منزل عائلي على الواجهة المائية",
    address: {
      street: "منطقة الميناء",
      city: "البصرة",
      state: "البصرة",
      zip: "61002",
      country: "العراق",
    },
    location: { latitude: 30.5083, longitude: 47.7804 },
    price: 185000,
    pricePerMeter: 308.33,
    currency: "IQD",
    propertyType: "residential",
    area: 600,
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      squareFeet: 3200,
      lotSize: 0.75,
      yearBuilt: 2017,
    },
    description: "منزل واسع على الواجهة المائية مع رصيف خاص. مثالي لعشاق القوارب. تشمل الميزات مطبخ محدث، جناح رئيسي مع إطلالة على الماء، وفناء كبير.",
    amenities: ["رصيف خاص", "واجهة مائية", "وصول للقوارب", "حديقة", "كراج"],
    photo360: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    tourUrl: "/property/prop-6",
    contactNumber: "+96478000000003",
    publishOption: "public_marketplace",
    status: "published",
    featured: false,
    publishedAt: nowIso(),
  }),
  // Urban Living Realty
  normalizeProperty({
    id: "prop-7",
    companyId: "company-4",
    title: "شقة في وسط المدينة",
    address: {
      street: "شارع السعدون",
      city: "بغداد",
      state: "بغداد",
      zip: "10005",
      country: "العراق",
    },
    location: { latitude: 33.3406, longitude: 44.4009 },
    price: 65000,
    pricePerMeter: 216.67,
    currency: "IQD",
    propertyType: "residential",
    area: 300,
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      squareFeet: 2000,
      yearBuilt: 2019,
    },
    description: "شقة محولة من مستودع مع طوب مكشوف وأسقف عالية. تقع في منطقة وسط المدينة العصرية مع سهولة الوصول إلى المطاعم والمتاجر والترفيه.",
    amenities: ["طوب مكشوف", "أسقف عالية", "إطلالة على المدينة", "موقع قابل للمشي"],
    photo360: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    tourUrl: "/property/prop-7",
    contactNumber: "+96478000000004",
    publishOption: "public_marketplace",
    status: "published",
    featured: false,
    publishedAt: nowIso(),
  }),
  normalizeProperty({
    id: "prop-8",
    companyId: "company-4",
    title: "شقة حديثة",
    address: {
      street: "منطقة الجادرية",
      city: "بغداد",
      state: "بغداد",
      zip: "10006",
      country: "العراق",
    },
    location: { latitude: 33.3152, longitude: 44.3661 },
    price: 48000,
    pricePerMeter: 240,
    currency: "IQD",
    propertyType: "residential",
    area: 200,
    specs: {
      bedrooms: 1,
      bathrooms: 1,
      squareFeet: 1200,
      yearBuilt: 2022,
    },
    description: "شقة حديثة جديدة في قلب بغداد. تشمل الميزات أجهزة من الفولاذ المقاوم للصدأ، غسيل في الوحدة، وإمكانية الوصول إلى مرافق المبنى بما في ذلك صالة الألعاب الرياضية والشرفة على السطح.",
    amenities: ["بناء جديد", "وصول إلى صالة الألعاب", "شرفة على السطح", "غسيل في الوحدة"],
    photo360: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
    tourUrl: "/property/prop-8",
    contactNumber: "+96478000000004",
    publishOption: "company_account",
    status: "published",
    featured: false,
    publishedAt: nowIso(),
  }),
  normalizeProperty({
    id: "prop-9",
    companyId: "company-1",
    title: "منزل عائلي في الضواحي",
    address: {
      street: "منطقة الزعفرانية",
      city: "بغداد",
      state: "بغداد",
      zip: "10007",
      country: "العراق",
    },
    location: { latitude: 33.3152, longitude: 44.3661 },
    price: 45000,
    pricePerMeter: 150,
    currency: "IQD",
    propertyType: "residential",
    area: 300,
    specs: {
      bedrooms: 5,
      bathrooms: 4,
      squareFeet: 4200,
      lotSize: 1.0,
      yearBuilt: 2016,
    },
    description: "منزل عائلي مثالي في حي ضواحي هادئ. فناء كبير، مطبخ محدث، ومساحة كبيرة للعائلات المتنامية. مدارس رائعة قريبة.",
    amenities: ["فناء كبير", "مطبخ محدث", "كراج", "غرفة عائلية"],
    photo360: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
    tourUrl: "/property/prop-9",
    contactNumber: "+96478000000001",
    publishOption: "public_marketplace",
    status: "published",
    featured: false,
    publishedAt: nowIso(),
  }),
  // Additional property in Erbil
  normalizeProperty({
    id: "prop-10",
    companyId: "company-2",
    title: "فيلا في أربيل",
    address: {
      street: "منطقة أنكاوا",
      city: "أربيل",
      state: "أربيل",
      zip: "44001",
      country: "العراق",
    },
    location: { latitude: 36.1911, longitude: 44.0092 },
    price: 350000,
    pricePerMeter: 583.33,
    currency: "IQD",
    propertyType: "residential",
    area: 600,
    specs: {
      bedrooms: 5,
      bathrooms: 4,
      squareFeet: 5000,
      lotSize: 1.5,
      yearBuilt: 2021,
    },
    description: "فيلا فاخرة في أربيل مع إطلالة على الجبال. تتميز بتصميم عصري، حديقة واسعة، ومرافق ترفيهية كاملة. مثالية للعائلات الكبيرة.",
    amenities: ["إطلالة على الجبال", "حديقة واسعة", "بركة سباحة", "كراج", "منزل ذكي"],
    photo360: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    tourUrl: "/property/prop-10",
    contactNumber: "+96478000000002",
    publishOption: "public_marketplace",
    status: "published",
    featured: true,
    publishedAt: nowIso(),
  }),
]

export function PropertyProvider({ children }: { children: ReactNode }) {
  const { currentUser, currentCompany } = useAuth()
  const [properties, setProperties] = useState<Property[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Initialize from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return

    const storedProperties = window.localStorage.getItem(PROPERTIES_KEY)
    if (storedProperties) {
      try {
        const parsed: unknown = JSON.parse(storedProperties)
        const normalized = Array.isArray(parsed)
          ? (parsed as Partial<Property>[]).map((property) => normalizeProperty(property))
          : []
        // Ensure seed properties exist
        const finalProperties = [...normalized]
        seedProperties.forEach(seedProp => {
          if (!finalProperties.some(p => p.id === seedProp.id)) {
            finalProperties.push(seedProp)
          }
        })
        setProperties(finalProperties.length ? finalProperties : seedProperties)
      } catch {
        setProperties(seedProperties)
      }
    } else {
      setProperties(seedProperties)
    }

    setIsHydrated(true)
  }, [])

  // Persist to localStorage
  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return
    window.localStorage.setItem(PROPERTIES_KEY, JSON.stringify(properties))
  }, [properties, isHydrated])

  const createProperty = useCallback(
    (propertyData: Omit<Property, "id" | "createdAt" | "updatedAt">): Property | null => {
      if (!currentUser || !currentCompany) return null

      // Generate tour URL
      const tourUrl = `${window.location.origin}/property/${generateId()}`

      const newProperty = normalizeProperty({
        ...propertyData,
        companyId: currentCompany.id,
        tourUrl,
      })

      setProperties((prev) => [...prev, newProperty])
      return newProperty
    },
    [currentUser, currentCompany]
  )

  const updateProperty = useCallback((propertyId: string, updates: Partial<Property>) => {
    if (!currentUser) return

    setProperties((prev) =>
      prev.map((property) => {
        if (property.id !== propertyId) return property

        // Only company owner or admin can update
        if (currentUser.role !== "admin" && property.companyId !== currentUser.companyId) {
          return property
        }

        // If publishing, set publishedAt
        if (updates.status === "published" && property.status !== "published") {
          updates.publishedAt = nowIso()
        }

        return {
          ...property,
          ...updates,
          updatedAt: nowIso(),
        }
      })
    )
  }, [currentUser])

  const deleteProperty = useCallback(
    (propertyId: string) => {
      if (!currentUser) return

      setProperties((prev) => {
        const property = prev.find((p) => p.id === propertyId)
        if (!property) return prev

        // Only company owner or admin can delete
        if (currentUser.role !== "admin" && property.companyId !== currentUser.companyId) {
          return prev
        }

        return prev.filter((p) => p.id !== propertyId)
      })
    },
    [currentUser]
  )

  const getPropertyById = useCallback(
    (propertyId: string) => {
      return properties.find((p) => p.id === propertyId) ?? null
    },
    [properties]
  )

  const getPropertiesByCompany = useCallback(
    (companyId: string) => {
      return properties.filter((p) => p.companyId === companyId)
    },
    [properties]
  )

  const getPublicProperties = useCallback(() => {
    return properties.filter(
      (p) => p.status === "published" && p.publishOption === "public_marketplace"
    )
  }, [properties])

  const value = useMemo<PropertyContextValue>(
    () => ({
      properties,
      isHydrated,
      createProperty,
      updateProperty,
      deleteProperty,
      getPropertyById,
      getPropertiesByCompany,
      getPublicProperties,
    }),
    [
      properties,
      isHydrated,
      createProperty,
      updateProperty,
      deleteProperty,
      getPropertyById,
      getPropertiesByCompany,
      getPublicProperties,
    ]
  )

  return <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>
}

export function useProperties() {
  const context = useContext(PropertyContext)
  if (!context) {
    throw new Error("useProperties must be used within a PropertyProvider")
  }
  return context
}
