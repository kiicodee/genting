import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogOut, QrCode, Eye, Plus, Trash2, X, Check, Download } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import type { Allergy, EmergencyContact, Visibility } from '@/types'

const DEFAULT_VISIBILITY: Visibility = {
  user_id: '',
  tampilkan_tanggal_lahir: false,
  tampilkan_alergi_obat: true,
  tampilkan_alergi_makanan: true,
  tampilkan_kondisi: true,
  tampilkan_catatan: true,
  tampilkan_kontak_sekunder: true,
}

function BloodTypeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const types = ['A', 'B', 'AB', 'O']
  const rhesus = ['+', '-']
  const [blood, setBlood] = useState<string>(value.replace(/[+-]/g, '') || '')
  const [rh, setRh] = useState<string>(value.includes('+') ? '+' : value.includes('-') ? '-' : '')
  const [unknown, setUnknown] = useState(value === 'tidak_tahu')

  useEffect(() => {
    if (unknown) {
      onChange('tidak_tahu')
      return
    }
    if (blood) onChange(`${blood}${rh}`)
  }, [blood, rh, unknown])

  return (
    <div className="space-y-4">
      <label htmlFor="bt-unknown" className="inline-flex items-center gap-2.5 text-sm text-[#686764] cursor-pointer">
        <input
          type="checkbox"
          id="bt-unknown"
          checked={unknown}
          onChange={e => {
            setUnknown(e.target.checked)
            if (e.target.checked) {
              setBlood('')
              setRh('')
            }
          }}
          className="w-4 h-4 accent-[#c92616]"
        />
        <span>Tidak tahu golongan darah</span>
      </label>

      {!unknown && (
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="text-sm font-medium text-[#686764] mb-2 mt-0">Golongan darah</p>
            <div className="flex gap-2">
              {types.map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBlood(t)}
                  className={`w-12 h-12 rounded-[8px] border font-medium text-lg cursor-pointer transition-colors ${
                    blood === t
                      ? 'bg-[#c92616] border-[#c92616] text-[#f8f7f4]'
                      : 'bg-white border-black/15 text-[#141311] hover:border-black/40'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-[#686764] mb-2 mt-0">Rhesus</p>
            <div className="flex gap-2">
              {rhesus.map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRh(rh === r ? '' : r)}
                  className={`w-12 h-12 rounded-[8px] border font-medium text-lg cursor-pointer transition-colors ${
                    rh === r
                      ? 'bg-[#c92616] border-[#c92616] text-[#f8f7f4]'
                      : 'bg-white border-black/15 text-[#141311] hover:border-black/40'
                  }`}
                >
                  {r}
                </button>
              ))}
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
  const handleKey = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
      e.preventDefault()
      onAdd(input.trim())
      setInput('')
    }
  }
  return (
    <div className="gt-input flex flex-wrap gap-2 items-center !py-2">
      {tags.map((t, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#ebeae7] text-[#141311] text-sm font-medium"
        >
          {t}
          <button
            type="button"
            onClick={() => onRemove(i)}
            aria-label={`Hapus ${t}`}
            className="bg-transparent border-0 p-0 text-[#686764] hover:text-[#c92616] cursor-pointer flex items-center"
          >
            <X size={13} />
          </button>
        </span>
      ))}
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKey}
        className="flex-1 min-w-[140px] border-0 bg-transparent outline-none text-base text-[#141311]"
        placeholder={tags.length === 0 ? placeholder : ''}
      />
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
      className={`relative w-12 h-7 rounded-full border-0 transition-colors cursor-pointer ${
        checked ? 'bg-[#141311]' : 'bg-[#d4d1c7]'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
    >
      <span
        className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  )
}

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

  const allergyObjs: Allergy[] = allergiesDrug.map(a => ({ id: '', user_id: '', tipe: 'drug', nama: a }))
  const contactObjs: EmergencyContact[] = contacts.map((c, i) => ({
    ...c,
    id: '',
    user_id: '',
    prioritas: (i + 1) as 1 | 2 | 3,
  }))
  const progress = calculateProgress(bloodType, allergyObjs, contactObjs)

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const saveSection = async (section: string) => {
    setSaving(section)
    await new Promise(r => setTimeout(r, 300))
    try {
      localStorage.setItem(
        'genting_profile_data',
        JSON.stringify({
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
          updatedAt: new Date().toISOString(),
        })
      )
    } catch {
      // ignore
    }
    setSaving(null)
    toast.success('Profil tersimpan')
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

  const updateContact = (i: number, field: string, value: string) => {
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

  const HUBUNGAN_OPTIONS = ['Orang tua', 'Pasangan', 'Anak', 'Saudara', 'Teman', 'Lainnya']

  return (
    <div className="gt-shell pb-20">
      <header className="sticky top-0 z-40 h-[72px] bg-[#f8f7f4] border-b border-black/10 px-6 flex items-center justify-between">
        <Link to="/" className="nav__logo">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/c/demo-token" target="_blank" className="btn btn--secondary">
            <Eye size={16} />
            <span className="hidden sm:inline">Kartu publik</span>
          </Link>
          <Link to="/profile/qr" className="btn btn--primary">
            <QrCode size={16} />
            <span>Studio QR</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Keluar dari akun"
            className="w-11 h-11 rounded-[8px] border border-black/15 bg-white text-[#141311] hover:border-black/40 flex items-center justify-center cursor-pointer"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      <main className="max-w-[780px] mx-auto px-6 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
          <div>
            <h1 className="text-[36px] font-medium tracking-[-0.03em] leading-tight m-0">
              Profil medis
            </h1>
            <p className="text-base text-[#686764] mt-1 mb-0">
              Data ini langsung tampil pada kartu fisik dan kode QR daruratmu.
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-sm text-[#686764] block">Kelengkapan kartu</span>
            <strong className="text-[28px] font-medium text-[#c92616]">{progress}%</strong>
          </div>
        </div>

        {/* Data Diri */}
        <section className="gt-card space-y-5">
          <h2 className="text-[22px] font-medium tracking-[-0.02em] m-0">Data diri</h2>
          <div>
            <label htmlFor="p-nama" className="block text-sm font-medium mb-1.5">
              Nama lengkap
            </label>
            <input id="p-nama" value={nama} onChange={e => setNama(e.target.value)} className="gt-input" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="p-dob" className="block text-sm font-medium mb-1.5">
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
              <label htmlFor="p-gender" className="block text-sm font-medium mb-1.5">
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
          <button type="button" onClick={() => saveSection('diri')} className="btn btn--secondary">
            <Check size={16} />
            <span>{saving === 'diri' ? 'Menyimpan...' : 'Simpan data diri'}</span>
          </button>
        </section>

        {/* Informasi Medis */}
        <section className="gt-card space-y-5">
          <h2 className="text-[22px] font-medium tracking-[-0.02em] m-0">Informasi medis kritis</h2>
          <BloodTypeSelect value={bloodType} onChange={setBloodType} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Alergi obat</label>
              <TagInput
                tags={allergiesDrug}
                onAdd={t => setAllergiesDrug([...allergiesDrug, t])}
                onRemove={i => setAllergiesDrug(allergiesDrug.filter((_, idx) => idx !== i))}
                placeholder="Ketik lalu tekan Enter"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Alergi makanan</label>
              <TagInput
                tags={allergiesFood}
                onAdd={t => setAllergiesFood([...allergiesFood, t])}
                onRemove={i => setAllergiesFood(allergiesFood.filter((_, idx) => idx !== i))}
                placeholder="Ketik lalu tekan Enter"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Kondisi medis</label>
            <TagInput
              tags={conditions}
              onAdd={t => setConditions([...conditions, t])}
              onRemove={i => setConditions(conditions.filter((_, idx) => idx !== i))}
              placeholder="Contoh: Asma, Diabetes"
            />
          </div>

          <div>
            <label htmlFor="p-note" className="block text-sm font-medium mb-1.5">
              Catatan penting ({catatanPenting.length}/200)
            </label>
            <textarea
              id="p-note"
              value={catatanPenting}
              onChange={e => setCatatanPenting(e.target.value.slice(0, 200))}
              rows={2}
              className="gt-input resize-none"
            />
          </div>

          <button type="button" onClick={() => saveSection('medis')} className="btn btn--secondary">
            <Check size={16} />
            <span>{saving === 'medis' ? 'Menyimpan...' : 'Simpan info medis'}</span>
          </button>
        </section>

        {/* Kontak Darurat */}
        <section className="gt-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-medium tracking-[-0.02em] m-0">Kontak darurat</h2>
            <span className="text-sm text-[#686764]">{contacts.length} dari 3</span>
          </div>

          {contacts.map((c, i) => (
            <div key={i} className="p-4 rounded-[12px] bg-[#f8f7f4] border border-black/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#141311]">
                  {i === 0 ? 'Kontak utama' : `Kontak ${i + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() => removeContact(i)}
                  aria-label="Hapus kontak"
                  className="bg-transparent border-0 text-[#686764] hover:text-[#c92616] cursor-pointer p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                placeholder="Nomor telepon"
                type="tel"
                aria-label="Nomor telepon"
              />
            </div>
          ))}

          <div className="flex flex-wrap gap-3">
            {contacts.length < 3 && (
              <button type="button" onClick={addContact} className="btn btn--secondary">
                <Plus size={16} />
                <span>Tambah kontak</span>
              </button>
            )}
            <button type="button" onClick={() => saveSection('kontak')} className="btn btn--primary">
              <Check size={16} />
              <span>{saving === 'kontak' ? 'Menyimpan...' : 'Simpan kontak'}</span>
            </button>
          </div>
        </section>

        {/* Visibilitas */}
        <section className="gt-card space-y-2">
          <h2 className="text-[22px] font-medium tracking-[-0.02em] mb-3 mt-0">Pengaturan visibilitas</h2>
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
            <div key={key} className="flex items-center justify-between py-3 border-b border-black/10 last:border-0">
              <span className="text-base text-[#141311]">{label}</span>
              <SwitchControl
                label={label}
                checked={visibility[key] as boolean}
                onChange={v => setVisibility({ ...visibility, [key]: v })}
              />
            </div>
          ))}
          <div className="pt-3">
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
            className="btn btn--secondary !text-[#c92616]"
          >
            <Trash2 size={16} />
            <span>Hapus akun</span>
          </button>
        </section>
      </main>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="gt-card max-w-md w-full space-y-4">
            <h3 className="text-[22px] font-medium m-0">Hapus akun secara permanen</h3>
            <p className="text-base text-[#686764] m-0">
              Seluruh data medis dan kontak akan dihapus dan tidak dapat dikembalikan. Ketik{' '}
              <strong className="font-mono text-[#141311]">DELETE</strong> untuk melanjutkan.
            </p>
            <input
              value={deleteConfirm}
              onChange={e => setDeleteConfirm(e.target.value)}
              className="gt-input font-mono"
              placeholder="DELETE"
              aria-label="Konfirmasi penghapusan"
            />
            <div className="flex gap-3">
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
                className="btn btn--primary flex-1"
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
