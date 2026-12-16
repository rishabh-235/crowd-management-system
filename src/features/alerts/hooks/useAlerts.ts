import { useGetAlertsQuery } from '../api/alertsApi'
import type { AlertsQueryParams } from '../types/alerts.types'

export function useAlerts(params?: AlertsQueryParams) {
  return useGetAlertsQuery(params)
}
