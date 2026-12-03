import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { registerSchema, type RegisterInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import { AppHeader } from '@/components/ui/AppHeader'
import toast from 'react-hot-toast'

function getPasswordStrength(password: string): { label: string; color: string; width: string } {
  if (!password) return { label: '', color: '#e4e4e7', width: '0%' }
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  if (score <= 2) return { label: 'Lemah', color: '#d61f11', width: '33%' }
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
      <AppHeader
        variant="auth"
        rightSlot={
          <Link
            to="/login"
            className="inline-flex items-center h-9 px-4 rounded-full bg-white text-sm font-semibold text-[#141316] hover:bg-[#f5f4f2] transition-colors"
            style={{ border: '1px solid rgba(20, 19, 22, 0.14)' }}
          >
            Masuk
          </Link>
        }
      />

      <main className="flex-1 flex items-center justify-center px-5 py-10 sm:py-14">
        <div className="w-full max-w-[440px] gt-card space-y-6">
          <div>
            <h1 className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight text-[#141316] m-0">
              Buat akun Genting
            </h1>
            <p className="text-[15px] text-[#52525c] mt-2 mb-0 leading-relaxed">
              Siapkan kartu medis darurat pertamamu dalam 3 menit.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label htmlFor="reg-name" className="block text-sm font-semibold text-[#141316] mb-1.5">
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
              {errors.nama_lengkap && <p className="text-sm text-[#d61f11] mt-1.5 mb-0">{errors.nama_lengkap.message}</p>}
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-semibold text-[#141316] mb-1.5">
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
              {errors.email && <p className="text-sm text-[#d61f11] mt-1.5 mb-0">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="reg-pass" className="block text-sm font-semibold text-[#141316] mb-1.5">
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
                  style={{ top: '50%', transform: 'translateY(-50%)' }}
                  className="absolute right-2 w-9 h-9 rounded-full bg-transparent text-[#52525c] hover:text-[#141316] hover:bg-[#f5f4f2] flex items-center justify-center cursor-pointer transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {passwordValue && (
                <div className="mt-2">
                  <div className="h-1.5 rounded-full bg-[#e4e4e7] overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{ width: strength.width, backgroundColor: strength.color }}
                    />
                  </div>
                  <p className="text-xs text-[#52525c] mt-1 mb-0">
                    Kekuatan kata sandi: <strong className="text-[#141316]">{strength.label}</strong>
                  </p>
                </div>
              )}
              {errors.password && <p className="text-sm text-[#d61f11] mt-1.5 mb-0">{errors.password.message}</p>}
            </div>

            <label
              htmlFor="setuju"
              className="flex items-start gap-2.5 text-sm text-[#52525c] leading-relaxed cursor-pointer"
            >
              <input
                {...register('setuju')}
                id="setuju"
                type="checkbox"
                className="w-4 h-4 mt-1 accent-[#d61f11] flex-shrink-0"
              />
              <span>
                Saya setuju dengan{' '}
                <Link to="/terms" className="underline text-[#141316] font-medium">
                  Syarat layanan
                </Link>{' '}
                dan{' '}
                <Link to="/privacy" className="underline text-[#141316] font-medium">
                  Kebijakan privasi
                </Link>
                , termasuk penyimpanan data kesehatan untuk kartu darurat.
              </span>
            </label>
            {errors.setuju && <p className="text-sm text-[#d61f11] m-0">{errors.setuju.message}</p>}

            <button type="submit" disabled={isSubmitting} className="btn btn--primary w-full">
              {isSubmitting ? 'Membuat akun...' : 'Buat kartu Genting'}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
