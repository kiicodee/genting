import { useState, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react'
import { ArrowLeft, Download, Printer, Copy, AlertTriangle, Check, Eye } from 'lucide-react'
import {
  generateOfflinePayload,
  generateHybridPayload,
  generateOnlineURL,
  countPayloadChars,
} from '@/lib/qr-payload'
import { PhysicalIDCard } from '@/components/card/PhysicalIDCard'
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

export default function ProfileQR() {
  const [mode, setMode] = useState<QRMode>('hybrid')
  const [token] = useState('demo-token')
  const [cardView, setCardView] = useState<'flip' | 'both' | 'sheet'>('flip')
  const [printTheme, setPrintTheme] = useState<'dark' | 'light'>('dark')
  const [showPhoto, setShowPhoto] = useState<boolean>(true)
  const [data] = useState<CardData>(() => {
    try {
      const saved = localStorage.getItem('genting_profile_data')
      if (saved) {
        const p = JSON.parse(saved)
        const parsedBlood = p.bloodType?.replace(/[+-]/g, '') || 'O'
        const parsedRh = p.bloodType?.includes('+') ? '+' : p.bloodType?.includes('-') ? '-' : '+'
        return {
          user: { nama_lengkap: p.nama || SAMPLE_DATA.user.nama_lengkap, bahasa: 'id' },
          medical: {
            user_id: 'demo',
            golongan_darah: p.bloodType === 'tidak_tahu' ? 'tidak_tahu' : (parsedBlood as any) || 'O',
            rhesus: parsedRh as any,
            catatan_penting: p.catatanPenting || SAMPLE_DATA.medical.catatan_penting,
            updated_at: p.updatedAt || new Date().toISOString(),
          },
          allergies: [
            ...(p.allergiesDrug || []).map((a: string, i: number) => ({ id: 'd' + i, user_id: 'demo', tipe: 'drug' as const, nama: a })),
            ...(p.allergiesFood || []).map((a: string, i: number) => ({ id: 'f' + i, user_id: 'demo', tipe: 'food' as const, nama: a })),
          ],
          conditions: (p.conditions || []).map((c: string, i: number) => ({ id: 'c' + i, user_id: 'demo', nama: c })),
          contacts:
            p.contacts && p.contacts.length > 0
              ? p.contacts.map((c: any, i: number) => ({ id: 'ct' + i, user_id: 'demo', ...c, prioritas: i + 1 }))
              : SAMPLE_DATA.contacts,
          visibility: p.visibility || SAMPLE_DATA.visibility,
          updated_at: p.updatedAt || new Date().toISOString(),
        }
      }
    } catch {
      // fallback
    }
    return SAMPLE_DATA
  })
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
    await navigator.clipboard.writeText(url)
    setCopied(true)
    toast.success('Tautan kartu disalin')
    setTimeout(() => setCopied(false), 2000)
  }, [token, BASE_URL])

  const handlePrint = () => window.print()

  return (
    <div className="gt-shell pb-20">
      <header className="sticky top-0 z-40 h-[72px] bg-[#f8f7f4] border-b border-black/10 px-6 flex items-center justify-between no-print">
        <div className="flex items-center gap-3">
          <Link to="/profile" className="text-[#141311] hover:text-[#c92616] p-2" aria-label="Kembali ke profil">
            <ArrowLeft size={18} />
          </Link>
          <span className="font-display font-medium text-lg text-[#141311]">Studio QR dan cetak A4</span>
        </div>
        <button type="button" onClick={handlePrint} className="btn btn--primary">
          <Printer size={16} />
          <span>Cetak kartu A4</span>
        </button>
      </header>

      <main className="max-w-[880px] mx-auto px-6 py-10 space-y-8 no-print">
        {/* Physical Card Preview */}
        <section className="gt-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-[28px] font-medium tracking-[-0.02em] m-0">Kartu fisik 85,6 × 54 mm</h1>
              <p className="text-base text-[#686764] mt-1 mb-0">
                Sesuaikan tampilan sisi depan dan belakang sebelum mencetak.
              </p>
            </div>
            <div className="inline-flex rounded-[8px] p-1 bg-[#ebeae7]">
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
                  onClick={() => setCardView(tab.id)}
                  className={`px-3.5 py-2 rounded-[6px] text-sm font-medium border-0 cursor-pointer transition-colors ${
                    cardView === tab.id ? 'bg-white text-[#141311]' : 'bg-transparent text-[#686764]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-[12px] bg-[#f8f7f4] border border-black/10">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#686764]">Tema cetak:</span>
              <div className="inline-flex rounded-[8px] p-1 bg-white border border-black/10">
                <button
                  type="button"
                  onClick={() => setPrintTheme('dark')}
                  className={`px-3 py-1 rounded-[6px] text-sm font-medium border-0 cursor-pointer ${
                    printTheme === 'dark' ? 'bg-[#141311] text-[#f8f7f4]' : 'bg-transparent text-[#686764]'
                  }`}
                >
                  Gelap
                </button>
                <button
                  type="button"
                  onClick={() => setPrintTheme('light')}
                  className={`px-3 py-1 rounded-[6px] text-sm font-medium border-0 cursor-pointer ${
                    printTheme === 'light' ? 'bg-[#141311] text-[#f8f7f4]' : 'bg-transparent text-[#686764]'
                  }`}
                >
                  Terang
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-medium text-[#141311] cursor-pointer">
              <input
                type="checkbox"
                checked={showPhoto}
                onChange={e => setShowPhoto(e.target.checked)}
                className="w-4 h-4 accent-[#c92616]"
              />
              <span>Tampilkan pas foto</span>
            </label>
          </div>

          <div>
            {cardView === 'flip' ? (
              <PhysicalIDCard
                data={data}
                qrValue={qrValue}
                interactiveFlip={true}
                showControls={true}
                theme={printTheme}
                showPhoto={showPhoto}
              />
            ) : cardView === 'both' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PhysicalIDCard
                  data={data}
                  qrValue={qrValue}
                  defaultSide="front"
                  interactiveFlip={false}
                  showControls={false}
                  theme={printTheme}
                  showPhoto={showPhoto}
                />
                <PhysicalIDCard
                  data={data}
                  qrValue={qrValue}
                  defaultSide="back"
                  interactiveFlip={false}
                  showControls={false}
                  theme={printTheme}
                  showPhoto={showPhoto}
                />
              </div>
            ) : (
              <div className="p-6 rounded-[12px] bg-[#f8f7f4] border border-dashed border-black/25 space-y-5">
                <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
                  <div className="w-[324px] h-[204px] rounded-[3.18mm] overflow-hidden border border-dashed border-black/40">
                    <PhysicalIDCard
                      data={data}
                      qrValue={qrValue}
                      defaultSide="front"
                      isPrintZone={true}
                      theme={printTheme}
                      showPhoto={showPhoto}
                    />
                  </div>
                  <div className="w-[324px] h-[204px] rounded-[3.18mm] overflow-hidden border border-dashed border-black/40">
                    <PhysicalIDCard
                      data={data}
                      qrValue={qrValue}
                      defaultSide="back"
                      isPrintZone={true}
                      theme={printTheme}
                      showPhoto={showPhoto}
                    />
                  </div>
                </div>
                <p className="text-sm text-[#686764] text-center m-0">
                  Aktifkan opsi Background graphics pada dialog cetak browser agar warna latar tercetak penuh.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* QR Mode & Download */}
        <section className="gt-card space-y-6">
          <h2 className="text-[22px] font-medium tracking-[-0.02em] m-0">Mode dan unduh kode QR</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(Object.keys(MODE_INFO) as QRMode[]).map(m => {
              const info = MODE_INFO[m]
              const selected = mode === m
              return (
                <label
                  key={m}
                  className={`p-4 rounded-[12px] border cursor-pointer transition-colors block ${
                    selected ? 'border-[#c92616] bg-[#fdf2f1]' : 'border-black/10 bg-[#f8f7f4]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <strong className="text-base font-medium text-[#141311]">{info.label}</strong>
                    <input
                      type="radio"
                      name="qr-mode"
                      checked={selected}
                      onChange={() => setMode(m)}
                      className="accent-[#c92616]"
                    />
                  </div>
                  <p className="text-sm text-[#686764] m-0 leading-relaxed">{info.desc}</p>
                </label>
              )
            })}
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 pt-2">
            <div className="p-4 rounded-[12px] bg-white border border-black/15" id="qr-canvas">
              <QRCodeSVG value={qrValue} size={200} level="M" includeMargin={false} fgColor="#141311" bgColor="#ffffff" />
            </div>
            <div className="hidden" id="qr-canvas-dl">
              <QRCodeCanvas ref={canvasRef} value={qrValue} size={512} level="M" includeMargin={true} />
            </div>

            <div className="flex-1 space-y-4 w-full">
              {mode !== 'online' && (
                <p className={`text-sm flex items-center gap-2 m-0 ${charWarning ? 'text-[#b45309]' : 'text-[#686764]'}`}>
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
                    <Link to={`/c/${token}`} target="_blank" className="btn btn--secondary">
                      <Eye size={16} />
                      <span>Buka kartu publik</span>
                    </Link>
                  </>
                )}
              </div>

              {mode === 'hybrid' && (
                <pre className="p-3.5 rounded-[10px] bg-[#f8f7f4] border border-black/10 text-xs font-mono text-[#141311] whitespace-pre-wrap m-0">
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
              <PhysicalIDCard data={data} qrValue={qrValue} defaultSide="front" isPrintZone={true} theme={printTheme} showPhoto={showPhoto} />
            </div>
            <div className="print-card-cut-zone">
              <PhysicalIDCard data={data} qrValue={qrValue} defaultSide="back" isPrintZone={true} theme={printTheme} showPhoto={showPhoto} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
