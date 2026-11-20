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
    <div className="flex flex-col gap-2">
      <label className="text-sm text-bone-300 font-medium">Golongan Darah</label>
      <div className="flex gap-2 flex-wrap">
        {BLOOD_TYPES.map(bt => (
          <button
            key={bt}
            type="button"
            onClick={() => onChangeBlood(bt)}
            className={`px-4 py-2 rounded-pill text-sm font-semibold border transition-colors duration-250
              ${value === bt
                ? 'bg-genting-600 border-genting-600 text-bone-50'
                : 'bg-transparent border-mist text-bone-300 hover:border-bone-500'}`}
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
              className={`px-4 py-2 rounded-pill text-sm font-semibold border transition-colors duration-250
                ${rhesus === r
                  ? 'bg-genting-600 border-genting-600 text-bone-50'
                  : 'bg-transparent border-mist text-bone-300 hover:border-bone-500'}`}
            >
              {r}
            </button>
          ))}
        </div>
      )}
      {error && <p className="text-xs text-genting-400">{error}</p>}
    </div>
  )
}
