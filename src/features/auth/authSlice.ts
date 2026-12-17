import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { readAuthSession } from './authSessionStorage'
import type { LoginResponse, User } from './types/auth.types'

interface AuthState {
  accessToken: string | null
  user: User | null
}

const persistedSession = readAuthSession()
const initialState: AuthState = {
  accessToken: persistedSession?.token ?? null,
  user: persistedSession?.user ?? null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<LoginResponse>) {
      state.accessToken = action.payload.token
      state.user = action.payload.user ?? null
    },
    clearCredentials(state) {
      state.accessToken = null
      state.user = null
    },
  },
})

export const { setCredentials, clearCredentials } = authSlice.actions
export default authSlice.reducer
