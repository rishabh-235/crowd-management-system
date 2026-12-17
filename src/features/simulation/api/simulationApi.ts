import { baseApi } from '../../../app/api/baseApi'
import { API_ENDPOINTS } from '../../../lib/constants'

interface SimulationResponse {
  message: string
}

export const simulationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    startSimulation: builder.mutation<SimulationResponse, void>({
      query: () => ({ url: API_ENDPOINTS.simulation.start, method: 'GET' }),
      invalidatesTags: ['Dashboard', 'Entries'],
    }),
    stopSimulation: builder.mutation<SimulationResponse, void>({
      query: () => ({ url: API_ENDPOINTS.simulation.stop, method: 'GET' }),
      invalidatesTags: ['Dashboard', 'Entries'],
    }),
  }),
})

export const { useStartSimulationMutation, useStopSimulationMutation } = simulationApi
