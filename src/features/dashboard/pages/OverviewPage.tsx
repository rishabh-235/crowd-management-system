import { lazy, Suspense, useMemo } from 'react'
import { useOutletContext } from 'react-router'
import { getApiErrorMessage } from '../../../lib/apiError'
import type { DashboardOutletContext } from '../../../layouts/dashboardContext.types'
import { formatDwellMinutes } from '../../../lib/formatters'
import Spinner from '../../../components/feedback/Spinner'
import MetricCard from '../components/MetricCard'
import {
  getDemographicsBreakdown,
  getDemographicsBreakdownFromCounts,
  getDemographicsChartData,
  getTotalOccupancy,
  getOccupancyChartData,
  mergeLiveDemographicsPoints,
  mergeLiveOccupancyPoints,
} from '../components/dashboardChartData'
import { useDashboardData } from '../hooks/useDashboardData'

const DemographicsDonut = lazy(() => import('../components/DemographicsDonut'))
const DemographicsTimeline = lazy(() => import('../components/DemographicsTimeline'))
const OccupancyChart = lazy(() => import('../components/OccupancyChart'))

function ChartFallback({ className, title }: { className: string; title: string }) {
  return <section className={`chart-card ${className}`} aria-label={title}><h3 className="chart-card-heading">{title}</h3><p className="chart-empty-state"><Spinner label={`Loading ${title.toLowerCase()}`} /></p></section>
}

export default function OverviewPage() {
  const { siteId, fromUtc, toUtc, dateRangeLabel, isSitesLoading, siteTimezone, liveSnapshot } = useOutletContext<DashboardOutletContext>()
  const analytics = useDashboardData({ siteId, fromUtc, toUtc })
  const occupancyData = getOccupancyChartData(analytics.occupancy.currentData, dateRangeLabel)
  const demographicsData = getDemographicsChartData(analytics.demographics.currentData, dateRangeLabel)
  const useLiveData = dateRangeLabel === 'Today' && Boolean(liveSnapshot)
  const chartOccupancyData = useMemo(
    () => useLiveData && liveSnapshot
      ? mergeLiveOccupancyPoints(occupancyData, liveSnapshot.history, siteTimezone)
      : occupancyData,
    [liveSnapshot, occupancyData, siteTimezone, useLiveData],
  )
  const chartDemographicsData = useMemo(
    () => useLiveData && liveSnapshot
      ? mergeLiveDemographicsPoints(demographicsData, liveSnapshot.history, siteTimezone)
      : demographicsData,
    [demographicsData, liveSnapshot, siteTimezone, useLiveData],
  )
  const demographicsBreakdown = useLiveData && liveSnapshot
    ? getDemographicsBreakdownFromCounts(liveSnapshot.genderCount)
    : getDemographicsBreakdown(analytics.demographics.currentData)
  const waitingForSite = isSitesLoading && !siteId
  const errors: Array<{ label: string; error: unknown }> = []
  if (analytics.footfall.error) errors.push({ label: 'Footfall', error: analytics.footfall.error })
  if (analytics.dwell.error) errors.push({ label: 'Dwell time', error: analytics.dwell.error })
  if (analytics.occupancy.error) errors.push({ label: 'Occupancy', error: analytics.occupancy.error })
  if (analytics.demographics.error) errors.push({ label: 'Demographics', error: analytics.demographics.error })

  return (
    <>
      {errors.map(({ label, error }) => <p className="dashboard-error" role="alert" key={label}>{label}: {getApiErrorMessage(error, 'Could not load data')}</p>)}
      <section aria-labelledby="occupancy-title">
        <h2 id="occupancy-title" className="section-heading">Occupancy</h2>
        <div className="overview-metrics">
          <div className="metric-pair">
            <MetricCard label="Latest Occupancy" value={getTotalOccupancy(occupancyData)} loading={waitingForSite || (analytics.occupancy.isFetching && !analytics.occupancy.currentData)} />
            <MetricCard label="Footfall" value={analytics.footfall.currentData?.footfall.toLocaleString() ?? '—'} loading={waitingForSite || (analytics.footfall.isFetching && !analytics.footfall.currentData)} />
          </div>
          <MetricCard label="Avg Dwell Time" value={formatDwellMinutes(analytics.dwell.currentData?.avgDwellMinutes)} loading={waitingForSite || (analytics.dwell.isFetching && !analytics.dwell.currentData)} />
        </div>
        <Suspense fallback={<ChartFallback className="occupancy-chart-card" title="Overall Occupancy" />}>
          <OccupancyChart data={chartOccupancyData} isLoading={waitingForSite || (analytics.occupancy.isFetching && !analytics.occupancy.currentData)} />
        </Suspense>
      </section>

      <section className="demographics-section" aria-labelledby="demographics-title">
        <h2 id="demographics-title" className="section-heading">Demographics</h2>
        <div className="demographics-grid">
          <Suspense fallback={<ChartFallback className="demographics-card donut-card" title="Chart of Demographics" />}>
            <DemographicsDonut data={demographicsBreakdown} isLoading={waitingForSite || (analytics.demographics.isFetching && !analytics.demographics.currentData)} />
          </Suspense>
          <Suspense fallback={<ChartFallback className="demographics-card timeline-card" title="Demographics Analysis" />}>
            <DemographicsTimeline data={chartDemographicsData} isLoading={waitingForSite || (analytics.demographics.isFetching && !analytics.demographics.currentData)} />
          </Suspense>
        </div>
      </section>
    </>
  )
}
