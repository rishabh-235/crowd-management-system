import type { AnalyticsRangeRequest } from '../types/dashboard.types'
import {
  useGetDemographicsQuery,
  useGetDwellQuery,
  useGetFootfallQuery,
  useGetOccupancyQuery,
} from '../api/dashboardApi'

export function useDashboardData(request: AnalyticsRangeRequest) {
  const options = { skip: !request.siteId }

  return {
    footfall: useGetFootfallQuery(request, options),
    dwell: useGetDwellQuery(request, options),
    occupancy: useGetOccupancyQuery(request, options),
    demographics: useGetDemographicsQuery(request, options),
  }
}
