import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../../context/useAuth'
import LoadingSpinner from '../ui/LoadingSpinner'

function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <LoadingSpinner message="Checking authentication..." />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute