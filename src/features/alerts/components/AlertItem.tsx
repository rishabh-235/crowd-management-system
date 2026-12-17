import AlertSeverity from './AlertSeverity'
import type { AlertSeverity as AlertSeverityType } from '../types/alerts.types'

interface AlertItemProps {
  name: string
  zone: string
  severity: AlertSeverityType
  timestamp: number
  featured?: boolean
}

export default function AlertItem({ name, zone, severity, timestamp, featured = false }: AlertItemProps) {
  const occurredAt = new Date(timestamp)

  return (
    <article className={`alert-card${featured ? ' featured' : ''}`}>
      <div className="alert-timestamp"><span>{occurredAt.toLocaleDateString(undefined, { month: 'long', day: '2-digit', year: 'numeric' })}</span><time dateTime={occurredAt.toISOString()}>{occurredAt.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</time></div>
      <div className="alert-title">{name}</div>
      <div className="alert-location"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></svg><span>{zone}</span></div>
      <AlertSeverity severity={severity} />
    </article>
  )
}
