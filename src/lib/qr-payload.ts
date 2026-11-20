import type { CardData } from '@/types'

export function generateOfflinePayload(data: CardData, maxChars = 600): string {
  const { user, medical, allergies, conditions, contacts, visibility } = data
  const bloodType = medical.golongan_darah === 'tidak_tahu'
    ? 'Tidak diketahui'
    : `${medical.golongan_darah}${medical.rhesus ?? ''}`
  const drugAllergies = visibility.tampilkan_alergi_obat
    ? allergies.filter(a => a.tipe === 'drug').map(a => a.nama).join(', ') : ''
  const foodAllergies = visibility.tampilkan_alergi_makanan
    ? allergies.filter(a => a.tipe === 'food').map(a => a.nama).join(', ') : ''
  const allAllergies = [drugAllergies, foodAllergies].filter(Boolean).join('; ')
  const sortedContacts = [...contacts].sort((a, b) => a.prioritas - b.prioritas)
  const mainContact = sortedContacts[0]
  const secondaryContacts = sortedContacts.slice(1)
  const lines: string[] = [
    `GENTING - KARTU DARURAT`,
    `Nama: ${user.nama_lengkap}`,
    `Gol. Darah: ${bloodType}`,
  ]
  if (allAllergies) lines.push(`Alergi: ${allAllergies}`)
  if (visibility.tampilkan_kondisi && conditions.length > 0) {
    lines.push(`Kondisi: ${conditions.map(c => c.nama).join(', ')}`)
  }
  if (mainContact) {
    lines.push(`Kontak: ${mainContact.nama} (${mainContact.hubungan}) ${mainContact.telepon}`)
  }
  if (visibility.tampilkan_kontak_sekunder) {
    secondaryContacts.forEach(c => lines.push(`Kontak: ${c.nama} ${c.telepon}`))
  }
  if (visibility.tampilkan_catatan && medical.catatan_penting) {
    lines.push(`Info: ${medical.catatan_penting}`)
  }
  const payload = lines.join('\n')
  if (payload.length <= maxChars) return payload
  const essential = [
    `GENTING - KARTU DARURAT`,
    `Nama: ${user.nama_lengkap}`,
    `Gol. Darah: ${bloodType}`,
    mainContact ? `Kontak: ${mainContact.nama} ${mainContact.telepon}` : '',
  ].filter(Boolean).join('\n')
  return essential
}

export function generateOnlineURL(token: string, baseUrl: string): string {
  return `${baseUrl}/c/${token}`
}

export function generateHybridPayload(data: CardData, token: string, baseUrl: string, maxChars = 600): string {
  const url = generateOnlineURL(token, baseUrl)
  const offline = generateOfflinePayload(data, maxChars - url.length - 10)
  return `${offline}\nInfo: ${url}`
}

export function countPayloadChars(payload: string): number {
  return payload.length
}
