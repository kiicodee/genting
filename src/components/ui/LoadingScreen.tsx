export function LoadingScreen({ message = 'Memuat halaman...' }: { message?: string }) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6"
      style={{ background: '#ffffff', color: '#141316' }}
    >
      <div className="flex items-center gap-2.5 mb-3">
        <span className="mark" data-mark="arc" aria-hidden="true" />
        <span className="font-display font-semibold text-xl tracking-tight">Genting</span>
      </div>
      <p className="text-sm m-0" style={{ color: '#52525c' }}>
        {message}
      </p>
    </div>
  )
}
