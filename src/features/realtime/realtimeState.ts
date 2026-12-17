import type {
  LiveOccupancyEvent,
  LiveOccupancyHistoryPoint,
  LiveSiteSnapshot,
} from './realtime.types'

const MAX_HISTORY_POINTS = 120

export function applyLiveOccupancyUpdate(
  current: LiveSiteSnapshot | undefined,
  update: LiveOccupancyEvent,
): LiveSiteSnapshot {
  const isLatest = !current || update.ts >= current.ts
  const genderCount = isLatest ? update.genderCount : current.genderCount
  const historyPoint: LiveOccupancyHistoryPoint = {
    ts: update.ts,
    siteOccupancy: update.siteOccupancy,
    genderCount: update.genderCount,
  }
  const history = [...(current?.history ?? [])]
  const minute = Math.floor(update.ts / 60_000) * 60_000
  const existingPointIndex = history.findIndex(
    (point) => Math.floor(point.ts / 60_000) * 60_000 === minute,
  )

  if (existingPointIndex >= 0) {
    if (update.ts >= history[existingPointIndex].ts) history[existingPointIndex] = historyPoint
  } else {
    history.push(historyPoint)
  }

  history.sort((left, right) => left.ts - right.ts)

  return {
    siteId: update.siteId,
    ts: Math.max(current?.ts ?? 0, update.ts),
    siteOccupancy: isLatest ? update.siteOccupancy : current.siteOccupancy,
    genderCount,
    history: history.slice(-MAX_HISTORY_POINTS),
  }
}
