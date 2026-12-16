import { useGetDashboardOverviewQuery } from '../api/dashboardApi'

export function useDashboardData(siteId: string) {
  return useGetDashboardOverviewQuery(siteId, { skip: !siteId })
}
