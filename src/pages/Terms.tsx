import { Link } from 'react-router-dom'
import { AppHeader } from '@/components/ui/AppHeader'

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
    <div className="gt-shell pb-16">
      <AppHeader
        variant="legal"
        rightSlot={
          <Link
            to="/privacy"
            className="inline-flex items-center h-9 px-4 rounded-full bg-white text-sm font-semibold text-[#141316] hover:bg-[#f5f4f2] transition-colors"
            style={{ border: '1px solid rgba(20, 19, 22, 0.14)' }}
          >
            Kebijakan privasi
          </Link>
        }
      />

      <main className="max-w-[740px] mx-auto px-5 py-10">
        <div className="gt-card space-y-8">
          <div>
            <h1 className="text-[32px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-tight m-0 text-[#141316]">
              Syarat layanan
            </h1>
            <p className="text-sm text-[#52525c] mt-2 mb-0">Diperbarui 14 November 2026</p>
          </div>

          <div className="space-y-6">
            {sections.map(s => (
              <div key={s.title} className="space-y-2.5">
                <h2 className="text-[20px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">{s.title}</h2>
                <ul className="space-y-2 pl-5 list-disc text-[15px] text-[#141316] leading-relaxed">
                  {s.content.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="pt-5 border-t border-black/10 text-sm m-0">
            <Link to="/" className="underline text-[#141316] font-semibold">
              Kembali ke beranda
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
