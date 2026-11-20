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
  // backward compatibility props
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

  // Simple button mode when only phone/label is supplied
  if (!finalHubungan && !contact && !nama && phone) {
    return (
      <a
        href={`tel:${digits}`}
        className={`btn-primary inline-flex items-center gap-2 ${className}`}
      >
        <Phone size={16} />
        {label ?? phone}
      </a>
    )
  }

  return (
    <div className={`bg-shadow rounded-2xl p-4 border border-mist ${className}`}>
      <div className="mb-3">
        <div className="flex items-center gap-2 mb-1">
          {isPrimary && (
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-genting-900 border border-genting-700 text-genting-300 inline-flex items-center gap-1">
              <Star size={11} className="fill-genting-400 text-genting-400 flex-shrink-0" />
              <span>UTAMA</span>
            </span>
          )}
          <p className="text-white font-bold text-lg leading-tight">{finalNama}</p>
        </div>
        <p className="text-gray-400 text-sm">
          {finalHubungan ? `${finalHubungan} · ` : ''}
          {formatPhone(rawPhone)}
        </p>
      </div>
      <div className="flex gap-2">
        <a
          href={`tel:${digits}`}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl bg-genting-700 hover:bg-genting-600 active:bg-genting-800 text-white font-bold text-base transition-colors min-h-[56px]"
          aria-label={`Telepon ${finalNama}`}
        >
          <Phone size={22} />
          Telepon
        </a>
        {showWhatsApp && (
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-4 py-4 rounded-xl bg-shadow border border-mist hover:border-green-700 text-green-400 font-bold transition-colors min-h-[56px]"
            aria-label={`WhatsApp ${finalNama}`}
          >
            <MessageCircle size={20} />
          </a>
        )}
      </div>
    </div>
  )
}
