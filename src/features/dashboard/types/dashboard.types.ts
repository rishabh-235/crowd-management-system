export interface AnalyticsRangeRequest {
  siteId: string
  fromUtc: number
  toUtc: number
}

export interface FootfallResponse extends AnalyticsRangeRequest {
  footfall: number
}

export interface DwellResponse extends AnalyticsRangeRequest {
  avgDwellMinutes: number
  dwellRecords: number
}

export interface OccupancyBucket {
  utc?: number
  local?: string
  avg?: number
  timestamp?: string | number
  timestampUtc?: string | number
  hour?: string | number
  hourUtc?: string | number
  hourStartUtc?: string | number
  bucketStartUtc?: string | number
  time?: string
  occupancy?: number
  occupancyCount?: number
  averageOccupancy?: number
  avgOccupancy?: number
  count?: number
  value?: number
}

export interface DemographicsBucket {
  utc?: number
  local?: string
  timestamp?: string | number
  timestampUtc?: string | number
  hour?: string | number
  hourUtc?: string | number
  hourStartUtc?: string | number
  bucketStartUtc?: string | number
  time?: string
  male?: number
  maleCount?: number
  female?: number
  femaleCount?: number
}

export type AnalyticsBuckets<T> = T[] | {
  siteId?: string
  fromUtc?: number
  toUtc?: number
  timezone?: string
  buckets?: T[]
  hours?: T[]
  hourlyData?: T[]
  hourlyBuckets?: T[]
  occupancyBuckets?: T[]
  demographicsBuckets?: T[]
  occupancy?: T[]
  demographics?: T[]
  hourlyOccupancy?: T[]
  hourlyDemographics?: T[]
  records?: T[]
  results?: T[]
  data?: T[]
}
