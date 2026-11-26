import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { registerSchema, type RegisterInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

function getPasswordStrength(password: string): { label: string; color: string; width: string } {
  if (!password) return { label: '', color: '#d9d7d0', width: '0%' }
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  if (score <= 2) return { label: 'Lemah', color: '#c92616', width: '33%' }
  if (score <= 3) return { label: 'Sedang', color: '#b45309', width: '66%' }
  return { label: 'Kuat', color: '#15803d', width: '100%' }
}

export default function Register() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [showPass, setShowPass] = useState(false)
  const [passwordValue, setPasswordValue] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })

  const strength = getPasswordStrength(passwordValue)

  const onSubmit = async (data: RegisterInput) => {
    try {
      await registerUser(data.email, data.password, data.nama_lengkap)
      toast.success('Akun berhasil dibuat')
      navigate('/profile')
    } catch {
      toast.error('Gagal membuat akun. Coba lagi.')
    }
  }

  return (
    <div className="gt-shell flex flex-col">
      <header className="h-[72px] border-b border-black/10 bg-[#f8f7f4] px-6 flex items-center justify-between">
        <Link to="/" className="nav__logo">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>
        <Link to="/login" className="text-sm font-medium text-[#141311] hover:text-[#c92616]">
          Sudah punya akun? Masuk
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[440px] gt-card space-y-6">
          <div>
            <h1 className="text-[32px] font-medium tracking-[-0.03em] leading-tight text-[#141311] m-0">
              Buat akun Genting
            </h1>
            <p className="text-base text-[#686764] mt-2 mb-0">
              Siapkan kartu medis darurat pertamamu dalam 3 menit.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium text-[#141311] mb-1.5">
                Nama lengkap
              </label>
              <input
                id="reg-name"
                {...register('nama_lengkap')}
                type="text"
                className="gt-input"
                placeholder="Nama lengkap sesuai identitas"
                autoComplete="name"
              />
              {errors.nama_lengkap && <p className="text-sm text-[#c92616] mt-1 mb-0">{errors.nama_lengkap.message}</p>}
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-[#141311] mb-1.5">
                Email
              </label>
              <input
                id="reg-email"
                {...register('email')}
                type="email"
                className="gt-input"
                placeholder="nama@email.com"
                autoComplete="email"
              />
              {errors.email && <p className="text-sm text-[#c92616] mt-1 mb-0">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="reg-pass" className="block text-sm font-medium text-[#141311] mb-1.5">
                Kata sandi
              </label>
              <div className="relative">
                <input
                  id="reg-pass"
                  {...register('password', { onChange: e => setPasswordValue(e.target.value) })}
                  type={showPass ? 'text' : 'password'}
                  className="gt-input pr-12"
                  placeholder="Minimal 8 karakter"
                  autoComplete="new-password"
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
              {passwordValue && (
                <div className="mt-2">
                  <div className="h-1.5 rounded-full bg-[#ebeae7] overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{ width: strength.width, backgroundColor: strength.color }}
                    />
                  </div>
                  <p className="text-xs text-[#686764] mt-1 mb-0">
                    Kekuatan kata sandi: <strong className="text-[#141311]">{strength.label}</strong>
                  </p>
                </div>
              )}
              {errors.password && <p className="text-sm text-[#c92616] mt-1 mb-0">{errors.password.message}</p>}
            </div>

            <label htmlFor="setuju" className="flex items-start gap-2.5 text-sm text-[#686764] leading-relaxed cursor-pointer">
              <input {...register('setuju')} id="setuju" type="checkbox" className="w-4 h-4 mt-1 accent-[#c92616] flex-shrink-0" />
              <span>
                Saya setuju dengan{' '}
                <Link to="/terms" className="underline text-[#141311]">
                  Syarat layanan
                </Link>{' '}
                dan{' '}
                <Link to="/privacy" className="underline text-[#141311]">
                  Kebijakan privasi
                </Link>
                , termasuk penyimpanan data kesehatan untuk kartu darurat.
              </span>
            </label>
            {errors.setuju && <p className="text-sm text-[#c92616] m-0">{errors.setuju.message}</p>}

            <button type="submit" disabled={isSubmitting} className="btn btn--primary w-full">
              {isSubmitting ? 'Membuat akun...' : 'Buat kartu Genting'}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
