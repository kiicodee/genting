import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { loginSchema, type LoginInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import { AppHeader } from '@/components/ui/AppHeader'
import toast from 'react-hot-toast'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [showPass, setShowPass] = useState(false)
  const [isDemoLoading, setIsDemoLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginInput) => {
    try {
      await login(data.email, data.password)
      toast.success('Berhasil masuk')
      navigate('/profile')
    } catch {
      toast.error('Email atau kata sandi tidak cocok.')
    }
  }

  const handleDemoLogin = async () => {
    try {
      setIsDemoLoading(true)
      await login('demo@genting.id', 'demo12345')
      toast.success('Masuk ke akun demo')
      navigate('/profile')
    } catch {
      toast.error('Gagal masuk ke akun demo')
    } finally {
      setIsDemoLoading(false)
    }
  }

  return (
    <div className="gt-shell flex flex-col">
      <AppHeader
        variant="auth"
        rightSlot={
          <Link
            to="/register"
            className="inline-flex items-center h-9 px-4 rounded-full bg-white text-sm font-semibold text-[#141316] hover:bg-[#f5f4f2] transition-colors"
            style={{ border: '1px solid rgba(20, 19, 22, 0.14)' }}
          >
            Daftar akun
          </Link>
        }
      />

      <main className="flex-1 flex items-center justify-center px-5 py-10 sm:py-14">
        <div className="w-full max-w-[440px] gt-card space-y-6">
          <div>
            <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight text-[#141316] m-0">
              Masuk ke Genting
            </h1>
            <p className="text-[15px] text-[#52525c] mt-2 mb-0 leading-relaxed">
              Kelola data medis, kontak darurat, dan cetak kartu dompetmu.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-sm font-semibold text-[#141316] mb-1.5">
                Email
              </label>
              <input
                id="login-email"
                {...register('email')}
                type="email"
                className="gt-input"
                placeholder="nama@email.com"
                autoComplete="email"
              />
              {errors.email && <p className="text-sm text-[#d61f11] mt-1.5 mb-0">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-pass" className="text-sm font-semibold text-[#141316]">
                  Kata sandi
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-[#52525c] hover:text-[#141316] transition-colors"
                >
                  Lupa kata sandi?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-pass"
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  className="gt-input pr-12"
                  placeholder="Masukkan kata sandi"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  style={{ top: '50%', transform: 'translateY(-50%)' }}
                  className="absolute right-2 w-9 h-9 rounded-full bg-transparent text-[#52525c] hover:text-[#141316] hover:bg-[#f5f4f2] flex items-center justify-center cursor-pointer transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-sm text-[#d61f11] mt-1.5 mb-0">{errors.password.message}</p>}
            </div>

            <label
              htmlFor="remember"
              className="inline-flex items-center gap-2.5 text-sm text-[#141316] cursor-pointer select-none"
            >
              <input {...register('remember')} id="remember" type="checkbox" className="w-4 h-4 accent-[#d61f11]" />
              <span>Ingat saya di perangkat ini</span>
            </label>

            <button type="submit" disabled={isSubmitting || isDemoLoading} className="btn btn--primary w-full">
              {isSubmitting ? 'Memuat...' : 'Masuk ke akun'}
            </button>
          </form>

          <div className="border-t border-black/10 pt-5 space-y-4">
            <button
              type="button"
              onClick={handleDemoLogin}
              disabled={isSubmitting || isDemoLoading}
              className="btn btn--secondary w-full"
            >
              {isDemoLoading ? 'Memuat...' : 'Coba dengan akun demo'}
            </button>

            <p className="text-xs text-[#52525c] text-center m-0 leading-relaxed">
              Dengan masuk, kamu menyetujui{' '}
              <Link to="/terms" className="underline text-[#141316] font-medium">
                Syarat layanan
              </Link>{' '}
              dan{' '}
              <Link to="/privacy" className="underline text-[#141316] font-medium">
                Kebijakan privasi
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
