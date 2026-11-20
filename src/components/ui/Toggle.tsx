interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
}

export function Toggle({ checked, onChange, label, disabled }: ToggleProps) {
  return (
    <label className="toggle-label cursor-pointer select-none">
      {label && <span className="text-sm text-bone-200">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-pill transition-colors duration-250
          ${checked ? 'bg-genting-600' : 'bg-mist'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-bone-50 transition-transform duration-250
            ${checked ? 'translate-x-6' : 'translate-x-1'}`}
        />
      </button>
    </label>
  )
}
