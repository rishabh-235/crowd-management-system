import type { AlertSeverity as AlertSeverityType } from '../types/alerts.types'

export default function AlertSeverity({ severity }: { severity: AlertSeverityType }) {
  return <span className={`severity-badge severity-${severity}`}>{severity}</span>
}
