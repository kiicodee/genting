interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
}

export function Toggle({ checked, onChange, label, disabled }: ToggleProps) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer select-none py-2">
      {label && <span className="text-sm text-ink font-medium">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 items-center rounded-full border transition-colors duration-200
          ${checked ? 'bg-ink border-ink' : 'bg-surface border-ink/20'}
          ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full transition-transform duration-200
            ${checked ? 'translate-x-6 bg-paper' : 'translate-x-1 bg-muted'}`}
        />
      </button>
    </label>
  )
}
