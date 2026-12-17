import { baseApi } from '../../../app/api/baseApi'
import { API_ENDPOINTS } from '../../../lib/constants'
import type {
  AnalyticsBuckets,
  AnalyticsRangeRequest,
  DemographicsBucket,
  DwellResponse,
  FootfallResponse,
  OccupancyBucket,
} from '../types/dashboard.types'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFootfall: builder.query<FootfallResponse, AnalyticsRangeRequest>({
      query: (body) => ({ url: API_ENDPOINTS.analytics.footfall, method: 'POST', body }),
      providesTags: (_result, _error, { siteId }) => [{ type: 'Dashboard', id: `${siteId}-footfall` }],
    }),
    getDwell: builder.query<DwellResponse, AnalyticsRangeRequest>({
      query: (body) => ({ url: API_ENDPOINTS.analytics.dwell, method: 'POST', body }),
      providesTags: (_result, _error, { siteId }) => [{ type: 'Dashboard', id: `${siteId}-dwell` }],
    }),
    getOccupancy: builder.query<AnalyticsBuckets<OccupancyBucket>, AnalyticsRangeRequest>({
      query: (body) => ({ url: API_ENDPOINTS.analytics.occupancy, method: 'POST', body }),
      providesTags: (_result, _error, { siteId }) => [{ type: 'Dashboard', id: `${siteId}-occupancy` }],
    }),
    getDemographics: builder.query<AnalyticsBuckets<DemographicsBucket>, AnalyticsRangeRequest>({
      query: (body) => ({ url: API_ENDPOINTS.analytics.demographics, method: 'POST', body }),
      providesTags: (_result, _error, { siteId }) => [{ type: 'Dashboard', id: `${siteId}-demographics` }],
    }),
  }),
})

export const {
  useGetFootfallQuery,
  useGetDwellQuery,
  useGetOccupancyQuery,
  useGetDemographicsQuery,
} = dashboardApi
