interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm text-bone-300 font-medium">{label}</label>}
      <input className={`input-field ${error ? 'border-genting-500' : ''} ${className}`} {...props} />
      {error && <p className="text-xs text-genting-400">{error}</p>}
    </div>
  )
}
