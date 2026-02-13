export type Analytics = {
  companyId: string
  period: 'day' | 'week' | 'month' | 'year'
  propertyViews: {
    propertyId: string
    views: number
    uniqueViews: number
    date: string
  }[]
  leads: {
    propertyId: string
    count: number
    date: string
  }[]
  conversionRate: number
}
