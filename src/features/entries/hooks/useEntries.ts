import { DEFAULT_PAGE_SIZE } from '../../../lib/constants'
import { useGetEntriesQuery } from '../api/entriesApi'
import type { EntriesQueryParams } from '../types/entries.types'

export function useEntries(params: Partial<EntriesQueryParams> = {}) {
  const query = {
    ...params,
    page: params.page ?? 1,
    pageSize: params.pageSize ?? DEFAULT_PAGE_SIZE,
  }

  return useGetEntriesQuery(query)
}
