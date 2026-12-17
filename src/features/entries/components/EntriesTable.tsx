import { useState } from 'react'
import EntryTableRow from './EntryTableRow'
import type { EntryRow } from './EntryTableRow'

const entries: EntryRow[] = [
  { name: 'Alice Johnson', sex: 'Female', entry: '11:05 AM', exit: '--', dwell: '--', colors: ['#e2c7ad', '#31353b'] },
  { name: 'Brian Smith', sex: 'Male', entry: '11:03 AM', exit: '--', dwell: '--', colors: ['#c4ab8c', '#294047'] },
  { name: 'Catherine Lee', sex: 'Female', entry: '11:00 AM', exit: '--', dwell: '--', colors: ['#dcbd9e', '#30383a'] },
  { name: 'David Brown', sex: 'Male', entry: '10:50 AM', exit: '11:10 AM', dwell: '00:20', colors: ['#d8b493', '#48534c'] },
  { name: 'Eva White', sex: 'Female', entry: '11:20 AM', exit: '11:30 AM', dwell: '00:10', colors: ['#e2c6ae', '#535a5a'] },
  { name: 'Frank Green', sex: 'Male', entry: '11:50 AM', exit: '12:10 AM', dwell: '00:20', colors: ['#cfac8b', '#303e40'] },
  { name: 'Grace Taylor', sex: 'Female', entry: '10:50 AM', exit: '11:10 AM', dwell: '00:20', colors: ['#e0bea0', '#4b5554'] },
  { name: 'Henry Wilson', sex: 'Male', entry: '10:50 AM', exit: '11:10 AM', dwell: '00:20', colors: ['#cfad8e', '#31403e'] },
  { name: 'Isabella Martinez', sex: 'Female', entry: '10:50 AM', exit: '11:10 AM', dwell: '00:20', colors: ['#d4b396', '#333b40'] },
  { name: 'Jack Thompson', sex: 'Male', entry: '10:50 AM', exit: '11:10 AM', dwell: '00:20', colors: ['#d5b48f', '#596a55'] },
  { name: 'Katherine Anderson', sex: 'Female', entry: '10:50 AM', exit: '11:10 AM', dwell: '00:20', colors: ['#e0c3a6', '#334144'] },
]

function EntriesPagination({ page, onPageChange }: { page: number; onPageChange: (page: number) => void }) {
  return (
    <nav className="entries-pagination" aria-label="Entries pages">
      <button className="pagination-button" onClick={() => onPageChange(Math.max(1, page - 1))} aria-label="Previous page">‹</button>
      {[1, 2, 3].map((number) => <button key={number} className={`pagination-button${page === number ? ' current' : ''}`} onClick={() => onPageChange(number)} aria-current={page === number ? 'page' : undefined}>{number}</button>)}
      <button className="pagination-button ellipsis" aria-label="More pages" onClick={() => onPageChange(4)}>…</button>
      <button className={`pagination-button${page === 5 ? ' current' : ''}`} onClick={() => onPageChange(5)} aria-current={page === 5 ? 'page' : undefined}>5</button>
      <button className="pagination-button" onClick={() => onPageChange(Math.min(5, page + 1))} aria-label="Next page">›</button>
    </nav>
  )
}

export default function EntriesTable() {
  const [page, setPage] = useState(1)
  return (
    <>
      <div className="entries-table-wrap">
        <div className="entries-table-scroll">
          <table className="entries-table">
            <thead><tr><th scope="col">Name</th><th scope="col">Sex</th><th scope="col">Entry</th><th scope="col">Exit</th><th scope="col">Dwell Time</th></tr></thead>
            <tbody>{entries.map((entry) => <EntryTableRow key={entry.name} row={entry} />)}</tbody>
          </table>
        </div>
      </div>
      <EntriesPagination page={page} onPageChange={setPage} />
    </>
  )
}
