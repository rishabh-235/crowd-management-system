import type { DashboardDateRange } from '../layouts/dashboardContext.types'

function getPart(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes) {
  return Number(parts.find((part) => part.type === type)?.value)
}

function getUtcForLocalMidnight(year: number, month: number, day: number, formatter: Intl.DateTimeFormat) {
  const targetUtc = Date.UTC(year, month - 1, day)
  let candidate = targetUtc

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = formatter.formatToParts(new Date(candidate))
    const localAsUtc = Date.UTC(
      getPart(parts, 'year'),
      getPart(parts, 'month') - 1,
      getPart(parts, 'day'),
      getPart(parts, 'hour'),
      getPart(parts, 'minute'),
      getPart(parts, 'second'),
    )
    const correction = targetUtc - localAsUtc
    candidate += correction
    if (correction === 0) break
  }

  return candidate
}

export function getUtcRange(range: DashboardDateRange, timezone = 'UTC', now = Date.now()) {
  let formatter: Intl.DateTimeFormat
  try {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })
  } catch {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })
  }

  const localToday = formatter.formatToParts(new Date(now))
  const year = getPart(localToday, 'year')
  const month = getPart(localToday, 'month')
  const day = getPart(localToday, 'day')
  const utcMidnightForOffset = (offset: number) => {
    const shiftedDate = new Date(Date.UTC(year, month - 1, day + offset))
    return getUtcForLocalMidnight(
      shiftedDate.getUTCFullYear(),
      shiftedDate.getUTCMonth() + 1,
      shiftedDate.getUTCDate(),
      formatter,
    )
  }

  let firstDayOffset = 0
  switch (range) {
    case 'Yesterday':
      firstDayOffset = -1
      break
    case 'Last 7 days':
      firstDayOffset = -6
      break
    case 'Last 30 days':
      firstDayOffset = -29
      break
  }

  const fromUtc = utcMidnightForOffset(firstDayOffset)
  const toUtc = utcMidnightForOffset(1) - 1
  return { fromUtc, toUtc }
}
