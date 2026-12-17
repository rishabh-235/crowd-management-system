import { baseApi } from '../../../app/api/baseApi'
import { API_ENDPOINTS } from '../../../lib/constants'
import type {
  LoginCredentials,
  LoginResponse,
} from '../types/auth.types'

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginCredentials>({
      query: (credentials) => ({
        url: API_ENDPOINTS.auth.login,
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
})

export const { useLoginMutation } = authApi
