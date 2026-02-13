export type Tour = {
  id: string
  companyId: string
  propertyId?: string
  name: string
  embedCode: string // Matterport/Spline embed
  thumbnail: string
  status: 'processing' | 'ready' | 'failed'
  views: number
  createdAt: string
  updatedAt: string
}
