import {
  Area,
  AreaChart,
  CartesianGrid,
  Label,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { dashboardHourTicks, occupancyChartData } from './dashboardChartData'

export default function OccupancyChart() {
  return (
    <section className="chart-card occupancy-chart-card" aria-label="Overall occupancy chart">
      <h3 className="chart-card-heading">Overall Occupancy</h3>
      <div className="chart-legend"><span className="legend-dot" />Occupancy</div>
      <div className="recharts-chart-frame">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={occupancyChartData} margin={{ top: 15, right: 10, bottom: 19, left: 2 }}>
            <defs>
              <linearGradient id="occupancy-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94c8c8" stopOpacity={0.24} />
                <stop offset="100%" stopColor="#94c8c8" stopOpacity={0.02} />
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
              label={{ value: 'Time', position: 'insideBottom', offset: -17, fill: '#293443', fontSize: 13 }}
            />
            <YAxis
              width={38}
              domain={[0, 250]}
              ticks={[50, 100, 150, 200, 250]}
              tick={{ fill: '#727679', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: '#d8dcde' }}
              label={{ value: 'Count', angle: -90, position: 'insideLeft', fill: '#293443', fontSize: 13 }}
            />
            <Tooltip
              contentStyle={{ border: '1px solid #dfe3e4', borderRadius: 7, fontSize: 12 }}
              labelStyle={{ color: '#4c5255', marginBottom: 4 }}
              formatter={(value) => [value ?? '—', 'Occupancy']}
              labelFormatter={(value) => `${Number(String(value).slice(0, 2))}:00`}
            />
            <ReferenceLine x="16:30" stroke="#bd2e20" strokeDasharray="3 3">
              <Label value="LIVE" position="insideTop" angle={-90} fill="#b52c20" fontSize={8} fontWeight={700} />
            </ReferenceLine>
            <Area
              type="monotone"
              dataKey="count"
              name="Occupancy"
              stroke="#7fb3b5"
              strokeWidth={2}
              fill="url(#occupancy-fill)"
              connectNulls={false}
              activeDot={{ r: 4, fill: '#399999', stroke: '#fff', strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
