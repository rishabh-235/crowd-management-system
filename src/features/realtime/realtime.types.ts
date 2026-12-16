import type { CrowdAlert } from '../alerts/types/alerts.types'

export type RealtimeConnectionState = 'disconnected' | 'connecting' | 'connected'

export type RealtimeEvent =
  | { type: 'occupancy.updated'; siteId: string; occupancy: number }
  | { type: 'alert.created'; alert: CrowdAlert }

export interface RealtimeSocket {
  connect(): void
  disconnect(): void
  on(eventName: string, callback: (event: RealtimeEvent) => void): void
  off(eventName: string, callback: (event: RealtimeEvent) => void): void
}
