import { Outlet } from 'react-router'

// TODO: Redirect signed-in users if the product requires it.
export default function PublicRoute() {
  return <Outlet />
}
