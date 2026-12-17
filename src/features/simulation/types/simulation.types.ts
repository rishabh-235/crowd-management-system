export type SimulationNoticeKind = 'success' | 'info' | 'error'

export interface SimulationNotice {
  id: number
  kind: SimulationNoticeKind
  message: string
}

export interface SimulationControlContext {
  isRunning: boolean
  isLoading: boolean
  toggleSimulation: () => Promise<void>
}
