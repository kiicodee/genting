import { Link, useLocation } from 'react-router-dom'
import { LogOut, QrCode, User as UserIcon, Eye } from 'lucide-react'

interface AppHeaderProps {
  variant?: 'auth' | 'app' | 'legal'
  maxWidthClass?: string
  rightSlot?: React.ReactNode
  onLogout?: () => void
  userName?: string
}

export function AppHeader({
  variant = 'auth',
  maxWidthClass,
  rightSlot,
  onLogout,
  userName,
}: AppHeaderProps) {
  const { pathname } = useLocation()

  const widthClass =
    maxWidthClass ||
    (variant === 'auth'
      ? 'max-w-[460px]'
      : variant === 'legal'
        ? 'max-w-[740px]'
        : 'max-w-[960px]')

  return (
    <header className="gt-app-header no-print">
      <div className={`gt-app-header__inner ${widthClass}`}>
        <Link to="/" className="nav__logo" aria-label="Genting beranda">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Genting
        </Link>

        {variant === 'app' && (
          <nav className="gt-app-nav gt-app-nav--desktop" aria-label="Navigasi aplikasi">
            <Link
              to="/profile"
              className={`gt-app-nav__link ${pathname === '/profile' ? 'is-active' : ''}`}
            >
              <UserIcon size={15} />
              <span>Profil Medis</span>
            </Link>
            <Link
              to="/profile/qr"
              className={`gt-app-nav__link ${pathname === '/profile/qr' ? 'is-active' : ''}`}
            >
              <QrCode size={15} />
              <span>Studio QR &amp; Cetak</span>
            </Link>
            <Link
              to="/c/demo-token"
              target="_blank"
              rel="noopener noreferrer"
              className="gt-app-nav__link"
            >
              <Eye size={15} />
              <span>Kartu Publik</span>
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2.5 flex-shrink-0">
          {rightSlot}
          {variant === 'app' && onLogout && (
            <button
              type="button"
              onClick={onLogout}
              aria-label="Keluar dari akun"
              title={userName ? `Keluar (${userName})` : 'Keluar'}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-white text-[#141316] text-sm font-semibold hover:bg-[#f5f4f2] transition-colors cursor-pointer"
              style={{ border: '1px solid rgba(20, 19, 22, 0.14)' }}
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
