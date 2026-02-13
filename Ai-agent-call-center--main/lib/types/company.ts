export type Company = {
  id: string
  slug: string
  name: string
  logo?: string
  description: string
  website?: string
  phone?: string
  email: string
  address?: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
  socialLinks?: {
    facebook?: string
    instagram?: string
    linkedin?: string
  }
  subscriptionId: string
  createdAt: string
  updatedAt: string
}
