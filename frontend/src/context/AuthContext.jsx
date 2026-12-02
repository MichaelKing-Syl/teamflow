import { useEffect, useState } from 'react'
import AuthContext from './auth-context.js'
import { getCurrentUser } from '../services/authService'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  const isAuthenticated = Boolean(user)

  useEffect(() => {
    async function restoreSession() {
      try {
        const response = await getCurrentUser()
        setUser(response.user ?? response)
      } catch {
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    restoreSession()
  }, [])

  function setAuthenticatedUser(userData) {
    setUser(userData)
  }

  function clearAuthenticatedUser() {
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated,
    isLoading,
    setIsLoading,
    setAuthenticatedUser,
    clearAuthenticatedUser,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
