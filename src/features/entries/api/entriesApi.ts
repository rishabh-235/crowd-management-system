import { baseApi } from '../../../app/api/baseApi'
import type { PaginatedResponse } from '../../../types/common.types'
import type { CrowdEntry, EntriesQueryParams } from '../types/entries.types'

export const entriesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEntries: builder.query<PaginatedResponse<CrowdEntry>, EntriesQueryParams>({
      query: (params) => ({ url: '/entries', params }),
      providesTags: [{ type: 'Entries', id: 'LIST' }],
    }),
  }),
})

export const { useGetEntriesQuery } = entriesApi
