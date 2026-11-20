export interface User {
  id: string
  email: string
  nama_lengkap: string
  bahasa: 'id' | 'en'
  created_at: string
  email_verified_at?: string
}

export interface MedicalProfile {
  user_id: string
  tanggal_lahir?: string
  jenis_kelamin?: 'L' | 'P' | null
  golongan_darah: 'A' | 'B' | 'AB' | 'O' | 'tidak_tahu'
  rhesus?: '+' | '-' | null
  catatan_penting?: string
  updated_at: string
}

export interface Allergy {
  id: string
  user_id: string
  tipe: 'drug' | 'food'
  nama: string
  reaksi?: string
  keparahan?: 'ringan' | 'sedang' | 'berat'
}

export interface MedicalCondition {
  id: string
  user_id: string
  nama: string
  catatan?: string
}

export interface EmergencyContact {
  id: string
  user_id: string
  nama: string
  hubungan: string
  telepon: string
  prioritas: 1 | 2 | 3
}

export interface Visibility {
  user_id: string
  tampilkan_tanggal_lahir: boolean
  tampilkan_alergi_obat: boolean
  tampilkan_alergi_makanan: boolean
  tampilkan_kondisi: boolean
  tampilkan_catatan: boolean
  tampilkan_kontak_sekunder: boolean
}

export interface CardToken {
  id: string
  user_id: string
  token: string
  mode: 'offline' | 'online' | 'hybrid'
  aktif: boolean
  created_at: string
  revoked_at?: string
  last_accessed_at?: string
}

export interface CardData {
  user: Pick<User, 'nama_lengkap' | 'bahasa'>
  medical: MedicalProfile
  allergies: Allergy[]
  conditions: MedicalCondition[]
  contacts: EmergencyContact[]
  visibility: Visibility
  updated_at: string
}

export interface QRPayloadOptions {
  mode: 'offline' | 'online' | 'hybrid'
  token?: string
  baseUrl?: string
  maxChars?: number
}
