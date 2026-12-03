import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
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
    { id: '1', user_id: 'demo', nama: 'Ibu Rina', hubungan: 'Orang tua', telepon: 'Telepon 1-ketuk', prioritas: 1 },
    { id: '2', user_id: 'demo', nama: 'Ayah Rina', hubungan: 'Orang tua', telepon: 'Kontak cadangan', prioritas: 2 },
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

function GentingMark({ size = 18 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[6px] flex-shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: '#d61f11',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
      aria-hidden="true"
    >
      <svg width={Math.round(size * 0.6)} height={Math.round(size * 0.6)} viewBox="0 0 12 12" fill="none">
        <path d="M5 1.5h2v3.5h3.5v2H7v3.5H5V7H1.5V5H5V1.5z" fill="#ffffff" />
      </svg>
    </span>
  )
}

export function PhysicalIDCard({
  data = {},
  qrValue = 'GENTING KARTU DARURAT\nNama: Rina Putri\nGol: O+\nAlergi: Penisilin, Udang\nKondisi: Asma\nKontak: Ibu Rina\ngenting.aeteic.com/c/demo',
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
  const secondContact = sortedContacts[1]

  const drugAllergies = visibility.tampilkan_alergi_obat ? allergies.filter(a => a.tipe === 'drug') : []
  const foodAllergies = visibility.tampilkan_alergi_makanan ? allergies.filter(a => a.tipe === 'food') : []
  const allAllergies = [...drugAllergies, ...foodAllergies]
  const visibleConditions = visibility.tampilkan_kondisi ? conditions : []

  const initials =
    user.nama_lengkap
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part[0]?.toUpperCase() ?? '')
      .join('') || 'ID'

  const isDark = theme === 'dark'
  const bgHex = isDark ? '#111113' : '#ffffff'
  const fgHex = isDark ? '#ffffff' : '#111113'
  const mutedHex = isDark ? '#a8a8b3' : '#52525c'
  const ruleColor = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(17, 17, 19, 0.1)'
  const allergyBg = isDark ? '#241414' : '#fef2f0'
  const allergyBorder = isDark ? 'rgba(239, 68, 68, 0.34)' : 'rgba(214, 31, 17, 0.22)'
  const allergyLabel = isDark ? '#ff8478' : '#c41d11'
  const photoBg = isDark ? '#1c1c20' : '#f4f4f6'
  const photoSilhouette = isDark ? '#32323a' : '#d4d4dc'
  const cardShadow = isDark
    ? '0 22px 48px -22px rgba(17, 17, 19, 0.55), 0 4px 14px -4px rgba(17, 17, 19, 0.28)'
    : '0 22px 48px -22px rgba(17, 17, 19, 0.18), 0 4px 14px -4px rgba(17, 17, 19, 0.08)'

  const renderFront = (isPrint = false) => (
    <div
      className={`relative w-full aspect-[85.6/53.98] select-none flex flex-col justify-between overflow-hidden ${
        isPrint ? '!rounded-[3.18mm] !p-3 !border !border-neutral-400 !shadow-none' : 'rounded-[18px] p-3 sm:p-5 border'
      }`}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        backgroundColor: bgHex,
        color: fgHex,
        borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(17, 17, 19, 0.12)',
        boxShadow: isPrint ? 'none' : cardShadow,
        fontFamily: 'var(--font-text)',
      }}
    >
      {/* Top Bar: Brand mark left, ICE label right — crisp, aligned, zero fake bank chip */}
      <div className="flex items-center justify-between pb-1.5 sm:pb-2.5 border-b" style={{ borderColor: ruleColor }}>
        <div className="flex items-center gap-2 min-w-0">
          <GentingMark size={isPrint ? 16 : 18} />
          <span
            className="font-semibold text-[13px] sm:text-[15px] tracking-[-0.025em] leading-none"
            style={{ color: fgHex }}
          >
            Genting
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: '#e02d16',
              WebkitPrintColorAdjust: 'exact',
              printColorAdjust: 'exact',
            }}
            aria-hidden="true"
          />
          <span
            className="font-mono text-[9px] sm:text-[10px] font-medium tracking-[0.04em] leading-none"
            style={{ color: mutedHex }}
          >
            KARTU MEDIS ICE
          </span>
        </div>
      </div>

      {/* Main Grid: Structured Left Info + Flush 3:4 Portrait Right */}
      <div className="flex items-stretch justify-between gap-3 pt-2 sm:pt-2.5 flex-1 min-h-0">
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5 sm:gap-2">
          {/* Identity + Blood Type */}
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="block text-[9.5px] sm:text-[10px] leading-tight font-medium" style={{ color: mutedHex }}>
                Pemilik kartu
              </span>
              <span
                className="block font-semibold text-[15px] sm:text-[20px] tracking-[-0.03em] leading-[1.15] truncate mt-0.5"
                style={{ color: fgHex }}
              >
                {user.nama_lengkap}
              </span>
            </div>
            <div
              className="rounded-[9px] sm:rounded-[10px] px-2 sm:px-2.5 py-1 sm:py-1.5 text-center flex-shrink-0 min-w-[42px] sm:min-w-[52px]"
              style={{
                WebkitPrintColorAdjust: 'exact',
                printColorAdjust: 'exact',
                backgroundColor: '#d61f11',
                color: '#ffffff',
              }}
            >
              <span className="block font-mono text-[7.5px] sm:text-[8px] font-medium leading-none opacity-90 tracking-[0.04em]">
                GOL
              </span>
              <span className="block font-semibold text-[14px] sm:text-[18px] leading-none mt-0.5 sm:mt-1 tracking-[-0.02em]">
                {bloodType}
              </span>
            </div>
          </div>

          {/* High-Priority Allergy Strip */}
          <div
            className="rounded-[8px] sm:rounded-[9px] px-2 sm:px-2.5 py-1 sm:py-1.5 border flex items-center justify-between gap-2 min-w-0"
            style={{
              WebkitPrintColorAdjust: 'exact',
              printColorAdjust: 'exact',
              backgroundColor: allergyBg,
              borderColor: allergyBorder,
            }}
          >
            <span
              className="font-mono text-[9px] sm:text-[9.5px] font-medium flex-shrink-0 leading-none"
              style={{ color: allergyLabel }}
            >
              Alergi
            </span>
            <span
              className="text-[10.5px] sm:text-[12px] font-semibold truncate leading-tight text-right"
              style={{ color: fgHex }}
            >
              {allAllergies.length > 0 ? allAllergies.map(a => a.nama).join(' · ') : 'Tidak ada'}
            </span>
          </div>

          {/* Bottom 2-Column Metadata (Flex row — immune to system.css .grid override) */}
          <div className="flex items-end justify-between gap-2 pt-1.5 sm:pt-2 border-t" style={{ borderColor: ruleColor }}>
            <div className="flex-1 min-w-0">
              <span className="block text-[9px] sm:text-[9.5px] leading-tight font-medium" style={{ color: mutedHex }}>
                Kontak darurat
              </span>
              <span
                className="block text-[10.5px] sm:text-[12px] font-semibold truncate leading-tight mt-0.5"
                style={{ color: fgHex }}
              >
                {mainContact ? mainContact.nama : '-'}
              </span>
              {mainContact && (
                <span
                  className="block font-mono text-[9px] sm:text-[10px] truncate leading-tight"
                  style={{ color: mutedHex }}
                >
                  {mainContact.telepon}
                </span>
              )}
            </div>

            <div className="w-[42%] min-w-0 text-right">
              <span className="block text-[9px] sm:text-[9.5px] leading-tight font-medium" style={{ color: mutedHex }}>
                Kondisi
              </span>
              <span
                className="block text-[10.5px] sm:text-[12px] font-semibold truncate leading-tight mt-0.5"
                style={{ color: fgHex }}
              >
                {visibleConditions.length > 0 ? visibleConditions.map(c => c.nama).join(', ') : 'Normal'}
              </span>
              <span
                className="block font-mono text-[9px] sm:text-[10px] truncate leading-tight"
                style={{ color: mutedHex }}
              >
                85,6×54 mm
              </span>
            </div>
          </div>
        </div>

        {/* Flush Full-Height 3:4 Pas Foto Frame */}
        {showPhoto && (
          <div className="flex items-stretch flex-shrink-0">
            <div
              className="relative w-[68px] sm:w-[92px] h-full rounded-[9px] sm:rounded-[10px] overflow-hidden border flex items-center justify-center"
              style={{
                WebkitPrintColorAdjust: 'exact',
                printColorAdjust: 'exact',
                borderColor: ruleColor,
                backgroundColor: photoBg,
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
                  viewBox="0 0 92 122"
                  className="w-full h-full"
                  role="img"
                  aria-label={`Slot pas foto ${user.nama_lengkap}`}
                >
                  <rect width="92" height="122" fill={photoBg} />
                  <circle cx="46" cy="44" r="17" fill={photoSilhouette} />
                  <path
                    d="M16 112c2.5-21 15-33 30-33s27.5 12 30 33z"
                    fill={photoSilhouette}
                  />
                  <rect
                    x="27"
                    y="92"
                    width="38"
                    height="20"
                    rx="10"
                    fill={bgHex}
                    opacity="0.92"
                  />
                  <text
                    x="46"
                    y="106"
                    textAnchor="middle"
                    fill={fgHex}
                    fontSize="11"
                    fontWeight="600"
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
      className={`relative w-full aspect-[85.6/53.98] select-none flex flex-col justify-between overflow-hidden ${
        isPrint ? '!rounded-[3.18mm] !p-3 !border !border-neutral-400 !shadow-none' : 'rounded-[18px] p-3.5 sm:p-4 border'
      }`}
      style={{
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
        backgroundColor: bgHex,
        color: fgHex,
        borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(17, 17, 19, 0.12)',
        boxShadow: isPrint ? 'none' : cardShadow,
        fontFamily: 'var(--font-text)',
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: ruleColor }}>
        <div className="flex items-center gap-2 min-w-0">
          <GentingMark size={isPrint ? 15 : 16} />
          <span className="font-semibold text-[12px] sm:text-[13px] tracking-[-0.02em] truncate" style={{ color: fgHex }}>
            Informasi Medis Darurat
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-[0.04em] flex-shrink-0" style={{ color: mutedHex }}>
          SISI BELAKANG
        </span>
      </div>

      {/* Body: Structured Notes Left + Clean White QR Frame Right */}
      <div className="flex items-center justify-between gap-3 py-1.5 flex-1 min-h-0">
        <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
          {medical.catatan_penting && (
            <div className="min-w-0">
              <span className="block text-[9px] font-medium leading-tight" style={{ color: mutedHex }}>
                Catatan penting
              </span>
              <span
                className="block text-[10.5px] sm:text-[11.5px] font-medium leading-tight truncate mt-0.5"
                style={{ color: fgHex }}
              >
                {medical.catatan_penting}
              </span>
            </div>
          )}

          <div className="min-w-0">
            <span className="block text-[9px] font-medium leading-tight" style={{ color: mutedHex }}>
              Kontak keluarga
            </span>
            <span className="block text-[10.5px] sm:text-[11.5px] font-semibold truncate leading-tight mt-0.5" style={{ color: fgHex }}>
              {[mainContact?.nama, secondContact?.nama].filter(Boolean).join(' · ') || '-'}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <span
              className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold leading-none"
              style={{
                WebkitPrintColorAdjust: 'exact',
                printColorAdjust: 'exact',
                backgroundColor: '#d61f11',
                color: '#ffffff',
              }}
            >
              Darurat 112
            </span>
            <span className="text-[9.5px] font-mono leading-none" style={{ color: mutedHex }}>
              Bebas pulsa
            </span>
          </div>
        </div>

        <div
          className="flex flex-col items-center justify-center p-1.5 rounded-[10px] bg-white border flex-shrink-0"
          style={{
            WebkitPrintColorAdjust: 'exact',
            printColorAdjust: 'exact',
            borderColor: 'rgba(17, 17, 19, 0.14)',
          }}
        >
          <QRCodeSVG
            value={qrValue}
            size={isPrint ? 68 : 74}
            level="M"
            includeMargin={false}
            fgColor="#111113"
            bgColor="#ffffff"
          />
        </div>
      </div>

      {/* Footer Micro Row */}
      <div
        className="flex items-center justify-between pt-1.5 border-t text-[9px] font-mono leading-none"
        style={{ borderColor: ruleColor, color: mutedHex }}
      >
        <span>genting.aeteic.com</span>
        <span>Pindai QR tanpa sinyal</span>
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
    <div className={`flex flex-col items-center w-full max-w-[468px] mx-auto ${className}`}>
      <div
        className={`ui w-full ${interactiveFlip ? 'cursor-pointer' : ''}`}
        onClick={interactiveFlip ? () => setSide(s => (s === 'front' ? 'back' : 'front')) : undefined}
        role={interactiveFlip ? 'button' : 'img'}
        tabIndex={interactiveFlip ? 0 : undefined}
        onKeyDown={
          interactiveFlip
            ? e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSide(s => (s === 'front' ? 'back' : 'front'))
                }
              }
            : undefined
        }
        aria-label={
          interactiveFlip
            ? 'Balik sisi kartu medis'
            : `Pratinjau kartu medis Genting warna ${isDark ? 'hitam' : 'putih'} sisi ${side === 'front' ? 'depan' : 'belakang'}`
        }
      >
        {side === 'front' ? renderFront() : renderBack()}
      </div>

      {showControls && (
        <div className="flex items-center justify-center w-full mt-3 sm:mt-4">
          <div className="tabs gt-pill-tabs" role="tablist" aria-label="Pilih sisi kartu medis">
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
