import { lazy, Suspense } from 'react'
import MetricCard from '../components/MetricCard'

const DemographicsDonut = lazy(() => import('../components/DemographicsDonut'))
const DemographicsTimeline = lazy(() => import('../components/DemographicsTimeline'))
const OccupancyChart = lazy(() => import('../components/OccupancyChart'))

function ChartFallback({ className, title }: { className: string; title: string }) {
  return <section className={`chart-card ${className}`} aria-label={title}><h3 className="chart-card-heading">{title}</h3></section>
}

export default function OverviewPage() {
  return (
    <>
      <section aria-labelledby="occupancy-title">
        <h2 id="occupancy-title" className="section-heading">Occupancy</h2>
        <div className="overview-metrics">
          <div className="metric-pair">
            <MetricCard label="Live Occupancy" value="734" change="10% More than yesterday" />
            <MetricCard label="Today’s Footfall" value="2,436" change="10% Less than yesterday" positive={false} />
          </div>
          <MetricCard label="Avg Dwell Time" value="08min 30sec" change="6% More than yesterday" />
        </div>
        <Suspense fallback={<ChartFallback className="occupancy-chart-card" title="Overall Occupancy" />}>
          <OccupancyChart />
        </Suspense>
      </section>

      <section className="demographics-section" aria-labelledby="demographics-title">
        <h2 id="demographics-title" className="section-heading">Demographics</h2>
        <div className="demographics-grid">
          <Suspense fallback={<ChartFallback className="demographics-card donut-card" title="Chart of Demographics" />}>
            <DemographicsDonut />
          </Suspense>
          <Suspense fallback={<ChartFallback className="demographics-card timeline-card" title="Demographics Analysis" />}>
            <DemographicsTimeline />
          </Suspense>
        </div>
      </section>
    </>
  )
}
