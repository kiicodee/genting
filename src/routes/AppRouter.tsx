import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { Toaster } from 'react-hot-toast'
import { ProtectedRoute } from './ProtectedRoute'
import { AuthProvider } from '@/hooks/useAuth'
import { LoadingScreen } from '@/components/ui/LoadingScreen'
import Landing from '@/pages/Landing'

const Login = lazy(() => import('@/pages/Login'))
const Register = lazy(() => import('@/pages/Register'))
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'))
const Profile = lazy(() => import('@/pages/Profile'))
const ProfileQR = lazy(() => import('@/pages/ProfileQR'))
const PublicCard = lazy(() => import('@/pages/PublicCard'))
const Privacy = lazy(() => import('@/pages/Privacy'))
const Terms = lazy(() => import('@/pages/Terms'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function AppShell() {
  const { pathname } = useLocation()
  const isLanding = pathname === '/' || pathname === '/index.html'

  return (
    <>
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/index.html" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/profile/qr" element={<ProtectedRoute><ProfileQR /></ProtectedRoute>} />
          <Route path="/c/:token" element={<PublicCard />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!isLanding && (
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#141311',
              color: '#f8f7f4',
              border: '1px solid rgba(248, 247, 244, 0.14)',
              borderRadius: '10px',
              fontFamily: '"Urbanist", system-ui, sans-serif',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#c92616', secondary: '#f8f7f4' },
            },
          }}
        />
      )}
    </>
  )
}

export function AppRouter() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  )
}
