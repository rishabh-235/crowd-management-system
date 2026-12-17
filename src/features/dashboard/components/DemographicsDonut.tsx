import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { demographicsBreakdown } from './dashboardChartData'

export default function DemographicsDonut() {
  return (
    <section className="chart-card demographics-card donut-card">
      <h3 className="chart-card-heading">Chart of Demographics</h3>
      <div className="donut-wrap" role="img" aria-label="Total crowd: 55 percent male and 45 percent female">
        <div className="donut-plot">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={demographicsBreakdown}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={64}
                outerRadius={87}
                startAngle={100}
                endAngle={-260}
                paddingAngle={2}
                cornerRadius={7}
                stroke="#fff"
                strokeWidth={2}
                isAnimationActive={false}
              >
                {demographicsBreakdown.map((segment) => <Cell key={segment.name} fill={segment.color} />)}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value}%`, name]}
                contentStyle={{ border: '1px solid #dfe3e4', borderRadius: 7, fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="donut-copy"><span>Total Crowd</span><strong>100%</strong></div>
      </div>
      <div className="donut-legend">
        <div className="donut-legend-item"><svg className="person-icon" viewBox="0 0 14 25" aria-hidden="true"><circle cx="7" cy="4" r="3" fill="currentColor"/><path d="M3 9c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v8H9v7H5v-7H3V9Z" fill="currentColor"/></svg><span><strong>55%</strong> Males</span></div>
        <div className="donut-legend-item"><svg className="person-icon female" viewBox="0 0 14 25" aria-hidden="true"><circle cx="7" cy="4" r="3" fill="currentColor"/><path d="M3 9c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v8H9v7H5v-7H3V9Z" fill="currentColor"/></svg><span><strong>45%</strong> Females</span></div>
      </div>
    </section>
  )
}
