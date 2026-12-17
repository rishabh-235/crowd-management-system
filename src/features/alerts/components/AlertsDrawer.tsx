import { useEffect } from 'react'
import AlertItem from './AlertItem'
import { ALERT_SEVERITIES } from '../../../lib/constants'
import type { AlertSeverity } from '../types/alerts.types'
import type { RealtimeAlertEvent } from '../../realtime/realtime.types'

interface AlertsDrawerProps {
  alerts: RealtimeAlertEvent[]
  onClose: () => void
}

function getSeverity(severity: string): AlertSeverity {
  const normalized = severity.toLowerCase() as AlertSeverity
  return ALERT_SEVERITIES.includes(normalized) ? normalized : 'low'
}

function formatDirection(direction: string) {
  const normalized = direction.toLowerCase()
  if (normalized === 'entry' || normalized === 'entered') return 'Entered'
  if (normalized === 'exit' || normalized === 'exited') return 'Exited'
  return direction.charAt(0).toUpperCase() + direction.slice(1)
}

export default function AlertsDrawer({ alerts, onClose }: AlertsDrawerProps) {
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <div className="alerts-overlay" onMouseDown={onClose}>
      <aside className="alerts-drawer" role="dialog" aria-modal="true" aria-labelledby="alerts-title" onMouseDown={(event) => event.stopPropagation()}>
        <header className="alerts-header">
          <h2 id="alerts-title">Alerts</h2>
          <button className="alerts-close" onClick={onClose} aria-label="Close alerts"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
        </header>
        <div className="alerts-list">
          {alerts.length === 0 && <p className="entries-message">No live alerts for this site.</p>}
          {alerts.map((alert, index) => <AlertItem key={alert.eventId} name={`${alert.personName} ${formatDirection(alert.direction)}`} zone={alert.zoneName} severity={getSeverity(alert.severity)} timestamp={alert.ts} featured={index === 0} />)}
        </div>
      </aside>
    </div>
  )
}
