export function formatNumber(value: number, locale?: string): string {
  return new Intl.NumberFormat(locale).format(value)
}

export function formatPercent(value: number, locale?: string): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatDwellMinutes(minutes: number | undefined) {
  if (minutes === undefined || !Number.isFinite(minutes)) return '—'
  const totalMinutes = Math.max(0, Math.round(minutes))
  const hours = Math.floor(totalMinutes / 60)
  const remainingMinutes = totalMinutes % 60
  return `${String(hours).padStart(2, '0')}:${String(remainingMinutes).padStart(2, '0')}`
}

export function formatEntryTime(value: string | null | undefined) {
  if (!value) return '—'

  const timeMatch = value.match(/(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?\s*(AM|PM)?/i)
  if (!timeMatch) return '—'

  const hour = Number(timeMatch[1])
  const minute = timeMatch[2]
  const meridiem = timeMatch[3]?.toUpperCase()

  if (meridiem) {
    const normalizedHour = hour % 12 || 12
    return `${String(normalizedHour).padStart(2, '0')}:${minute} ${meridiem}`
  }
  if (hour < 0 || hour > 23) return '—'

  const normalizedHour = hour % 12 || 12
  return `${String(normalizedHour).padStart(2, '0')}:${minute} ${hour >= 12 ? 'PM' : 'AM'}`
}
