import type { SimulationControlContext } from '../features/simulation/types/simulation.types'

export type DashboardDateRange = 'Today' | 'Yesterday' | 'Last 7 days' | 'Last 30 days'

export interface DashboardOutletContext {
  siteId: string
  fromUtc: number
  toUtc: number
  dateRangeLabel: DashboardDateRange
  isSitesLoading: boolean
  simulation: SimulationControlContext
}
