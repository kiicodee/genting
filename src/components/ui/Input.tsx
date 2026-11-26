interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-ink">{label}</label>
      )}
      <input
        className={`gt-input ${error ? 'border-signal' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-signal">{error}</p>}
    </div>
  )
}
