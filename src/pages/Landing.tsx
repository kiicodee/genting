import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, 
  Zap, 
  QrCode, 
  Phone, 
  Lock, 
  ChevronDown, 
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CreditCard,
  Printer,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Activity,
  Heart,
  Droplet
} from 'lucide-react'
import { PhysicalIDCard } from '@/components/card/PhysicalIDCard'
import type { CardData } from '@/types'

// Sample card data for preview
const SAMPLE_CARD_DATA: Partial<CardData> = {
  user: { nama_lengkap: 'RINA PUTRI', bahasa: 'id' },
  medical: {
    user_id: 'demo',
    golongan_darah: 'O',
    rhesus: '+',
    catatan_penting: 'EpiPen ada di kantong ransel merah',
    updated_at: '2026-11-14T10:00:00Z',
  },
  allergies: [
    { id: '1', user_id: 'demo', tipe: 'drug', nama: 'Penisilin', reaksi: 'Sesak napas', keparahan: 'berat' },
    { id: '2', user_id: 'demo', tipe: 'food', nama: 'Udang', reaksi: 'Ruam', keparahan: 'sedang' },
  ],
  conditions: [{ id: '1', user_id: 'demo', nama: 'Asma' }],
  contacts: [
    { id: '1', user_id: 'demo', nama: 'Ibu Rina', hubungan: 'Orang tua', telepon: '0812-3456-7890', prioritas: 1 },
    { id: '2', user_id: 'demo', nama: 'Ayah Rina', hubungan: 'Orang tua', telepon: '0812-9876-5432', prioritas: 2 },
  ],
  visibility: {
    user_id: 'demo',
    tampilkan_tanggal_lahir: true,
    tampilkan_alergi_obat: true,
    tampilkan_alergi_makanan: true,
    tampilkan_kondisi: true,
    tampilkan_catatan: true,
    tampilkan_kontak_sekunder: true,
  },
}

// Biconcave Red Blood Cell (Erythrocyte) Component
function RedBloodCell({ className = '', style = {} }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} style={style}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_20px_rgba(230,0,0,0.35)]">
        <defs>
          <radialGradient id="rbc-gradient" cx="38%" cy="36%" r="62%">
            <stop offset="0%" stopColor="#ff5e5e" />
            <stop offset="35%" stopColor="#e60000" />
            <stop offset="70%" stopColor="#990000" />
            <stop offset="100%" stopColor="#450000" />
          </radialGradient>
        </defs>
        {/* Main Toroidal Cell Body */}
        <ellipse cx="50" cy="50" rx="44" ry="40" fill="url(#rbc-gradient)" />
        {/* Inner Concave Dimple */}
        <ellipse cx="48" cy="48" rx="20" ry="17" fill="#3b0000" opacity="0.65" />
        <ellipse cx="46" cy="46" rx="15" ry="12" fill="#200000" opacity="0.5" />
      </svg>
    </div>
  )
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? 'bg-void/95 backdrop-blur-md border-b border-mist/80' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-display font-black text-xl text-bone-50 tracking-wider">
          GENTING<span className="text-genting-500">.</span>
        </span>
        <div className="hidden md:flex items-center gap-8">
          <a href="#cara-kerja" className="text-bone-400 hover:text-bone-100 text-sm transition-colors">Cara Kerja</a>
          <a href="#preview" className="text-bone-400 hover:text-bone-100 text-sm transition-colors">Kartu Medis</a>
          <Link to="/login" className="text-bone-400 hover:text-bone-100 text-sm transition-colors">Masuk</Link>
          <Link to="/register" className="btn-primary text-sm px-5 py-2">Daftar</Link>
        </div>
        <div className="md:hidden flex items-center gap-3">
          <Link to="/login" className="text-bone-400 text-sm">Masuk</Link>
          <Link to="/register" className="btn-primary text-sm px-4 py-2">Daftar</Link>
        </div>
      </div>
    </nav>
  )
}

const HERO_SLIDES = [
  {
    id: 'ambulance',
    title: 'Unit Ambulans & Sirine Malam',
    subtitle: 'Respon Cepat Paramedis di Lokasi Kejadian',
    url: 'https://images.unsplash.com/photo-1642438114426-bad6b9ce05da?auto=format&fit=crop&w=1600&q=80',
    tag: 'RESPON DARURAT',
  },
  {
    id: 'trauma',
    title: 'Tim Bedah & Trauma Darurat',
    subtitle: 'Tindakan Kritis Rumah Sakit',
    url: 'https://images.unsplash.com/photo-1512102438733-bfa4ed29aef7?auto=format&fit=crop&w=1600&q=80',
    tag: 'PENANGANAN ICU',
  },
  {
    id: 'blood',
    title: 'Mikroskopik Sel Darah (Eritrosit)',
    subtitle: 'Analisis Golongan Darah & Rhesus Vital',
    url: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1600&q=80',
    tag: 'BIOLOGI MEDIS',
  },
  {
    id: 'city-rescue',
    title: 'Armada Evakuasi Darurat',
    subtitle: 'Lampu Strobo Paramedis Menembus Kemacetan',
    url: 'https://images.unsplash.com/photo-1762805080882-84c2d3855963?auto=format&fit=crop&w=1600&q=80',
    tag: 'EVAKUASI CEPAT',
  },
]

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center px-6 pt-28 pb-20 overflow-hidden">
      {/* 1. Cinematic Background Atmosphere (Light Scrim for Text, Radiant on the Right) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-40' : 'opacity-0'
              }`}
            >
              <img
                src={slide.url}
                alt={slide.title}
                className="w-full h-full object-cover object-center filter contrast-125 saturate-125 scale-105"
              />
            </div>
          )
        })}

        {/* Soft directional scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/90 lg:via-void/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/70" />
      </div>

      {/* 2. Floating Animated 3D Red Blood Cells (Erythrocytes) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <RedBloodCell 
          className="absolute -top-10 -left-10 w-44 h-44 opacity-40 animate-float-slow" 
        />
        <RedBloodCell 
          className="absolute top-1/4 right-[5%] w-32 h-32 opacity-35 animate-float-medium" 
        />
        <RedBloodCell 
          className="absolute bottom-16 left-[10%] w-36 h-36 opacity-30 animate-float-slow" 
          style={{ animationDelay: '2s' }}
        />
        <RedBloodCell 
          className="absolute bottom-32 right-[25%] w-24 h-24 opacity-25 animate-float-fast" 
          style={{ animationDelay: '1s' }}
        />
      </div>

      {/* 3. Radial Glow Backdrop */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-genting-900/20 rounded-full blur-[140px] pointer-events-none" />

      {/* 4. Active Animated Cardiograph / Heartbeat Baseline */}
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none opacity-20 overflow-hidden">
        <svg viewBox="0 0 1000 60" className="w-full h-full text-genting-500" preserveAspectRatio="none">
          <path 
            d="M 0 30 L 200 30 L 210 15 L 220 45 L 230 5 L 240 55 L 250 25 L 260 30 L 500 30 L 510 15 L 520 45 L 530 5 L 540 55 L 550 25 L 560 30 L 800 30 L 810 15 L 820 45 L 830 5 L 840 55 L 850 25 L 860 30 L 1000 30" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
          />
        </svg>
      </div>

      {/* 5. Main Hero Content Layout */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Headline & Value Proposition */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-genting-950/90 border border-genting-800 text-genting-400 text-xs font-semibold tracking-wider shadow-sm">
            <Droplet size={14} className="fill-genting-500 text-genting-500 animate-pulse" />
            <span>SISTEM INFORMASI MEDIS DARURAT (ICE)</span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-bone-50 leading-[1.1] tracking-tight">
            Saat darahmu bicara, <span className="text-genting-400">nyawamu terjaga.</span>
          </h1>

          <p className="text-bone-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            Kartu medis darurat fisik dan QR digital. Saat terjadi kecelakaan atau pingsan, paramedis langsung mengetahui golongan darah, alergi fatal, dan kontak keluarga tanpa butuh koneksi internet.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
            <Link to="/register" className="btn-primary text-base px-8 py-4 inline-flex items-center gap-2 justify-center shadow-xl shadow-genting-950/60">
              <QrCode size={18} />
              <span>Buat Kartu Genting</span>
            </Link>
            <a href="#preview" className="btn-secondary text-base px-7 py-4 inline-flex items-center gap-2 justify-center">
              <span>Lihat Format Kartu</span>
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Quick Credibility Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-mist/40 max-w-lg mx-auto lg:mx-0 text-left">
            <div>
              <p className="font-display font-black text-lg sm:text-xl text-genting-400">100%</p>
              <p className="text-[11px] font-mono text-bone-400 uppercase tracking-wider">BEBAS INTERNET</p>
            </div>
            <div>
              <p className="font-display font-black text-lg sm:text-xl text-bone-100">&lt; 1 Detik</p>
              <p className="text-[11px] font-mono text-bone-400 uppercase tracking-wider">RESPON SCAN</p>
            </div>
            <div>
              <p className="font-display font-black text-lg sm:text-xl text-bone-100">85 × 54 mm</p>
              <p className="text-[11px] font-mono text-bone-400 uppercase tracking-wider">PAS DI DOMPET</p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Showcase (High-Def Photo Window + Physical ID Card) */}
        <div className="lg:col-span-5 flex flex-col gap-4 w-full max-w-[450px] mx-auto">
          {/* A. Dedicated Full-Opacity 100% Visible Hero Image Window */}
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/20 bg-abyss shadow-2xl group">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlide
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <img
                    src={slide.url}
                    alt={slide.title}
                    className={`w-full h-full object-cover object-center filter contrast-110 saturate-125 transition-transform duration-[6000ms] ease-out ${
                      isActive ? 'scale-105' : 'scale-100'
                    }`}
                  />
                  {/* Subtle bottom gradient for caption readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                </div>
              )
            })}

            {/* Live Scenario Badge */}
            <div className="absolute top-3 left-3 z-20 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-bone-100 uppercase tracking-wider shadow-md">
              <span className="w-2 h-2 rounded-full bg-genting-500 animate-pulse" />
              <span>{HERO_SLIDES[activeSlide].tag}</span>
            </div>

            {/* Bottom Caption & Controls */}
            <div className="absolute bottom-3 inset-x-3 z-20 flex items-end justify-between gap-2 text-white">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-xs sm:text-sm text-bone-50 leading-tight truncate">
                  {HERO_SLIDES[activeSlide].title}
                </p>
                <p className="text-[10px] text-bone-300 truncate">
                  {HERO_SLIDES[activeSlide].subtitle}
                </p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1.5 flex-shrink-0 bg-black/75 backdrop-blur-md px-2 py-1 rounded-full border border-white/15">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeSlide ? 'w-5 bg-genting-500' : 'w-1.5 bg-white/40 hover:bg-white/70'
                    }`}
                    title={slide.title}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  className="p-0.5 rounded hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                  title="Foto Sebelumnya"
                >
                  <ChevronLeft size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="p-0.5 rounded hover:bg-white/20 text-white/80 hover:text-white transition-colors"
                  title="Foto Selanjutnya"
                >
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* B. Physical Medical ID Card with 3D Flip */}
          <div className="relative">
            <PhysicalIDCard 
              data={SAMPLE_CARD_DATA} 
              interactiveFlip={true}
              showControls={true}
            />
          </div>
        </div>
      </div>

      <a href="#masalah" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-bone-600 hover:text-bone-400 transition-colors animate-bounce">
        <ChevronDown size={22} />
      </a>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(6deg); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(10deg); }
        }
        .animate-float-slow { animation: float-slow 7s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 5s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 4s ease-in-out infinite; }
      `}</style>
    </section>
  )
}

function MasalahSection() {
  const masalah = [
    { 
      icon: Lock, 
      title: 'Ponsel Terkunci', 
      desc: 'Penolong tidak bisa mengakses riwayat alergi atau nomor keluarga dari ponsel yang terlindungi PIN atau FaceID saat korban tidak sadar.',
      image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=600&q=80'
    },
    { 
      icon: AlertTriangle, 
      title: 'Alergi Obat Fatal', 
      desc: 'Pemberian antibiotik atau obat bius yang salah saat darurat dapat berakibat syok anafilaksis jika riwayat alergi tidak diketahui.',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80'
    },
    { 
      icon: Phone, 
      title: 'Keluarga Berjauhan', 
      desc: 'Pengendara motor atau pekerja lapangan yang mengalami kecelakaan membutuhkan satu tombol langsung untuk mengabari keluarga.',
      image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80'
    },
  ]

  return (
    <section id="masalah" className="py-24 px-6 bg-abyss/80 border-t border-mist/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-genting-500 text-xs font-semibold uppercase tracking-widest mb-3">Realita Lapangan</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-bone-50 leading-tight">
            Satu detik menentukan keselamatanmu
          </h2>
          <p className="text-bone-400 text-sm mt-3 leading-relaxed">
            Ketika insiden darurat terjadi, penolong awam dan paramedis berpacu dengan waktu tanpa informasi dasar medis korban.
          </p>
        </div>

        {/* Editorial Photo Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {masalah.map(({ icon: Icon, title, desc, image }) => (
            <div 
              key={title} 
              className="group rounded-2xl overflow-hidden bg-shadow/60 border border-mist/80 hover:border-genting-800 transition-all duration-300 flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative h-44 overflow-hidden bg-void">
                <img 
                  src={image} 
                  alt={title} 
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent" />
                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-void/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-genting-400">
                  <Icon size={18} />
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-bone-50 text-lg mb-2">{title}</h3>
                  <p className="text-bone-400 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaraKerjaSection() {
  const steps = [
    { num: '01', title: 'Lengkapi Profil', desc: 'Isi golongan darah, alergi obat, riwayat penyakit, dan kontak keluarga dalam 3 menit.' },
    { num: '02', title: 'Cetak / Pasang', desc: 'Unduh sebagai wallpaper layar kunci HP atau cetak seukuran kartu ATM untuk disimpan di dompet.' },
    { num: '03', title: 'Siap Saat Darurat', desc: 'Siapapun penolong yang menemukanmu cukup scan QR dengan kamera HP tanpa butuh internet.' },
  ]

  return (
    <section id="cara-kerja" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-genting-500 text-xs font-semibold uppercase tracking-widest mb-3">Cara Kerja</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-bone-50 leading-tight">
            Tiga langkah sederhana
          </h2>
          <p className="text-bone-400 text-sm mt-3">
            Satu kartu ringkas, siap melindungi setiap perjalananmu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(({ num, title, desc }) => (
            <div key={num} className="p-6 rounded-2xl bg-shadow/40 border border-mist/70 text-left relative overflow-hidden group hover:border-bone-600 transition-colors">
              <span className="font-display font-black text-4xl text-bone-800/50 group-hover:text-genting-600/30 transition-colors absolute top-4 right-4 select-none">
                {num}
              </span>
              <div className="w-9 h-9 rounded-lg bg-genting-950 border border-genting-800 flex items-center justify-center text-genting-400 font-bold text-sm mb-4">
                {num}
              </div>
              <h3 className="font-bold text-bone-100 text-lg mb-2">{title}</h3>
              <p className="text-bone-400 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/register" className="btn-primary px-8 py-4 inline-flex items-center gap-2 justify-center">
            <Zap size={18} />
            <span>Mulai Sekarang — Gratis</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

function PreviewSection() {
  return (
    <section id="preview" className="py-24 px-6 bg-abyss/60 border-t border-mist/50 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-genting-950 border border-genting-800 text-genting-400 text-xs font-semibold mb-3">
            <CreditCard size={13} />
            <span>Ukuran Dompet</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-bone-50 mb-3">
            Kartu Fisik
          </h2>
          <p className="text-bone-400 text-sm leading-relaxed">
            Informasi penting yang langsung terbaca saat darurat.
          </p>
        </div>

        {/* Clean Physical Card Canvas with Flip */}
        <div className="my-8">
          <PhysicalIDCard 
            data={SAMPLE_CARD_DATA} 
            interactiveFlip={true}
            showControls={true}
          />
        </div>

        {/* 3 Core Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-8 border-t border-mist/40 text-left">
          <div>
            <h4 className="font-bold text-bone-100 text-sm mb-1.5">Tipografi Jelas</h4>
            <p className="text-bone-400 text-xs leading-relaxed">
              Nama, golongan darah besar, dan nomor kontak utama langsung terlihat tanpa perlu mencari-cari.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-bone-100 text-sm mb-1.5">100% Offline QR</h4>
            <p className="text-bone-400 text-xs leading-relaxed">
              Kamera ponsel dapat memindai teks data kartu di area tanpa sinyal seluler maupun tanpa internet.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-bone-100 text-sm mb-1.5">Siap Cetak Dompet</h4>
            <p className="text-bone-400 text-xs leading-relaxed">
              Ukuran fisik standar 85.6 × 54 mm pas untuk dimasukkan ke slot kartu dompet sehari-hari.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function KeamananSection() {
  const items = [
    { icon: Shield, title: 'Data Terenkripsi', desc: 'Informasi medismu disimpan dengan standar enkripsi aman saat tersimpan di server.' },
    { icon: Lock, title: 'Kendali Visibilitas', desc: 'Kamu yang menentukan bagian mana yang tampil atau disembunyikan di kartu publik.' },
    { icon: QrCode, title: 'Cabut Kapan Saja', desc: 'Jika kartu fisikmu hilang, token tautan online dapat dicabut secara instan dari dashboard.' },
  ]
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-genting-500 text-xs font-semibold uppercase tracking-widest mb-3">Keamanan &amp; Privasi</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-bone-50">
            Datamu, di bawah kendalimu
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl bg-shadow/30 border border-mist/70 text-left">
              <div className="w-11 h-11 rounded-xl bg-genting-950 border border-genting-800 flex items-center justify-center mb-4 text-genting-400">
                <Icon size={20} />
              </div>
              <h3 className="font-bold text-bone-100 text-base mb-1.5">{title}</h3>
              <p className="text-bone-400 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)
  const faqs = [
    { q: 'Apakah Genting gratis?', a: 'Ya, Genting sepenuhnya gratis tanpa biaya tersembunyi.' },
    { q: 'Apakah QR bisa dibaca tanpa internet?', a: 'Ya! Mode offline menyimpan teks data langsung di dalam kode QR sehingga kamera ponsel biasa dapat membacanya di daerah tanpa sinyal.' },
    { q: 'Apakah data saya aman?', a: 'Data medis disimpan dengan enkripsi. Kamu memiliki kontrol penuh untuk menentukan data mana yang ingin ditampilkan pada kartu.' },
    { q: 'Bagaimana jika saya mengganti data medis saya?', a: 'Untuk kartu online, data diperbarui seketika. Untuk mode offline, cukup cetak ulang kartu fisik terbaru dari halaman profil.' },
    { q: 'Apakah penolong perlu memasang aplikasi tambahan?', a: 'Tidak. Cukup arahkan kamera bawaan ponsel Android atau iPhone ke kode QR untuk langsung membaca informasi darurat.' },
  ]
  return (
    <section className="py-24 px-6 bg-abyss/80 border-t border-mist/50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-genting-500 text-xs font-semibold uppercase tracking-widest mb-2">FAQ</p>
          <h2 className="font-display font-black text-3xl text-bone-50">
            Pertanyaan Umum
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <div key={i} className="card-section cursor-pointer rounded-xl border border-mist/70 hover:border-bone-600 transition-colors" onClick={() => setOpen(open === i ? null : i)}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-bone-100 font-medium text-sm">{q}</p>
                <ChevronDown size={16} className={`text-bone-500 flex-shrink-0 transition-transform duration-250 ${open === i ? 'rotate-180' : ''}`} />
              </div>
              {open === i && (
                <p className="mt-3 text-bone-400 text-xs leading-relaxed border-t border-mist/50 pt-3">{a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-genting-950/20 to-void pointer-events-none" />
      <div className="relative z-10 text-center max-w-xl mx-auto">
        <h2 className="font-display font-black text-3xl sm:text-4xl text-bone-50 mb-4">
          Siap sebelum situasi genting terjadi
        </h2>
        <p className="text-bone-400 text-sm mb-8 leading-relaxed">
          Buat kartu identitas medis darurat pertamamu sekarang. Hanya butuh 3 menit.
        </p>
        <Link to="/register" className="btn-primary text-base px-9 py-4 inline-flex items-center gap-2 justify-center shadow-xl shadow-genting-950/60">
          <QrCode size={18} />
          <span>Buat Kartu Genting</span>
        </Link>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-abyss border-t border-mist/80 py-10 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <span className="font-display font-black text-lg text-bone-50">
            GENTING<span className="text-genting-500">.</span>
          </span>
          <div className="flex gap-6 text-xs text-bone-500">
            <Link to="/privacy" className="hover:text-bone-300 transition-colors">Kebijakan Privasi</Link>
            <Link to="/terms" className="hover:text-bone-300 transition-colors">Syarat Layanan</Link>
          </div>
        </div>
        <p className="text-bone-600 text-xs leading-relaxed text-center max-w-2xl mx-auto font-normal">
          Genting hanya menampilkan informasi yang diisi oleh pemilik kartu dan bukan merupakan pengganti diagnosis medis resmi.
        </p>
      </div>
    </footer>
  )
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-void">
      <NavBar />
      <HeroSection />
      <MasalahSection />
      <CaraKerjaSection />
      <PreviewSection />
      <KeamananSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  )
}
