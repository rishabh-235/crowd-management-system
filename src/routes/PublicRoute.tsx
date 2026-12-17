import { Navigate, Outlet } from 'react-router'
import { useAppSelector } from '../app/hooks'
import { APP_ROUTES } from '../lib/constants'

export default function PublicRoute() {
  const accessToken = useAppSelector((state) => state.auth.accessToken)
  return accessToken ? <Navigate to={APP_ROUTES.overview} replace /> : <Outlet />
}
