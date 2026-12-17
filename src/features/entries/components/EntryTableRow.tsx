import type { EntryExitRecord } from '../types/entries.types'
import { formatDwellMinutes, formatEntryTime } from '../../../lib/formatters'

export default function EntryTableRow({ row }: { row: EntryExitRecord }) {
  const initials = row.personName.split(' ').map((part) => part[0]).join('').slice(0, 2)

  return (
    <tr>
      <td><div className="entry-name-cell"><span className="entry-avatar" aria-hidden="true">{initials}</span><span>{row.personName}</span></div></td>
      <td>{row.zoneName}</td>
      <td>{row.severity}</td>
      <td>{formatEntryTime(row.entryLocal)}</td>
      <td>{formatEntryTime(row.exitLocal)}</td>
      <td>{row.dwellMinutes === null ? '—' : formatDwellMinutes(row.dwellMinutes)}</td>
    </tr>
  )
}
