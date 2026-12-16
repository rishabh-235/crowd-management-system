import { baseApi } from '../../../app/api/baseApi'
import type { CrowdAlert, AlertsQueryParams } from '../types/alerts.types'

export const alertsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAlerts: builder.query<CrowdAlert[], AlertsQueryParams | void>({
      query: (params) => ({ url: '/alerts', params }),
      providesTags: [{ type: 'Alerts', id: 'LIST' }],
    }),
  }),
})

export const { useGetAlertsQuery } = alertsApi
