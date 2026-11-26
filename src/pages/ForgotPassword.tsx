import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const { resetPassword } = useAuth()
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = async (data: ForgotPasswordInput) => {
    try {
      await resetPassword(data.email)
      setSent(true)
    } catch {
      toast.error('Gagal mengirim email reset. Coba lagi.')
    }
  }

  return (
    <div className="gt-shell flex flex-col">
      <header className="h-[72px] border-b border-black/10 bg-[#f8f7f4] px-6 flex items-center justify-between">
        <Link to="/" className="nav__logo">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>
        <Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141311]">
          <ArrowLeft size={16} />
          <span>Kembali ke masuk</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[420px] gt-card space-y-5">
          {sent ? (
            <div className="space-y-4">
              <CheckCircle size={28} className="text-[#15803d]" />
              <h1 className="text-[28px] font-medium tracking-[-0.02em] m-0">Email reset terkirim</h1>
              <p className="text-base text-[#686764] m-0">
                Periksa kotak masukmu. Tautan pengaturan ulang kata sandi berlaku 30 menit.
              </p>
              <Link to="/login" className="btn btn--primary w-full">
                Kembali ke masuk
              </Link>
            </div>
          ) : (
            <>
              <div>
                <h1 className="text-[28px] font-medium tracking-[-0.02em] m-0">Atur ulang kata sandi</h1>
                <p className="text-base text-[#686764] mt-2 mb-0">
                  Masukkan email akunmu. Kami kirimkan tautan reset berlaku 30 menit.
                </p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="fp-email" className="block text-sm font-medium text-[#141311] mb-1.5">
                    Email
                  </label>
                  <input
                    id="fp-email"
                    {...register('email')}
                    type="email"
                    className="gt-input"
                    placeholder="nama@email.com"
                    autoComplete="email"
                  />
                  {errors.email && <p className="text-sm text-[#c92616] mt-1 mb-0">{errors.email.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn btn--primary w-full">
                  {isSubmitting ? 'Mengirim...' : 'Kirim tautan reset'}
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
