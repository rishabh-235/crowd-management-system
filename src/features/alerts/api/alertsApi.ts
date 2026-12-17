import { baseApi } from '../../../app/api/baseApi'
import { API_ENDPOINTS } from '../../../lib/constants'
import type { CrowdAlert, AlertsQueryParams } from '../types/alerts.types'

export const alertsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAlerts: builder.query<CrowdAlert[], AlertsQueryParams | void>({
      query: (params) => ({ url: API_ENDPOINTS.alerts.list, params: params ?? undefined }),
      providesTags: [{ type: 'Alerts', id: 'LIST' }],
    }),
  }),
})

export const { useGetAlertsQuery } = alertsApi
