import { Toggle } from './Toggle'
import type { Visibility } from '@/types'

interface VisibilitySettingsProps {
  visibility: Visibility
  onChange: (key: keyof Omit<Visibility, 'user_id'>, value: boolean) => void
}

const FIELDS: Array<{ key: keyof Omit<Visibility, 'user_id'>; label: string; alwaysOn?: boolean }> = [
  { key: 'tampilkan_tanggal_lahir', label: 'Tanggal Lahir' },
  { key: 'tampilkan_alergi_obat', label: 'Alergi Obat' },
  { key: 'tampilkan_alergi_makanan', label: 'Alergi Makanan' },
  { key: 'tampilkan_kondisi', label: 'Kondisi Medis' },
  { key: 'tampilkan_catatan', label: 'Catatan Penting' },
  { key: 'tampilkan_kontak_sekunder', label: 'Kontak Darurat Sekunder' },
]

export function VisibilitySettings({ visibility, onChange }: VisibilitySettingsProps) {
  return (
    <div className="card-section flex flex-col gap-0">
      <p className="text-sm text-bone-500 mb-4">
        Nama, golongan darah, dan kontak utama selalu ditampilkan.
      </p>
      {FIELDS.map(({ key, label, alwaysOn }) => (
        <div key={key} className="toggle-label">
          <span className="text-sm text-bone-200">{label}</span>
          <Toggle
            checked={alwaysOn ? true : visibility[key]}
            onChange={v => !alwaysOn && onChange(key, v)}
            disabled={alwaysOn}
          />
        </div>
      ))}
    </div>
  )
}
