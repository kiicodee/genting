import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import type { Allergy } from '@/types'

interface AllergyFormProps {
  allergies: Allergy[]
  onAdd: (allergy: Omit<Allergy, 'id' | 'user_id'>) => void
  onRemove: (id: string) => void
  tipe: 'drug' | 'food'
  label: string
}

export function AllergyForm({ allergies, onAdd, onRemove, tipe, label }: AllergyFormProps) {
  const [nama, setNama] = useState('')
  const [reaksi, setReaksi] = useState('')

  const filtered = allergies.filter(a => a.tipe === tipe)

  const handleAdd = () => {
    if (!nama.trim()) return
    onAdd({ tipe, nama: nama.trim(), reaksi: reaksi.trim() || undefined })
    setNama('')
    setReaksi('')
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-medium text-ink">{label}</p>
      <div className="flex gap-2">
        <input
          className="gt-input flex-1"
          placeholder={`Tambah ${label.toLowerCase()}...`}
          value={nama}
          onChange={e => setNama(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault()
              handleAdd()
            }
          }}
        />
        <button type="button" onClick={handleAdd} className="btn btn--ghost px-4" aria-label={`Tambah ${label}`}>
          <Plus size={16} />
        </button>
      </div>
      {filtered.length > 0 && (
        <ul className="space-y-2">
          {filtered.map(a => (
            <li
              key={a.id}
              className="flex items-center justify-between gap-2 p-3 rounded-lg bg-surface border border-ink/10"
            >
              <div>
                <p className="text-sm text-ink font-medium">{a.nama}</p>
                {a.reaksi && <p className="text-xs text-muted">{a.reaksi}</p>}
              </div>
              <button
                type="button"
                onClick={() => onRemove(a.id)}
                className="text-muted hover:text-signal transition-colors"
                aria-label={`Hapus ${a.nama}`}
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
