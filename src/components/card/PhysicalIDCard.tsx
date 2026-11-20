import React, { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { 
  RotateCw, 
  Check, 
  Droplet, 
  AlertTriangle, 
  Phone, 
  Activity, 
  ShieldCheck, 
  Siren,
  Wifi
} from 'lucide-react'
import type { CardData } from '@/types'

export interface PhysicalIDCardProps {
  data?: Partial<CardData>
  qrValue?: string
  defaultSide?: 'front' | 'back'
  interactiveFlip?: boolean
  showControls?: boolean
  printMode?: boolean
  isPrintZone?: boolean
  theme?: 'dark' | 'light'
  showPhoto?: boolean
  photoUrl?: string
  className?: string
}

const DEFAULT_CARD_DATA: CardData = {
  user: { nama_lengkap: 'RINA PUTRI', bahasa: 'id' },
  medical: {
    user_id: 'demo',
    golongan_darah: 'O',
    rhesus: '+',
    catatan_penting: 'EpiPen ada di kantong ransel merah',
    updated_at: '2026-11-14T10:00:00Z',
  },
  allergies: [
    { id: '1', user_id: 'demo', tipe: 'drug', nama: 'Penisilin', keparahan: 'berat' },
    { id: '2', user_id: 'demo', tipe: 'food', nama: 'Udang', keparahan: 'sedang' },
  ],
  conditions: [
    { id: '1', user_id: 'demo', nama: 'Asma' }
  ],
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
  updated_at: '2026-11-14T10:00:00Z',
}

// Metallic EMV Smart Chip Component
function EMVChip({ className = '' }: { className?: string }) {
  return (
    <div 
      className={`w-7 h-5 sm:w-8 sm:h-6 rounded-[3px] bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 p-[1.5px] border border-amber-300/80 shadow-inner relative overflow-hidden flex items-center justify-center flex-shrink-0 ${className}`}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      <div className="w-full h-full border border-amber-900/40 rounded-[2px] grid grid-cols-3 grid-rows-2">
        <div className="border-r border-b border-amber-900/40" />
        <div className="border-r border-b border-amber-900/40" />
        <div className="border-b border-amber-900/40" />
        <div className="border-r border-amber-900/40" />
        <div className="border-r border-amber-900/40" />
        <div />
      </div>
    </div>
  )
}

export function PhysicalIDCard({
  data = {},
  qrValue = 'GENTING - KARTU DARURAT MEDIS\nNama: RINA PUTRI\nGol: O+\nAlergi: Penisilin, Udang\nKontak: 081234567890\ngenting.app/c/demo',
  defaultSide = 'front',
  interactiveFlip = true,
  showControls = true,
  printMode = false,
  isPrintZone = false,
  theme = 'dark',
  showPhoto = true,
  photoUrl,
  className = '',
}: PhysicalIDCardProps) {
  const [side, setSide] = useState<'front' | 'back'>(defaultSide)

  const merged: CardData = {
    ...DEFAULT_CARD_DATA,
    ...data,
    user: { ...DEFAULT_CARD_DATA.user, ...(data.user || {}) },
    medical: { ...DEFAULT_CARD_DATA.medical, ...(data.medical || {}) },
    allergies: data.allergies ?? DEFAULT_CARD_DATA.allergies,
    conditions: data.conditions ?? DEFAULT_CARD_DATA.conditions,
    contacts: data.contacts ?? DEFAULT_CARD_DATA.contacts,
    visibility: { ...DEFAULT_CARD_DATA.visibility, ...(data.visibility || {}) },
  }

  const { user, medical, allergies, conditions, contacts, visibility } = merged

  const bloodType = medical.golongan_darah === 'tidak_tahu'
    ? '?'
    : `${medical.golongan_darah}${medical.rhesus ?? ''}`

  const sortedContacts = [...contacts].sort((a, b) => a.prioritas - b.prioritas)
  const mainContact = sortedContacts[0]

  const drugAllergies = visibility.tampilkan_alergi_obat ? allergies.filter(a => a.tipe === 'drug') : []
  const foodAllergies = visibility.tampilkan_alergi_makanan ? allergies.filter(a => a.tipe === 'food') : []
  const allAllergies = [...drugAllergies, ...foodAllergies]
  const visibleConditions = visibility.tampilkan_kondisi ? conditions : []

  // Default portrait photo
  const defaultPhoto = user.nama_lengkap.toLowerCase().includes('budi') 
    ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
    : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
  const activePhoto = photoUrl || defaultPhoto

  const isDark = theme === 'dark'

  // SISI DEPAN (FRONT SIDE): ID-1 LAYOUT LENGKAP DENGAN PAS FOTO, CHIP, GOL DARAH, KONTAK
  const renderFront = (isPrint = false) => (
    <div 
      className={`relative w-full h-full aspect-[85.6/53.98] select-none flex flex-col justify-between overflow-hidden transition-all ${
        isDark 
          ? 'bg-[#0e0e11] text-bone-100 border border-white/10' 
          : 'bg-white text-slate-900 border border-slate-300'
      } ${
        isPrint 
          ? '!rounded-[3.2mm] !p-3 !border-neutral-500 !shadow-none' 
          : 'rounded-2xl p-4 sm:p-5 shadow-2xl'
      }`}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        colorAdjust: 'exact',
        backgroundColor: isDark ? '#0e0e11' : '#ffffff',
        color: isDark ? '#f5f5f7' : '#0f172a',
        backgroundImage: isDark ? `
          radial-gradient(circle at 100% 0%, rgba(230, 0, 0, 0.22) 0%, transparent 45%),
          radial-gradient(circle at 0% 100%, rgba(255, 255, 255, 0.04) 0%, transparent 40%)
        ` : `
          radial-gradient(circle at 100% 0%, rgba(230, 0, 0, 0.08) 0%, transparent 45%),
          radial-gradient(circle at 0% 100%, rgba(0, 0, 0, 0.02) 0%, transparent 40%)
        `
      }}
    >
      {/* Top Header Row */}
      <div className="flex items-center justify-between border-b pb-1.5" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
        <div className="flex items-center gap-2">
          <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded flex items-center justify-center ${isDark ? 'bg-genting-950 border border-genting-800 text-genting-400' : 'bg-red-50 border border-red-200 text-red-600'}`}>
            <Activity size={13} />
          </div>
          <div>
            <span className={`font-display font-black text-xs sm:text-sm tracking-wider uppercase ${isDark ? 'text-bone-50' : 'text-slate-900'}`}>
              GENTING<span className="text-genting-500">.</span>
            </span>
            <span className={`text-[8px] sm:text-[9px] font-mono uppercase tracking-wider ml-1.5 ${isDark ? 'text-bone-500' : 'text-slate-500'}`}>
              MEDICAL ID
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <EMVChip />
          <Wifi size={13} className={`rotate-90 ${isDark ? 'text-bone-500' : 'text-slate-400'}`} />
        </div>
      </div>

      {/* Main Body: 2 Columns (Data Left, Large Pas Foto Right) */}
      <div className="flex items-stretch justify-between gap-3 my-auto py-1 flex-1">
        {/* Left Column: Complete Medical & Emergency Data */}
        <div className="flex-1 min-w-0 flex flex-col justify-between space-y-1">
          {/* Name */}
          <div>
            <p className={`text-[7.5px] sm:text-[8.5px] font-mono uppercase tracking-wider ${isDark ? 'text-bone-500' : 'text-slate-500'}`}>
              NAMA LENGKAP
            </p>
            <h3 className={`font-sans font-black text-sm sm:text-lg tracking-tight uppercase truncate leading-tight ${isDark ? 'text-bone-50' : 'text-slate-900'}`}>
              {user.nama_lengkap}
            </h3>
          </div>

          {/* Blood Type Badge */}
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-lg border shadow-sm w-fit" style={{
            backgroundColor: isDark ? 'rgba(69, 0, 0, 0.5)' : '#fef2f2',
            borderColor: isDark ? 'rgba(230, 0, 0, 0.45)' : '#fecaca'
          }}>
            <Droplet size={13} className="text-genting-500 fill-genting-500 flex-shrink-0" />
            <div className="flex items-baseline gap-1.5">
              <span className={`text-[7px] sm:text-[8px] font-mono font-bold uppercase leading-none ${isDark ? 'text-genting-300' : 'text-red-700'}`}>
                GOLONGAN
              </span>
              <span className={`font-display font-black text-sm sm:text-base leading-none ${isDark ? 'text-genting-400' : 'text-red-600'}`}>
                {bloodType}
              </span>
            </div>
          </div>

          {/* Contact & Allergies Rows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
            <div className="min-w-0">
              <p className={`text-[7px] sm:text-[8px] font-mono uppercase tracking-wider mb-0.5 flex items-center gap-1 ${isDark ? 'text-bone-500' : 'text-slate-500'}`}>
                <Phone size={8.5} className="text-genting-500" />
                <span className="truncate">KONTAK DARURAT</span>
              </p>
              <p className={`font-bold text-[9.5px] sm:text-xs truncate ${isDark ? 'text-bone-100' : 'text-slate-800'}`}>
                {mainContact ? `${mainContact.nama} (${mainContact.telepon})` : '-'}
              </p>
            </div>

            <div className="min-w-0">
              <p className={`text-[7px] sm:text-[8px] font-mono uppercase tracking-wider mb-0.5 flex items-center gap-1 ${isDark ? 'text-bone-500' : 'text-slate-500'}`}>
                <AlertTriangle size={8.5} className="text-amber-500" />
                <span className="truncate">ALERGI</span>
              </p>
              <p className={`font-bold text-[9.5px] sm:text-xs truncate ${isDark ? 'text-bone-100' : 'text-slate-800'}`}>
                {allAllergies.length > 0 ? allAllergies.map(a => a.nama).join(', ') : 'Tidak Ada'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Large, Prominent Pas Foto ID Portrait (KTP Style) */}
        {showPhoto && (
          <div className="flex flex-col items-center justify-center flex-shrink-0">
            <div className={`relative w-[78px] h-[104px] sm:w-[94px] sm:h-[126px] rounded-lg overflow-hidden border shadow-md flex-shrink-0 ${
              isDark 
                ? 'border-white/20 bg-neutral-900 shadow-black/50' 
                : 'border-slate-300 bg-slate-100'
            }`}>
              <img 
                src={activePhoto} 
                alt={user.nama_lengkap} 
                className="w-full h-full object-cover object-top"
                crossOrigin="anonymous"
              />
              {/* Official Seal / Overlay Watermark */}
              <div className="absolute bottom-0 inset-x-0 bg-black/65 backdrop-blur-[2px] py-0.5 text-center border-t border-white/20">
                <span className="text-[6.5px] sm:text-[7px] font-mono font-bold text-white uppercase tracking-wider">
                  VERIFIED
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  // SISI BELAKANG (BACK SIDE): QR CODE, 112 HOTLINE, CATATAN MEDIS, RESCUE NETWORK
  const renderBack = (isPrint = false) => (
    <div 
      className={`relative w-full h-full aspect-[85.6/53.98] select-none flex flex-col justify-between overflow-hidden transition-all ${
        isDark 
          ? 'bg-[#0e0e11] text-bone-100 border border-white/10' 
          : 'bg-white text-slate-900 border border-slate-300'
      } ${
        isPrint 
          ? '!rounded-[3.2mm] !p-3 !border-neutral-500 !shadow-none' 
          : 'rounded-2xl p-4 sm:p-5 shadow-2xl'
      }`}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        colorAdjust: 'exact',
        backgroundColor: isDark ? '#0e0e11' : '#ffffff',
        color: isDark ? '#f5f5f7' : '#0f172a',
        backgroundImage: isDark ? `
          radial-gradient(circle at 0% 100%, rgba(230, 0, 0, 0.15) 0%, transparent 45%),
          radial-gradient(circle at 100% 0%, rgba(255, 255, 255, 0.03) 0%, transparent 40%)
        ` : `
          radial-gradient(circle at 0% 100%, rgba(230, 0, 0, 0.06) 0%, transparent 45%),
          radial-gradient(circle at 100% 0%, rgba(0, 0, 0, 0.02) 0%, transparent 40%)
        `
      }}
    >
      {/* Top Header Row */}
      <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
        <p className={`text-[8.5px] sm:text-[9.5px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 ${isDark ? 'text-bone-400' : 'text-slate-600'}`}>
          <ShieldCheck size={12} className="text-emerald-500" />
          <span>INFORMASI MEDIS RESMI</span>
        </p>
        <span className={`text-[7.5px] sm:text-[8px] font-mono uppercase tracking-widest ${isDark ? 'text-bone-600' : 'text-slate-400'}`}>
          REVERSE SIDE
        </span>
      </div>

      {/* Middle Row: Medical Details & Clean QR Code */}
      <div className="flex items-center justify-between gap-3 my-auto py-1">
        {/* Left: Medical Notes */}
        <div className="space-y-1.5 flex-1 min-w-0">
          {visibleConditions.length > 0 && (
            <div>
              <p className={`text-[7.5px] sm:text-[8.5px] font-mono uppercase tracking-wider ${isDark ? 'text-bone-500' : 'text-slate-500'}`}>
                KONDISI MEDIS
              </p>
              <p className={`font-semibold text-[10px] sm:text-xs truncate ${isDark ? 'text-bone-100' : 'text-slate-800'}`}>
                {visibleConditions.map(c => c.nama).join(', ')}
              </p>
            </div>
          )}

          {medical.catatan_penting && (
            <div>
              <p className={`text-[7.5px] sm:text-[8.5px] font-mono uppercase tracking-wider ${isDark ? 'text-bone-500' : 'text-slate-500'}`}>
                CATATAN KHUSUS
              </p>
              <p className={`font-medium text-[9px] sm:text-[10px] leading-tight line-clamp-2 ${isDark ? 'text-bone-200' : 'text-slate-700'}`}>
                {medical.catatan_penting}
              </p>
            </div>
          )}

          <div>
            <p className={`text-[7.5px] sm:text-[8.5px] font-mono uppercase tracking-wider ${isDark ? 'text-bone-500' : 'text-slate-500'}`}>
              NOMOR DARURAT
            </p>
            <p className="font-bold text-genting-500 flex items-center gap-1 text-[10px] sm:text-xs">
              <Siren size={11} />
              <span>112 (Nasional Bebas Pulsa)</span>
            </p>
          </div>
        </div>

        {/* Right: High-Resolution Crisp QR Code */}
        <div 
          className="flex flex-col items-center justify-center p-1.5 rounded-lg bg-white text-neutral-900 border border-neutral-300 shadow-sm flex-shrink-0"
          style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
        >
          <QRCodeSVG 
            value={qrValue} 
            size={isPrint ? 64 : 72} 
            level="M" 
            includeMargin={false}
            fgColor="#0A0A0B"
            bgColor="#FFFFFF"
          />
          <p className="font-mono font-bold text-[5.5px] sm:text-[6px] text-neutral-800 mt-0.5 uppercase tracking-tighter">
            PINDAI DATA
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex items-center justify-between pt-1.5 border-t text-[7.5px] sm:text-[8px] font-mono" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)', color: isDark ? '#71717a' : '#94a3b8' }}>
        <span>GENTING RESCUE NETWORK</span>
        <span>BERLAKU SEUMUR HIDUP</span>
      </div>
    </div>
  )

  // PRINT MODE DIRECT EMBED
  if (isPrintZone) {
    return defaultSide === 'front' ? renderFront(true) : renderBack(true)
  }

  if (printMode) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center p-2 bg-white text-black">
        <div className="w-[85.6mm] h-[53.98mm]">
          {renderFront(true)}
        </div>
        <div className="w-[85.6mm] h-[53.98mm]">
          {renderBack(true)}
        </div>
      </div>
    )
  }

  // INTERACTIVE CARD VIEW ON SCREEN WITH 3D FLIP
  return (
    <div className={`flex flex-col items-center w-full max-w-[460px] mx-auto ${className}`}>
      {/* Interactive Card Canvas */}
      <div 
        className="w-full cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
        onClick={() => interactiveFlip && setSide(s => s === 'front' ? 'back' : 'front')}
        title={interactiveFlip ? 'Klik untuk membalik kartu' : undefined}
      >
        {side === 'front' ? renderFront() : renderBack()}
      </div>

      {/* Card Controls (Sisi Depan / Sisi Belakang) */}
      {showControls && (
        <div className="flex items-center justify-between w-full mt-3 px-1 text-xs">
          <div className="inline-flex rounded-pill bg-shadow p-1 border border-mist">
            <button
              type="button"
              onClick={() => setSide('front')}
              className={`px-3 py-1 rounded-pill text-xs font-semibold transition-all flex items-center gap-1.5 ${
                side === 'front' 
                  ? 'bg-genting-600 text-white shadow-sm' 
                  : 'text-bone-400 hover:text-bone-100'
              }`}
            >
              <Check size={12} className={side === 'front' ? 'opacity-100' : 'opacity-0'} />
              Sisi Depan
            </button>
            <button
              type="button"
              onClick={() => setSide('back')}
              className={`px-3 py-1 rounded-pill text-xs font-semibold transition-all flex items-center gap-1.5 ${
                side === 'back' 
                  ? 'bg-genting-600 text-white shadow-sm' 
                  : 'text-bone-400 hover:text-bone-100'
              }`}
            >
              <Check size={12} className={side === 'back' ? 'opacity-100' : 'opacity-0'} />
              Sisi Belakang
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSide(s => s === 'front' ? 'back' : 'front')}
            className="inline-flex items-center gap-1.5 text-bone-400 hover:text-genting-400 transition-colors py-1 px-2 text-xs font-medium"
          >
            <RotateCw size={13} />
            <span>Balik Kartu</span>
          </button>
        </div>
      )}
    </div>
  )
}
