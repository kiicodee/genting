export function QRPanel({ value = '' }: { value?: string }) {
  return (
    <div className="gt-card flex flex-col items-center gap-4">
      <p className="font-mono text-xs text-muted">
        QR Offline · {value.length} karakter
      </p>
      <div className="w-48 h-48 rounded-xl bg-surface border border-ink/10 flex items-center justify-center font-mono text-muted text-xs">
        Pratinjau QR
      </div>
    </div>
  )
}
