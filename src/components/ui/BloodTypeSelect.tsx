import type { MedicalProfile } from '@/types'

interface BloodTypeSelectProps {
  value: MedicalProfile['golongan_darah']
  rhesus: MedicalProfile['rhesus']
  onChangeBlood: (v: MedicalProfile['golongan_darah']) => void
  onChangeRhesus: (v: MedicalProfile['rhesus']) => void
  error?: string
}

const BLOOD_TYPES: MedicalProfile['golongan_darah'][] = ['A', 'B', 'AB', 'O', 'tidak_tahu']
const RHESUS: Array<'+' | '-'> = ['+', '-']

export function BloodTypeSelect({ value, rhesus, onChangeBlood, onChangeRhesus, error }: BloodTypeSelectProps) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-ink">Golongan Darah</label>
      <div className="flex gap-2 flex-wrap">
        {BLOOD_TYPES.map(bt => (
          <button
            key={bt}
            type="button"
            onClick={() => onChangeBlood(bt)}
            className={`w-14 h-12 rounded-xl text-lg font-medium border transition-colors
              ${value === bt
                ? 'bg-signal border-signal text-paper'
                : 'bg-white border-ink/15 text-ink hover:border-ink/40'}`}
          >
            {bt === 'tidak_tahu' ? '?' : bt}
          </button>
        ))}
      </div>
      {value !== 'tidak_tahu' && (
        <div className="flex gap-2">
          {RHESUS.map(r => (
            <button
              key={r}
              type="button"
              onClick={() => onChangeRhesus(r)}
              className={`w-14 h-12 rounded-xl text-lg font-medium border transition-colors
                ${rhesus === r
                  ? 'bg-ink border-ink text-paper'
                  : 'bg-white border-ink/15 text-ink hover:border-ink/40'}`}
            >
              {r}
            </button>
          ))}
        </div>
      )}
      {error && <p className="text-xs text-signal">{error}</p>}
    </div>
  )
}
