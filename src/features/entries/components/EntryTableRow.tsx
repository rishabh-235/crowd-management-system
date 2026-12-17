import type { CSSProperties } from 'react'

export interface EntryRow {
  name: string
  sex: 'Female' | 'Male'
  entry: string
  exit: string
  dwell: string
  colors: [string, string]
}

export default function EntryTableRow({ row }: { row: EntryRow }) {
  const initials = row.name.split(' ').map((part) => part[0]).join('')
  return (
    <tr>
      <td><div className="entry-name-cell"><span className="entry-avatar" style={{ '--avatar-top': row.colors[0], '--avatar-bottom': row.colors[1] } as CSSProperties} aria-hidden="true">{initials}</span><span>{row.name}</span></div></td>
      <td>{row.sex}</td><td>{row.entry}</td><td>{row.exit}</td><td>{row.dwell}</td>
    </tr>
  )
}
