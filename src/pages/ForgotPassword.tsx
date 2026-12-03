import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import { AppHeader } from '@/components/ui/AppHeader'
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
      <AppHeader
        variant="auth"
        rightSlot={
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-white text-sm font-semibold text-[#141316] hover:bg-[#f5f4f2] transition-colors"
            style={{ border: '1px solid rgba(20, 19, 22, 0.14)' }}
          >
            <ArrowLeft size={15} />
            <span>Masuk</span>
          </Link>
        }
      />

      <main className="flex-1 flex items-center justify-center px-5 py-10 sm:py-14">
        <div className="w-full max-w-[440px] gt-card space-y-5">
          {sent ? (
            <div className="space-y-4">
              <CheckCircle size={28} className="text-[#15803d]" />
              <h1 className="text-[26px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">
                Email reset terkirim
              </h1>
              <p className="text-[15px] text-[#52525c] m-0 leading-relaxed">
                Periksa kotak masukmu. Tautan pengaturan ulang kata sandi berlaku 30 menit.
              </p>
              <Link to="/login" className="btn btn--primary w-full">
                Kembali ke masuk
              </Link>
            </div>
          ) : (
            <>
              <div>
                <h1 className="text-[26px] sm:text-[28px] font-semibold tracking-[-0.03em] m-0 text-[#141316]">
                  Atur ulang kata sandi
                </h1>
                <p className="text-[15px] text-[#52525c] mt-2 mb-0 leading-relaxed">
                  Masukkan email akunmu. Kami kirimkan tautan reset berlaku 30 menit.
                </p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="fp-email" className="block text-sm font-semibold text-[#141316] mb-1.5">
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
                  {errors.email && <p className="text-sm text-[#d61f11] mt-1.5 mb-0">{errors.email.message}</p>}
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
