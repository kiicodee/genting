import { useEffect } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-paper border border-ink/15 p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-ink/10">
          {title && <h2 className="text-xl font-medium text-ink">{title}</h2>}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="ml-auto p-1.5 rounded-lg border border-ink/15 text-muted hover:text-ink hover:border-ink/35 transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
