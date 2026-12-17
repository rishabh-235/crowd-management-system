interface MetricCardProps { label: string; value: string; change: string; positive?: boolean }

export default function MetricCard({ label, value, change, positive = true }: MetricCardProps) {
  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className={`metric-change ${positive ? 'positive' : 'negative'}`}>
        <svg viewBox="0 0 18 13" fill="none" aria-hidden="true"><path d={positive ? 'M1 10.5 6 6l3.1 2.6L16.5 2' : 'm1 3 5 4.5L9.1 5l7.4 6.5'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d={positive ? 'M12.5 2h4v4' : 'M12.5 11.5h4v-4'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <span>{change}</span>
      </div>
    </article>
  )
}
