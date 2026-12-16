export type SiteStatus = 'active' | 'inactive'

export interface Site {
  id: string
  name: string
  location: string
  capacity: number
  status: SiteStatus
}
