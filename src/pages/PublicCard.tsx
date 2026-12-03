import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Phone, MessageCircle, AlertTriangle, Heart, Clock, Shield, Siren } from 'lucide-react'
import type { CardData } from '@/types'

const DEMO_DATA: CardData = {
  user: { nama_lengkap: 'Rina Putri', bahasa: 'id' },
  medical: {
    user_id: 'demo',
    golongan_darah: 'O',
    rhesus: '+',
    catatan_penting: 'Gunakan EpiPen di kantong ransel merah',
    updated_at: '2026-11-14T10:00:00Z',
  },
  allergies: [
    { id: '1', user_id: 'demo', tipe: 'drug', nama: 'Penisilin', reaksi: 'Ruam, sesak napas', keparahan: 'berat' },
    { id: '2', user_id: 'demo', tipe: 'food', nama: 'Udang', reaksi: 'Gatal seluruh tubuh', keparahan: 'sedang' },
  ],
  conditions: [{ id: '1', user_id: 'demo', nama: 'Asma', catatan: 'Inhaler di tas' }],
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
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('62')) return '+62 ' + digits.slice(2).replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
  return digits.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3')
}

export default function PublicCard() {
  const { token } = useParams<{ token?: string }>()

  useEffect(() => {
    document.title = 'Kartu Darurat Medis — Genting'
    let metaRobots = document.querySelector('meta[name="robots"]')
    if (!metaRobots) {
      metaRobots = document.createElement('meta')
      metaRobots.setAttribute('name', 'robots')
      document.head.appendChild(metaRobots)
    }
    metaRobots.setAttribute('content', 'noindex, nofollow')
    return () => {
      metaRobots?.setAttribute('content', 'index, follow')
    }
  }, [])

  const loadCard = (): { data: CardData; photoUrl: string } => {
    try {
      const saved = localStorage.getItem('genting_profile_data')
      if (saved && (!token || token.startsWith('demo'))) {
        const p = JSON.parse(saved)
        const isUnknown = p.bloodType === 'tidak_tahu'
        const parsedBlood = p.bloodType?.replace(/[+-]/g, '') || 'O'
        const parsedRh = p.bloodType?.includes('+') ? '+' : p.bloodType?.includes('-') ? '-' : undefined
        return {
          photoUrl: p.photoUrl || '',
          data: {
            user: { nama_lengkap: p.nama || DEMO_DATA.user.nama_lengkap, bahasa: 'id' },
            medical: {
              user_id: 'demo',
              golongan_darah: (isUnknown ? 'tidak_tahu' : parsedBlood) as CardData['medical']['golongan_darah'],
              rhesus: (isUnknown ? undefined : parsedRh) as CardData['medical']['rhesus'],
              catatan_penting: p.catatanPenting ?? DEMO_DATA.medical.catatan_penting,
              updated_at: p.updatedAt || DEMO_DATA.medical.updated_at,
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
                : DEMO_DATA.contacts,
            visibility: p.visibility || DEMO_DATA.visibility,
            updated_at: p.updatedAt || DEMO_DATA.medical.updated_at,
          },
        }
      }
    } catch {
      // fallback
    }
    return { data: DEMO_DATA, photoUrl: '' }
  }

  const { data, photoUrl } = loadCard()
  const { user, medical, allergies, conditions, contacts, visibility } = data
  const bloodType = medical.golongan_darah === 'tidak_tahu' ? '?' : `${medical.golongan_darah}${medical.rhesus ?? ''}`
  const allAllergies = [
    ...(visibility.tampilkan_alergi_obat ? allergies.filter(a => a.tipe === 'drug') : []),
    ...(visibility.tampilkan_alergi_makanan ? allergies.filter(a => a.tipe === 'food') : []),
  ]
  const visibleConditions = visibility.tampilkan_kondisi ? conditions : []
  const sortedContacts = [...contacts].sort((a, b) => a.prioritas - b.prioritas)
  const visibleContacts = sortedContacts[0]
    ? [sortedContacts[0], ...(visibility.tampilkan_kontak_sekunder ? sortedContacts.slice(1) : [])]
    : []

  return (
    <div className="gt-shell pb-14">
      <header className="sticky top-0 z-20 bg-[#d61f11] text-white">
        <div className="max-w-[480px] mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center justify-center w-6 h-6 rounded-[6px] bg-white/20"
              aria-hidden="true"
            >
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                <path d="M5 1.5h2v3.5h3.5v2H7v3.5H5V7H1.5V5H5V1.5z" fill="#ffffff" />
              </svg>
            </span>
            <span className="font-display font-semibold text-base tracking-[-0.02em]">Kartu Darurat Medis</span>
          </div>
          <span className="font-mono text-xs opacity-90 tracking-[0.04em]">GENTING ICE</span>
        </div>
      </header>

      <main className="max-w-[480px] mx-auto px-4 sm:px-5 pt-5 space-y-4">
        {/* Owner + Photo + Blood Type */}
        <div className="gt-card !p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            {photoUrl && (
              <img
                src={photoUrl}
                alt={`Pas foto ${user.nama_lengkap}`}
                className="w-12 h-16 rounded-[10px] object-cover object-top flex-shrink-0"
                style={{ border: '1px solid rgba(20, 19, 22, 0.12)' }}
              />
            )}
            <div className="min-w-0">
              <span className="text-xs font-medium text-[#52525c] block">Pemilik kartu</span>
              <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.03em] m-0 leading-tight text-[#141316] truncate">
                {user.nama_lengkap}
              </h1>
            </div>
          </div>

          <div className="bg-[#d61f11] text-white rounded-[14px] px-4 py-2.5 text-center flex-shrink-0 min-w-[74px]">
            <span className="font-mono text-[10px] block opacity-90 tracking-[0.04em]">GOL</span>
            <strong className="font-display font-semibold text-[30px] leading-none block mt-1">{bloodType}</strong>
          </div>
        </div>

        {/* Allergies */}
        {allAllergies.length > 0 && (
          <div
            className="gt-card !p-5 !bg-[#fef2f0] space-y-3"
            style={{ borderColor: 'rgba(214, 31, 17, 0.24)' }}
          >
            <div className="flex items-center gap-2 text-[#b81a0e] font-semibold text-[15px]">
              <AlertTriangle size={17} />
              <span>Peringatan alergi</span>
            </div>
            <div className="space-y-2">
              {allAllergies.map(a => (
                <div
                  key={a.id}
                  className="p-3.5 rounded-[12px] bg-white"
                  style={{ border: '1px solid rgba(20, 19, 22, 0.08)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-[15px] font-semibold text-[#141316]">{a.nama}</strong>
                    <span className="text-xs font-mono font-medium text-[#b81a0e]">
                      {a.tipe === 'drug' ? 'Obat' : 'Makanan'}
                      {a.keparahan === 'berat' ? ' · Berat' : ''}
                    </span>
                  </div>
                  {a.reaksi && <p className="text-sm text-[#52525c] mt-1 mb-0">Reaksi: {a.reaksi}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Conditions */}
        {visibleConditions.length > 0 && (
          <div className="gt-card !p-5 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-[15px] text-[#141316]">
              <Heart size={17} className="text-[#d61f11]" />
              <span>Kondisi medis</span>
            </div>
            <div className="space-y-2">
              {visibleConditions.map(c => (
                <div key={c.id} className="p-3.5 rounded-[12px] bg-[#f5f4f2]">
                  <strong className="text-[15px] font-semibold block text-[#141316]">{c.nama}</strong>
                  {c.catatan && <p className="text-sm text-[#52525c] mt-0.5 mb-0">{c.catatan}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Important Notes */}
        {visibility.tampilkan_catatan && medical.catatan_penting && (
          <div className="gt-card !p-5 space-y-1.5">
            <span className="text-xs font-semibold text-[#52525c] block">Catatan penting</span>
            <p className="text-[15px] font-medium text-[#141316] m-0 leading-relaxed">{medical.catatan_penting}</p>
          </div>
        )}

        {/* Contacts */}
        {visibleContacts.length > 0 && (
          <div className="space-y-3 pt-1">
            <h2 className="text-base font-semibold m-0 px-1 text-[#141316]">Kontak darurat</h2>
            {visibleContacts.map(c => {
              const digits = c.telepon.replace(/\D/g, '')
              const wa = digits.startsWith('0') ? '62' + digits.slice(1) : digits
              return (
                <div key={c.id} className="gt-card !p-4 space-y-3">
                  <div>
                    <strong className="text-base font-semibold block text-[#141316]">{c.nama}</strong>
                    <span className="text-sm text-[#52525c]">
                      {c.hubungan} · {formatPhone(c.telepon)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <a href={`tel:${digits}`} className="btn btn--primary flex-1 !h-12">
                      <Phone size={17} />
                      <span>Telepon {c.nama}</span>
                    </a>
                    <a
                      href={`https://wa.me/${wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${c.nama}`}
                      className="btn btn--secondary !h-12 !px-4"
                    >
                      <MessageCircle size={17} />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* 112 Hotline */}
        <a href="tel:112" className="btn btn--primary w-full !h-[52px] !text-base">
          <Siren size={18} />
          <span>Hubungi darurat 112</span>
        </a>

        {/* Footer info */}
        <footer className="pt-3 px-1 space-y-2 text-xs text-[#52525c]">
          <p className="flex items-center gap-2 m-0">
            <Clock size={14} />
            <span>Diperbarui {formatDate(data.updated_at)}</span>
          </p>
          <p className="flex items-start gap-2 m-0 leading-relaxed">
            <Shield size={14} className="flex-shrink-0 mt-0.5" />
            <span>Informasi diisi pemilik kartu dan bukan diagnosis medis resmi.</span>
          </p>
          <p className="m-0 pt-2">
            <Link to="/" className="underline text-[#141316] font-semibold">
              Genting · Buat kartu milikmu
            </Link>
          </p>
        </footer>
      </main>
    </div>
  )
}
