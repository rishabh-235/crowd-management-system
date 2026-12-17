import { DEFAULT_PAGE_SIZE } from '../../../lib/constants'
import { useGetEntryExitHistoryQuery } from '../api/entriesApi'
import type { EntryExitRequest } from '../types/entries.types'

export function useEntries(request: Omit<EntryExitRequest, 'pageSize' | 'pageNumber'>, pageNumber: number) {
  return useGetEntryExitHistoryQuery({
    ...request,
    pageSize: DEFAULT_PAGE_SIZE,
    pageNumber,
  }, { skip: !request.siteId })
}
