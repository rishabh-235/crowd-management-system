import { baseApi } from '../../../app/api/baseApi'
import type {
  LoginCredentials,
  LoginResponse,
  User,
} from '../types/auth.types'

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginCredentials>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getCurrentUser: builder.query<User, void>({
      query: () => '/auth/me',
      providesTags: [{ type: 'Auth', id: 'CURRENT' }],
    }),
  }),
})

export const { useLoginMutation, useGetCurrentUserQuery } = authApi
