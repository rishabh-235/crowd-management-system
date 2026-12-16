import { Outlet } from 'react-router'

// TODO: Add the authenticated-user check when the auth state flow is defined.
export default function ProtectedRoute() {
  return <Outlet />
}
