import { Link } from 'react-router-dom'
import { AppHeader } from '@/components/ui/AppHeader'

export default function NotFound() {
  return (
    <div className="gt-shell flex flex-col">
      <AppHeader
        variant="auth"
        rightSlot={
          <a
            href="tel:112"
            className="inline-flex items-center h-9 px-4 rounded-full bg-[#fef2f0] text-sm font-semibold text-[#d61f11]"
            style={{ border: '1px solid rgba(214, 31, 17, 0.2)' }}
          >
            Darurat 112
          </a>
        }
      />

      <main className="flex-1 flex items-center justify-center px-5 py-14">
        <div className="w-full max-w-[460px] gt-card space-y-5">
          <p className="font-mono text-sm font-semibold text-[#d61f11] m-0">404</p>
          <h1 className="text-[32px] font-semibold tracking-[-0.03em] leading-tight m-0 text-[#141316]">
            Halaman tidak ditemukan
          </h1>
          <p className="text-[15px] text-[#52525c] m-0 leading-relaxed">
            Tautan kartu yang kamu buka sudah tidak aktif, dicabut oleh pemiliknya, atau alamatnya keliru.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/" className="btn btn--primary">
              Kembali ke beranda
            </Link>
            <Link to="/profile" className="btn btn--secondary">
              Buka profil medis
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
