interface EntriesPaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

export default function EntriesPagination({ page, pageCount, onPageChange }: EntriesPaginationProps) {
  if (pageCount <= 1) return null
  const firstPage = Math.max(1, Math.min(page - 2, pageCount - 4))
  const pages = Array.from({ length: Math.min(5, pageCount) }, (_, index) => firstPage + index)

  return (
    <nav className="entries-pagination" aria-label="Entries pages">
      <button className="pagination-button" type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label="Previous page">‹</button>
      {pages.map((number) => <button key={number} type="button" className={`pagination-button${page === number ? ' current' : ''}`} onClick={() => onPageChange(number)} aria-current={page === number ? 'page' : undefined}>{number}</button>)}
      <button className="pagination-button" type="button" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} aria-label="Next page">›</button>
    </nav>
  )
}
