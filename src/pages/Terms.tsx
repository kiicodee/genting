import { Link } from 'react-router-dom'

const sections = [
  {
    title: '1. Deskripsi layanan',
    content: [
      'Genting adalah aplikasi web gratis untuk membuat kartu identitas medis darurat (ICE) dan kode QR offline maupun online.',
      'Genting beroperasi independen dan bukan bagian dari layanan kesehatan pemerintah atau rumah sakit tertentu.',
    ],
  },
  {
    title: '2. Tanggung jawab pengguna',
    content: [
      'Pemilik kartu bertanggung jawab penuh atas keakuratan golongan darah, alergi, kondisi medis, dan nomor kontak yang diisi.',
      'Perbarui kartu segera bila riwayat alergi atau kontak darurat berubah.',
    ],
  },
  {
    title: '3. Batasan medis',
    content: [
      'Genting bukan pengganti diagnosis, saran, atau tindakan medis profesional.',
      'Informasi di kartu hanya memberi konteks awal kepada penolong pertama; keputusan tindakan tetap berada pada tenaga kesehatan berlisensi.',
    ],
  },
]

export default function Terms() {
  return (
    <div className="gt-shell">
      <header className="h-[72px] border-b border-black/10 bg-[#f8f7f4] px-6 flex items-center justify-between">
        <Link to="/" className="nav__logo">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>
        <Link to="/privacy" className="text-sm font-medium text-[#141311]">
          Kebijakan privasi
        </Link>
      </header>

      <main className="max-w-[720px] mx-auto px-6 py-14 space-y-8">
        <div>
          <h1 className="text-[40px] font-medium tracking-[-0.03em] leading-tight m-0">Syarat layanan</h1>
          <p className="text-sm text-[#686764] mt-2 mb-0">Diperbarui 14 November 2026</p>
        </div>

        <div className="space-y-8">
          {sections.map(s => (
            <section key={s.title} className="space-y-3">
              <h2 className="text-[22px] font-medium m-0">{s.title}</h2>
              <ul className="space-y-2 pl-5 text-base text-[#141311]">
                {s.content.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="pt-4 border-t border-black/10 text-sm">
          <Link to="/" className="underline text-[#141311]">
            Kembali ke beranda
          </Link>
        </p>
      </main>
    </div>
  )
}
