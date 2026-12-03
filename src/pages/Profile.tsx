import { useState, useEffect, useMemo, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { QrCode, Eye, Plus, Trash2, X, Check, Download, Upload, User as UserIcon } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { AppHeader } from '@/components/ui/AppHeader'
import { PhysicalIDCard } from '@/components/card/PhysicalIDCard'
import { generateOfflinePayload } from '@/lib/qr-payload'
import toast from 'react-hot-toast'
import type { CardData, Visibility } from '@/types'

const DEFAULT_VISIBILITY: Visibility = {
  user_id: '',
  tampilkan_tanggal_lahir: false,
  tampilkan_alergi_obat: true,
  tampilkan_alergi_makanan: true,
  tampilkan_kondisi: true,
  tampilkan_catatan: true,
  tampilkan_kontak_sekunder: true,
}

const HUBUNGAN_OPTIONS = ['Orang tua', 'Pasangan', 'Anak', 'Saudara', 'Teman', 'Lainnya']

/** Pure controlled BloodTypeSelect — zero duplicate internal state, never overwrites saved data */
function BloodTypeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const types = ['A', 'B', 'AB', 'O']
  const rhesus = ['+', '-']
  const unknown = value === 'tidak_tahu'
  const blood = unknown ? '' : value.replace(/[+-]/g, '')
  const rh = unknown ? '' : value.includes('+') ? '+' : value.includes('-') ? '-' : ''

  const handleBloodClick = (t: string) => {
    onChange(`${t}${rh}`)
  }

  const handleRhClick = (r: string) => {
    const nextRh = rh === r ? '' : r
    if (blood) {
      onChange(`${blood}${nextRh}`)
    } else {
      onChange(`O${nextRh}`)
    }
  }

  return (
    <div className="space-y-4">
      <label
        htmlFor="bt-unknown"
        className="inline-flex items-center gap-2.5 text-sm font-medium text-[#52525c] cursor-pointer select-none"
      >
        <input
          type="checkbox"
          id="bt-unknown"
          checked={unknown}
          onChange={e => onChange(e.target.checked ? 'tidak_tahu' : 'O+')}
          className="w-4 h-4 accent-[#d61f11]"
        />
        <span>Tidak tahu golongan darah</span>
      </label>

      {!unknown && (
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52525c] mb-2 mt-0">
              Golongan darah
            </p>
            <div className="flex gap-2">
              {types.map(t => {
                const active = blood === t
                return (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleBloodClick(t)}
                    className={`w-12 h-11 rounded-[12px] font-semibold text-base cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#d61f11] text-white'
                        : 'bg-white text-[#141316] hover:bg-[#f5f4f2]'
                    }`}
                    style={{
                      border: active ? '1px solid #d61f11' : '1px solid rgba(20, 19, 22, 0.16)',
                    }}
                  >
                    {t}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52525c] mb-2 mt-0">
              Rhesus
            </p>
            <div className="flex gap-2">
              {rhesus.map(r => {
                const active = rh === r
                return (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleRhClick(r)}
                    className={`w-12 h-11 rounded-[12px] font-semibold text-base cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#141316] text-white'
                        : 'bg-white text-[#141316] hover:bg-[#f5f4f2]'
                    }`}
                    style={{
                      border: active ? '1px solid #141316' : '1px solid rgba(20, 19, 22, 0.16)',
                    }}
                  >
                    {r}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function TagInput({
  tags,
  onAdd,
  onRemove,
  placeholder,
}: {
  tags: string[]
  onAdd: (t: string) => void
  onRemove: (i: number) => void
  placeholder: string
}) {
  const [input, setInput] = useState('')

  const commit = () => {
    const trimmed = input.trim().replace(/,+$/, '').trim()
    if (!trimmed) return
    if (!tags.some(t => t.toLowerCase() === trimmed.toLowerCase())) {
      onAdd(trimmed)
    }
    setInput('')
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commit()
    }
  }

  return (
    <div
      className="gt-input flex flex-wrap gap-2 items-center !py-2 !pr-2"
      style={{ minHeight: 46 }}
    >
      {tags.map((t, i) => (
        <span
          key={`${t}-${i}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f5f4f2] text-[#141316] text-xs font-semibold"
          style={{ border: '1px solid rgba(20, 19, 22, 0.1)' }}
        >
          {t}
          <button
            type="button"
            onClick={() => onRemove(i)}
            aria-label={`Hapus ${t}`}
            className="bg-transparent p-0 text-[#52525c] hover:text-[#d61f11] cursor-pointer flex items-center"
          >
            <X size={13} />
          </button>
        </span>
      ))}
      <div className="flex-1 min-w-[130px] flex items-center gap-1">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          onBlur={commit}
          className="flex-1 min-w-0 bg-transparent outline-none text-sm text-[#141316]"
          placeholder={tags.length === 0 ? placeholder : 'Tambah lagi...'}
        />
        {input.trim() && (
          <button
            type="button"
            onMouseDown={e => {
              e.preventDefault()
              commit()
            }}
            aria-label="Tambahkan"
            className="w-7 h-7 rounded-full bg-[#141316] text-white flex items-center justify-center cursor-pointer flex-shrink-0"
          >
            <Plus size={14} />
          </button>
        )}
      </div>
    </div>
  )
}

function SwitchControl({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  disabled?: boolean
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative w-12 h-7 rounded-full transition-colors cursor-pointer flex-shrink-0 ${
        checked ? 'bg-[#d61f11]' : 'bg-[#d8d7d3]'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
    >
      <span
        className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform"
        style={{ transform: checked ? 'translateX(20px)' : 'translateX(0px)' }}
      />
    </button>
  )
}

function calculateProgress(
  nama: string,
  bloodType: string,
  totalAllergies: number,
  validContacts: number
): number {
  let score = 0
  if (nama.trim()) score += 20
  if (bloodType && bloodType !== '') score += 30
  if (validContacts > 0) score += 35
  if (totalAllergies > 0) score += 15
  return Math.min(score, 100)
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Gagal membaca berkas'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Format gambar tidak didukung'))
      img.onload = () => {
        const targetW = 300
        const targetH = 400
        const canvas = document.createElement('canvas')
        canvas.width = targetW
        canvas.height = targetH
        const ctx = canvas.getContext('2d')
        if (!ctx) return reject(new Error('Canvas tidak tersedia'))

        const srcRatio = img.width / img.height
        const dstRatio = targetW / targetH
        let sx = 0
        let sy = 0
        let sw = img.width
        let sh = img.height
        if (srcRatio > dstRatio) {
          sw = img.height * dstRatio
          sx = (img.width - sw) / 2
        } else {
          sh = img.width / dstRatio
          sy = Math.max(0, (img.height - sh) * 0.15)
        }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH)
        resolve(canvas.toDataURL('image/jpeg', 0.84))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [nama, setNama] = useState(user?.nama_lengkap || 'Rina Putri')
  const [tanggalLahir, setTanggalLahir] = useState('')
  const [jenisKelamin, setJenisKelamin] = useState<'L' | 'P' | ''>('')
  const [photoUrl, setPhotoUrl] = useState<string>('')
  const [bloodType, setBloodType] = useState('O+')
  const [catatanPenting, setCatatanPenting] = useState('EpiPen ada di kantong ransel merah.')
  const [allergiesDrug, setAllergiesDrug] = useState<string[]>(['Penisilin'])
  const [allergiesFood, setAllergiesFood] = useState<string[]>(['Udang'])
  const [conditions, setConditions] = useState<string[]>(['Asma'])
  const [contacts, setContacts] = useState<Array<{ nama: string; hubungan: string; telepon: string }>>([
    { nama: 'Ibu Rina', hubungan: 'Orang tua', telepon: '081234567890' },
  ])
  const [visibility, setVisibility] = useState<Visibility>(DEFAULT_VISIBILITY)
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>('dark')
  const [saving, setSaving] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('genting_profile_data')
      if (saved) {
        const p = JSON.parse(saved)
        if (p.nama) setNama(p.nama)
        if (p.tanggalLahir !== undefined) setTanggalLahir(p.tanggalLahir)
        if (p.jenisKelamin !== undefined) setJenisKelamin(p.jenisKelamin)
        if (p.photoUrl !== undefined) setPhotoUrl(p.photoUrl)
        if (p.bloodType !== undefined) setBloodType(p.bloodType)
        if (p.catatanPenting !== undefined) setCatatanPenting(p.catatanPenting)
        if (Array.isArray(p.allergiesDrug)) setAllergiesDrug(p.allergiesDrug)
        if (Array.isArray(p.allergiesFood)) setAllergiesFood(p.allergiesFood)
        if (Array.isArray(p.conditions)) setConditions(p.conditions)
        if (Array.isArray(p.contacts)) setContacts(p.contacts)
        if (p.visibility) setVisibility({ ...DEFAULT_VISIBILITY, ...p.visibility })
      } else if (user?.nama_lengkap) {
        setNama(user.nama_lengkap)
      }
    } catch {
      // ignore invalid storage
    }
  }, [user])

  const validContactsCount = contacts.filter(c => c.nama.trim() || c.telepon.trim()).length
  const totalAllergies = allergiesDrug.length + allergiesFood.length
  const progress = calculateProgress(nama, bloodType, totalAllergies, validContactsCount)

  const liveCardData: CardData = useMemo(() => {
    const isUnknown = bloodType === 'tidak_tahu' || !bloodType
    const parsedBlood = isUnknown ? 'tidak_tahu' : bloodType.replace(/[+-]/g, '')
    const parsedRh = isUnknown ? undefined : bloodType.includes('+') ? '+' : bloodType.includes('-') ? '-' : undefined
    return {
      user: { nama_lengkap: nama.trim() || user?.nama_lengkap || 'Pemilik Kartu', bahasa: 'id' },
      medical: {
        user_id: user?.id || 'demo',
        golongan_darah: parsedBlood as CardData['medical']['golongan_darah'],
        rhesus: parsedRh as CardData['medical']['rhesus'],
        catatan_penting: catatanPenting,
        updated_at: new Date().toISOString(),
      },
      allergies: [
        ...allergiesDrug.map((a, i) => ({ id: `d-${i}`, user_id: 'demo', tipe: 'drug' as const, nama: a })),
        ...allergiesFood.map((a, i) => ({ id: `f-${i}`, user_id: 'demo', tipe: 'food' as const, nama: a })),
      ],
      conditions: conditions.map((c, i) => ({ id: `c-${i}`, user_id: 'demo', nama: c })),
      contacts: contacts.map((c, i) => ({
        id: `ct-${i}`,
        user_id: 'demo',
        nama: c.nama || 'Kontak darurat',
        hubungan: c.hubungan || 'Keluarga',
        telepon: c.telepon || 'Telepon 1-ketuk',
        prioritas: (i + 1) as 1 | 2 | 3,
      })),
      visibility,
      updated_at: new Date().toISOString(),
    }
  }, [nama, user, bloodType, catatanPenting, allergiesDrug, allergiesFood, conditions, contacts, visibility])

  const liveQrPayload = useMemo(() => generateOfflinePayload(liveCardData), [liveCardData])

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const persistProfile = (overrides?: Partial<{ photoUrl: string }>) => {
    localStorage.setItem(
      'genting_profile_data',
      JSON.stringify({
        nama: nama.trim() || user?.nama_lengkap || 'Rina Putri',
        tanggalLahir,
        jenisKelamin,
        photoUrl: overrides?.photoUrl !== undefined ? overrides.photoUrl : photoUrl,
        bloodType,
        catatanPenting,
        allergiesDrug,
        allergiesFood,
        conditions,
        contacts,
        visibility,
        updatedAt: new Date().toISOString(),
      })
    )
  }

  const saveSection = async (section: string) => {
    setSaving(section)
    await new Promise(r => setTimeout(r, 220))
    try {
      persistProfile()
      toast.success('Profil medis tersimpan')
    } catch {
      toast.error('Gagal menyimpan ke penyimpanan lokal')
    } finally {
      setSaving(null)
    }
  }

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Ukuran foto maksimal 5 MB')
      return
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file)
      setPhotoUrl(dataUrl)
      persistProfile({ photoUrl: dataUrl })
      toast.success('Pas foto diperbarui')
    } catch {
      toast.error('Gagal memproses foto')
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleRemovePhoto = () => {
    setPhotoUrl('')
    persistProfile({ photoUrl: '' })
    toast.success('Pas foto dihapus')
  }

  const handleDeleteAccount = async () => {
    try {
      localStorage.removeItem('genting_profile_data')
      setShowDeleteModal(false)
      await logout()
      toast.success('Akun dan data telah dihapus')
      navigate('/')
    } catch {
      toast.error('Gagal menghapus akun')
    }
  }

  const addContact = () => {
    if (contacts.length >= 3) {
      toast.error('Maksimal 3 kontak darurat')
      return
    }
    setContacts([...contacts, { nama: '', hubungan: '', telepon: '' }])
  }

  const updateContact = (i: number, field: 'nama' | 'hubungan' | 'telepon', value: string) => {
    setContacts(contacts.map((c, idx) => (idx === i ? { ...c, [field]: value } : c)))
  }

  const removeContact = (i: number) => setContacts(contacts.filter((_, idx) => idx !== i))

  const exportData = () => {
    const data = {
      nama,
      tanggalLahir,
      jenisKelamin,
      bloodType,
      catatanPenting,
      allergiesDrug,
      allergiesFood,
      conditions,
      contacts,
      visibility,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'genting-data.json'
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Berkas JSON diunduh')
  }

  return (
    <div className="gt-shell pb-20">
      <AppHeader variant="app" onLogout={handleLogout} userName={user?.nama_lengkap} />

      {/* Mobile navigation strip */}
      <div className="md:hidden max-w-[960px] mx-auto px-4 pt-4">
        <nav className="gt-app-nav w-full justify-between" aria-label="Navigasi seluler">
          <Link to="/profile" className="gt-app-nav__link is-active flex-1 justify-center">
            <UserIcon size={14} />
            <span>Profil</span>
          </Link>
          <Link to="/profile/qr" className="gt-app-nav__link flex-1 justify-center">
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

      <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-6">
        {/* Dashboard Hero & Live Card Preview */}
        <div className="gt-card">
          <div className="gt-grid-2 items-center !gap-8">
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d61f11] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#d61f11]" aria-hidden="true" />
                  Dashboard Genting
                </span>
                <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-tight m-0 text-[#141316]">
                  Profil medis darurat
                </h1>
                <p className="text-[15px] text-[#52525c] mt-2 mb-0 leading-relaxed">
                  Setiap perubahan di bawah langsung menyinkronkan kartu fisik 85,6 × 54 mm dan kode QR offline.
                </p>
              </div>

              <div className="p-4 rounded-[14px] bg-[#f5f4f2] space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#141316]">Kelengkapan kartu</span>
                  <strong className="font-mono font-semibold text-[#d61f11]">{progress}%</strong>
                </div>
                <div className="h-2 rounded-full bg-[#e4e4e7] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#d61f11] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#52525c]">
                  <span>Gol. darah: <strong className="text-[#141316]">{bloodType === 'tidak_tahu' ? 'Belum tahu' : bloodType || '-'}</strong></span>
                  <span>Alergi: <strong className="text-[#141316]">{totalAllergies}</strong></span>
                  <span>Kontak: <strong className="text-[#141316]">{validContactsCount}/3</strong></span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/profile/qr" className="btn btn--primary">
                  <QrCode size={16} />
                  <span>Studio QR &amp; Cetak A4</span>
                </Link>
                <Link to="/c/demo-token" target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
                  <Eye size={16} />
                  <span>Lihat kartu publik</span>
                </Link>
              </div>
            </div>

            <div className="p-3 sm:p-5 rounded-[18px] bg-[#f5f4f2] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#52525c]">Pratinjau langsung</span>
                <div className="tabs gt-pill-tabs" role="tablist" aria-label="Pilih warna pratinjau kartu">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTheme === 'dark'}
                    onClick={() => setPreviewTheme('dark')}
                    className="tab !h-8 !px-3 !text-xs"
                  >
                    Hitam
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewTheme === 'light'}
                    onClick={() => setPreviewTheme('light')}
                    className="tab !h-8 !px-3 !text-xs"
                  >
                    Putih
                  </button>
                </div>
              </div>

              <PhysicalIDCard
                data={liveCardData}
                qrValue={liveQrPayload}
                interactiveFlip={true}
                showControls={true}
                theme={previewTheme}
                showPhoto={true}
                photoUrl={photoUrl || undefined}
              />
            </div>
          </div>
        </div>

        {/* Data Diri & Pas Foto */}
        <section className="gt-card space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">Data diri &amp; pas foto</h2>
              <p className="text-sm text-[#52525c] mt-1 mb-0">Identitas dasar yang tercetak di sisi depan kartu.</p>
            </div>
          </div>

          {/* Photo upload strip */}
          <div
            className="p-4 rounded-[14px] bg-[#f5f4f2] flex flex-wrap items-center justify-between gap-4"
            style={{ border: '1px solid rgba(20, 19, 22, 0.08)' }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-16 rounded-[10px] overflow-hidden bg-white flex items-center justify-center flex-shrink-0"
                style={{ border: '1px solid rgba(20, 19, 22, 0.12)' }}
              >
                {photoUrl ? (
                  <img src={photoUrl} alt="Pas foto" className="w-full h-full object-cover object-top" />
                ) : (
                  <UserIcon size={20} className="text-[#8b8b96]" />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#141316] m-0">Pas foto 3:4 (opsional)</p>
                <p className="text-xs text-[#52525c] mt-0.5 mb-0">
                  Otomatis dipotong rasio 3:4 untuk kartu fisik. Tersimpan di perangkat ini.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                aria-label="Unggah pas foto"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn btn--secondary !h-10 !px-4 !text-sm"
              >
                <Upload size={15} />
                <span>{photoUrl ? 'Ganti foto' : 'Unggah foto'}</span>
              </button>
              {photoUrl && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="btn btn--secondary !h-10 !px-3.5 !text-sm !text-[#d61f11]"
                >
                  Hapus
                </button>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="p-nama" className="block text-sm font-semibold text-[#141316] mb-1.5">
              Nama lengkap
            </label>
            <input
              id="p-nama"
              value={nama}
              onChange={e => setNama(e.target.value)}
              className="gt-input"
              placeholder="Nama lengkap sesuai identitas"
            />
          </div>

          <div className="gt-grid-2">
            <div>
              <label htmlFor="p-dob" className="block text-sm font-semibold text-[#141316] mb-1.5">
                Tanggal lahir (opsional)
              </label>
              <input
                id="p-dob"
                type="date"
                value={tanggalLahir}
                onChange={e => setTanggalLahir(e.target.value)}
                className="gt-input"
              />
            </div>
            <div>
              <label htmlFor="p-gender" className="block text-sm font-semibold text-[#141316] mb-1.5">
                Jenis kelamin (opsional)
              </label>
              <select
                id="p-gender"
                value={jenisKelamin}
                onChange={e => setJenisKelamin(e.target.value as 'L' | 'P' | '')}
                className="gt-input"
              >
                <option value="">Pilih...</option>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
          </div>

          <div className="pt-1">
            <button type="button" onClick={() => saveSection('diri')} className="btn btn--secondary">
              <Check size={16} />
              <span>{saving === 'diri' ? 'Menyimpan...' : 'Simpan data diri'}</span>
            </button>
          </div>
        </section>

        {/* Informasi Medis Kritis */}
        <section className="gt-card space-y-5">
          <div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">Informasi medis kritis</h2>
            <p className="text-sm text-[#52525c] mt-1 mb-0">
              Informasi utama yang dibaca petugas medis pada menit pertama.
            </p>
          </div>

          <BloodTypeSelect value={bloodType} onChange={setBloodType} />

          <div className="gt-grid-2">
            <div>
              <label className="block text-sm font-semibold text-[#141316] mb-1.5">Alergi obat</label>
              <TagInput
                tags={allergiesDrug}
                onAdd={t => setAllergiesDrug([...allergiesDrug, t])}
                onRemove={i => setAllergiesDrug(allergiesDrug.filter((_, idx) => idx !== i))}
                placeholder="Contoh: Penisilin (tekan Enter)"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#141316] mb-1.5">Alergi makanan</label>
              <TagInput
                tags={allergiesFood}
                onAdd={t => setAllergiesFood([...allergiesFood, t])}
                onRemove={i => setAllergiesFood(allergiesFood.filter((_, idx) => idx !== i))}
                placeholder="Contoh: Udang, Kacang"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#141316] mb-1.5">Kondisi medis</label>
            <TagInput
              tags={conditions}
              onAdd={t => setConditions([...conditions, t])}
              onRemove={i => setConditions(conditions.filter((_, idx) => idx !== i))}
              placeholder="Contoh: Asma, Diabetes"
            />
          </div>

          <div>
            <label htmlFor="p-note" className="block text-sm font-semibold text-[#141316] mb-1.5">
              Catatan penting ({catatanPenting.length}/200)
            </label>
            <textarea
              id="p-note"
              value={catatanPenting}
              onChange={e => setCatatanPenting(e.target.value.slice(0, 200))}
              rows={2}
              className="gt-input resize-none"
              placeholder="Lokasi obat darurat, riwayat operasi, atau instruksi khusus"
            />
          </div>

          <div className="pt-1">
            <button type="button" onClick={() => saveSection('medis')} className="btn btn--secondary">
              <Check size={16} />
              <span>{saving === 'medis' ? 'Menyimpan...' : 'Simpan info medis'}</span>
            </button>
          </div>
        </section>

        {/* Kontak Darurat */}
        <section className="gt-card space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-[20px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">Kontak darurat</h2>
              <p className="text-sm text-[#52525c] mt-1 mb-0">Keluarga atau kerabat yang bisa dihubungi 1-ketuk.</p>
            </div>
            <span className="text-xs font-mono font-semibold text-[#52525c] px-2.5 py-1 rounded-full bg-[#f5f4f2]">
              {contacts.length} / 3
            </span>
          </div>

          {contacts.map((c, i) => (
            <div
              key={i}
              className="p-4 rounded-[14px] bg-[#f5f4f2] space-y-3"
              style={{ border: '1px solid rgba(20, 19, 22, 0.08)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#141316]">
                  {i === 0 ? 'Kontak utama (Prioritas 1)' : `Kontak cadangan ${i + 1}`}
                </span>
                {contacts.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeContact(i)}
                    aria-label="Hapus kontak"
                    className="bg-transparent text-[#52525c] hover:text-[#d61f11] cursor-pointer p-1.5 rounded-full hover:bg-white transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
              <div className="gt-grid-2 !gap-3">
                <input
                  value={c.nama}
                  onChange={e => updateContact(i, 'nama', e.target.value)}
                  className="gt-input"
                  placeholder="Nama kontak"
                  aria-label="Nama kontak"
                />
                <select
                  value={c.hubungan}
                  onChange={e => updateContact(i, 'hubungan', e.target.value)}
                  className="gt-input"
                  aria-label="Hubungan"
                >
                  <option value="">Hubungan...</option>
                  {HUBUNGAN_OPTIONS.map(h => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
              <input
                value={c.telepon}
                onChange={e => updateContact(i, 'telepon', e.target.value)}
                className="gt-input font-mono"
                placeholder="Nomor telepon (mis. 0812...)"
                type="tel"
                aria-label="Nomor telepon"
              />
            </div>
          ))}

          <div className="flex flex-wrap gap-3 pt-1">
            {contacts.length < 3 && (
              <button type="button" onClick={addContact} className="btn btn--secondary">
                <Plus size={16} />
                <span>Tambah kontak</span>
              </button>
            )}
            <button type="button" onClick={() => saveSection('kontak')} className="btn btn--primary">
              <Check size={16} />
              <span>{saving === 'kontak' ? 'Menyimpan...' : 'Simpan semua profil'}</span>
            </button>
          </div>
        </section>

        {/* Pengaturan Visibilitas */}
        <section className="gt-card space-y-2">
          <div className="mb-3">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">Pengaturan visibilitas</h2>
            <p className="text-sm text-[#52525c] mt-1 mb-0">
              Kendalikan data apa saja yang muncul saat kode QR kartu kamu dipindai.
            </p>
          </div>

          {(
            [
              { key: 'tampilkan_tanggal_lahir', label: 'Tanggal lahir' },
              { key: 'tampilkan_alergi_obat', label: 'Alergi obat' },
              { key: 'tampilkan_alergi_makanan', label: 'Alergi makanan' },
              { key: 'tampilkan_kondisi', label: 'Kondisi medis' },
              { key: 'tampilkan_catatan', label: 'Catatan penting' },
              { key: 'tampilkan_kontak_sekunder', label: 'Kontak kedua dan ketiga' },
            ] as { key: keyof Visibility; label: string }[]
          ).map(({ key, label }) => (
            <div
              key={key}
              className="flex items-center justify-between py-3.5 border-b border-black/10 last:border-0"
            >
              <span className="text-[15px] font-medium text-[#141316]">{label}</span>
              <SwitchControl
                label={label}
                checked={visibility[key] as boolean}
                onChange={v => setVisibility({ ...visibility, [key]: v })}
              />
            </div>
          ))}

          <div className="pt-4">
            <button type="button" onClick={() => saveSection('visibilitas')} className="btn btn--secondary">
              <Check size={16} />
              <span>{saving === 'visibilitas' ? 'Menyimpan...' : 'Simpan visibilitas'}</span>
            </button>
          </div>
        </section>

        {/* Akun & Ekspor */}
        <section className="gt-card flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={exportData} className="btn btn--secondary">
            <Download size={16} />
            <span>Ekspor data JSON</span>
          </button>
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="btn btn--secondary !text-[#d61f11]"
          >
            <Trash2 size={16} />
            <span>Hapus akun</span>
          </button>
        </section>
      </main>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-5">
          <div className="gt-card max-w-md w-full space-y-4">
            <h3 className="text-[22px] font-semibold tracking-[-0.02em] m-0 text-[#141316]">
              Hapus akun secara permanen
            </h3>
            <p className="text-[15px] text-[#52525c] m-0 leading-relaxed">
              Seluruh data medis dan kontak akan dihapus dari perangkat ini. Ketik{' '}
              <strong className="font-mono text-[#141316]">DELETE</strong> untuk melanjutkan.
            </p>
            <input
              value={deleteConfirm}
              onChange={e => setDeleteConfirm(e.target.value)}
              className="gt-input font-mono"
              placeholder="DELETE"
              aria-label="Konfirmasi penghapusan"
            />
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false)
                  setDeleteConfirm('')
                }}
                className="btn btn--secondary flex-1"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deleteConfirm !== 'DELETE'}
                onClick={handleDeleteAccount}
                className="btn btn--primary flex-1 disabled:opacity-45"
              >
                Hapus akun
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
