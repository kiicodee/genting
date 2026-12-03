import { Link } from 'react-router-dom'
import { AppHeader } from '@/components/ui/AppHeader'

const sections = [
  {
    title: '1. Data yang dikumpulkan',
    content: [
      'Informasi akun: nama lengkap, alamat email, dan kata sandi terenkripsi.',
      'Data medis sukarela: golongan darah, rhesus, tanggal lahir, jenis kelamin, alergi obat dan makanan, kondisi medis, dan catatan penting.',
      'Kontak darurat: nama, hubungan, dan nomor telepon keluarga yang kamu tambahkan.',
    ],
  },
  {
    title: '2. Penggunaan data',
    content: [
      'Menampilkan kartu identitas medismu saat kode QR dipindai sesuai pengaturan visibilitas yang kamu aktifkan.',
      'Memungkinkan kamu mengubah, mengekspor, atau menghapus data kapan saja.',
      'Data medis tidak pernah dijual atau digunakan untuk iklan.',
    ],
  },
  {
    title: '3. Penghapusan dan penyimpanan lokal',
    content: [
      'Kamu dapat menghapus akun dan seluruh data kapan pun dari halaman Profil.',
      'QR yang dicetak dalam mode offline menyimpan teks langsung di kartu fisik sehingga tidak dapat dicabut dari server.',
    ],
  },
]

export default function Privacy() {
  return (
    <div className="gt-shell pb-16">
      <AppHeader
        variant="legal"
        rightSlot={
          <Link
            to="/terms"
            className="inline-flex items-center h-9 px-4 rounded-full bg-white text-sm font-semibold text-[#141316] hover:bg-[#f5f4f2] transition-colors"
            style={{ border: '1px solid rgba(20, 19, 22, 0.14)' }}
          >
            Syarat layanan
          </Link>
        }
      />

      <main className="max-w-[740px] mx-auto px-5 py-10">
        <div className="gt-card space-y-8">
          <div>
            <h1 className="text-[32px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-tight m-0 text-[#141316]">
              Kebijakan privasi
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
