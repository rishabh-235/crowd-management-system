import { baseApi } from '../../../app/api/baseApi'
import type { DashboardOverview } from '../types/dashboard.types'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardOverview: builder.query<DashboardOverview, string>({
      query: (siteId) => ({ url: '/dashboard/overview', params: { siteId } }),
      providesTags: [{ type: 'Dashboard', id: 'OVERVIEW' }],
    }),
  }),
})

export const { useGetDashboardOverviewQuery } = dashboardApi
