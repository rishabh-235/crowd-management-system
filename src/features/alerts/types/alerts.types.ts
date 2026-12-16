import { ALERT_SEVERITIES } from '../../../lib/constants'

export type AlertSeverity = (typeof ALERT_SEVERITIES)[number]
export type AlertStatus = 'active' | 'acknowledged' | 'resolved'

export interface CrowdAlert {
  id: string
  siteId: string
  title: string
  message: string
  severity: AlertSeverity
  status: AlertStatus
  createdAt: string
}

export interface AlertsQueryParams {
  siteId?: string
  status?: AlertStatus
}
