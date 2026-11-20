import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  LogOut, QrCode, User, Heart, Phone, Eye, Settings,
  Plus, Trash2, ChevronRight, AlertTriangle, X, Check,
  Download, Shield, Star
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import type { Allergy, EmergencyContact, Visibility } from '@/types'

// ---- Local state (placeholder until Supabase) ----
const DEFAULT_VISIBILITY: Visibility = {
  user_id: '',
  tampilkan_tanggal_lahir: false,
  tampilkan_alergi_obat: true,
  tampilkan_alergi_makanan: true,
  tampilkan_kondisi: true,
  tampilkan_catatan: true,
  tampilkan_kontak_sekunder: true,
}

// Blood type selector component
function BloodTypeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const types = ['A', 'B', 'AB', 'O']
  const rhesus = ['+', '-']
  const [blood, setBlood] = useState<string>(value.replace(/[+-]/g, '') || '')
  const [rh, setRh] = useState<string>(value.includes('+') ? '+' : value.includes('-') ? '-' : '')
  const [unknown, setUnknown] = useState(value === 'tidak_tahu')

  useEffect(() => {
    if (unknown) { onChange('tidak_tahu'); return }
    if (blood) onChange(`${blood}${rh}`)
  }, [blood, rh, unknown])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="bt-unknown"
          checked={unknown}
          onChange={e => { setUnknown(e.target.checked); if (e.target.checked) { setBlood(''); setRh('') } }}
          className="w-4 h-4 rounded border-mist bg-shadow text-genting-600 focus:ring-genting-500"
        />
        <label htmlFor="bt-unknown" className="text-bone-400 text-sm">Tidak tahu golongan darah</label>
      </div>
      {!unknown && (
        <>
          <div>
            <p className="text-bone-500 text-xs mb-2 uppercase tracking-wider">Golongan Darah</p>
            <div className="flex gap-2 flex-wrap">
              {types.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBlood(t)}
                  className={`w-14 h-14 rounded-card border-2 font-display font-black text-xl transition-all ${blood === t ? 'border-genting-500 bg-genting-950 text-genting-300' : 'border-mist bg-shadow text-bone-400 hover:border-bone-600'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-bone-500 text-xs mb-2 uppercase tracking-wider">Rhesus</p>
            <div className="flex gap-2">
              {rhesus.map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRh(rh === r ? '' : r)}
                  className={`w-14 h-14 rounded-card border-2 font-display font-black text-xl transition-all ${rh === r ? 'border-genting-500 bg-genting-950 text-genting-300' : 'border-mist bg-shadow text-bone-400 hover:border-bone-600'}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// Tag input for allergies / conditions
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
  const handleKey = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
      e.preventDefault()
      onAdd(input.trim())
      setInput('')
    }
  }
  return (
    <div
      className="bg-shadow border border-mist rounded-card p-3 min-h-[52px] flex flex-wrap gap-2 cursor-text focus-within:border-genting-500 transition-colors"
      onClick={() => document.getElementById('tag-inp-' + placeholder.slice(0, 5))?.focus()}
    >
      {tags.map((t, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-pill bg-genting-950 border border-genting-800 text-genting-300 text-sm"
        >
          {t}
          <button type="button" onClick={() => onRemove(i)} className="hover:text-genting-100">
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        id={'tag-inp-' + placeholder.slice(0, 5)}
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKey}
        className="flex-1 min-w-[120px] bg-transparent outline-none text-bone-200 text-sm placeholder-bone-700"
        placeholder={tags.length === 0 ? placeholder : ''}
      />
    </div>
  )
}

// Toggle component
function Toggle({
  checked,
  onChange,
  disabled,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={`relative w-11 h-6 rounded-pill transition-colors duration-250 focus-visible:ring-2 focus-visible:ring-genting-500 focus-visible:outline-none ${checked ? 'bg-genting-600' : 'bg-mist'} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-bone-50 shadow transition-transform duration-250 ${checked ? 'translate-x-5' : 'translate-x-0'}`}
      />
    </button>
  )
}

// Progress completion
function calculateProgress(bloodType: string, allergies: Allergy[], contacts: EmergencyContact[]): number {
  let score = 0
  if (bloodType && bloodType !== '') score += 40
  if (contacts.length > 0) score += 40
  if (allergies.length > 0) score += 20
  return Math.min(score, 100)
}

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // State — loads from localStorage mock or user
  const [nama, setNama] = useState(user?.nama_lengkap || '')
  const [tanggalLahir, setTanggalLahir] = useState('')
  const [jenisKelamin, setJenisKelamin] = useState<'L' | 'P' | ''>('')
  const [bloodType, setBloodType] = useState('O+')
  const [catatanPenting, setCatatanPenting] = useState('Gunakan EpiPen di tas ransel merah jika syok anafilaksis.')
  const [allergiesDrug, setAllergiesDrug] = useState<string[]>(['Penisilin'])
  const [allergiesFood, setAllergiesFood] = useState<string[]>(['Udang'])
  const [conditions, setConditions] = useState<string[]>(['Asma'])
  const [contacts, setContacts] = useState<Array<{ nama: string; hubungan: string; telepon: string }>>([
    { nama: 'Ibu Rina', hubungan: 'Orang tua', telepon: '081234567890' },
  ])
  const [visibility, setVisibility] = useState<Visibility>(DEFAULT_VISIBILITY)
  const [saving, setSaving] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // Load saved profile data if present
  useEffect(() => {
    try {
      const saved = localStorage.getItem('genting_profile_data')
      if (saved) {
        const p = JSON.parse(saved)
        if (p.nama) setNama(p.nama)
        if (p.tanggalLahir !== undefined) setTanggalLahir(p.tanggalLahir)
        if (p.jenisKelamin !== undefined) setJenisKelamin(p.jenisKelamin)
        if (p.bloodType !== undefined) setBloodType(p.bloodType)
        if (p.catatanPenting !== undefined) setCatatanPenting(p.catatanPenting)
        if (p.allergiesDrug) setAllergiesDrug(p.allergiesDrug)
        if (p.allergiesFood) setAllergiesFood(p.allergiesFood)
        if (p.conditions) setConditions(p.conditions)
        if (p.contacts) setContacts(p.contacts)
        if (p.visibility) setVisibility(p.visibility)
      } else if (user?.nama_lengkap) {
        setNama(user.nama_lengkap)
      }
    } catch {
      // ignore
    }
  }, [user])

  const allergyObjs: Allergy[] = allergiesDrug.map(a => ({
    id: '',
    user_id: '',
    tipe: 'drug',
    nama: a,
  }))
  const contactObjs: EmergencyContact[] = contacts.map((c, i) => ({
    ...c,
    id: '',
    user_id: '',
    prioritas: ((i + 1) as 1 | 2 | 3),
  }))
  const progress = calculateProgress(bloodType, allergyObjs, contactObjs)

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const saveSection = async (section: string) => {
    setSaving(section)
    await new Promise(r => setTimeout(r, 400))
    try {
      localStorage.setItem('genting_profile_data', JSON.stringify({
        nama: nama || user?.nama_lengkap,
        tanggalLahir,
        jenisKelamin,
        bloodType,
        catatanPenting,
        allergiesDrug,
        allergiesFood,
        conditions,
        contacts,
        visibility,
        updatedAt: new Date().toISOString()
      }))
    } catch {
      // ignore
    }
    setSaving(null)
    toast.success('Tersimpan!')
  }

  const handleDeleteAccount = async () => {
    try {
      localStorage.removeItem('genting_profile_data')
      setShowDeleteModal(false)
      await logout()
      toast.success('Akun dan seluruh data berhasil dihapus.')
      navigate('/')
    } catch {
      toast.error('Gagal menghapus akun')
    }
  }

  const addContact = () => {
    if (contacts.length >= 3) { toast.error('Maksimal 3 kontak darurat'); return }
    setContacts([...contacts, { nama: '', hubungan: '', telepon: '' }])
  }

  const updateContact = (i: number, field: string, value: string) => {
    setContacts(contacts.map((c, idx) => idx === i ? { ...c, [field]: value } : c))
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
    toast.success('Data diekspor!')
  }

  const HUBUNGAN_OPTIONS = ['Orang tua', 'Pasangan', 'Anak', 'Saudara', 'Teman', 'Lainnya']

  return (
    <div className="min-h-screen bg-void">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-void/95 backdrop-blur-sm border-b border-mist">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="font-display font-black text-lg text-bone-50">
            GENTING<span className="text-genting-500">.</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <Link to="/c/demo-token" target="_blank" className="btn-secondary text-xs sm:text-sm px-3 py-2 inline-flex items-center gap-1.5 text-bone-300 hover:text-bone-100 transition-colors">
              <Eye size={15} /> <span className="hidden sm:inline">Lihat</span> Kartu
            </Link>
            <Link to="/profile/qr" className="btn-secondary text-xs sm:text-sm px-3.5 py-2 inline-flex items-center gap-1.5 text-bone-200">
              <QrCode size={15} /> QR &amp; Kartu
            </Link>
            <button
              onClick={handleLogout}
              className="text-bone-500 hover:text-bone-300 p-2 transition-colors"
              title="Keluar"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display font-black text-3xl text-bone-50 mb-1">Profil Medis</h1>
            <p className="text-bone-500 text-sm">Kelola informasi untuk kartu darurat kamu</p>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/c/demo-token" target="_blank" className="btn-secondary text-sm px-3.5 py-2 inline-flex items-center gap-1.5">
              <Eye size={16} /> Preview Kartu
            </Link>
            <Link to="/profile/qr" className="btn-primary text-sm px-4 py-2 inline-flex items-center gap-1.5">
              <QrCode size={16} /> Buat QR
            </Link>
          </div>
        </div>

        {/* Progress bar */}
        <div className="card-section">
          <div className="flex items-center justify-between mb-3">
            <p className="text-bone-300 text-sm font-semibold">Kelengkapan Kartu</p>
            <span className="font-display font-black text-2xl text-genting-400">{progress}%</span>
          </div>
          <div className="h-2 bg-mist rounded-pill overflow-hidden">
            <div
              className="h-full bg-genting-600 rounded-pill transition-all duration-600"
              style={{ width: `${progress}%` }}
            />
          </div>
          {progress < 100 && (
            <div className="text-bone-400 text-xs mt-2 flex items-center gap-1.5">
              {progress < 40 ? (
                <>
                  <AlertTriangle size={13} className="text-warn flex-shrink-0" />
                  <span>Isi golongan darah dulu — ini yang paling penting!</span>
                </>
              ) : progress < 80 ? (
                <>
                  <Phone size={13} className="text-genting-400 flex-shrink-0" />
                  <span>Tambahkan kontak darurat minimal 1</span>
                </>
              ) : (
                <>
                  <Check size={13} className="text-ok flex-shrink-0" />
                  <span>Tambahkan alergi untuk melengkapi kartumu</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* A. Data Diri */}
        <div className="card-section space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <User size={18} className="text-genting-500" />
            <h2 className="font-semibold text-bone-100 text-lg">Data Diri</h2>
          </div>
          <div>
            <label className="block text-bone-400 text-sm mb-2">
              Nama Lengkap <span className="text-genting-500">*</span>
            </label>
            <input
              value={nama}
              onChange={e => setNama(e.target.value)}
              className="input-field"
              placeholder="Nama kamu"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-bone-400 text-sm mb-2">
                Tanggal Lahir <span className="text-bone-600 text-xs">(opsional)</span>
              </label>
              <input
                type="date"
                value={tanggalLahir}
                onChange={e => setTanggalLahir(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-bone-400 text-sm mb-2">
                Jenis Kelamin <span className="text-bone-600 text-xs">(opsional)</span>
              </label>
              <select
                value={jenisKelamin}
                onChange={e => setJenisKelamin(e.target.value as 'L' | 'P' | '')}
                className="input-field"
              >
                <option value="">Pilih...</option>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
          </div>
          <button
            onClick={() => saveSection('diri')}
            className="btn-secondary text-sm w-full inline-flex items-center justify-center gap-2"
          >
            {saving === 'diri' ? (
              <>
                <span className="w-4 h-4 border border-current border-t-transparent rounded-full animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Check size={15} /> Simpan Data Diri
              </>
            )}
          </button>
        </div>

        {/* B. Informasi Medis */}
        <div className="card-section space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <Heart size={18} className="text-genting-500" />
            <h2 className="font-semibold text-bone-100 text-lg">Informasi Medis Kritis</h2>
          </div>

          {/* Blood type */}
          <div>
            <label className="block text-bone-400 text-sm mb-3">
              Golongan Darah <span className="text-genting-500">*</span>
            </label>
            <BloodTypeSelect value={bloodType} onChange={setBloodType} />
          </div>

          {/* Drug allergies */}
          <div>
            <label className="block text-bone-400 text-sm mb-2">
              <span className="inline-flex items-center gap-1">
                <AlertTriangle size={14} className="text-warn" /> Alergi Obat
              </span>
            </label>
            <TagInput
              tags={allergiesDrug}
              onAdd={t => setAllergiesDrug([...allergiesDrug, t])}
              onRemove={i => setAllergiesDrug(allergiesDrug.filter((_, idx) => idx !== i))}
              placeholder="Ketik nama obat lalu Enter..."
            />
            <p className="text-bone-700 text-xs mt-1">Contoh: Penisilin, Aspirin, Sulfa</p>
          </div>

          {/* Food allergies */}
          <div>
            <label className="block text-bone-400 text-sm mb-2">
              <span className="inline-flex items-center gap-1">
                <AlertTriangle size={14} className="text-warn" /> Alergi Makanan
              </span>
            </label>
            <TagInput
              tags={allergiesFood}
              onAdd={t => setAllergiesFood([...allergiesFood, t])}
              onRemove={i => setAllergiesFood(allergiesFood.filter((_, idx) => idx !== i))}
              placeholder="Ketik nama makanan lalu Enter..."
            />
            <p className="text-bone-700 text-xs mt-1">Contoh: Udang, Kacang, Susu</p>
          </div>

          {/* Conditions */}
          <div>
            <label className="block text-bone-400 text-sm mb-2">Riwayat Kondisi Medis</label>
            <TagInput
              tags={conditions}
              onAdd={t => setConditions([...conditions, t])}
              onRemove={i => setConditions(conditions.filter((_, idx) => idx !== i))}
              placeholder="Contoh: Asma, Diabetes, Epilepsi..."
            />
          </div>

          {/* Important notes */}
          <div>
            <label className="block text-bone-400 text-sm mb-2">
              Catatan Penting <span className="text-bone-600 text-xs">(maks. 200 karakter)</span>
            </label>
            <textarea
              value={catatanPenting}
              onChange={e => setCatatanPenting(e.target.value.slice(0, 200))}
              rows={2}
              className="input-field resize-none"
              placeholder="Contoh: Gunakan EpiPen di tas ransel merah"
            />
            <p className="text-bone-700 text-xs mt-1 text-right">{catatanPenting.length}/200</p>
          </div>

          <button
            onClick={() => saveSection('medis')}
            className="btn-secondary text-sm w-full inline-flex items-center justify-center gap-2"
          >
            {saving === 'medis' ? (
              <>
                <span className="w-4 h-4 border border-current border-t-transparent rounded-full animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Check size={15} /> Simpan Info Medis
              </>
            )}
          </button>
        </div>

        {/* C. Kontak Darurat */}
        <div className="card-section space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-genting-500" />
              <h2 className="font-semibold text-bone-100 text-lg">Kontak Darurat</h2>
            </div>
            <span className="text-bone-600 text-xs">{contacts.length}/3</span>
          </div>
          <p className="text-bone-600 text-sm">Kontak yang bisa dihubungi saat darurat. Urutan = prioritas.</p>

          {contacts.length === 0 && (
            <div className="text-center py-6 border border-dashed border-mist rounded-card">
              <Phone size={24} className="text-bone-700 mx-auto mb-2" />
              <p className="text-bone-600 text-sm">Belum ada kontak darurat</p>
              <p className="text-bone-700 text-xs">Minimal 1 kontak sebelum QR bisa dibuat</p>
            </div>
          )}

          {contacts.map((c, i) => (
            <div key={i} className="bg-shadow border border-mist rounded-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-pill inline-flex items-center gap-1 ${i === 0 ? 'bg-genting-950 text-genting-400 border border-genting-800' : 'bg-mist text-bone-400'}`}
                >
                  {i === 0 ? (
                    <>
                      <Star size={11} className="fill-genting-400 text-genting-400" />
                      <span>Kontak Utama</span>
                    </>
                  ) : (
                    `Kontak ${i + 1}`
                  )}
                </span>
                <button
                  onClick={() => removeContact(i)}
                  className="text-bone-600 hover:text-genting-400 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-bone-500 text-xs mb-1 block">Nama</label>
                  <input
                    value={c.nama}
                    onChange={e => updateContact(i, 'nama', e.target.value)}
                    className="input-field text-sm"
                    placeholder="Nama kontak"
                  />
                </div>
                <div>
                  <label className="text-bone-500 text-xs mb-1 block">Hubungan</label>
                  <select
                    value={c.hubungan}
                    onChange={e => updateContact(i, 'hubungan', e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="">Pilih...</option>
                    {HUBUNGAN_OPTIONS.map(h => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-bone-500 text-xs mb-1 block">Nomor Telepon</label>
                <input
                  value={c.telepon}
                  onChange={e => updateContact(i, 'telepon', e.target.value)}
                  className="input-field text-sm"
                  placeholder="08xx-xxxx-xxxx"
                  type="tel"
                />
              </div>
            </div>
          ))}

          <div className="flex gap-3">
            {contacts.length < 3 && (
              <button
                onClick={addContact}
                className="btn-secondary text-sm flex-1 inline-flex items-center justify-center gap-2"
              >
                <Plus size={15} /> Tambah Kontak
              </button>
            )}
            {contacts.length > 0 && (
              <button
                onClick={() => saveSection('kontak')}
                className="btn-secondary text-sm flex-1 inline-flex items-center justify-center gap-2"
              >
                {saving === 'kontak' ? (
                  <>
                    <span className="w-4 h-4 border border-current border-t-transparent rounded-full animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Check size={15} /> Simpan Kontak
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* D. Visibilitas */}
        <div className="card-section space-y-1">
          <div className="flex items-center gap-3 mb-4">
            <Eye size={18} className="text-genting-500" />
            <h2 className="font-semibold text-bone-100 text-lg">Pengaturan Visibilitas</h2>
          </div>
          <p className="text-bone-500 text-sm mb-4">Pilih informasi yang tampil di kartu publik saat di-scan.</p>

          {(
            [
              { key: 'tampilkan_tanggal_lahir', label: 'Tanggal Lahir', locked: false },
              { key: 'tampilkan_alergi_obat', label: 'Alergi Obat', locked: false },
              { key: 'tampilkan_alergi_makanan', label: 'Alergi Makanan', locked: false },
              { key: 'tampilkan_kondisi', label: 'Kondisi Medis', locked: false },
              { key: 'tampilkan_catatan', label: 'Catatan Penting', locked: false },
              { key: 'tampilkan_kontak_sekunder', label: 'Kontak #2 & #3', locked: false },
            ] as { key: keyof Visibility; label: string; locked: boolean }[]
          ).map(({ key, label, locked }) => (
            <div key={key} className="toggle-label">
              <div>
                <p className="text-bone-200 text-sm font-medium">{label}</p>
                {locked && <p className="text-bone-600 text-xs">Selalu tampil</p>}
              </div>
              <Toggle
                checked={visibility[key] as boolean}
                onChange={v => setVisibility({ ...visibility, [key]: v })}
                disabled={locked}
              />
            </div>
          ))}

          <div className="toggle-label opacity-50">
            <div>
              <p className="text-bone-200 text-sm font-medium">Golongan Darah</p>
              <p className="text-bone-600 text-xs">Selalu tampil — tidak bisa disembunyikan</p>
            </div>
            <Toggle checked={true} onChange={() => {}} disabled={true} />
          </div>
          <div className="toggle-label opacity-50">
            <div>
              <p className="text-bone-200 text-sm font-medium">Kontak Utama</p>
              <p className="text-bone-600 text-xs">Selalu tampil — tidak bisa disembunyikan</p>
            </div>
            <Toggle checked={true} onChange={() => {}} disabled={true} />
          </div>

          <button
            onClick={() => saveSection('visibilitas')}
            className="btn-secondary text-sm w-full inline-flex items-center justify-center gap-2 mt-4"
          >
            {saving === 'visibilitas' ? (
              'Menyimpan...'
            ) : (
              <>
                <Check size={15} /> Simpan Pengaturan
              </>
            )}
          </button>
        </div>

        {/* E. Pengaturan Akun */}
        <div className="card-section space-y-3">
          <div className="flex items-center gap-3 mb-2">
            <Settings size={18} className="text-genting-500" />
            <h2 className="font-semibold text-bone-100 text-lg">Pengaturan Akun</h2>
          </div>

          <button
            onClick={exportData}
            className="w-full flex items-center justify-between p-4 bg-shadow border border-mist rounded-card hover:border-bone-600 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Download size={16} className="text-bone-400" />
              <span className="text-bone-200 text-sm">Ekspor Data (JSON)</span>
            </div>
            <ChevronRight size={16} className="text-bone-600" />
          </button>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full flex items-center justify-between p-4 bg-genting-950 border border-genting-900 rounded-card hover:border-genting-700 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Trash2 size={16} className="text-genting-500" />
              <span className="text-genting-400 text-sm">Hapus Akun</span>
            </div>
            <ChevronRight size={16} className="text-genting-700" />
          </button>
        </div>

        {/* QR CTA */}
        <div className="card-section bg-gradient-to-r from-genting-950 to-abyss border-genting-900 text-center py-8">
          <QrCode size={40} className="text-genting-400 mx-auto mb-4" />
          <h3 className="font-display font-black text-xl text-bone-50 mb-2">QR Kamu Siap Dibuat</h3>
          <p className="text-bone-500 text-sm mb-6">Buat QR, unduh PNG, atau cetak ukuran kartu nama.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/profile/qr" className="btn-primary px-8 py-4 inline-flex items-center gap-2">
              <QrCode size={18} /> Ke Halaman QR &amp; Kartu
            </Link>
            <Link to="/c/demo-token" target="_blank" className="btn-secondary px-6 py-4 inline-flex items-center gap-2">
              <Eye size={18} /> Preview Kartu Publik
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="flex gap-3 p-4 bg-abyss border border-mist rounded-card">
          <Shield size={16} className="text-bone-600 flex-shrink-0 mt-0.5" />
          <p className="text-bone-700 text-xs leading-relaxed">
            Genting hanya menampilkan informasi yang kamu isi. Bukan saran atau diagnosis medis. Pastikan data selalu diperbarui.
          </p>
        </div>
      </div>

      {/* Delete modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-void/90 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-abyss border border-genting-900 rounded-card p-6 max-w-sm w-full space-y-4">
            <div className="flex items-center gap-3">
              <Trash2 size={22} className="text-genting-500" />
              <h3 className="font-display font-black text-xl text-bone-50">Hapus Akun</h3>
            </div>
            <p className="text-bone-400 text-sm">
              Ini akan menghapus semua data kamu secara permanen. Tidak bisa dibatalkan.
            </p>
            <div>
              <label className="text-bone-400 text-xs mb-2 block">
                Ketik <span className="font-mono text-genting-400">DELETE</span> untuk konfirmasi
              </label>
              <input
                value={deleteConfirm}
                onChange={e => setDeleteConfirm(e.target.value)}
                className="input-field"
                placeholder="DELETE"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { setShowDeleteModal(false); setDeleteConfirm('') }}
                className="btn-secondary flex-1 text-sm"
              >
                Batal
              </button>
              <button
                disabled={deleteConfirm !== 'DELETE'}
                onClick={handleDeleteAccount}
                className="btn-danger flex-1 text-sm disabled:opacity-30"
              >
                Hapus Seterusnya
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
