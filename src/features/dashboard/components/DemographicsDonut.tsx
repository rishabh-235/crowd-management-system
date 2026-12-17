import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { DemographicsSegment } from './dashboardChartData'
import Spinner from '../../../components/feedback/Spinner'

interface DemographicsDonutProps {
  data: DemographicsSegment[]
  isLoading: boolean
}

export default function DemographicsDonut({ data, isLoading }: DemographicsDonutProps) {
  const total = data.reduce((sum, segment) => sum + segment.value, 0)
  const hasData = total > 0
  const male = data.find((segment) => segment.name === 'Male')?.value ?? 0
  const female = data.find((segment) => segment.name === 'Female')?.value ?? 0

  return (
    <section className="chart-card demographics-card donut-card">
      <h3 className="chart-card-heading">Chart of Demographics</h3>
      {!hasData && <p className="chart-empty-state">{isLoading ? <Spinner label="Loading demographics" /> : 'No demographics data for this period'}</p>}
      {hasData && <>
        <div className="donut-wrap" role="img" aria-label={`Male ${male} percent, female ${female} percent`}>
          <div className="donut-plot">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={64} outerRadius={87} startAngle={100} endAngle={-260} paddingAngle={2} cornerRadius={7} stroke="#fff" strokeWidth={2} isAnimationActive={false}>
                  {data.map((segment) => <Cell key={segment.name} fill={segment.color} />)}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value}%`, name]} contentStyle={{ border: '1px solid #dfe3e4', borderRadius: 7, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="donut-copy"><span>Total Crowd</span><strong>100%</strong></div>
        </div>
        <div className="donut-legend">
          <div className="donut-legend-item"><svg className="person-icon" viewBox="0 0 14 25" aria-hidden="true"><circle cx="7" cy="4" r="3" fill="currentColor"/><path d="M3 9c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v8H9v7H5v-7H3V9Z" fill="currentColor"/></svg><span><strong>{male}%</strong> Males</span></div>
          <div className="donut-legend-item"><svg className="person-icon female" viewBox="0 0 14 25" aria-hidden="true"><circle cx="7" cy="4" r="3" fill="currentColor"/><path d="M3 9c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v8H9v7H5v-7H3V9Z" fill="currentColor"/></svg><span><strong>{female}%</strong> Females</span></div>
        </div>
      </>}
    </section>
  )
}
