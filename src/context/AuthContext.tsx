import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'

import { useLocalStorage } from '../hooks/useLocalStorage'

interface AuthUser {
  name: string
  role: 'admin'
}

interface AuthContextValue {
  loggedIn: boolean
  user: AuthUser | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const ADMIN_EMAIL = 'admin@comp4513.ca'
const ADMIN_PASSWORD = 'fashion-forward'

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [loggedIn, setLoggedIn] = useLocalStorage<boolean>('comp4513-auth', false)
  const user: AuthUser | null = loggedIn ? { name: 'Meridian Admin', role: 'admin' } : null

  const login = async (email: string, password: string) => {
    const isValid = email === ADMIN_EMAIL && password === ADMIN_PASSWORD
    setLoggedIn(isValid)
    return isValid
  }

  const logout = () => setLoggedIn(false)

  return (
    <AuthContext.Provider value={{ loggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}

