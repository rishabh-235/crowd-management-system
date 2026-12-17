import { STORAGE_KEYS } from '../../lib/constants'
import type { User } from './types/auth.types'

export interface StoredAuthSession {
  token: string
  user?: User
}

function getTokenExpiry(token: string): number | undefined {
  const payload = token.split('.')[1]
  if (!payload || typeof atob !== 'function') return undefined

  try {
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    const claims = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='))) as { exp?: unknown }
    return typeof claims.exp === 'number' ? claims.exp * 1000 : undefined
  } catch {
    return undefined
  }
}

export function readAuthSession(): StoredAuthSession | null {
  if (typeof window === 'undefined') return null

  try {
    const rawSession = window.sessionStorage.getItem(STORAGE_KEYS.authSession)
    if (!rawSession) return null

    const session = JSON.parse(rawSession) as Partial<StoredAuthSession>
    if (typeof session.token !== 'string' || !session.token.trim()) {
      clearAuthSession()
      return null
    }

    const expiresAt = getTokenExpiry(session.token)
    if (expiresAt !== undefined && expiresAt <= Date.now()) {
      clearAuthSession()
      return null
    }

    return {
      token: session.token,
      user: session.user,
    }
  } catch {
    clearAuthSession()
    return null
  }
}

export function saveAuthSession(session: StoredAuthSession): void {
  if (typeof window === 'undefined') return

  try {
    window.sessionStorage.setItem(STORAGE_KEYS.authSession, JSON.stringify(session))
  } catch {
    // Keep the current in-memory session if storage is unavailable.
  }
}

export function clearAuthSession(): void {
  if (typeof window === 'undefined') return

  try {
    window.sessionStorage.removeItem(STORAGE_KEYS.authSession)
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
}
