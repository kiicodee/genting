interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger'
  loading?: boolean
}

export function Button({
  variant = 'primary',
  loading = false,
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  const cls = {
    primary: 'btn btn--primary',
    secondary: 'btn btn--ghost',
    danger: 'btn btn--primary',
  }[variant]

  return (
    <button className={`${cls} ${className}`} disabled={disabled || loading} {...props}>
      {loading ? (
        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : null}
      {children}
    </button>
  )
}
