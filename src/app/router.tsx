import { Navigate, createBrowserRouter } from 'react-router'
import AuthLayout from '../layouts/AuthLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import PublicRoute from '../routes/PublicRoute'
import ProtectedRoute from '../routes/ProtectedRoute'
import LoginPage from '../features/auth/pages/LoginPage'
import OverviewPage from '../features/dashboard/pages/OverviewPage'
import CrowdEntriesPage from '../features/entries/pages/CrowdEntriesPage'
import { APP_ROUTES } from '../lib/constants'

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [{ path: APP_ROUTES.login, element: <LoginPage /> }],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: APP_ROUTES.overview, element: <OverviewPage /> },
          { path: APP_ROUTES.entries, element: <CrowdEntriesPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to={APP_ROUTES.overview} replace /> },
])
