import { useState } from 'react'
import AuthContext from './auth-context.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  const isAuthenticated = Boolean(user)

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
