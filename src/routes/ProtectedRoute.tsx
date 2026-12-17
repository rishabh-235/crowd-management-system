import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppSelector } from '../app/hooks'
import { APP_ROUTES } from '../lib/constants'

export default function ProtectedRoute() {
  const accessToken = useAppSelector((state) => state.auth.accessToken)
  const location = useLocation()

  if (!accessToken) {
    return <Navigate to={APP_ROUTES.login} replace state={{ from: location }} />
  }

  return <Outlet />
}
