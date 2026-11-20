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
      <p className="text-sm text-bone-300 font-medium">{label}</p>
      <div className="flex gap-2">
        <input
          className="input-field flex-1"
          placeholder={`Tambah ${label.toLowerCase()}...`}
          value={nama}
          onChange={e => setNama(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAdd() } }}
        />
        <button type="button" onClick={handleAdd} className="btn-secondary px-3 py-2">
          <Plus size={16} />
        </button>
      </div>
      {filtered.length > 0 && (
        <ul className="space-y-2">
          {filtered.map(a => (
            <li key={a.id} className="flex items-center justify-between gap-2 p-2 rounded-card bg-shadow border border-mist">
              <div>
                <p className="text-sm text-bone-100">{a.nama}</p>
                {a.reaksi && <p className="text-xs text-bone-500">{a.reaksi}</p>}
              </div>
              <button type="button" onClick={() => onRemove(a.id)} className="text-bone-500 hover:text-genting-400 transition-colors">
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
