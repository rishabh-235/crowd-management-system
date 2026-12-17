import { io } from 'socket.io-client'
import { API_BASE_URL } from '../../lib/constants'

export type RealtimeClient = ReturnType<typeof createRealtimeSocket>

export function createRealtimeSocket(token: string) {
  const serverUrl = new URL(API_BASE_URL, window.location.origin)

  return io(serverUrl.origin, {
    path: '/socket.io',
    autoConnect: false,
    auth: { token },
  })
}

export type { RealtimeEvent, RealtimeSocket } from './realtime.types'
