import { useEffect } from 'react'
import type { RealtimeEvent } from './realtime.types'

// TODO: Connect to the realtime transport and subscribe to application events.
export function useRealtimeUpdates(
  _onUpdate: (event: RealtimeEvent) => void,
): void {
  useEffect(() => {}, [])
}
