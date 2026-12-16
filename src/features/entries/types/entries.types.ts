import type { PaginationParams } from '../../../types/common.types'

export type EntryStatus = 'inside' | 'exited'

export interface CrowdEntry {
  id: string
  siteId: string
  name: string
  enteredAt: string
  exitedAt?: string
  gate?: string
  ticketType?: string
  status: EntryStatus
}

export interface EntriesQueryParams extends PaginationParams {
  siteId?: string
  search?: string
  dateFrom?: string
  dateTo?: string
  status?: EntryStatus
}
