import { useOutletContext } from 'react-router'
import type { DashboardOutletContext } from '../../../layouts/dashboardContext.types'
import EntriesTable from '../components/EntriesTable'

export default function CrowdEntriesPage() {
  const { siteId, fromUtc, toUtc, isSitesLoading } = useOutletContext<DashboardOutletContext>()
  return <section aria-label="Crowd entries"><EntriesTable key={`${siteId}-${fromUtc}-${toUtc}`} siteId={siteId} fromUtc={fromUtc} toUtc={toUtc} isSitesLoading={isSitesLoading} /></section>
}
