import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'

const sections = [
  {
    title: '1. Deskripsi Layanan',
    content: [
      'Genting adalah aplikasi web yang memungkinkan pengguna membuat dan berbagi kartu identitas medis darurat (ICE Card) berbasis QR.',
      'Kartu Genting dirancang untuk memberikan informasi medis penting kepada penolong pertama (first responder) saat pemilik kartu tidak dapat berkomunikasi.',
      'Layanan tersedia secara gratis untuk semua pengguna terdaftar. Tidak ada fitur berbayar atau langganan.',
      'Genting beroperasi sebagai layanan independen dan bukan merupakan bagian dari sistem layanan kesehatan resmi manapun.',
    ],
  },
  {
    title: '2. Tanggung Jawab Pengguna',
    content: [
      'Kamu bertanggung jawab penuh atas keakuratan data medis yang kamu isi. Genting tidak memverifikasi kebenaran informasi yang kamu masukkan.',
      'Kamu wajib memperbarui kartu jika ada perubahan informasi medis penting — terutama alergi, kondisi, dan kontak darurat.',
      'Kamu tidak boleh mengisi data orang lain tanpa izin mereka yang sah.',
      'Kamu bertanggung jawab menjaga kerahasiaan akun dan password. Segera hubungi kami jika akunmu diakses tanpa izin.',
      'Penggunaan layanan ini untuk tujuan penipuan, penghinaan, atau aktivitas ilegal apapun dilarang keras.',
    ],
  },
  {
    title: '3. Disclaimer Medis',
    content: [
      'Genting BUKAN pengganti saran, diagnosis, atau penanganan medis profesional.',
      'Informasi di kartu Genting hanya membantu penolong pertama mendapatkan konteks awal — keputusan medis tetap menjadi wewenang tenaga kesehatan berlisensi.',
      'Kami tidak bertanggung jawab atas keputusan medis yang diambil berdasarkan informasi di kartu Genting.',
      'Pastikan informasi alergi dan kondisi medis kamu diverifikasi oleh dokter sebelum dicantumkan di kartu.',
    ],
  },
  {
    title: '4. Batasan Tanggung Jawab',
    content: [
      'Genting disediakan "sebagaimana adanya" (as is) tanpa jaminan ketersediaan atau akurasi 100%.',
      'Kami tidak bertanggung jawab atas kerugian langsung atau tidak langsung yang timbul dari penggunaan atau ketidakmampuan menggunakan layanan.',
      'Kami tidak menjamin bahwa QR selalu dapat dibaca dalam semua kondisi — kerusakan fisik, perubahan format, atau masalah teknis dapat memengaruhi keterbacaan.',
      'Dalam mode offline, data tersimpan di QR itu sendiri. Jika QR rusak atau hilang, data tidak dapat dipulihkan oleh kami.',
    ],
  },
  {
    title: '5. Penghentian & Penghapusan Akun',
    content: [
      'Kamu dapat menghapus akun kapan pun melalui Pengaturan Akun. Penghapusan bersifat permanen.',
      'Kami berhak menangguhkan atau menghapus akun yang melanggar syarat ini setelah pemberitahuan, kecuali untuk pelanggaran berat yang memerlukan tindakan segera.',
      'Jika layanan Genting dihentikan secara permanen, kami akan memberikan pemberitahuan minimal 30 hari sebelumnya agar kamu dapat mengunduh data.',
    ],
  },
  {
    title: '6. Perubahan Syarat',
    content: [
      'Kami dapat memperbarui syarat layanan ini. Perubahan material akan diumumkan melalui email terdaftar atau notifikasi di aplikasi.',
      'Penggunaan layanan setelah tanggal berlakunya perubahan dianggap sebagai persetujuan terhadap syarat baru.',
      'Versi terbaru selalu tersedia di halaman ini. Periksa tanggal "terakhir diperbarui" di bagian atas untuk mengetahui versi yang berlaku.',
    ],
  },
]

export default function Terms() {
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
              <FileText size={22} className="text-genting-400" />
            </div>
            <div>
              <p className="text-genting-500 text-xs font-semibold uppercase tracking-widest mb-1">Legal</p>
              <h1 className="font-display font-black text-3xl text-bone-50">Syarat Layanan</h1>
            </div>
          </div>
          <p className="text-bone-500 text-sm mb-12">
            Terakhir diperbarui: 14 November 2026 · Dengan menggunakan Genting, kamu menyetujui syarat berikut.
          </p>

          <div className="card-section mb-6 border-genting-800/50">
            <p className="text-bone-300 text-sm leading-relaxed">
              Harap baca syarat layanan ini dengan seksama sebelum menggunakan Genting. Layanan ini dirancang untuk
              situasi darurat medis — penggunaan yang bertanggung jawab sangat penting untuk keselamatanmu dan orang lain.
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
              Pertanyaan tentang syarat layanan?{' '}
              <a href="mailto:hukum@genting.id" className="text-genting-400 hover:text-genting-300 transition-colors">
                hukum@genting.id
              </a>
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <Link to="/" className="text-bone-500 hover:text-bone-300 text-sm transition-colors">← Beranda</Link>
            <Link to="/privacy" className="text-bone-500 hover:text-bone-300 text-sm transition-colors">Kebijakan Privasi →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
