import { useEffect, useRef, useState } from 'react'
import { useAppSelector } from '../../app/hooks'
import type { RealtimeClient } from './socket'
import type {
  LiveOccupancyEvent,
  RealtimeAlertEvent,
  RealtimeConnectionState,
  RealtimeEvent,
  SimulationStreamEvent,
} from './realtime.types'

function normalizeTimestamp<T extends { ts: number }>(event: T): T {
  return event.ts < 1_000_000_000_000
    ? { ...event, ts: event.ts * 1000 }
    : event
}

export function useRealtimeUpdates(onUpdate: (event: RealtimeEvent) => void) {
  const token = useAppSelector((state) => state.auth.accessToken)
  const onUpdateRef = useRef(onUpdate)
  const [connectionState, setConnectionState] = useState<RealtimeConnectionState>('disconnected')

  useEffect(() => {
    onUpdateRef.current = onUpdate
  }, [onUpdate])

  useEffect(() => {
    if (!token) {
      setConnectionState('disconnected')
      return
    }

    const accessToken = token
    setConnectionState('connecting')
    let cancelled = false
    let socket: RealtimeClient | undefined

    async function connect() {
      try {
        const { createRealtimeSocket } = await import('./socket')
        if (cancelled) return

        socket = createRealtimeSocket(accessToken)
        socket.on('connect', () => setConnectionState('connected'))
        socket.on('disconnect', () => setConnectionState('disconnected'))
        socket.on('connect_error', () => setConnectionState('disconnected'))
        socket.on('live_occupancy', (payload: LiveOccupancyEvent) => {
          onUpdateRef.current({ type: 'live_occupancy', payload: normalizeTimestamp(payload) })
        })
        socket.on('alert', (payload: RealtimeAlertEvent) => {
          onUpdateRef.current({ type: 'alert', payload: normalizeTimestamp(payload) })
        })
        socket.on('sim:event', (payload: SimulationStreamEvent) => {
          onUpdateRef.current({ type: 'sim:event', payload: normalizeTimestamp(payload) })
        })
        socket.connect()
      } catch {
        if (!cancelled) setConnectionState('disconnected')
      }
    }

    void connect()

    return () => {
      cancelled = true
      socket?.disconnect()
    }
  }, [token])

  return connectionState
}
