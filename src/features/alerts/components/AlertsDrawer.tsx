import { useEffect } from 'react'
import AlertItem from './AlertItem'
import type { AlertSeverity } from '../types/alerts.types'

const alerts: Array<{ name: string; zone: string; severity: AlertSeverity }> = [
  { name: 'Ahmad Entered', zone: 'Zone A', severity: 'high' },
  { name: 'Mathew Entered', zone: 'Zone b', severity: 'medium' },
  { name: 'Rony Entered', zone: 'Zone b', severity: 'high' },
  { name: 'Rony Entered', zone: 'Zone b', severity: 'low' },
  { name: 'Rony Entered', zone: 'Zone b', severity: 'low' },
  { name: 'Rony Entered', zone: 'Zone b', severity: 'high' },
  { name: 'Rony Entered', zone: 'Zone b', severity: 'high' },
]

export default function AlertsDrawer({ onClose }: { onClose: () => void }) {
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
          {alerts.map((alert, index) => <AlertItem key={`${alert.name}-${index}`} {...alert} featured={index === 0} />)}
        </div>
      </aside>
    </div>
  )
}
