export type UserRole = 'admin' | 'company' | 'user'

export type User = {
  id: string
  email: string
  displayName: string
  role: UserRole
  companyId?: string // For company users
  createdAt: string
}
