import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Home, User, Siren, Activity } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-bone-100 flex flex-col justify-between p-6 select-none relative overflow-hidden">
      {/* Background Subtle Medical Grid */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Red ambient blur */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-genting-950/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Bar */}
      <div className="relative z-10 max-w-4xl mx-auto w-full flex items-center justify-between pt-4">
        <Link to="/" className="font-display font-black text-xl text-bone-50">
          GENTING<span className="text-genting-500">.</span>
        </Link>
        <span className="font-mono text-xs text-genting-400 font-bold bg-genting-950 px-3 py-1 rounded-pill border border-genting-900">
          STATUS CODE: 404
        </span>
      </div>

      {/* Main Flatline 404 Stage */}
      <div className="relative z-10 max-w-lg mx-auto w-full text-center py-12 space-y-6">
        {/* ECG Flatline Visual */}
        <div className="w-full max-w-xs mx-auto h-20 relative flex items-center justify-center">
          <svg viewBox="0 0 300 60" className="w-full h-full text-genting-500">
            {/* Flatline with a single dying heartbeat beat */}
            <path 
              d="M 0 30 L 70 30 L 80 15 L 90 45 L 100 30 L 300 30" 
              fill="none" 
              stroke="#E60000" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
            {/* Blinking flatline dot */}
            <circle cx="290" cy="30" r="4" fill="#FF1F1F" className="animate-ping" />
            <circle cx="290" cy="30" r="3" fill="#FFFFFF" />
          </svg>
        </div>

        {/* 404 Number & Title */}
        <div>
          <h1 className="font-display font-black text-6xl sm:text-7xl text-bone-50 tracking-tight leading-none mb-3">
            404
          </h1>
          <p className="font-mono text-sm sm:text-base font-bold text-genting-400 uppercase tracking-widest">
            SINYAL TIDAK DITEMUKAN (FLATLINE)
          </p>
        </div>

        {/* Description */}
        <p className="text-bone-400 text-sm leading-relaxed max-w-md mx-auto">
          Halaman atau tautan kartu darurat yang kamu cari tidak merespons, telah dicabut demi keamanan, atau rute tidak valid.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link 
            to="/" 
            className="btn-primary text-sm px-6 py-3.5 inline-flex items-center justify-center gap-2"
          >
            <Home size={16} />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link 
            to="/profile" 
            className="btn-secondary text-sm px-6 py-3.5 inline-flex items-center justify-center gap-2"
          >
            <User size={16} />
            <span>Buka Profil Medis</span>
          </Link>
        </div>
      </div>

      {/* Footer Emergency Callout */}
      <div className="relative z-10 max-w-4xl mx-auto w-full pb-4 text-center">
        <a 
          href="tel:112"
          className="inline-flex items-center gap-2 text-xs font-mono text-bone-500 hover:text-genting-400 transition-colors"
        >
          <Siren size={14} className="text-genting-500" />
          <span>Keadaan darurat medis di dunia nyata? Segera hubungi 112</span>
        </a>
      </div>
    </div>
  )
}
