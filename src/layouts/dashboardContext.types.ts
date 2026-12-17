import type { LiveSiteSnapshot } from '../features/realtime/realtime.types'

export type DashboardDateRange = 'Today' | 'Yesterday' | 'Last 7 days' | 'Last 30 days'

export interface DashboardOutletContext {
  siteId: string
  fromUtc: number
  toUtc: number
  dateRangeLabel: DashboardDateRange
  isSitesLoading: boolean
  siteTimezone: string
  liveSnapshot?: LiveSiteSnapshot
}
