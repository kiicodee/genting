import { Phone, MessageCircle, Star } from 'lucide-react'

export interface ContactInfo {
  nama: string
  hubungan: string
  telepon: string
  prioritas?: number
}

export interface PhoneButtonProps {
  contact?: ContactInfo
  nama?: string
  hubungan?: string
  telepon?: string
  isMain?: boolean
  showWhatsApp?: boolean
  phone?: string
  label?: string
  className?: string
}

export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (!digits) return phone
  if (digits.startsWith('62')) {
    return '+62 ' + digits.slice(2).replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3')
  }
  return digits.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3')
}

export function PhoneButton({
  contact,
  nama,
  hubungan,
  telepon,
  isMain,
  showWhatsApp = true,
  phone,
  label,
  className = '',
}: PhoneButtonProps) {
  const finalNama = contact?.nama ?? nama ?? label ?? ''
  const finalHubungan = contact?.hubungan ?? hubungan ?? ''
  const rawPhone = contact?.telepon ?? telepon ?? phone ?? ''
  const isPrimary = contact ? contact.prioritas === 1 : (isMain ?? false)

  const digits = rawPhone.replace(/\D/g, '')
  const waNumber = digits.startsWith('0') ? '62' + digits.slice(1) : digits

  if (!finalHubungan && !contact && !nama && phone) {
    return (
      <a href={`tel:${digits}`} className={`btn btn--primary ${className}`}>
        <Phone size={16} />
        {label ?? phone}
      </a>
    )
  }

  return (
    <div
      className={`rounded-xl bg-white border border-ink/15 overflow-hidden ${className}`}
    >
      <div className="p-4 border-b border-ink/10">
        <div className="flex items-center gap-2 mb-1">
          {isPrimary && (
            <span className="inline-flex items-center gap-1 rounded-full bg-signal text-paper px-2 py-0.5 text-xs font-medium">
              <Star size={11} className="fill-current" />
              Utama
            </span>
          )}
          <p className="text-lg font-medium text-ink leading-tight">{finalNama}</p>
        </div>
        <p className="font-mono text-xs text-muted">
          {finalHubungan ? `${finalHubungan} · ` : ''}
          {formatPhone(rawPhone)}
        </p>
      </div>
      <div className="flex">
        <a
          href={`tel:${digits}`}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-signal text-paper font-medium text-sm min-h-[52px] hover:opacity-90 transition-opacity"
          aria-label={`Telepon ${finalNama}`}
        >
          <Phone size={16} />
          Telepon
        </a>
        {showWhatsApp && (
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-5 py-3.5 bg-surface border-l border-ink/10 text-ink hover:bg-ink hover:text-paper transition-colors min-h-[52px]"
            aria-label={`WhatsApp ${finalNama}`}
          >
            <MessageCircle size={17} />
          </a>
        )}
      </div>
    </div>
  )
}
