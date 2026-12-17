import { useState } from 'react'
import type { SubmitEvent as ReactSubmitEvent } from 'react'

import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { useLocation, useNavigate } from 'react-router'
import { useAppDispatch } from '../../../app/hooks'
import { APP_ROUTES } from '../../../lib/constants'
import { useLoginMutation } from '../api/authApi'
import { saveAuthSession } from '../authSessionStorage'
import { setCredentials } from '../authSlice'

function getLoginErrorMessage(error: FetchBaseQueryError | SerializedError | undefined) {
  if (!error) return ''

  if ('status' in error) {
    if (error.status === 'FETCH_ERROR') return 'Unable to reach the server. Check your connection and try again.'
    if (error.status === 401) return 'The email or password is incorrect.'

    if ('data' in error && error.data && typeof error.data === 'object') {
      const data = error.data as Record<string, unknown>
      if (typeof data.message === 'string') return data.message
      if (typeof data.detail === 'string') return data.detail
    }

    return 'Login failed. Please try again.'
  }

  return error.message || 'Login failed. Please try again.'
}

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [responseError, setResponseError] = useState('')
  const [login, { isLoading, error }] = useLoginMutation()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? APP_ROUTES.overview
  const errorMessage = responseError || getLoginErrorMessage(error)

  async function handleSubmit(event: ReactSubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setResponseError('')
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    const result = await login({ email, password })
    if (!('data' in result) || !result.data) return

    const response = result.data
    if (typeof response.token !== 'string' || !response.token.trim()) {
      setResponseError('The login response did not include a token.')
      return
    }

    const authSession = { ...response, token: response.token.trim() }
    saveAuthSession(authSession)
    dispatch(setCredentials(authSession))
    navigate(returnTo, { replace: true })
  }

  return (
    <section className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10">
      <header className="relative flex h-32 items-center justify-center overflow-hidden bg-[#103f40]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 450 136"
          preserveAspectRatio="none"
          fill="none"
        >
          <path d="M0 104 74 72l54 45 48-90 60 70 45-48 63 55 55-69 51 36M177 27l-49 90 108-20 48-48-11 87M236 97l50 39m-158-19 15 19m82-111 61 13 55 42m-3-55-42 55 57 13" stroke="#38b8b1" strokeWidth="1.5" />
          <path d="m0 17 74 55 53-72 49 90 60-20 45 66 63-55 55 69 51-36" stroke="#38b8b1" strokeWidth="1.5" />
        </svg>

        <div className="relative flex items-center gap-2 text-white">
          <svg aria-hidden="true" className="h-10 w-8" viewBox="0 0 36 44" fill="none">
            <path d="M18 2C9.2 2 2.5 8.5 2.5 16.5c0 9.7 12.1 22.7 14.7 25.3.4.4 1.1.1 1.1-.5V30.5c0-.5-.3-.9-.8-1.1-4.5-1.5-7.7-5.7-7.7-10.7 0-6.1 5-11.1 11.1-11.1 2 0 3.9.5 5.5 1.5.5.3 1.1-.1.9-.6C25.5 4.6 22 2 18 2Z" fill="white" />
            <path d="M14 17.5a4.3 4.3 0 0 1 6.1 0m-8.8-2.8a8.2 8.2 0 0 1 11.6 0" stroke="#103f40" strokeWidth="2.3" strokeLinecap="round" />
            <circle cx="17.1" cy="20.6" r="1.6" fill="#103f40" />
          </svg>
          <span className="text-[1.35rem] font-semibold tracking-tight">kloudspot</span>
        </div>
      </header>

      <form className="space-y-5 px-7 py-7 sm:px-8 sm:py-8" onSubmit={handleSubmit} aria-busy={isLoading}>
        <div className="relative">
          <label
            className="absolute -top-2 left-3 z-10 bg-white px-1 text-sm text-slate-600"
            htmlFor="login-id"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            autoComplete="username"
            className="h-14 w-full rounded border border-slate-300 px-3 pt-1 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
            id="login-id"
            name="email"
            placeholder="Enter your email"
            required
            type="email"
          />
        </div>

        <div className="relative">
          <label
            className="absolute -top-2 left-3 z-10 bg-white px-1 text-sm text-slate-600"
            htmlFor="login-password"
          >
            Password <span aria-hidden="true">*</span>
          </label>
          <input
            autoComplete="current-password"
            className="h-14 w-full rounded border border-slate-300 px-3 pr-12 pt-1 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
            id="login-password"
            name="password"
            placeholder="Enter your password"
            required
            type={showPassword ? 'text' : 'password'}
          />
          <button
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-700 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            onClick={() => setShowPassword((visible) => !visible)}
            type="button"
          >
            <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
              {showPassword ? (
                <>
                  <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.1 0 8.5 4.4 9.5 6-.4.7-1.3 1.9-2.7 3M6.2 6.2C4.2 7.5 3 9.3 2.5 11c.8 1.4 2.3 3 4.5 4.2A10.5 10.5 0 0 0 12 17c.8 0 1.5-.1 2.2-.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </>
              ) : (
                <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              )}
              {!showPassword && <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.7" />}
            </svg>
          </button>
        </div>

        {errorMessage && <p className="rounded bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{errorMessage}</p>}

        <button
          className="h-13 w-full rounded-lg bg-teal-600 text-lg font-medium text-white transition hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-wait disabled:opacity-70"
          disabled={isLoading}
          type="submit"
        >
          {isLoading ? 'Logging in…' : 'Login'}
        </button>
      </form>
    </section>
  )
}
