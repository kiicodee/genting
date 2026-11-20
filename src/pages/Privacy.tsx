import { Link } from 'react-router-dom'
import { Shield } from 'lucide-react'

const sections = [
  {
    title: '1. Data yang Kami Kumpulkan',
    content: [
      'Informasi akun: nama lengkap, alamat email, dan password terenkripsi.',
      'Data medis yang kamu isi secara sukarela: golongan darah, rhesus, tanggal lahir, jenis kelamin, alergi (obat dan makanan), kondisi medis, dan catatan penting.',
      'Kontak darurat: nama, hubungan, dan nomor telepon yang kamu tambahkan.',
      'Data teknis: timestamp pembaruan kartu, preferensi visibilitas field, dan log akses QR (hanya jika kamu menggunakan mode online).',
    ],
  },
  {
    title: '2. Bagaimana Data Digunakan',
    content: [
      'Menampilkan kartu identitas medismu kepada siapa pun yang melakukan scan QR — sesuai pengaturan visibilitas yang kamu pilih.',
      'Memungkinkan kamu mengelola, memperbarui, dan menghapus data kapan pun.',
      'Mengirim email transaksional seperti konfirmasi akun dan tautan reset password.',
      'Kami tidak menggunakan data medismu untuk iklan, profiling, atau tujuan komersial apapun.',
    ],
  },
  {
    title: '3. Enkripsi & Keamanan',
    content: [
      'Data medis dienkripsi saat disimpan di server (encryption at rest).',
      'Semua komunikasi antara browser dan server menggunakan HTTPS (TLS 1.2+).',
      'Password disimpan menggunakan bcrypt — kami tidak pernah menyimpan password dalam bentuk teks.',
      'QR mode online menggunakan token unik yang dapat dicabut kapan pun melalui dashboard kamu.',
    ],
  },
  {
    title: '4. Berbagi Data',
    content: [
      'Kami tidak menjual, menyewakan, atau memperdagangkan data pribadimu kepada pihak ketiga.',
      'Data hanya dibagikan kepada penyedia infrastruktur teknis (database, hosting) yang terikat perjanjian kerahasiaan.',
      'Data medis hanya dapat diakses publik melalui QR code milikmu — dan kamu yang mengontrol visibilitasnya.',
      'Kami mungkin mengungkapkan data jika diwajibkan oleh hukum atau perintah pengadilan yang sah.',
    ],
  },
  {
    title: '5. Hak Penghapusan Data',
    content: [
      'Kamu dapat menghapus seluruh akun dan data terkait kapan pun melalui halaman Pengaturan Akun.',
      'Penghapusan bersifat permanen dan tidak dapat dibatalkan — seluruh data medis, kontak, dan QR aktif akan dihapus.',
      'QR yang telah dicetak dalam mode offline (data tersimpan di QR) tidak dapat "dicabut" karena data ada di kertas/stiker, bukan server kami.',
      'Untuk permintaan penghapusan manual atau pertanyaan privasi, hubungi kami melalui email yang tertera di bawah.',
    ],
  },
  {
    title: '6. Cookie & Penyimpanan Lokal',
    content: [
      'Kami menggunakan localStorage untuk menyimpan sesi login jika kamu memilih "Ingat saya".',
      'Tidak ada cookie pihak ketiga untuk iklan atau analitik eksternal.',
      'Data draft kartu dapat tersimpan sementara di browser untuk mencegah kehilangan data saat mengisi form.',
    ],
  },
]

export default function Privacy() {
  return (
    <div className="min-h-screen bg-void flex flex-col">
      {/* Header */}
      <div className="px-6 py-5 border-b border-mist">
        <Link to="/" className="font-display font-black text-xl text-bone-50">
          GENTING<span className="text-genting-500">.</span>
        </Link>
      </div>

      <div className="flex-1 px-6 py-16">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-card bg-genting-950 border border-genting-900 flex items-center justify-center flex-shrink-0">
              <Shield size={22} className="text-genting-400" />
            </div>
            <div>
              <p className="text-genting-500 text-xs font-semibold uppercase tracking-widest mb-1">Legal</p>
              <h1 className="font-display font-black text-3xl text-bone-50">Kebijakan Privasi</h1>
            </div>
          </div>
          <p className="text-bone-500 text-sm mb-12">
            Terakhir diperbarui: 14 November 2026 · Berlaku untuk semua pengguna Genting.
          </p>

          <div className="card-section mb-6 border-genting-800/50">
            <p className="text-bone-300 text-sm leading-relaxed">
              Genting adalah layanan kartu identitas medis darurat. Karena kami menangani informasi kesehatan,
              kami berkomitmen penuh untuk menjaga privasimu. Kebijakan ini menjelaskan data apa yang kami kumpulkan,
              bagaimana kami menggunakannya, dan hak-hak yang kamu miliki atas data tersebut.
            </p>
          </div>

          <div className="space-y-8">
            {sections.map(({ title, content }) => (
              <section key={title}>
                <h2 className="font-display font-bold text-lg text-bone-100 mb-4">{title}</h2>
                <ul className="space-y-3">
                  {content.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-genting-600 flex-shrink-0 mt-2" />
                      <p className="text-bone-400 text-sm leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-12 p-5 rounded-card bg-abyss border border-mist">
            <p className="text-bone-500 text-sm">
              Pertanyaan tentang privasi?{' '}
              <a href="mailto:privasi@genting.id" className="text-genting-400 hover:text-genting-300 transition-colors">
                privasi@genting.id
              </a>
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <Link to="/" className="text-bone-500 hover:text-bone-300 text-sm transition-colors">← Beranda</Link>
            <Link to="/terms" className="text-bone-500 hover:text-bone-300 text-sm transition-colors">Syarat Layanan →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
