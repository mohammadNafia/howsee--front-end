export type SubscriptionPlan = 'starter' | 'professional' | 'enterprise'

export type Subscription = {
  id: string
  companyId: string
  plan: SubscriptionPlan
  status: 'active' | 'cancelled' | 'expired' | 'trial'
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
  propertiesUsed: number
  toursUsed: number
  propertiesLimit: number
  toursLimit: number
}
