import { baseApi } from '../../../app/api/baseApi'
import { API_ENDPOINTS } from '../../../lib/constants'
import type { EntryExitRequest, EntryExitResponse } from '../types/entries.types'

export const entriesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEntryExitHistory: builder.query<EntryExitResponse, EntryExitRequest>({
      query: (body) => ({ url: API_ENDPOINTS.analytics.entryExit, method: 'POST', body }),
      providesTags: (_result, _error, { siteId }) => [{ type: 'Entries', id: `${siteId}-LIST` }],
    }),
  }),
})

export const { useGetEntryExitHistoryQuery } = entriesApi
