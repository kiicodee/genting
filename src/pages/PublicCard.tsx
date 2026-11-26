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
    catatan_penting: 'Gunakan EpiPen di tas ransel merah',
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
          contacts:
            p.contacts && p.contacts.length > 0
              ? p.contacts.map((c: any, i: number) => ({ id: 'ct' + i, user_id: 'demo', ...c, prioritas: i + 1 }))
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
    <div className="gt-shell pb-12">
      <div className="max-w-[480px] mx-auto">
        <header className="sticky top-0 z-20 bg-[#c92616] text-[#f8f7f4] px-5 py-4 flex items-center justify-between">
          <span className="font-display font-medium text-lg tracking-tight">Kartu Darurat Medis</span>
          <span className="font-mono text-xs opacity-90">Genting ICE</span>
        </header>

        <main className="p-5 space-y-5">
          {/* Owner + Blood Type */}
          <div className="gt-card !p-5 flex items-center justify-between gap-4">
            <div>
              <span className="text-sm text-[#686764] block">Nama pemilik</span>
              <h1 className="text-[28px] font-medium tracking-[-0.02em] m-0 leading-tight">{user.nama_lengkap}</h1>
            </div>
            <div className="bg-[#c92616] text-[#f8f7f4] rounded-[12px] px-5 py-3 text-center flex-shrink-0">
              <span className="text-xs block opacity-90">Gol. darah</span>
              <strong className="font-display font-medium text-[40px] leading-none block mt-1">{bloodType}</strong>
            </div>
          </div>

          {/* Allergies */}
          {allAllergies.length > 0 && (
            <section className="gt-card !p-5 border-[#b45309]/40 bg-[#fffbeb] space-y-3">
              <div className="flex items-center gap-2 text-[#92400e] font-medium">
                <AlertTriangle size={18} />
                <span>Peringatan alergi</span>
              </div>
              <div className="space-y-2.5">
                {allAllergies.map(a => (
                  <div key={a.id} className="p-3.5 rounded-[10px] bg-white border border-black/10">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-base font-medium text-[#141311]">{a.nama}</strong>
                      <span className="text-xs font-mono text-[#92400e]">
                        {a.tipe === 'drug' ? 'Obat' : 'Makanan'}
                        {a.keparahan === 'berat' ? ' · Berat' : ''}
                      </span>
                    </div>
                    {a.reaksi && <p className="text-sm text-[#686764] mt-1 mb-0">Reaksi: {a.reaksi}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Conditions */}
          {visibleConditions.length > 0 && (
            <section className="gt-card !p-5 space-y-3">
              <div className="flex items-center gap-2 font-medium text-[#141311]">
                <Heart size={18} className="text-[#c92616]" />
                <span>Kondisi medis</span>
              </div>
              {visibleConditions.map(c => (
                <div key={c.id} className="p-3.5 rounded-[10px] bg-[#f8f7f4]">
                  <strong className="text-base font-medium block">{c.nama}</strong>
                  {c.catatan && <p className="text-sm text-[#686764] mt-0.5 mb-0">{c.catatan}</p>}
                </div>
              ))}
            </section>
          )}

          {/* Important Notes */}
          {visibility.tampilkan_catatan && medical.catatan_penting && (
            <section className="gt-card !p-5 space-y-1.5">
              <span className="text-sm text-[#686764] block">Catatan penting</span>
              <p className="text-base font-medium text-[#141311] m-0">{medical.catatan_penting}</p>
            </section>
          )}

          {/* Contacts */}
          {visibleContacts.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-medium m-0">Kontak darurat</h2>
              {visibleContacts.map(c => {
                const digits = c.telepon.replace(/\D/g, '')
                const wa = digits.startsWith('0') ? '62' + digits.slice(1) : digits
                return (
                  <div key={c.id} className="gt-card !p-4 space-y-3">
                    <div>
                      <strong className="text-lg font-medium block">{c.nama}</strong>
                      <span className="text-sm text-[#686764]">
                        {c.hubungan} · {formatPhone(c.telepon)}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <a href={`tel:${digits}`} className="btn btn--primary flex-1 !h-[52px]">
                        <Phone size={18} />
                        <span>Telepon {c.nama}</span>
                      </a>
                      <a
                        href={`https://wa.me/${wa}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${c.nama}`}
                        className="btn btn--secondary !h-[52px] !px-4"
                      >
                        <MessageCircle size={18} />
                      </a>
                    </div>
                  </div>
                )
              })}
            </section>
          )}

          {/* 112 Hotline */}
          <a href="tel:112" className="btn btn--primary w-full !h-[56px] text-lg">
            <Siren size={20} />
            <span>Hubungi darurat 112</span>
          </a>

          {/* Footer info */}
          <footer className="pt-3 space-y-2.5 text-sm text-[#686764]">
            <p className="flex items-center gap-2 m-0">
              <Clock size={14} />
              <span>Diperbarui {formatDate(data.updated_at)}</span>
            </p>
            <p className="flex items-start gap-2 m-0 text-xs leading-relaxed">
              <Shield size={14} className="flex-shrink-0 mt-0.5" />
              <span>Informasi diisi pemilik kartu dan bukan diagnosis medis resmi.</span>
            </p>
            <p className="m-0 pt-2">
              <Link to="/" className="underline text-[#141311]">
                Genting · Buat kartu milikmu
              </Link>
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
