import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { loginSchema, type LoginInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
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
      <header className="h-[72px] border-b border-black/10 bg-[#f8f7f4] px-6 flex items-center justify-between">
        <Link to="/" className="nav__logo">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>
        <Link to="/register" className="text-sm font-medium text-[#141311] hover:text-[#c92616]">
          Belum punya akun? Daftar
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px] gt-card space-y-6">
          <div>
            <h1 className="text-[32px] font-medium tracking-[-0.03em] leading-tight text-[#141311] m-0">
              Masuk ke Genting
            </h1>
            <p className="text-base text-[#686764] mt-2 mb-0">
              Kelola data medis dan cetak kartu daruratmu.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-[#141311] mb-1.5">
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
              {errors.email && <p className="text-sm text-[#c92616] mt-1 mb-0">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-pass" className="text-sm font-medium text-[#141311]">
                  Kata sandi
                </label>
                <Link to="/forgot-password" className="text-sm text-[#686764] hover:text-[#141311]">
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-transparent border-0 text-[#686764] hover:text-[#141311] cursor-pointer"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-sm text-[#c92616] mt-1 mb-0">{errors.password.message}</p>}
            </div>

            <label htmlFor="remember" className="inline-flex items-center gap-2.5 text-sm text-[#141311] cursor-pointer">
              <input {...register('remember')} id="remember" type="checkbox" className="w-4 h-4 accent-[#c92616]" />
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

            <p className="text-sm text-[#686764] text-center m-0">
              Dengan masuk, kamu menyetujui{' '}
              <Link to="/terms" className="underline text-[#141311]">
                Syarat layanan
              </Link>{' '}
              dan{' '}
              <Link to="/privacy" className="underline text-[#141311]">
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
