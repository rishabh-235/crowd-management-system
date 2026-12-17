import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { dashboardHourTicks, demographicsChartData } from './dashboardChartData'

export default function DemographicsTimeline() {
  return (
    <section className="chart-card demographics-card timeline-card" aria-label="Demographics analysis chart">
      <h3 className="chart-card-heading">Demographics Analysis</h3>
      <div className="chart-legend"><span className="legend-dot male" />Male <span className="legend-dot female" />Female</div>
      <div className="recharts-chart-frame">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={demographicsChartData} margin={{ top: 13, right: 10, bottom: 20, left: 2 }}>
            <defs>
              <linearGradient id="male-area-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8dbfc0" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#8dbfc0" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="female-area-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b9dfe0" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#b9dfe0" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e5e8e9" strokeDasharray="2 4" />
            <XAxis
              dataKey="time"
              ticks={dashboardHourTicks}
              interval={0}
              tickFormatter={(value: string) => `${Number(value.slice(0, 2))}:00`}
              tick={{ fill: '#65696b', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#d8dcde' }}
              label={{ value: 'Time', position: 'insideBottom', offset: -18, fill: '#293443', fontSize: 13 }}
            />
            <YAxis
              width={38}
              domain={[0, 330]}
              ticks={[0, 50, 100, 150, 200, 250, 330]}
              tick={{ fill: '#727679', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#d8dcde' }}
              label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#293443', fontSize: 13 }}
            />
            <Tooltip
              contentStyle={{ border: '1px solid #dfe3e4', borderRadius: 7, fontSize: 12 }}
              labelStyle={{ color: '#4c5255', marginBottom: 4 }}
              labelFormatter={(value) => `${Number(String(value).slice(0, 2))}:00`}
            />
            <Area
              type="monotone"
              dataKey="male"
              name="Male"
              stroke="#7eb1b3"
              strokeWidth={2}
              fill="url(#male-area-fill)"
              activeDot={{ r: 4, fill: '#7eb1b3', stroke: '#fff', strokeWidth: 2 }}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="female"
              name="Female"
              stroke="#a7d8da"
              strokeWidth={2}
              fill="url(#female-area-fill)"
              activeDot={{ r: 4, fill: '#a7d8da', stroke: '#fff', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
