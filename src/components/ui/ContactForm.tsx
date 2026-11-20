import { useState } from 'react'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import type { EmergencyContact } from '@/types'

interface ContactFormProps {
  contacts: EmergencyContact[]
  onAdd: (contact: Omit<EmergencyContact, 'id' | 'user_id'>) => void
  onRemove: (id: string) => void
  maxContacts?: number
}

export function ContactForm({ contacts, onAdd, onRemove, maxContacts = 3 }: ContactFormProps) {
  const [nama, setNama] = useState('')
  const [hubungan, setHubungan] = useState('')
  const [telepon, setTelepon] = useState('')

  const handleAdd = () => {
    if (!nama.trim() || !hubungan.trim() || !telepon.trim()) return
    if (contacts.length >= maxContacts) return
    const prioritas = (Math.min(contacts.length + 1, 3) as 1 | 2 | 3)
    onAdd({ nama: nama.trim(), hubungan: hubungan.trim(), telepon: telepon.trim(), prioritas })
    setNama(''); setHubungan(''); setTelepon('')
  }

  const sorted = [...contacts].sort((a, b) => a.prioritas - b.prioritas)

  return (
    <div className="flex flex-col gap-3">
      {sorted.map(c => (
        <div key={c.id} className="flex items-center gap-3 p-3 rounded-card bg-shadow border border-mist">
          <GripVertical size={16} className="text-bone-600 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-bone-100 font-medium truncate">{c.nama}</p>
            <p className="text-xs text-bone-500">{c.hubungan} · {c.telepon}</p>
          </div>
          <button type="button" onClick={() => onRemove(c.id)} className="text-bone-500 hover:text-genting-400 transition-colors shrink-0">
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      {contacts.length < maxContacts && (
        <div className="flex flex-col gap-2 p-3 rounded-card border border-dashed border-mist">
          <div className="flex gap-2">
            <input className="input-field flex-1" placeholder="Nama" value={nama} onChange={e => setNama(e.target.value)} />
            <input className="input-field w-32" placeholder="Hubungan" value={hubungan} onChange={e => setHubungan(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <input className="input-field flex-1" placeholder="Nomor Telepon" value={telepon} onChange={e => setTelepon(e.target.value)} type="tel" />
            <button type="button" onClick={handleAdd} className="btn-secondary px-3">
              <Plus size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
