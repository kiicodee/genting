// QRPanel stub — full implementation by page workers
export function QRPanel({ value = '' }: { value?: string }) {
  return (
    <div className="card-section flex flex-col items-center gap-4">
      <p className="text-sm text-bone-400">QR Panel — {value.length} chars</p>
      <div className="w-48 h-48 bg-mist rounded-card flex items-center justify-center text-bone-600 text-xs">
        QR placeholder
      </div>
    </div>
  )
}
