import { useState, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react'
import {
  ArrowLeft, Download, Printer, Copy,
  AlertTriangle, Wifi, WifiOff, Zap, Check, Eye,
  CreditCard, Smartphone, Key, LifeBuoy, CheckCircle2, XCircle
} from 'lucide-react'
import { generateOfflinePayload, generateHybridPayload, generateOnlineURL, countPayloadChars } from '@/lib/qr-payload'
import { PhysicalIDCard } from '@/components/card/PhysicalIDCard'
import type { CardData } from '@/types'
import toast from 'react-hot-toast'

// Sample data placeholder (will come from Supabase)
const SAMPLE_DATA: CardData = {
  user: { nama_lengkap: 'RINA PUTRI', bahasa: 'id' },
  medical: {
    user_id: 'demo',
    golongan_darah: 'O',
    rhesus: '+',
    catatan_penting: 'Demo kartu Genting',
    updated_at: new Date().toISOString(),
  },
  allergies: [],
  conditions: [],
  contacts: [],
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
    icon: WifiOff,
    label: 'Mode Offline',
    desc: 'Data tersimpan di QR. Bisa dibaca tanpa internet, tanpa aplikasi tambahan.',
    pros: ['100% offline tanpa internet', 'Tidak bergantung pada server', 'Privasi maksimal tanpa pelacakan'],
    cons: ['Data statis — perlu cetak ulang jika data profil diubah'],
  },
  online: {
    icon: Wifi,
    label: 'Mode Online',
    desc: 'QR berisi tautan ke kartu online. Data selalu diperbarui otomatis.',
    pros: ['Data selalu mutakhir saat dibuka', 'Token dapat dicabut kapan pun jika kartu hilang', 'Tampilan kartu web lengkap'],
    cons: ['Memerlukan koneksi internet saat scan'],
  },
  hybrid: {
    icon: Zap,
    label: 'Mode Hybrid (Rekomendasi)',
    desc: 'Teks data mandiri + tautan kartu online. Pilihan terbaik untuk kartu fisik.',
    pros: ['Terbaca offline langsung oleh kamera HP', 'Tautan kartu online aktif jika terdapat sinyal', 'Direkomendasikan untuk cetak kartu'],
    cons: ['Kerapatan pola QR sedikit lebih padat'],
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
          contacts: (p.contacts && p.contacts.length > 0)
            ? p.contacts.map((c: any, i: number) => ({ id: 'ct' + i, user_id: 'demo', ...c, prioritas: (i + 1) }))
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

  const qrValue = mode === 'offline'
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
    toast.success('QR berhasil diunduh!')
  }, [mode])

  const handleCopyLink = useCallback(async () => {
    const url = generateOnlineURL(token, BASE_URL)
    await navigator.clipboard.writeText(url)
    setCopied(true)
    toast.success('Link kartu disalin!')
    setTimeout(() => setCopied(false), 2000)
  }, [token, BASE_URL])

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-void pb-16">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-void/95 backdrop-blur-sm border-b border-mist no-print">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/profile" className="text-bone-500 hover:text-bone-300 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <h1 className="font-display font-black text-lg text-bone-50">QR &amp; Kartu Fisik</h1>
          </div>
          <button
            onClick={handlePrint}
            className="btn-primary text-xs px-4 py-2 inline-flex items-center gap-1.5"
          >
            <Printer size={15} />
            <span>Cetak Kartu Fisik</span>
          </button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
        
        {/* ======================================================== */}
        {/* 1. PHYSICAL CARD PREVIEW                                  */}
        {/* ======================================================== */}
        <div className="card-section space-y-5 no-print">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-genting-950 border border-genting-800 text-genting-400 text-xs font-semibold mb-1">
                <CreditCard size={13} />
                <span>Ukuran Dompet</span>
              </div>
              <h2 className="font-semibold text-bone-100 text-lg">Kartu Fisik</h2>
              <p className="text-bone-500 text-xs">
                Siap cetak untuk dompet.
              </p>
            </div>

            {/* View Mode Switcher */}
            <div className="inline-flex rounded-pill bg-shadow p-1 border border-mist text-xs">
              <button
                type="button"
                onClick={() => setCardView('flip')}
                className={`px-3 py-1 rounded-pill font-medium transition-all ${cardView === 'flip' ? 'bg-genting-600 text-white shadow-sm' : 'text-bone-400 hover:text-bone-200'}`}
              >
                Bolak-Balik
              </button>
              <button
                type="button"
                onClick={() => setCardView('both')}
                className={`px-3 py-1 rounded-pill font-medium transition-all ${cardView === 'both' ? 'bg-genting-600 text-white shadow-sm' : 'text-bone-400 hover:text-bone-200'}`}
              >
                Depan &amp; Belakang
              </button>
              <button
                type="button"
                onClick={() => setCardView('sheet')}
                className={`px-3 py-1 rounded-pill font-medium transition-all ${cardView === 'sheet' ? 'bg-genting-600 text-white shadow-sm' : 'text-bone-400 hover:text-bone-200'}`}
              >
                Pratinjau Cetak A4
              </button>
            </div>
          </div>

          {/* Print & Appearance Customization Toolbar */}
          <div className="flex items-center justify-between flex-wrap gap-3 p-3 rounded-xl bg-shadow/60 border border-mist text-xs">
            <div className="flex items-center gap-2">
              <span className="text-bone-400 font-medium">Tema Kartu Cetak:</span>
              <div className="inline-flex rounded-lg bg-abyss p-0.5 border border-mist/80">
                <button
                  type="button"
                  onClick={() => setPrintTheme('dark')}
                  className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                    printTheme === 'dark' 
                      ? 'bg-genting-600 text-white shadow-sm' 
                      : 'text-bone-400 hover:text-bone-200'
                  }`}
                >
                  Dark Obsidian (Persis Web)
                </button>
                <button
                  type="button"
                  onClick={() => setPrintTheme('light')}
                  className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                    printTheme === 'light' 
                      ? 'bg-genting-600 text-white shadow-sm' 
                      : 'text-bone-400 hover:text-bone-200'
                  }`}
                >
                  Clean White (Hemat Tinta)
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer text-bone-300 select-none">
              <input
                type="checkbox"
                checked={showPhoto}
                onChange={(e) => setShowPhoto(e.target.checked)}
                className="rounded border-mist bg-shadow text-genting-600 focus:ring-genting-500"
              />
              <span>Tampilkan Pas Foto (KTP Style)</span>
            </label>
          </div>

          {/* Card Presentation */}
          <div className="py-2">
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
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-mono font-bold text-bone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-genting-500" />
                    SISI DEPAN
                  </p>
                  <PhysicalIDCard 
                    data={data} 
                    qrValue={qrValue} 
                    defaultSide="front" 
                    interactiveFlip={false} 
                    showControls={false} 
                    theme={printTheme}
                    showPhoto={showPhoto}
                  />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold text-bone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    SISI BELAKANG
                  </p>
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
              </div>
            ) : (
              /* ON-SCREEN PRINT SHEET PREVIEW */
              <div className="p-6 rounded-2xl bg-white text-slate-900 border border-slate-300 shadow-xl space-y-6">
                <div className="border-b border-slate-200 pb-3 flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider">
                      Pratinjau Lembar Cetak Standar A4
                    </h3>
                    <p className="text-xs text-slate-500">
                      Ukuran fisik asli ISO ID-1 (85.60 × 53.98 mm). Siap dipotong dan dilaminasi.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn-primary text-xs px-4 py-2 inline-flex items-center gap-1.5"
                  >
                    <Printer size={14} />
                    <span>Cetak Lembar Ini</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 items-center justify-center p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                  {/* Front Preview */}
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5">
                      SISI DEPAN (85.6 × 54 MM)
                    </span>
                    <div className="w-[324px] h-[204px] rounded-[3.2mm] overflow-hidden border border-dashed border-slate-400 shadow-md">
                      <PhysicalIDCard 
                        data={data} 
                        qrValue={qrValue} 
                        defaultSide="front" 
                        isPrintZone={true}
                        theme={printTheme}
                        showPhoto={showPhoto}
                      />
                    </div>
                  </div>

                  {/* Back Preview */}
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5">
                      SISI BELAKANG (85.6 × 54 MM)
                    </span>
                    <div className="w-[324px] h-[204px] rounded-[3.2mm] overflow-hidden border border-dashed border-slate-400 shadow-md">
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
                </div>

                <div className="text-xs text-slate-600 bg-slate-100 p-3 rounded-lg border border-slate-200">
                  <p className="font-semibold text-slate-800 mb-1">Tips Cetak Berkualitas Tinggi:</p>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                    <li>Pilih <strong>"Dark Obsidian"</strong> untuk tampilan hitam mewah persis web (cocok untuk kertas foto / PVC).</li>
                    <li>Pilih <strong>"Clean White"</strong> jika mencetak pada kertas HVS biasa agar hemat tinta.</li>
                    <li>Pada dialog cetak browser, pastikan centang opsi <strong>"Background graphics"</strong> (Grafik latar belakang) agar warna dan gradien tercetak 100%.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Quick Print CTA */}
          <div className="flex items-center justify-between p-3.5 bg-shadow rounded-xl border border-mist text-xs">
            <div className="flex items-center gap-2 text-bone-300">
              <Printer size={16} className="text-genting-400 flex-shrink-0" />
              <span>Cetak kartu langsung pada kertas/PVC dengan garis panduan potong presisi.</span>
            </div>
            <button
              onClick={handlePrint}
              className="btn-primary text-xs px-4 py-2 inline-flex items-center gap-1.5 flex-shrink-0"
            >
              <Printer size={14} />
              <span>Cetak Sekarang</span>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. QR CODE CONFIGURATION & MODE SELECTOR                 */}
        {/* ======================================================== */}
        <div className="card-section space-y-4 no-print">
          <div>
            <h2 className="font-semibold text-bone-100 text-lg">Pilihan Mode QR</h2>
            <p className="text-bone-500 text-xs">
              Pilih bagaimana QR Code darurat kamu bekerja saat dipindai oleh penolong.
            </p>
          </div>

          <div className="grid gap-3">
            {(Object.keys(MODE_INFO) as QRMode[]).map(m => {
              const { icon: Icon, label, desc, pros, cons } = MODE_INFO[m]
              const isSelected = mode === m
              return (
                <label
                  key={m}
                  className={`cursor-pointer rounded-card border-2 p-4 transition-all block ${
                    isSelected ? 'border-genting-500 bg-genting-950/30' : 'border-mist bg-shadow hover:border-bone-600'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="mode"
                      value={m}
                      checked={isSelected}
                      onChange={() => setMode(m)}
                      className="mt-1 text-genting-600 focus:ring-genting-500 bg-shadow border-mist"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={16} className={isSelected ? 'text-genting-400' : 'text-bone-500'} />
                        <p className={`font-semibold text-sm ${isSelected ? 'text-genting-300' : 'text-bone-200'}`}>
                          {label}
                        </p>
                      </div>
                      <p className="text-bone-500 text-xs mb-2 leading-relaxed">{desc}</p>
                      {isSelected && (
                        <div className="text-xs space-y-1.5 pt-1 border-t border-mist/40">
                          {pros.map(p => (
                            <p key={p} className="text-ok/90 flex items-center gap-1.5">
                              <CheckCircle2 size={12} className="flex-shrink-0" />
                              <span>{p}</span>
                            </p>
                          ))}
                          {cons.map(c => (
                            <p key={c} className="text-bone-500 flex items-center gap-1.5">
                              <XCircle size={12} className="flex-shrink-0 text-bone-600" />
                              <span>{c}</span>
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </label>
              )
            })}
          </div>
        </div>

        {/* ======================================================== */}
        {/* 3. QR STANDALONE & DOWNLOAD                               */}
        {/* ======================================================== */}
        <div className="card-section text-center space-y-6 no-print">
          <div>
            <h2 className="font-semibold text-bone-100 text-lg">QR Code Mandiri (Stiker / Wallpaper)</h2>
            <p className="text-bone-500 text-xs">
              Gunakan untuk stiker helm, stiker motor, atau wallpaper lockscreen HP.
            </p>
          </div>

          {/* QR Code Canvas */}
          <div className="flex justify-center">
            <div className="bg-white p-4 rounded-card inline-block shadow-lg" id="qr-canvas">
              <QRCodeSVG
                value={qrValue}
                size={220}
                level="M"
                includeMargin={false}
                fgColor="#0A0A0B"
                bgColor="#FFFFFF"
              />
            </div>
          </div>

          {/* Hidden canvas for high-res download */}
          <div className="hidden" id="qr-canvas-dl">
            <QRCodeCanvas ref={canvasRef} value={qrValue} size={512} level="M" includeMargin={true} />
          </div>

          {/* Character count for offline */}
          {mode !== 'online' && (
            <div className={`flex items-center justify-center gap-2 text-xs ${charWarning ? 'text-warn' : 'text-bone-500'}`}>
              {charWarning && <AlertTriangle size={14} />}
              <span>{charCount}/600 karakter</span>
              {charWarning && ' — QR mungkin sulit dipindai jika dicetak terlalu kecil'}
            </div>
          )}

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
            <button
              onClick={handleDownload}
              className="btn-secondary text-sm inline-flex items-center justify-center gap-2"
            >
              <Download size={16} />
              <span>Unduh PNG (Resolusi Tinggi)</span>
            </button>
            <button
              onClick={handlePrint}
              className="btn-primary text-sm inline-flex items-center justify-center gap-2"
            >
              <Printer size={16} />
              <span>Cetak Kartu Fisik</span>
            </button>
            {mode !== 'offline' && (
              <>
                <button
                  onClick={handleCopyLink}
                  className="btn-secondary text-sm inline-flex items-center justify-center gap-2 sm:col-span-1"
                >
                  {copied ? (
                    <>
                      <Check size={16} className="text-ok" />
                      <span>Link Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Salin Link</span>
                    </>
                  )}
                </button>
                <Link
                  to={`/c/${token}`}
                  target="_blank"
                  className="btn-secondary text-sm inline-flex items-center justify-center gap-2 text-genting-400 hover:text-genting-300 sm:col-span-1"
                >
                  <Eye size={16} />
                  <span>Buka Kartu Online</span>
                </Link>
              </>
            )}
          </div>

          {mode === 'hybrid' && (
            <div className="text-left p-3.5 bg-shadow rounded-card border border-mist max-w-lg mx-auto">
              <p className="text-bone-500 text-xs font-semibold mb-1.5 uppercase tracking-wider">Preview payload teks offline:</p>
              <pre className="text-bone-300 text-xs whitespace-pre-wrap font-mono leading-relaxed bg-black/30 p-2.5 rounded-lg border border-mist/40">{qrValue}</pre>
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* 4. CARA PAKAI & PANDUAN                                  */}
        {/* ======================================================== */}
        <div className="card-section space-y-3 no-print">
          <h3 className="font-semibold text-bone-200 text-sm">Rekomendasi Penempatan Kartu &amp; QR</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-bone-400">
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-shadow/60 border border-mist/60">
              <CreditCard size={18} className="text-genting-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-bone-200 block mb-0.5">Dompet</strong>
                <span>Cetak depan-belakang, laminasi, dan simpan di slot kartu dompetmu.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-shadow/60 border border-mist/60">
              <Smartphone size={18} className="text-genting-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-bone-200 block mb-0.5">Wallpaper Lockscreen HP</strong>
                <span>Unduh PNG, pasang sebagai wallpaper layar kunci agar tetap terbaca saat HP terkunci.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-shadow/60 border border-mist/60">
              <LifeBuoy size={18} className="text-genting-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-bone-200 block mb-0.5">Stiker Helm / Kendaraan</strong>
                <span>Cetak stiker tahan air dan tempelkan di sisi samping atau dalam helm berkendara.</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-shadow/60 border border-mist/60">
              <Key size={18} className="text-genting-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-bone-200 block mb-0.5">Gantungan Kunci Tas</strong>
                <span>Laminasi ukuran mini sebagai gantungan kunci tas ransel atau jaket touring.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 5. PRINT LAYOUT (ACTIVE ONLY WHEN PRINTING)              */}
      {/* ======================================================== */}
      <div className="hidden print:block print:w-full print:bg-white print:text-black">
        <style>{`
          @media print {
            *, *::before, *::after {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
              color-adjust: exact !important;
            }
            body {
              background: #ffffff !important;
              color: #000000 !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            .no-print, nav, header, footer {
              display: none !important;
            }
            @page {
              size: A4 portrait;
              margin: 10mm;
            }
            .print-page-wrapper {
              display: flex !important;
              flex-direction: column !important;
              align-items: center !important;
              justify-content: flex-start !important;
              width: 100% !important;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            }
            .print-card-cut-zone {
              width: 85.6mm !important;
              height: 53.98mm !important;
              box-sizing: border-box !important;
              border: 1px dashed #64748b !important;
              border-radius: 3.18mm !important;
              overflow: hidden !important;
              page-break-inside: avoid !important;
              margin-bottom: 4mm !important;
            }
          }
        `}</style>
        <div className="print-page-wrapper py-6">
          <div className="text-center mb-6 border-b border-gray-300 pb-3 w-full max-w-[180mm]">
            <h1 className="text-lg font-black text-gray-900 tracking-wider uppercase mb-0.5">
              GENTING — KARTU IDENTITAS MEDIS DARURAT (ICE)
            </h1>
            <p className="text-[11px] text-gray-600">
              Format Standar ISO ID-1 (85.60 × 53.98 mm) • Presisi Ukuran Kartu Dompet
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
            {/* Front Card */}
            <div className="flex flex-col items-center">
              <p className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1 text-center">
                SISI DEPAN (85.6 × 54 MM)
              </p>
              <div className="print-card-cut-zone">
                <PhysicalIDCard 
                  data={data} 
                  qrValue={qrValue} 
                  defaultSide="front" 
                  isPrintZone={true} 
                  theme={printTheme}
                  showPhoto={showPhoto}
                />
              </div>
            </div>

            {/* Back Card */}
            <div className="flex flex-col items-center">
              <p className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-wider mb-1 text-center">
                SISI BELAKANG (85.6 × 54 MM)
              </p>
              <div className="print-card-cut-zone">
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
          </div>

          <div className="mt-6 text-center text-[10px] text-gray-500 max-w-[150mm] border-t border-gray-200 pt-3 space-y-1">
            <p className="font-bold text-gray-700">Panduan Cetak &amp; Laminasi:</p>
            <p>
              1. Pilih opsi <strong>"Background graphics"</strong> pada dialog print browser agar warna dan gambar tercetak sempurna.
            </p>
            <p>
              2. Gunting kedua sisi mengikuti garis putus-putus presisi, lalu rekatkan bagian belakang keduanya secara berhimpitan.
            </p>
            <p>
              3. Laminasi atau masukkan ke dalam plastik pelindung dompet untuk daya tahan jangka panjang.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
