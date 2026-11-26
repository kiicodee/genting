import { Link } from 'react-router-dom'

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
    <div className="gt-shell">
      <header className="h-[72px] border-b border-black/10 bg-[#f8f7f4] px-6 flex items-center justify-between">
        <Link to="/" className="nav__logo">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>
        <Link to="/terms" className="text-sm font-medium text-[#141311]">
          Syarat layanan
        </Link>
      </header>

      <main className="max-w-[720px] mx-auto px-6 py-14 space-y-8">
        <div>
          <h1 className="text-[40px] font-medium tracking-[-0.03em] leading-tight m-0">Kebijakan privasi</h1>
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
