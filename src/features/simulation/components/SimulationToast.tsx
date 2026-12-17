import type { SimulationNotice } from '../types/simulation.types'

interface SimulationToastProps {
  notice: SimulationNotice
  onDismiss: () => void
}

export default function SimulationToast({ notice, onDismiss }: SimulationToastProps) {
  return (
    <div
      className={`simulation-toast ${notice.kind}`}
      role={notice.kind === 'error' ? 'alert' : 'status'}
      aria-live={notice.kind === 'error' ? 'assertive' : 'polite'}
      key={notice.id}
    >
      <span className="simulation-toast-message">{notice.message}</span>
      <button className="simulation-toast-dismiss" type="button" onClick={onDismiss} aria-label="Dismiss notification">x</button>
    </div>
  )
}
