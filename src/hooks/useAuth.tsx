import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '@/types'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, nama: string) => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
}

const STORAGE_KEY = 'genting_auth_user'

export const AuthCtx = createContext<AuthContextType>({
  user: null,
  loading: false,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
  resetPassword: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored) as User
      }
    } catch (e) {
      console.error('Failed to parse auth user from localStorage', e)
    }
    return null
  })
  const [loading, setLoading] = useState<boolean>(false)

  const login = async (email: string, _password: string): Promise<void> => {
    setLoading(true)
    try {
      await new Promise(res => setTimeout(res, 200))
      const cleanEmail = email.trim()
      const fallbackName = cleanEmail.split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())

      const loggedUser: User = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: cleanEmail,
        nama_lengkap: cleanEmail.toLowerCase().includes('demo') ? 'Budi Santoso' : (fallbackName || 'Pengguna Genting'),
        bahasa: 'id',
        created_at: new Date().toISOString(),
        email_verified_at: new Date().toISOString(),
      }

      setUser(loggedUser)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser))
    } finally {
      setLoading(false)
    }
  }

  const register = async (email: string, _password: string, nama: string): Promise<void> => {
    setLoading(true)
    try {
      await new Promise(res => setTimeout(res, 200))
      const newUser: User = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: email.trim(),
        nama_lengkap: nama.trim(),
        bahasa: 'id',
        created_at: new Date().toISOString(),
        email_verified_at: new Date().toISOString(),
      }

      setUser(newUser)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    } finally {
      setLoading(false)
    }
  }

  const logout = async (): Promise<void> => {
    setLoading(true)
    try {
      await new Promise(res => setTimeout(res, 100))
      setUser(null)
      localStorage.removeItem(STORAGE_KEY)
    } finally {
      setLoading(false)
    }
  }

  const resetPassword = async (_email: string): Promise<void> => {
    setLoading(true)
    try {
      await new Promise(res => setTimeout(res, 200))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCtx.Provider value={{ user, loading, login, register, logout, resetPassword }}>
      {children}
    </AuthCtx.Provider>
  )
}

export function useAuth() {
  return useContext(AuthCtx)
}
