import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Check } from 'lucide-react'
import { registerSchema, type RegisterInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

function getPasswordStrength(password: string): { label: string; color: string; width: string } {
  if (!password) return { label: '', color: 'bg-mist', width: 'w-0' }
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[A-Z]/.test(password)) score++
  if (/[0-9]/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  if (score <= 2) return { label: 'Lemah', color: 'bg-genting-600', width: 'w-1/3' }
  if (score <= 3) return { label: 'Sedang', color: 'bg-warn', width: 'w-2/3' }
  return { label: 'Kuat', color: 'bg-ok', width: 'w-full' }
}

export default function Register() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [showPass, setShowPass] = useState(false)
  const [passwordValue, setPasswordValue] = useState('')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })

  const strength = getPasswordStrength(passwordValue)

  const onSubmit = async (data: RegisterInput) => {
    try {
      await registerUser(data.email, data.password, data.nama_lengkap)
      toast.success('Akun berhasil dibuat! Selamat datang di Genting.')
      navigate('/profile')
    } catch {
      toast.error('Gagal membuat akun. Coba lagi.')
    }
  }

  return (
    <div className="min-h-screen bg-void flex flex-col">
      <div className="px-6 py-5 flex items-center justify-between border-b border-mist">
        <Link to="/" className="font-display font-black text-xl text-bone-50">GENTING<span className="text-genting-500">.</span></Link>
        <Link to="/login" className="text-bone-400 hover:text-bone-100 text-sm transition-colors">
          Sudah punya akun? <span className="text-genting-400 font-semibold">Masuk</span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <h1 className="font-display font-black text-3xl text-bone-50 mb-2">Buat Akun Genting</h1>
            <p className="text-bone-500 text-sm">Kartu pertamamu siap dalam 3 menit</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
              <label className="block text-bone-300 text-sm font-medium mb-2">Nama Lengkap</label>
              <input
                {...register('nama_lengkap')}
                type="text"
                className="input-field"
                placeholder="Nama kamu"
                autoComplete="name"
              />
              {errors.nama_lengkap && <p className="text-genting-400 text-xs mt-1">{errors.nama_lengkap.message}</p>}
            </div>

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
              <label className="block text-bone-300 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <input
                  {...register('password', { onChange: e => setPasswordValue(e.target.value) })}
                  type={showPass ? 'text' : 'password'}
                  className="input-field pr-12"
                  placeholder="Min. 8 karakter"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-bone-500 hover:text-bone-300"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {passwordValue && (
                <div className="mt-2">
                  <div className="h-1 bg-mist rounded-pill overflow-hidden">
                    <div className={`h-full ${strength.color} ${strength.width} transition-all duration-400`} />
                  </div>
                  <p className="text-xs text-bone-500 mt-1">
                    Kekuatan password: <span className="text-bone-300">{strength.label}</span>
                  </p>
                </div>
              )}
              {errors.password && <p className="text-genting-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-start gap-3">
              <input
                {...register('setuju')}
                id="setuju"
                type="checkbox"
                className="w-4 h-4 mt-0.5 rounded border-mist bg-shadow text-genting-600 focus:ring-genting-500 flex-shrink-0"
              />
              <label htmlFor="setuju" className="text-bone-400 text-sm leading-relaxed">
                Saya setuju dengan{' '}
                <Link to="/terms" className="text-genting-400 hover:text-genting-300">Syarat Layanan</Link>
                {' '}dan{' '}
                <Link to="/privacy" className="text-genting-400 hover:text-genting-300">Kebijakan Privasi</Link>,
                termasuk pemrosesan data kesehatan saya untuk keperluan kartu darurat.
              </label>
            </div>
            {errors.setuju && <p className="text-genting-400 text-xs">{errors.setuju.message}</p>}

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-base">
              {isSubmitting ? 'Membuat Akun...' : 'Buat Akun'}
            </button>
          </form>

          <div className="mt-8 p-4 rounded-card bg-abyss border border-mist">
            <p className="text-bone-500 text-xs text-center mb-3">Apa yang kamu isi setelah daftar:</p>
            <div className="space-y-2">
              {['Golongan darah', 'Alergi obat & makanan', 'Kontak darurat'].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-genting-950 border border-genting-800 flex items-center justify-center flex-shrink-0">
                    <Check size={10} className="text-genting-400" />
                  </div>
                  <p className="text-bone-400 text-xs">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
