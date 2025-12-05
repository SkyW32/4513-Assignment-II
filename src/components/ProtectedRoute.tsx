import type { ReactElement } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'

interface ProtectedRouteProps {
  children: ReactElement
}

/**
 * Redirects visitors to login if admin-only content is requested.
 */
const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { loggedIn } = useAuth()
  const location = useLocation()

  if (!loggedIn) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute

