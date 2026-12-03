import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { LoadingScreen } from '@/components/ui/LoadingScreen'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) {
    return <LoadingScreen message="Memeriksa sesi akun..." />
  }
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}
