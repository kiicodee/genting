import { useState, useRef, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react'
import { Download, Printer, Copy, AlertTriangle, Check, Eye, QrCode, User as UserIcon } from 'lucide-react'
import {
  generateOfflinePayload,
  generateHybridPayload,
  generateOnlineURL,
  countPayloadChars,
} from '@/lib/qr-payload'
import { PhysicalIDCard } from '@/components/card/PhysicalIDCard'
import { AppHeader } from '@/components/ui/AppHeader'
import { useAuth } from '@/hooks/useAuth'
import type { CardData } from '@/types'
import toast from 'react-hot-toast'

const SAMPLE_DATA: CardData = {
  user: { nama_lengkap: 'Rina Putri', bahasa: 'id' },
  medical: {
    user_id: 'demo',
    golongan_darah: 'O',
    rhesus: '+',
    catatan_penting: 'EpiPen ada di kantong ransel merah',
    updated_at: new Date().toISOString(),
  },
  allergies: [
    { id: '1', user_id: 'demo', tipe: 'drug', nama: 'Penisilin', keparahan: 'berat' },
    { id: '2', user_id: 'demo', tipe: 'food', nama: 'Udang', keparahan: 'sedang' },
  ],
  conditions: [{ id: '1', user_id: 'demo', nama: 'Asma' }],
  contacts: [
    { id: '1', user_id: 'demo', nama: 'Ibu Rina', hubungan: 'Orang tua', telepon: '0812-3456-7890', prioritas: 1 },
  ],
  visibility: {
    user_id: 'demo',
    tampilkan_tanggal_lahir: false,
    tampilkan_alergi_obat: true,
    tampilkan_alergi_makanan: true,
    tampilkan_kondisi: true,
    tampilkan_catatan: true,
    tampilkan_kontak_sekunder: true,
  },
  updated_at: new Date().toISOString(),
}

type QRMode = 'offline' | 'online' | 'hybrid'

const MODE_INFO = {
  offline: {
    label: 'Mode offline',
    desc: 'Data tersimpan penuh di pola QR. Terbaca tanpa sinyal internet dan tanpa aplikasi.',
  },
  online: {
    label: 'Mode online',
    desc: 'QR berisi tautan kartu web. Perubahan profil langsung aktif tanpa cetak ulang.',
  },
  hybrid: {
    label: 'Mode hybrid (disarankan)',
    desc: 'Teks darurat offline disertai tautan kartu web untuk kondisi darurat di mana saja.',
  },
}

function loadSavedProfile(): { cardData: CardData; photoUrl: string } {
  try {
    const saved = localStorage.getItem('genting_profile_data')
    if (saved) {
      const p = JSON.parse(saved)
      const isUnknown = p.bloodType === 'tidak_tahu'
      const parsedBlood = p.bloodType?.replace(/[+-]/g, '') || 'O'
      const parsedRh = p.bloodType?.includes('+') ? '+' : p.bloodType?.includes('-') ? '-' : undefined
      return {
        photoUrl: p.photoUrl || '',
        cardData: {
          user: { nama_lengkap: p.nama || SAMPLE_DATA.user.nama_lengkap, bahasa: 'id' },
          medical: {
            user_id: 'demo',
            golongan_darah: (isUnknown ? 'tidak_tahu' : parsedBlood) as CardData['medical']['golongan_darah'],
            rhesus: (isUnknown ? undefined : parsedRh) as CardData['medical']['rhesus'],
            catatan_penting: p.catatanPenting ?? SAMPLE_DATA.medical.catatan_penting,
            updated_at: p.updatedAt || new Date().toISOString(),
          },
          allergies: [
            ...(p.allergiesDrug || []).map((a: string, i: number) => ({
              id: 'd' + i,
              user_id: 'demo',
              tipe: 'drug' as const,
              nama: a,
            })),
            ...(p.allergiesFood || []).map((a: string, i: number) => ({
              id: 'f' + i,
              user_id: 'demo',
              tipe: 'food' as const,
              nama: a,
            })),
          ],
          conditions: (p.conditions || []).map((c: string, i: number) => ({
            id: 'c' + i,
            user_id: 'demo',
            nama: c,
          })),
          contacts:
            p.contacts && p.contacts.length > 0
              ? p.contacts.map((c: { nama: string; hubungan: string; telepon: string }, i: number) => ({
                  id: 'ct' + i,
                  user_id: 'demo',
                  ...c,
                  prioritas: (i + 1) as 1 | 2 | 3,
                }))
              : SAMPLE_DATA.contacts,
          visibility: p.visibility || SAMPLE_DATA.visibility,
          updated_at: p.updatedAt || new Date().toISOString(),
        },
      }
    }
  } catch {
    // fallback
  }
  return { cardData: SAMPLE_DATA, photoUrl: '' }
}

export default function ProfileQR() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState<QRMode>('hybrid')
  const [token] = useState('demo-token')
  const [cardView, setCardView] = useState<'flip' | 'both' | 'sheet'>('flip')
  const [printTheme, setPrintTheme] = useState<'dark' | 'light'>('dark')
  const [showPhoto, setShowPhoto] = useState<boolean>(true)
  const [{ cardData: data, photoUrl }] = useState(loadSavedProfile)
  const [copied, setCopied] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const BASE_URL = window.location.origin

  const qrValue =
    mode === 'offline'
      ? generateOfflinePayload(data)
      : mode === 'online'
        ? generateOnlineURL(token, BASE_URL)
        : generateHybridPayload(data, token, BASE_URL)

  const charCount = countPayloadChars(qrValue)
  const charWarning = charCount > 500

  const handleDownload = useCallback(() => {
    const canvas = (document.querySelector('#qr-canvas-dl canvas') ||
      document.querySelector('#qr-canvas canvas') ||
      canvasRef.current) as HTMLCanvasElement | null
    if (!canvas) {
      toast.error('Gagal mengunduh QR')
      return
    }
    const link = document.createElement('a')
    link.download = `genting-qr-${mode}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
    toast.success('Berkas QR diunduh')
  }, [mode])

  const handleCopyLink = useCallback(async () => {
    const url = generateOnlineURL(token, BASE_URL)
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const el = document.createElement('textarea')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    toast.success('Tautan kartu disalin')
    setTimeout(() => setCopied(false), 2000)
  }, [token, BASE_URL])

  const handlePrint = () => window.print()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="gt-shell pb-20">
      <AppHeader
        variant="app"
        onLogout={handleLogout}
        userName={user?.nama_lengkap}
        rightSlot={
          <button
            type="button"
            onClick={handlePrint}
            className="btn btn--primary !h-10 !px-4 !text-sm"
          >
            <Printer size={15} />
            <span>Cetak A4</span>
          </button>
        }
      />

      {/* Mobile navigation strip */}
      <div className="md:hidden max-w-[960px] mx-auto px-4 pt-4 no-print">
        <nav className="gt-app-nav w-full justify-between" aria-label="Navigasi seluler">
          <Link to="/profile" className="gt-app-nav__link flex-1 justify-center">
            <UserIcon size={14} />
            <span>Profil</span>
          </Link>
          <Link to="/profile/qr" className="gt-app-nav__link is-active flex-1 justify-center">
            <QrCode size={14} />
            <span>Studio QR</span>
          </Link>
          <Link
            to="/c/demo-token"
            target="_blank"
            rel="noopener noreferrer"
            className="gt-app-nav__link flex-1 justify-center"
          >
            <Eye size={14} />
            <span>Kartu</span>
          </Link>
        </nav>
      </div>

      <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-6 no-print">
        {/* Physical Card Preview Studio */}
        <section className="gt-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] m-0 text-[#141316]">
                Kartu fisik 85,6 × 54 mm
              </h1>
              <p className="text-[15px] text-[#52525c] mt-1 mb-0">
                Sesuaikan warna hitam atau putih serta sisi depan dan belakang sebelum mencetak A4.
              </p>
            </div>

            <div className="tabs gt-pill-tabs" role="tablist" aria-label="Mode tampilan kartu">
              {(
                [
                  { id: 'flip', label: 'Bolak-balik' },
                  { id: 'both', label: 'Dua sisi' },
                  { id: 'sheet', label: 'Lembar A4' },
                ] as const
              ).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={cardView === tab.id}
                  onClick={() => setCardView(tab.id)}
                  className="tab"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-[14px] bg-[#f5f4f2]"
            style={{ border: '1px solid rgba(20, 19, 22, 0.08)' }}
          >
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-sm font-semibold text-[#52525c]">Warna kartu:</span>
              <div className="tabs gt-pill-tabs" role="tablist" aria-label="Pilih warna cetak kartu">
                <button
                  type="button"
                  role="tab"
                  aria-selected={printTheme === 'dark'}
                  onClick={() => setPrintTheme('dark')}
                  className="tab"
                >
                  Pilih hitam
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={printTheme === 'light'}
                  onClick={() => setPrintTheme('light')}
                  className="tab"
                >
                  Pilih putih
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#141316] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showPhoto}
                onChange={e => setShowPhoto(e.target.checked)}
                className="w-4 h-4 accent-[#d61f11]"
              />
              <span>Tampilkan pas foto</span>
            </label>
          </div>

          <div className="p-3 sm:p-7 rounded-[18px] bg-[#f5f4f2]">
            {cardView === 'flip' ? (
              <PhysicalIDCard
                data={data}
                qrValue={qrValue}
                interactiveFlip={true}
                showControls={true}
                theme={printTheme}
                showPhoto={showPhoto}
                photoUrl={photoUrl || undefined}
              />
            ) : cardView === 'both' ? (
              <div className="gt-grid-2 !gap-6 items-start">
                <PhysicalIDCard
                  data={data}
                  qrValue={qrValue}
                  defaultSide="front"
                  interactiveFlip={false}
                  showControls={false}
                  theme={printTheme}
                  showPhoto={showPhoto}
                  photoUrl={photoUrl || undefined}
                />
                <PhysicalIDCard
                  data={data}
                  qrValue={qrValue}
                  defaultSide="back"
                  interactiveFlip={false}
                  showControls={false}
                  theme={printTheme}
                  showPhoto={showPhoto}
                  photoUrl={photoUrl || undefined}
                />
              </div>
            ) : (
              <div
                className="p-5 sm:p-6 rounded-[14px] bg-white space-y-5 overflow-x-auto"
                style={{ border: '1px dashed rgba(20, 19, 22, 0.25)' }}
              >
                <div className="flex flex-col md:flex-row gap-6 items-center justify-center">
                  <div
                    className="w-full max-w-[324px] aspect-[85.6/53.98] rounded-[3.18mm] overflow-hidden"
                    style={{ border: '1px dashed rgba(20, 19, 22, 0.4)' }}
                  >
                    <PhysicalIDCard
                      data={data}
                      qrValue={qrValue}
                      defaultSide="front"
                      isPrintZone={true}
                      theme={printTheme}
                      showPhoto={showPhoto}
                      photoUrl={photoUrl || undefined}
                    />
                  </div>
                  <div
                    className="w-full max-w-[324px] aspect-[85.6/53.98] rounded-[3.18mm] overflow-hidden"
                    style={{ border: '1px dashed rgba(20, 19, 22, 0.4)' }}
                  >
                    <PhysicalIDCard
                      data={data}
                      qrValue={qrValue}
                      defaultSide="back"
                      isPrintZone={true}
                      theme={printTheme}
                      showPhoto={showPhoto}
                      photoUrl={photoUrl || undefined}
                    />
                  </div>
                </div>
                <p className="text-sm text-[#52525c] text-center m-0">
                  Aktifkan opsi <strong>Background graphics</strong> pada dialog cetak browser agar warna latar tercetak penuh.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* QR Mode & Download */}
        <section className="gt-card space-y-6">
          <div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">
              Mode dan unduh kode QR
            </h2>
            <p className="text-sm text-[#52525c] mt-1 mb-0">
              Pilih cara penyimpanan data pada kode QR lalu unduh gambar PNG siap tempel.
            </p>
          </div>

          <div className="gt-grid-3">
            {(Object.keys(MODE_INFO) as QRMode[]).map(m => {
              const info = MODE_INFO[m]
              const selected = mode === m
              return (
                <label
                  key={m}
                  className={`p-4 rounded-[14px] cursor-pointer transition-colors block ${
                    selected ? 'bg-[#fef2f0]' : 'bg-[#f5f4f2] hover:bg-[#efeeeb]'
                  }`}
                  style={{
                    border: selected ? '1.5px solid #d61f11' : '1px solid rgba(20, 19, 22, 0.08)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <strong className="text-[15px] font-semibold text-[#141316]">{info.label}</strong>
                    <input
                      type="radio"
                      name="qr-mode"
                      checked={selected}
                      onChange={() => setMode(m)}
                      className="accent-[#d61f11]"
                    />
                  </div>
                  <p className="text-sm text-[#52525c] m-0 leading-relaxed">{info.desc}</p>
                </label>
              )
            })}
          </div>

          <div className="flex flex-col md:flex-row items-center gap-7 pt-1">
            <div
              className="p-4 rounded-[16px] bg-white flex-shrink-0"
              style={{ border: '1px solid rgba(20, 19, 22, 0.14)' }}
              id="qr-canvas"
            >
              <QRCodeSVG value={qrValue} size={196} level="M" includeMargin={false} fgColor="#111113" bgColor="#ffffff" />
            </div>
            <div className="hidden" id="qr-canvas-dl">
              <QRCodeCanvas ref={canvasRef} value={qrValue} size={512} level="M" includeMargin={true} />
            </div>

            <div className="flex-1 space-y-4 w-full min-w-0">
              {mode !== 'online' && (
                <p
                  className={`text-sm font-medium flex items-center gap-2 m-0 ${
                    charWarning ? 'text-[#b45309]' : 'text-[#52525c]'
                  }`}
                >
                  {charWarning && <AlertTriangle size={15} />}
                  <span>Panjang teks QR: {charCount} dari 600 karakter</span>
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={handleDownload} className="btn btn--primary">
                  <Download size={16} />
                  <span>Unduh PNG</span>
                </button>
                {mode !== 'offline' && (
                  <>
                    <button type="button" onClick={handleCopyLink} className="btn btn--secondary">
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      <span>{copied ? 'Tautan disalin' : 'Salin tautan'}</span>
                    </button>
                    <Link to={`/c/${token}`} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
                      <Eye size={16} />
                      <span>Buka kartu publik</span>
                    </Link>
                  </>
                )}
              </div>

              {mode !== 'online' && (
                <pre
                  className="p-3.5 rounded-[12px] bg-[#f5f4f2] text-xs font-mono text-[#141316] whitespace-pre-wrap break-words m-0"
                  style={{ border: '1px solid rgba(20, 19, 22, 0.08)' }}
                >
                  {qrValue}
                </pre>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Print Layout (A4) */}
      <div className="hidden print:block print:w-full print:bg-white print:text-black">
        <style>{`
          @media print {
            *, *::before, *::after { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            .no-print { display: none !important; }
            @page { size: A4 portrait; margin: 10mm; }
            .print-card-cut-zone { width: 85.6mm !important; height: 53.98mm !important; border: 1px dashed #666 !important; border-radius: 3.18mm !important; overflow: hidden !important; }
          }
        `}</style>
        <div className="flex flex-col items-center py-6 gap-6">
          <div className="text-center border-b border-black/20 pb-3 w-full max-w-[180mm]">
            <h1 className="text-lg font-bold m-0">Genting — Kartu Identitas Medis Darurat</h1>
            <p className="text-xs text-gray-600 m-0">Ukuran ISO ID-1 (85,6 × 54 mm)</p>
          </div>
          <div className="flex gap-6 items-center justify-center">
            <div className="print-card-cut-zone">
              <PhysicalIDCard
                data={data}
                qrValue={qrValue}
                defaultSide="front"
                isPrintZone={true}
                theme={printTheme}
                showPhoto={showPhoto}
                photoUrl={photoUrl || undefined}
              />
            </div>
            <div className="print-card-cut-zone">
              <PhysicalIDCard
                data={data}
                qrValue={qrValue}
                defaultSide="back"
                isPrintZone={true}
                theme={printTheme}
                showPhoto={showPhoto}
                photoUrl={photoUrl || undefined}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
