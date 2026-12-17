import Spinner from '../../../components/feedback/Spinner'

interface MetricCardProps { label: string; value: string | number; loading?: boolean }

export default function MetricCard({ label, value, loading = false }: MetricCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{loading ? <Spinner label={`Loading ${label.toLowerCase()}`} /> : value}</div>
    </article>
  )
}
