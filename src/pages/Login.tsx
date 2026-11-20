import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Zap } from 'lucide-react'
import { loginSchema, type LoginInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [showPass, setShowPass] = useState(false)
  const [isDemoLoading, setIsDemoLoading] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginInput) => {
    try {
      await login(data.email, data.password)
      toast.success('Berhasil masuk!')
      navigate('/profile')
    } catch {
      toast.error('Email atau password salah.')
    }
  }

  const handleDemoLogin = async () => {
    try {
      setIsDemoLoading(true)
      await login('demo@genting.id', 'demo12345')
      toast.success('Masuk sebagai Akun Demo')
      navigate('/profile')
    } catch {
      toast.error('Gagal masuk')
    } finally {
      setIsDemoLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-void flex flex-col">
      {/* Top bar */}
      <div className="px-6 py-5 flex items-center justify-between border-b border-mist">
        <Link to="/" className="font-display font-black text-xl text-bone-50">GENTING<span className="text-genting-500">.</span></Link>
        <Link to="/register" className="text-bone-400 hover:text-bone-100 text-sm transition-colors">
          Belum punya akun? <span className="text-genting-400 font-semibold">Daftar</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="font-display font-black text-3xl text-bone-50 mb-2">Masuk ke Genting</h1>
            <p className="text-bone-500 text-sm">Kelola kartu identitas medismu</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
              <label className="block text-bone-300 text-sm font-medium mb-2">Email</label>
              <input
                {...register('email')}
                type="email"
                className="input-field"
                placeholder="kamu@email.com"
                autoComplete="email"
              />
              {errors.email && <p className="text-genting-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-bone-300 text-sm font-medium">Password</label>
                <Link to="/forgot-password" className="text-xs text-bone-500 hover:text-genting-400 transition-colors">
                  Lupa password?
                </Link>
              </div>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  className="input-field pr-12"
                  placeholder="Password kamu"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-bone-500 hover:text-bone-300"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-genting-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-center gap-3">
              <input
                {...register('remember')}
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border-mist bg-shadow text-genting-600 focus:ring-genting-500"
              />
              <label htmlFor="remember" className="text-bone-400 text-sm">Ingat saya</label>
            </div>

            <button type="submit" disabled={isSubmitting || isDemoLoading} className="btn-primary w-full py-4 text-base">
              {isSubmitting ? 'Memuat...' : 'Masuk'}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-mist" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-void px-3 text-bone-500 uppercase tracking-wider">Atau</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={isSubmitting || isDemoLoading}
            className="btn-secondary w-full py-3.5 text-sm flex items-center justify-center gap-2 text-bone-200 border-genting-900/80 hover:border-genting-700 hover:bg-genting-950/40"
          >
            {isDemoLoading ? (
              'Memuat...'
            ) : (
              <>
                <Zap size={16} className="text-amber-400 fill-amber-400" />
                <span>Masuk Cepat (Akun Demo)</span>
              </>
            )}
          </button>

          <p className="text-center text-bone-600 text-xs mt-8">
            Dengan masuk, kamu menyetujui{' '}
            <Link to="/terms" className="text-bone-400 hover:text-bone-200">Syarat Layanan</Link>
            {' '}dan{' '}
            <Link to="/privacy" className="text-bone-400 hover:text-bone-200">Kebijakan Privasi</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
