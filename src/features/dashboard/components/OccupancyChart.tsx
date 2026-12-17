import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { OccupancyChartPoint } from './dashboardChartData'
import Spinner from '../../../components/feedback/Spinner'
import type { DashboardOutletContext } from '../../../layouts/dashboardContext.types'

interface OccupancyChartProps {
  data: OccupancyChartPoint[]
  isLoading: boolean
  simulation: DashboardOutletContext['simulation']
}

export default function OccupancyChart({ data, isLoading, simulation }: OccupancyChartProps) {
  const hasData = data.some((point) => point.count !== null)

  return (
    <section className="chart-card occupancy-chart-card" aria-label="Overall occupancy chart">
      <h3 className="chart-card-heading">Overall Occupancy</h3>
      <div className="chart-legend"><span className="legend-dot" />Occupancy</div>
      <div className={`chart-live-marker${simulation.isRunning ? ' running' : ''}`} aria-hidden="true" />
      <button
        className={`chart-live-button${simulation.isRunning ? ' running' : ''}`}
        type="button"
        aria-label={simulation.isRunning ? 'Stop live occupancy simulation' : 'Start live occupancy simulation'}
        aria-pressed={simulation.isRunning}
        disabled={simulation.isLoading}
        onClick={() => void simulation.toggleSimulation()}
      >
        {simulation.isLoading ? '...' : 'LIVE'}
      </button>
      {!hasData && <p className="chart-empty-state">{isLoading ? <Spinner label="Loading occupancy" /> : 'No occupancy data for this period'}</p>}
      {hasData && <div className="recharts-chart-frame">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 15, right: 10, bottom: 19, left: 2 }}>
            <defs>
              <linearGradient id="occupancy-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94c8c8" stopOpacity={0.24} />
                <stop offset="100%" stopColor="#94c8c8" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e5e8e9" strokeDasharray="2 4" />
            <XAxis dataKey="label" interval="preserveStartEnd" minTickGap={24} tick={{ fill: '#65696b', fontSize: 12 }} tickLine={false} axisLine={{ stroke: '#d8dcde' }} />
            <YAxis width={48} domain={[0, 'auto']} tick={{ fill: '#727679', fontSize: 12 }} tickLine={false} axisLine={{ stroke: '#d8dcde' }} />
            <Tooltip
              contentStyle={{ border: '1px solid #dfe3e4', borderRadius: 7, fontSize: 12 }}
              labelStyle={{ color: '#4c5255', marginBottom: 4 }}
              formatter={(value) => [value ?? '—', 'Occupancy']}
            />
            <Area type="monotone" dataKey="count" name="Occupancy" stroke="#7fb3b5" strokeWidth={2} fill="url(#occupancy-fill)" connectNulls={false} activeDot={{ r: 4, fill: '#399999', stroke: '#fff', strokeWidth: 2 }} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>}
    </section>
  )
}
