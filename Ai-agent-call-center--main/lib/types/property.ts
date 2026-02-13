export type PropertyPublishOption = 'private' | 'company_account' | 'public_marketplace'

export type Property = {
  id: string
  companyId: string
  title: string
  address: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
  location?: {
    latitude: number
    longitude: number
  }
  price: number
  pricePerMeter?: number
  currency: string
  propertyType: 'residential' | 'commercial' | 'land'
  area: number // Area of the house in square meters
  specs: {
    bedrooms?: number
    bathrooms?: number
    squareFeet?: number
    lotSize?: number
    yearBuilt?: number
  }
  description: string
  amenities: string[]
  images: string[]
  photo360?: string // 360° photo URL
  floorPlans?: string[]
  tourId?: string // Link to 3D tour
  tourEmbedCode?: string
  tourUrl?: string // Generated URL for 3D virtual tour
  contactNumber?: string
  publishOption: PropertyPublishOption
  status: 'draft' | 'published' | 'sold' | 'rented' | 'hidden'
  featured: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
}
