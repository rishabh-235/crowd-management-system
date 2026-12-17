export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
  },
  analytics: {
    footfall: '/analytics/footfall',
    dwell: '/analytics/dwell',
    occupancy: '/analytics/occupancy',
    demographics: '/analytics/demographics',
    entryExit: '/analytics/entry-exit',
  },
  simulation: {
    start: '/sim/start',
    stop: '/sim/stop',
  },
  sites: {
    list: '/sites',
    detail: (siteId: string) => `/sites/${encodeURIComponent(siteId)}`,
  },
  alerts: {
    list: '/alerts',
  },
} as const

export const STORAGE_KEYS = {
  authSession: 'crowd-management-auth-session',
} as const

export const API_TAGS = [
  'Auth',
  'Dashboard',
  'Entries',
  'Alerts',
  'Sites',
] as const

export const APP_ROUTES = {
  login: '/login',
  overview: '/',
  entries: '/entries',
} as const

export const DEFAULT_PAGE_SIZE = 50
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const

export const ALERT_SEVERITIES = ['low', 'medium', 'high', 'critical'] as const
