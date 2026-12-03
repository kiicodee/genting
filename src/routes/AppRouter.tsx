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
              background: '#141316',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '999px',
              padding: '10px 18px',
              fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
              fontSize: '14px',
              fontWeight: 500,
            },
            success: {
              iconTheme: { primary: '#d61f11', secondary: '#ffffff' },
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
