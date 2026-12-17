import { useState } from 'react'
import { getApiErrorMessage } from '../../../lib/apiError'
import Spinner from '../../../components/feedback/Spinner'
import EntryTableRow from './EntryTableRow'
import EntriesPagination from './EntriesPagination'
import { useEntries } from '../hooks/useEntries'

interface EntriesTableProps {
  siteId: string
  fromUtc: number
  toUtc: number
  isSitesLoading: boolean
}

export default function EntriesTable({ siteId, fromUtc, toUtc, isSitesLoading }: EntriesTableProps) {
  const [page, setPage] = useState(1)
  const query = useEntries({ siteId, fromUtc, toUtc }, page)
  const response = query.currentData

  if (!siteId && isSitesLoading) return <div className="entries-loading"><Spinner label="Loading sites" size={30} /></div>
  if (!siteId) return <p className="entries-message">Select a site to view entry and exit history.</p>
  if (query.isFetching && !response) return <div className="entries-loading"><Spinner label="Loading entry and exit history" size={30} /></div>
  if (query.error && !response) return <p className="dashboard-error" role="alert">{getApiErrorMessage(query.error, 'Could not load entry and exit history')}</p>

  const records = response?.records ?? []
  const totalRecords = response?.totalRecords ?? 0
  const pageCount = response?.totalPages ?? 0

  return (
    <>
      <div className="entries-result-count" aria-live="polite">{totalRecords.toLocaleString()} records</div>
      {records.length === 0 ? <p className="entries-message">No entry and exit records for this period.</p> : (
        <div className="entries-table-wrap">
          <div className="entries-table-scroll">
            <table className="entries-table">
              <thead><tr><th scope="col">Person</th><th scope="col">Zone</th><th scope="col">Severity</th><th scope="col">Entry</th><th scope="col">Exit</th><th scope="col">Dwell Time</th></tr></thead>
              <tbody>{records.map((record) => <EntryTableRow key={`${record.personId}-${record.entryUtc}`} row={record} />)}</tbody>
            </table>
          </div>
        </div>
      )}
      <EntriesPagination page={page} pageCount={pageCount} onPageChange={setPage} />
    </>
  )
}
