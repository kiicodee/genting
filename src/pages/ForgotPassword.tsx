import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validators'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const { resetPassword } = useAuth()
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordInput>({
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
    <div className="min-h-screen bg-void flex flex-col">
      <div className="px-6 py-5 border-b border-mist">
        <Link to="/" className="font-display font-black text-xl text-bone-50">GENTING<span className="text-genting-500">.</span></Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <Link to="/login" className="inline-flex items-center gap-2 text-bone-500 hover:text-bone-300 text-sm mb-8 transition-colors">
            <ArrowLeft size={16} /> Kembali ke login
          </Link>

          {sent ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-ok/10 border border-ok/30 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={28} className="text-ok" />
              </div>
              <h2 className="font-display font-black text-2xl text-bone-50 mb-3">Email terkirim!</h2>
              <p className="text-bone-400 text-sm mb-6">Cek inbox kamu. Tautan reset berlaku 30 menit.</p>
              <Link to="/login" className="btn-secondary w-full flex justify-center">Kembali ke Login</Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-genting-950 border border-genting-900 flex items-center justify-center mx-auto mb-4">
                  <Mail size={28} className="text-genting-400" />
                </div>
                <h1 className="font-display font-black text-3xl text-bone-50 mb-2">Lupa Password</h1>
                <p className="text-bone-500 text-sm">Masukkan emailmu. Kami kirim tautan reset, berlaku 30 menit.</p>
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
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4">
                  {isSubmitting ? 'Mengirim...' : 'Kirim Tautan Reset'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
