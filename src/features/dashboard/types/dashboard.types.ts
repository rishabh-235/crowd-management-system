export interface DashboardOverview {
  siteId: string
  currentOccupancy: number
  capacity: number
  entriesToday: number
  exitsToday: number
  updatedAt: string
}

export interface OccupancyPoint {
  timestamp: string
  count: number
}

export interface DemographicBreakdown {
  category: string
  count: number
  percentage: number
}
