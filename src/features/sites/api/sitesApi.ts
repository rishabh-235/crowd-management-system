import { baseApi } from '../../../app/api/baseApi'
import { API_ENDPOINTS } from '../../../lib/constants'
import type { Site } from '../types/site.types'

export const sitesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSites: builder.query<Site[], void>({
      query: () => API_ENDPOINTS.sites.list,
      providesTags: [{ type: 'Sites', id: 'LIST' }],
    }),
    getSite: builder.query<Site, string>({
      query: (siteId) => API_ENDPOINTS.sites.detail(siteId),
      providesTags: (_result, _error, siteId) => [{ type: 'Sites', id: siteId }],
    }),
  }),
})

export const { useGetSitesQuery, useGetSiteQuery } = sitesApi
