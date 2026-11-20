import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { 
  Phone, 
  MessageCircle, 
  AlertTriangle, 
  Heart, 
  Clock, 
  Shield, 
  Star, 
  Droplet, 
  Siren, 
  Activity 
} from 'lucide-react'
import type { CardData } from '@/types'

// Demo data — will be replaced with Supabase fetch
const DEMO_DATA: CardData = {
  user: { nama_lengkap: 'Rina Putri', bahasa: 'id' },
  medical: {
    user_id: 'demo',
    golongan_darah: 'O',
    rhesus: '+',
    catatan_penting: 'Gunakan EpiPen di tas ransel merah',
    updated_at: '2026-11-14T10:00:00Z',
  },
  allergies: [
    { id: '1', user_id: 'demo', tipe: 'drug', nama: 'Penisilin', reaksi: 'Ruam, sesak napas', keparahan: 'berat' },
    { id: '2', user_id: 'demo', tipe: 'food', nama: 'Udang', reaksi: 'Gatal seluruh tubuh', keparahan: 'sedang' },
  ],
  conditions: [
    { id: '1', user_id: 'demo', nama: 'Asma', catatan: 'Inhaler di tas' },
  ],
  contacts: [
    { id: '1', user_id: 'demo', nama: 'Ibu Rina', hubungan: 'Orang tua', telepon: '081234567890', prioritas: 1 },
    { id: '2', user_id: 'demo', nama: 'Ayah Rina', hubungan: 'Orang tua', telepon: '081298765432', prioritas: 2 },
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
  updated_at: '2026-11-14T10:00:00Z',
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch {
    return iso
  }
}

function formatPhone(phone: string): string {
  // Format for display: 0812-3456-7890
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('62')) return '+62 ' + digits.slice(2).replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
  return digits.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3')
}

function PhoneButton({ contact }: { contact: { nama: string; hubungan: string; telepon: string; prioritas: number } }) {
  const digits = contact.telepon.replace(/\D/g, '')
  const waNumber = digits.startsWith('0') ? '62' + digits.slice(1) : digits

  return (
    <div className="bg-shadow rounded-2xl p-4 border border-mist">
      <div className="mb-3">
        <div className="flex items-center gap-2 mb-1">
          {contact.prioritas === 1 && (
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-genting-900 border border-genting-700 text-genting-300 inline-flex items-center gap-1">
              <Star size={11} className="fill-genting-400 text-genting-400 flex-shrink-0" />
              <span>UTAMA</span>
            </span>
          )}
          <p className="text-white font-bold text-lg leading-tight">{contact.nama}</p>
        </div>
        <p className="text-gray-400 text-sm">{contact.hubungan} · {formatPhone(contact.telepon)}</p>
      </div>
      <div className="flex gap-2">
        <a
          href={`tel:${digits}`}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-genting-700 hover:bg-genting-600 active:bg-genting-800 text-white font-bold text-base transition-colors min-h-[56px]"
          aria-label={`Telepon ${contact.nama}`}
        >
          <Phone size={22} />
          Telepon
        </a>
        <a
          href={`https://wa.me/${waNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center px-4 py-4 rounded-xl bg-shadow border border-mist hover:border-green-700 text-green-400 font-bold transition-colors min-h-[56px]"
          aria-label={`WhatsApp ${contact.nama}`}
        >
          <MessageCircle size={20} />
        </a>
      </div>
    </div>
  )
}

export default function PublicCard() {
  const { token } = useParams<{ token?: string }>()

  useEffect(() => {
    document.title = 'KARTU DARURAT MEDIS - Genting'

    // Add meta robots: noindex, nofollow for medical privacy
    let metaRobots = document.querySelector('meta[name="robots"]')
    if (!metaRobots) {
      metaRobots = document.createElement('meta')
      metaRobots.setAttribute('name', 'robots')
      document.head.appendChild(metaRobots)
    }
    metaRobots.setAttribute('content', 'noindex, nofollow')

    return () => {
      // Cleanup meta if navigated away
      metaRobots?.setAttribute('content', 'index, follow')
    }
  }, [])

  // In production, token would be fetched from Supabase
  // If demo token or local preview, check localStorage or use DEMO_DATA
  const getCardData = (): CardData => {
    try {
      const saved = localStorage.getItem('genting_profile_data')
      if (saved && (!token || token.startsWith('demo'))) {
        const p = JSON.parse(saved)
        const parsedBlood = p.bloodType?.replace(/[+-]/g, '') || 'O'
        const parsedRh = p.bloodType?.includes('+') ? '+' : p.bloodType?.includes('-') ? '-' : '+'
        return {
          user: { nama_lengkap: p.nama || DEMO_DATA.user.nama_lengkap, bahasa: 'id' },
          medical: {
            user_id: 'demo',
            golongan_darah: p.bloodType === 'tidak_tahu' ? 'tidak_tahu' : (parsedBlood as any) || 'O',
            rhesus: parsedRh as any,
            catatan_penting: p.catatanPenting || DEMO_DATA.medical.catatan_penting,
            updated_at: p.updatedAt || DEMO_DATA.medical.updated_at,
          },
          allergies: [
            ...(p.allergiesDrug || []).map((a: string, i: number) => ({ id: 'd' + i, user_id: 'demo', tipe: 'drug' as const, nama: a })),
            ...(p.allergiesFood || []).map((a: string, i: number) => ({ id: 'f' + i, user_id: 'demo', tipe: 'food' as const, nama: a })),
          ],
          conditions: (p.conditions || []).map((c: string, i: number) => ({ id: 'c' + i, user_id: 'demo', nama: c })),
          contacts: (p.contacts && p.contacts.length > 0)
            ? p.contacts.map((c: any, i: number) => ({ id: 'ct' + i, user_id: 'demo', ...c, prioritas: (i + 1) }))
            : DEMO_DATA.contacts,
          visibility: p.visibility || DEMO_DATA.visibility,
          updated_at: p.updatedAt || DEMO_DATA.medical.updated_at,
        }
      }
    } catch {
      // fallback
    }
    return DEMO_DATA
  }

  const data = getCardData()
  const { user, medical, allergies, conditions, contacts, visibility } = data

  const bloodType = medical.golongan_darah === 'tidak_tahu'
    ? '?'
    : `${medical.golongan_darah}${medical.rhesus ?? ''}`

  const drugAllergies = visibility.tampilkan_alergi_obat
    ? allergies.filter(a => a.tipe === 'drug')
    : []
  const foodAllergies = visibility.tampilkan_alergi_makanan
    ? allergies.filter(a => a.tipe === 'food')
    : []
  const allAllergies = [...drugAllergies, ...foodAllergies]

  const visibleConditions = visibility.tampilkan_kondisi ? conditions : []

  const sortedContacts = [...contacts].sort((a, b) => a.prioritas - b.prioritas)
  const mainContact = sortedContacts[0]
  const secondaryContacts = visibility.tampilkan_kontak_sekunder ? sortedContacts.slice(1) : []
  const visibleContacts = mainContact ? [mainContact, ...secondaryContacts] : []

  return (
    <div className="min-h-screen bg-void max-w-md mx-auto selection:bg-genting-600 selection:text-white pb-10">
      {/* EMERGENCY BANNER - High visibility & priority */}
      <div className="bg-genting-700 text-center py-4 px-4 sticky top-0 z-20 shadow-xl border-b border-genting-800 flex items-center justify-center gap-2">
        <Activity size={18} className="text-white drop-shadow flex-shrink-0" />
        <p className="font-display font-black text-sm sm:text-base tracking-[0.25em] text-white uppercase drop-shadow">
          KARTU DARURAT MEDIS
        </p>
      </div>

      <div className="p-5 space-y-5">
        {/* Name */}
        <div className="bg-abyss/80 rounded-2xl p-4 border border-mist/80">
          <p className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-1">Nama Pemilik</p>
          <p className="text-white font-bold text-2xl sm:text-3xl leading-snug">{user.nama_lengkap}</p>
          {token && token !== 'demo' && (
            <p className="text-bone-600 text-xs mt-1 font-mono">ID: {token.slice(0, 8)}...</p>
          )}
        </div>

        {/* BLOOD TYPE — most critical, must be huge */}
        <div className="bg-genting-950 border-2 border-genting-700 rounded-2xl p-5 text-center shadow-lg shadow-genting-950/40">
          <div className="flex items-center justify-center gap-1.5 text-genting-400 text-xs sm:text-sm uppercase tracking-widest font-bold mb-2">
            <Droplet size={14} className="fill-genting-400 text-genting-400 flex-shrink-0" />
            <span>Golongan Darah</span>
          </div>
          <p
            className="font-display font-black text-genting-300 leading-none py-1"
            style={{ fontSize: '5rem' }}
          >
            {bloodType}
          </p>
        </div>

        {/* ALLERGIES — warning, high priority */}
        {allAllergies.length > 0 && (
          <div className="bg-yellow-950/40 border-2 border-yellow-600/70 rounded-2xl p-4 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={22} className="text-yellow-400 flex-shrink-0 animate-bounce" />
              <p className="text-yellow-300 font-bold text-base sm:text-lg uppercase tracking-wide">ALERGI</p>
            </div>
            <div className="space-y-3">
              {allAllergies.map(a => (
                <div key={a.id} className="flex items-start gap-3 bg-shadow/60 p-3 rounded-xl border border-yellow-800/40">
                  <div className="mt-1.5 w-2.5 h-2.5 rounded-full bg-yellow-400 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <p className="text-white font-semibold text-lg leading-tight">{a.nama}</p>
                      <div className="flex items-center gap-1.5">
                        {a.tipe === 'drug' && (
                          <span className="text-xs px-2 py-0.5 rounded-md bg-yellow-900/60 border border-yellow-700 text-yellow-300 font-semibold">
                            Obat
                          </span>
                        )}
                        {a.tipe === 'food' && (
                          <span className="text-xs px-2 py-0.5 rounded-md bg-orange-950/80 border border-orange-700 text-orange-300 font-semibold">
                            Makanan
                          </span>
                        )}
                        {a.keparahan === 'berat' && (
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-genting-950 border border-genting-600 text-genting-300 inline-flex items-center gap-1">
                            <AlertTriangle size={11} className="text-genting-400" />
                            <span>BERAT</span>
                          </span>
                        )}
                      </div>
                    </div>
                    {a.reaksi && (
                      <p className="text-bone-400 text-sm mt-1 leading-relaxed">
                        Reaksi: <span className="text-bone-200">{a.reaksi}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONDITIONS */}
        {visibleConditions.length > 0 && (
          <div className="card-section">
            <div className="flex items-center gap-2 mb-3">
              <Heart size={20} className="text-genting-500" />
              <p className="text-bone-200 font-semibold text-base sm:text-lg">Kondisi Medis</p>
            </div>
            <div className="space-y-2">
              {visibleConditions.map(c => (
                <div key={c.id} className="flex items-start gap-3 bg-shadow/40 p-3 rounded-xl border border-mist">
                  <div className="mt-2 w-2 h-2 rounded-full bg-genting-600 flex-shrink-0" />
                  <div>
                    <p className="text-bone-100 font-semibold text-lg leading-snug">{c.nama}</p>
                    {c.catatan && <p className="text-bone-400 text-sm mt-0.5">{c.catatan}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EMERGENCY CONTACTS */}
        {visibleContacts.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Phone size={20} className="text-genting-500" />
              <p className="text-bone-200 font-semibold text-base sm:text-lg">Kontak Darurat</p>
            </div>
            {visibleContacts.map(c => (
              <PhoneButton key={c.id} contact={c} />
            ))}
          </div>
        )}

        {/* NOTES */}
        {visibility.tampilkan_catatan && medical.catatan_penting && (
          <div className="bg-shadow rounded-2xl p-4 border border-mist shadow-inner">
            <p className="text-bone-400 text-xs uppercase tracking-wider mb-2 font-semibold">Catatan Penting</p>
            <p className="text-bone-100 text-lg leading-relaxed">{medical.catatan_penting}</p>
          </div>
        )}

        {/* 112 BUTTON — always visible */}
        <a
          href="tel:112"
          className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-genting-700 hover:bg-genting-600 active:bg-genting-800 text-white font-display font-black text-xl transition-all shadow-xl animate-pulse-red min-h-[72px]"
          aria-label="Hubungi nomor darurat 112"
        >
          <Siren size={24} className="animate-pulse" />
          <span>Hubungi 112</span>
        </a>

        {/* Footer info */}
        <div className="pt-2 pb-6 space-y-3">
          <div className="flex items-center gap-2 text-bone-600 text-xs">
            <Clock size={14} className="flex-shrink-0" />
            <span>Terakhir diperbarui: {formatDate(data.updated_at)}</span>
          </div>
          <div className="flex items-start gap-2 text-bone-700 text-xs leading-relaxed bg-abyss/50 p-3 rounded-xl border border-mist/40">
            <Shield size={14} className="flex-shrink-0 mt-0.5 text-bone-500" />
            <span>Informasi ini diisi oleh pemilik kartu dan bukan saran medis. Hubungi tenaga medis profesional saat terjadi keadaan darurat.</span>
          </div>
          <p className="text-bone-700 text-xs text-center pt-2">
            <span className="font-display font-black text-bone-500 tracking-wider">GENTING</span> · Kartu Darurat Medis
          </p>
        </div>
      </div>
    </div>
  )
}
