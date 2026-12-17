export type UserRole = 'admin' | 'operator' | 'viewer'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user?: User
}
