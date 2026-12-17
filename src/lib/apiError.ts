export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!error || typeof error !== 'object') return fallback

  if ('data' in error && error.data && typeof error.data === 'object') {
    const data = error.data
    if ('errorMessage' in data && typeof data.errorMessage === 'string') return data.errorMessage
    if ('message' in data && typeof data.message === 'string') return data.message
  }

  if ('error' in error && typeof error.error === 'string') return error.error
  if ('message' in error && typeof error.message === 'string') return error.message
  return fallback
}
