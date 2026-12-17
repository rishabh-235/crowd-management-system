export type RealtimeConnectionState = 'disconnected' | 'connecting' | 'connected'

export interface LiveOccupancyEvent {
  ts: number
  siteId: string
  siteOccupancy: number
  zoneId: string
  zoneOccupancy: number
  genderCount: {
    male: number
    female: number
  }
}

export interface LiveOccupancyHistoryPoint {
  ts: number
  siteOccupancy: number
  genderCount: LiveOccupancyEvent['genderCount']
}

export interface LiveSiteSnapshot {
  siteId: string
  ts: number
  siteOccupancy: number
  genderCount: LiveOccupancyEvent['genderCount']
  history: LiveOccupancyHistoryPoint[]
}

export interface RealtimeAlertEvent {
  ts: number
  eventId: string
  direction: string
  personName: string
  severity: string
  zoneName: string
  zoneId: string
  siteName: string
  siteId: string
}

export interface SimulationStreamEvent extends RealtimeAlertEvent {
  type: string
}

export type RealtimeEvent =
  | { type: 'live_occupancy'; payload: LiveOccupancyEvent }
  | { type: 'alert'; payload: RealtimeAlertEvent }
  | { type: 'sim:event'; payload: SimulationStreamEvent }

export interface RealtimeSocket {
  connect(): void
  disconnect(): void
  on(eventName: string, callback: (event: RealtimeEvent) => void): void
  off(eventName: string, callback: (event: RealtimeEvent) => void): void
}
