import { useCallback, useEffect, useState } from 'react'
import { getApiErrorMessage } from '../../../lib/apiError'
import type { SimulationNotice, SimulationNoticeKind } from '../types/simulation.types'
import { useStartSimulationMutation, useStopSimulationMutation } from '../api/simulationApi'

function isConflict(error: unknown) {
  return Boolean(error && typeof error === 'object' && 'status' in error && error.status === 409)
}

export function useSimulationControl() {
  const [isRunning, setIsRunning] = useState(false)
  const [notice, setNotice] = useState<SimulationNotice | null>(null)
  const [startSimulation, startState] = useStartSimulationMutation()
  const [stopSimulation, stopState] = useStopSimulationMutation()
  const isLoading = startState.isLoading || stopState.isLoading

  const notify = useCallback((message: string, kind: SimulationNoticeKind) => {
    setNotice({ id: Date.now(), kind, message })
  }, [])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(null), 5000)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const toggleSimulation = useCallback(async () => {
    const shouldStart = !isRunning
    notify(shouldStart ? 'Starting live occupancy...' : 'Stopping live occupancy...', 'info')

    try {
      const response = shouldStart
        ? await startSimulation().unwrap()
        : await stopSimulation().unwrap()
      setIsRunning(shouldStart)
      notify(response.message || (shouldStart ? 'Simulation started' : 'Simulation stopped'), 'success')
    } catch (error) {
      if (isConflict(error)) {
        setIsRunning(shouldStart)
        notify(
          shouldStart ? 'Simulation is already running.' : 'Simulation is not running.',
          'info',
        )
        return
      }

      notify(
        getApiErrorMessage(error, shouldStart ? 'Could not start simulation.' : 'Could not stop simulation.'),
        'error',
      )
    }
  }, [isRunning, notify, startSimulation, stopSimulation])

  return {
    isRunning,
    isLoading,
    notice,
    toggleSimulation,
    dismissNotice: () => setNotice(null),
  }
}
