import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="gt-shell flex flex-col">
      <header className="h-[72px] border-b border-black/10 bg-[#f8f7f4] px-6 flex items-center justify-between">
        <Link to="/" className="nav__logo">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>
        <a href="tel:112" className="text-sm font-medium text-[#c92616]">
          Darurat 112
        </a>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-[480px] space-y-5">
          <p className="font-mono text-sm text-[#c92616] m-0">404</p>
          <h1 className="text-[40px] font-medium tracking-[-0.03em] leading-tight m-0">
            Halaman tidak ditemukan
          </h1>
          <p className="text-base text-[#686764] m-0 leading-relaxed">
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
