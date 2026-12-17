import AlertSeverity from './AlertSeverity'
import type { AlertSeverity as AlertSeverityType } from '../types/alerts.types'

interface AlertItemProps {
  name: string
  zone: string
  severity: AlertSeverityType
  featured?: boolean
}

export default function AlertItem({ name, zone, severity, featured = false }: AlertItemProps) {
  return (
    <article className={`alert-card${featured ? ' featured' : ''}`}>
      <div className="alert-timestamp"><span>March 03 2025</span><time dateTime="2025-03-03T10:12">10:12</time></div>
      <div className="alert-title">{name}</div>
      <div className="alert-location"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></svg><span>{zone}</span></div>
      <AlertSeverity severity={severity} />
    </article>
  )
}
