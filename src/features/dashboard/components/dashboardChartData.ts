import type { DashboardDateRange } from '../../../layouts/dashboardContext.types'
import type {
  AnalyticsBuckets,
  DemographicsBucket,
  OccupancyBucket,
} from '../types/dashboard.types'
import type { LiveOccupancyHistoryPoint } from '../../realtime/realtime.types'

export interface OccupancyChartPoint {
  label: string
  count: number | null
}

export interface DemographicsChartPoint {
  label: string
  male: number
  female: number
}

export interface DemographicsSegment {
  name: string
  value: number
  color: string
}

interface TimeBucket {
  local?: string
  time?: string
  hour?: string | number
  utc?: string | number
  hourUtc?: string | number
  hourStartUtc?: string | number
  bucketStartUtc?: string | number
  timestamp?: string | number
  timestampUtc?: string | number
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function getBuckets<T>(response: AnalyticsBuckets<T> | undefined): T[] {
  if (!response) return []
  if (Array.isArray(response)) return response as T[]
  return response.buckets
    ?? response.hours
    ?? response.hourlyData
    ?? response.hourlyBuckets
    ?? response.occupancyBuckets
    ?? response.demographicsBuckets
    ?? response.occupancy
    ?? response.demographics
    ?? response.hourlyOccupancy
    ?? response.hourlyDemographics
    ?? response.records
    ?? response.results
    ?? response.data
    ?? []
}

function getTimestamp(bucket: TimeBucket) {
  return bucket.utc ?? bucket.hourStartUtc ?? bucket.bucketStartUtc ?? bucket.hourUtc ?? bucket.timestampUtc ?? bucket.timestamp
}

function getDateInfo(bucket: TimeBucket) {
  const localDateMatch = bucket.local?.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)
  if (localDateMatch) {
    const day = Number(localDateMatch[1])
    const month = Number(localDateMatch[2])
    const year = Number(localDateMatch[3])
    return {
      key: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      label: `${day} ${MONTHS[month - 1] ?? ''}`.trim(),
    }
  }

  const localIsoDateMatch = bucket.local?.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (localIsoDateMatch) {
    const [, year, month, day] = localIsoDateMatch
    return { key: `${year}-${month}-${day}`, label: `${Number(day)} ${MONTHS[Number(month) - 1] ?? ''}`.trim() }
  }

  const timestamp = getTimestamp(bucket)
  if (typeof timestamp === 'number' || (typeof timestamp === 'string' && /^\d+$/.test(timestamp))) {
    const numeric = Number(timestamp)
    const date = new Date(numeric < 1_000_000_000_000 ? numeric * 1000 : numeric)
    if (!Number.isNaN(date.getTime())) {
      const year = date.getUTCFullYear()
      const month = date.getUTCMonth() + 1
      const day = date.getUTCDate()
      return {
        key: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        label: `${day} ${MONTHS[month - 1]}`,
      }
    }
  }
  if (typeof timestamp === 'string') {
    const date = new Date(timestamp)
    if (!Number.isNaN(date.getTime())) {
      const year = date.getUTCFullYear()
      const month = date.getUTCMonth() + 1
      const day = date.getUTCDate()
      return {
        key: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        label: `${day} ${MONTHS[month - 1]}`,
      }
    }
  }
  return { key: 'unknown', label: '—' }
}

function getHourlyLabel(bucket: TimeBucket) {
  const directValue = bucket.local ?? bucket.time ?? bucket.hour
  if (typeof directValue === 'string') {
    const timeMatch = directValue.match(/(?:T|\s)?(\d{1,2}):(\d{2})/)
    if (timeMatch) return `${timeMatch[1].padStart(2, '0')}:${timeMatch[2]}`
  }
  if (typeof directValue === 'number' && directValue >= 0 && directValue < 24) {
    return `${String(directValue).padStart(2, '0')}:00`
  }

  const timestamp = getTimestamp(bucket) ?? directValue
  if (typeof timestamp === 'number' || (typeof timestamp === 'string' && /^\d+$/.test(timestamp))) {
    const numeric = Number(timestamp)
    const date = new Date(numeric < 1_000_000_000_000 ? numeric * 1000 : numeric)
    if (!Number.isNaN(date.getTime())) return `${String(date.getUTCHours()).padStart(2, '0')}:00`
  }
  if (typeof timestamp === 'string') {
    const date = new Date(timestamp)
    if (!Number.isNaN(date.getTime())) return `${String(date.getUTCHours()).padStart(2, '0')}:00`
  }
  return typeof directValue === 'string' ? directValue : '—'
}

function finiteNumber(...values: Array<number | undefined>) {
  return values.find((value) => typeof value === 'number' && Number.isFinite(value))
}

function usesDailyBuckets(range: DashboardDateRange) {
  return range === 'Last 7 days' || range === 'Last 30 days'
}

export function getOccupancyChartData(
  response: AnalyticsBuckets<OccupancyBucket> | undefined,
  range: DashboardDateRange,
): OccupancyChartPoint[] {
  const buckets = getBuckets(response)
  if (!usesDailyBuckets(range)) {
    return buckets.map((bucket) => ({
      label: getHourlyLabel(bucket),
      count: finiteNumber(bucket.avg, bucket.occupancy, bucket.occupancyCount, bucket.averageOccupancy, bucket.avgOccupancy, bucket.count, bucket.value) ?? null,
    }))
  }

  const daily = new Map<string, { label: string; count: number }>()
  buckets.forEach((bucket) => {
    const value = finiteNumber(bucket.avg, bucket.occupancy, bucket.occupancyCount, bucket.averageOccupancy, bucket.avgOccupancy, bucket.count, bucket.value)
    if (value === undefined) return
    const date = getDateInfo(bucket)
    const point = daily.get(date.key) ?? { label: date.label, count: 0 }
    point.count += value
    daily.set(date.key, point)
  })
  return [...daily.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, point]) => ({ label: point.label, count: point.count }))
}

export function getDemographicsChartData(
  response: AnalyticsBuckets<DemographicsBucket> | undefined,
  range: DashboardDateRange,
): DemographicsChartPoint[] {
  const buckets = getBuckets(response)
  if (!usesDailyBuckets(range)) {
    return buckets.map((bucket) => ({
      label: getHourlyLabel(bucket),
      male: finiteNumber(bucket.male, bucket.maleCount) ?? 0,
      female: finiteNumber(bucket.female, bucket.femaleCount) ?? 0,
    }))
  }

  const daily = new Map<string, { label: string; male: number; female: number }>()
  buckets.forEach((bucket) => {
    const male = finiteNumber(bucket.male, bucket.maleCount)
    const female = finiteNumber(bucket.female, bucket.femaleCount)
    if (male === undefined && female === undefined) return
    const date = getDateInfo(bucket)
    const point = daily.get(date.key) ?? { label: date.label, male: 0, female: 0 }
    point.male += male ?? 0
    point.female += female ?? 0
    daily.set(date.key, point)
  })
  return [...daily.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, point]) => point)
}

export function getDemographicsBreakdown(response: AnalyticsBuckets<DemographicsBucket> | undefined): DemographicsSegment[] {
  const buckets = getBuckets(response)
  const male = buckets.reduce((total, bucket) => total + (finiteNumber(bucket.male, bucket.maleCount) ?? 0), 0)
  const female = buckets.reduce((total, bucket) => total + (finiteNumber(bucket.female, bucket.femaleCount) ?? 0), 0)
  const total = male + female
  if (total === 0) return []

  return getDemographicsBreakdownFromCounts({ male, female })
}

export function getDemographicsBreakdownFromCounts(counts: { male: number; female: number }): DemographicsSegment[] {
  const total = counts.male + counts.female
  if (total === 0) return []

  const malePercent = Math.round((counts.male / total) * 100)
  return [
    { name: 'Male', value: malePercent, color: '#86b3b5' },
    { name: 'Female', value: 100 - malePercent, color: '#b9dfe0' },
  ]
}

function formatLiveHourLabel(timestamp: number, timezone: string) {
  let hour: string
  try {
    hour = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(timestamp)
  } catch {
    hour = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'UTC',
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(timestamp)
  }
  return `${hour.padStart(2, '0')}:00`
}

function mergeLivePoints<T extends { label: string }>(
  historical: T[],
  live: Array<{ ts: number; point: T }>,
) {
  const latestLiveByHour = new Map<string, { ts: number; point: T }>()
  live.forEach(({ ts, point }) => {
    const previous = latestLiveByHour.get(point.label)
    if (!previous || ts >= previous.ts) latestLiveByHour.set(point.label, { ts, point })
  })

  const pointsByTime = new Map(historical.map((point) => [point.label, point]))
  latestLiveByHour.forEach(({ point }, label) => pointsByTime.set(label, point))
  const latestLiveEvent = live.reduce<{ ts: number; point: T } | undefined>(
    (latest, point) => !latest || point.ts > latest.ts ? point : latest,
    undefined,
  )
  const latestLiveLabel = latestLiveEvent?.point.label

  return [...pointsByTime.values()]
    .filter((point) => !latestLiveLabel || point.label <= latestLiveLabel)
    .sort((left, right) => left.label.localeCompare(right.label))
}

export function mergeLiveOccupancyPoints(
  historical: OccupancyChartPoint[],
  live: LiveOccupancyHistoryPoint[],
  timezone: string,
): OccupancyChartPoint[] {
  return mergeLivePoints(
    historical,
    live.map((point) => ({
      ts: point.ts,
      point: {
        label: formatLiveHourLabel(point.ts, timezone),
        count: point.siteOccupancy,
      },
    })),
  )
}

export function mergeLiveDemographicsPoints(
  historical: DemographicsChartPoint[],
  live: LiveOccupancyHistoryPoint[],
  timezone: string,
): DemographicsChartPoint[] {
  return mergeLivePoints(
    historical,
    live.map((point) => ({
      ts: point.ts,
      point: {
        label: formatLiveHourLabel(point.ts, timezone),
        male: point.genderCount.male,
        female: point.genderCount.female,
      },
    })),
  )
}

export function getTotalOccupancy(points: OccupancyChartPoint[]) {
  const values = points.flatMap((point) => point.count === null ? [] : [point.count])
  if (values.length === 0) return '—'
  const total = values.reduce((sum, value) => sum + value, 0)
  return Math.round(total).toLocaleString()
}
