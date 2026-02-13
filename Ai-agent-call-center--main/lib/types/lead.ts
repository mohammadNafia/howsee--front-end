export type Lead = {
  id: string
  companyId: string
  propertyId: string
  name: string
  email: string
  phone?: string
  message?: string
  source: 'contact_form' | 'schedule_viewing' | 'request_info'
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost'
  createdAt: string
}
