import { baseApi } from '../../../app/api/baseApi'
import { API_ENDPOINTS } from '../../../lib/constants'
import type { DashboardOverview } from '../types/dashboard.types'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardOverview: builder.query<DashboardOverview, string>({
      query: (siteId) => ({ url: API_ENDPOINTS.dashboard.overview, params: { siteId } }),
      providesTags: [{ type: 'Dashboard', id: 'OVERVIEW' }],
    }),
  }),
})

export const { useGetDashboardOverviewQuery } = dashboardApi
