import React, { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { AlertTriangle, Phone, Activity, ShieldCheck, Siren, Wifi } from 'lucide-react'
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
  user: { nama_lengkap: 'Rina Putri', bahasa: 'id' },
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
  updated_at: '2026-11-14T10:00:00Z',
}

function EMVChip() {
  return (
    <div
      className="w-7 h-5 sm:w-8 sm:h-6 rounded-[4px] p-[1.5px] border border-amber-400/70 relative overflow-hidden flex items-center justify-center flex-shrink-0"
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        background: 'linear-gradient(135deg, #f3d78a 0%, #cfa144 55%, #9a7020 100%)',
      }}
    >
      <div className="w-full h-full border border-black/30 rounded-[2px] grid grid-cols-3 grid-rows-2">
        <div className="border-r border-b border-black/30" />
        <div className="border-r border-b border-black/30" />
        <div className="border-b border-black/30" />
        <div className="border-r border-black/30" />
        <div className="border-r border-black/30" />
        <div />
      </div>
    </div>
  )
}

export function PhysicalIDCard({
  data = {},
  qrValue = 'GENTING KARTU DARURAT\nNama: Rina Putri\nGol: O+\nAlergi: Penisilin, Udang\nKontak: 081234567890\ngenting.aeteic.com/c/demo',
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

  const bloodType =
    medical.golongan_darah === 'tidak_tahu'
      ? '?'
      : `${medical.golongan_darah}${medical.rhesus ?? ''}`

  const sortedContacts = [...contacts].sort((a, b) => a.prioritas - b.prioritas)
  const mainContact = sortedContacts[0]

  const drugAllergies = visibility.tampilkan_alergi_obat ? allergies.filter(a => a.tipe === 'drug') : []
  const foodAllergies = visibility.tampilkan_alergi_makanan ? allergies.filter(a => a.tipe === 'food') : []
  const allAllergies = [...drugAllergies, ...foodAllergies]
  const visibleConditions = visibility.tampilkan_kondisi ? conditions : []

  const initials = user.nama_lengkap
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('') || 'ID'

  const isDark = theme === 'dark'
  const bgHex = isDark ? '#141311' : '#ffffff'
  const fgHex = isDark ? '#f8f7f4' : '#141311'
  const mutedHex = isDark ? '#b4b3ae' : '#504f4c'
  const ruleColor = isDark ? 'rgba(248,247,244,0.16)' : 'rgba(20,19,17,0.14)'

  const renderFront = (isPrint = false) => (
    <div
      className={`relative w-full h-full aspect-[85.6/53.98] select-none flex flex-col justify-between overflow-hidden ${
        isPrint ? '!rounded-[3.18mm] !p-3 !border !border-neutral-400 !shadow-none' : 'rounded-[16px] p-4 sm:p-5 border'
      }`}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        backgroundColor: bgHex,
        color: fgHex,
        borderColor: ruleColor,
      }}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: ruleColor }}>
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-[6px] flex items-center justify-center flex-shrink-0"
            style={{
              WebkitPrintColorAdjust: 'exact',
              printColorAdjust: 'exact',
              backgroundColor: '#c92616',
              color: '#f8f7f4',
            }}
          >
            <Activity size={13} />
          </div>
          <div className="flex items-baseline gap-2 truncate">
            <span className="font-display font-medium text-sm sm:text-base tracking-tight" style={{ color: fgHex }}>
              Genting
            </span>
            <span className="text-[10px] font-mono" style={{ color: mutedHex }}>
              Kartu Medis ICE
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <EMVChip />
          <Wifi size={12} className="rotate-90" style={{ color: mutedHex }} />
        </div>
      </div>

      {/* Body: 2 Columns (Data left, large Pas Foto right) */}
      <div className="flex items-stretch justify-between gap-3 my-auto py-1 flex-1 min-h-0">
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-mono m-0" style={{ color: mutedHex }}>
                Nama pemilik
              </p>
              <p
                className="font-display font-medium text-base sm:text-xl tracking-tight truncate m-0 leading-tight"
                style={{ color: fgHex }}
              >
                {user.nama_lengkap}
              </p>
            </div>
            <div
              className="rounded-[8px] px-2.5 py-1 text-center flex-shrink-0"
              style={{
                WebkitPrintColorAdjust: 'exact',
                printColorAdjust: 'exact',
                backgroundColor: '#c92616',
                color: '#f8f7f4',
              }}
            >
              <span className="block text-[8px] font-mono leading-none opacity-90">Gol. darah</span>
              <span className="block font-display font-medium text-base sm:text-lg leading-tight">
                {bloodType}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-1.5 border-t" style={{ borderColor: ruleColor }}>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-mono flex items-center gap-1 m-0" style={{ color: mutedHex }}>
                <Phone size={9} style={{ color: '#c92616' }} />
                <span>Kontak darurat</span>
              </p>
              <p className="font-medium text-[11px] sm:text-xs truncate m-0" style={{ color: fgHex }}>
                {mainContact ? `${mainContact.nama}` : '-'}
              </p>
              {mainContact && (
                <p className="font-mono text-[9.5px] sm:text-[10.5px] truncate m-0" style={{ color: mutedHex }}>
                  {mainContact.telepon}
                </p>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-mono flex items-center gap-1 m-0" style={{ color: mutedHex }}>
                <AlertTriangle size={9} style={{ color: isDark ? '#f59e0b' : '#b45309' }} />
                <span>Alergi</span>
              </p>
              <p className="font-medium text-[11px] sm:text-xs line-clamp-2 m-0" style={{ color: fgHex }}>
                {allAllergies.length > 0 ? allAllergies.map(a => a.nama).join(', ') : 'Tidak ada'}
              </p>
            </div>
          </div>
        </div>

        {showPhoto && (
          <div className="flex items-center justify-center flex-shrink-0">
            <div
              className="relative w-[78px] h-[104px] sm:w-[94px] sm:h-[126px] rounded-[8px] overflow-hidden border flex-shrink-0 flex flex-col items-center justify-end"
              style={{
                borderColor: ruleColor,
                backgroundColor: isDark ? '#23221f' : '#ebeae7',
              }}
            >
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={`Pas foto ${user.nama_lengkap}`}
                  className="w-full h-full object-cover object-top"
                  crossOrigin="anonymous"
                />
              ) : (
                <svg
                  viewBox="0 0 94 126"
                  className="w-full h-full"
                  role="img"
                  aria-label={`Slot pas foto ${user.nama_lengkap}`}
                >
                  <rect width="94" height="126" fill={isDark ? '#23221f' : '#ebeae7'} />
                  <circle cx="47" cy="46" r="18" fill={isDark ? '#3a3935' : '#cfcec9'} />
                  <path
                    d="M17 116c2-22 15-34 30-34s28 12 30 34z"
                    fill={isDark ? '#3a3935' : '#cfcec9'}
                  />
                  <text
                    x="47"
                    y="108"
                    textAnchor="middle"
                    fill={isDark ? '#f8f7f4' : '#141311'}
                    fontSize="13"
                    fontWeight="500"
                    fontFamily="var(--font-mono), monospace"
                  >
                    {initials}
                  </text>
                </svg>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const renderBack = (isPrint = false) => (
    <div
      className={`relative w-full h-full aspect-[85.6/53.98] select-none flex flex-col justify-between overflow-hidden ${
        isPrint ? '!rounded-[3.18mm] !p-3 !border !border-neutral-400 !shadow-none' : 'rounded-[16px] p-4 sm:p-5 border'
      }`}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        backgroundColor: bgHex,
        color: fgHex,
        borderColor: ruleColor,
      }}
    >
      <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: ruleColor }}>
        <p className="text-[10px] font-mono flex items-center gap-1.5 m-0" style={{ color: mutedHex }}>
          <ShieldCheck size={12} style={{ color: '#c92616' }} />
          <span>Informasi medis darurat</span>
        </p>
        <span className="text-[9px] font-mono" style={{ color: mutedHex }}>
          Sisi belakang
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 my-auto py-1">
        <div className="space-y-1.5 flex-1 min-w-0">
          {visibleConditions.length > 0 && (
            <div>
              <p className="text-[9px] font-mono m-0" style={{ color: mutedHex }}>
                Kondisi medis
              </p>
              <p className="font-medium text-xs truncate m-0" style={{ color: fgHex }}>
                {visibleConditions.map(c => c.nama).join(', ')}
              </p>
            </div>
          )}

          {medical.catatan_penting && (
            <div>
              <p className="text-[9px] font-mono m-0" style={{ color: mutedHex }}>
                Catatan penting
              </p>
              <p className="text-[10.5px] leading-snug line-clamp-2 m-0" style={{ color: fgHex }}>
                {medical.catatan_penting}
              </p>
            </div>
          )}

          <div>
            <p className="text-[9px] font-mono m-0" style={{ color: mutedHex }}>
              Nomor darurat nasional
            </p>
            <p className="font-medium text-xs flex items-center gap-1 m-0" style={{ color: '#c92616' }}>
              <Siren size={11} />
              <span>112 (bebas pulsa)</span>
            </p>
          </div>
        </div>

        <div
          className="flex flex-col items-center justify-center p-2 rounded-[8px] bg-white border flex-shrink-0"
          style={{
            WebkitPrintColorAdjust: 'exact',
            printColorAdjust: 'exact',
            borderColor: 'rgba(20,19,17,0.16)',
          }}
        >
          <QRCodeSVG
            value={qrValue}
            size={isPrint ? 64 : 74}
            level="M"
            includeMargin={false}
            fgColor="#141311"
            bgColor="#ffffff"
          />
        </div>
      </div>

      <div
        className="flex items-center justify-between pt-1.5 border-t text-[9px] font-mono"
        style={{ borderColor: ruleColor, color: mutedHex }}
      >
        <span>genting.aeteic.com</span>
        <span>85,6 × 54 mm</span>
      </div>
    </div>
  )

  if (isPrintZone) {
    return defaultSide === 'front' ? renderFront(true) : renderBack(true)
  }

  if (printMode) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center p-2 bg-white text-black">
        <div className="w-[85.6mm] h-[53.98mm]">{renderFront(true)}</div>
        <div className="w-[85.6mm] h-[53.98mm]">{renderBack(true)}</div>
      </div>
    )
  }

  return (
    <div className={`flex flex-col items-center w-full max-w-[460px] mx-auto ${className}`}>
      <div
        className="ui w-full cursor-pointer"
        onClick={() => interactiveFlip && setSide(s => (s === 'front' ? 'back' : 'front'))}
        role={interactiveFlip ? 'button' : undefined}
        tabIndex={interactiveFlip ? 0 : undefined}
        onKeyDown={e => {
          if (interactiveFlip && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault()
            setSide(s => (s === 'front' ? 'back' : 'front'))
          }
        }}
        aria-label={interactiveFlip ? 'Balik sisi kartu medis' : undefined}
      >
        {side === 'front' ? renderFront() : renderBack()}
      </div>

      {showControls && (
        <div className="flex items-center justify-center w-full mt-3">
          <div className="tabs" role="tablist" aria-label="Pilih sisi kartu medis">
            <button
              type="button"
              role="tab"
              aria-selected={side === 'front'}
              onClick={() => setSide('front')}
              className="tab"
            >
              Lihat depan
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={side === 'back'}
              onClick={() => setSide('back')}
              className="tab"
            >
              Lihat belakang
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
