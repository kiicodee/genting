import React from 'react'

export function LoadingScreen({ message = 'Memuat halaman...' }: { message?: string }) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6"
      style={{ background: '#f8f7f4', color: '#141311' }}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="mark" data-mark="arc" aria-hidden="true" />
        <span className="font-display font-medium text-xl tracking-tight">Genting</span>
      </div>
      <p className="text-sm" style={{ color: '#686764' }}>
        {message}
      </p>
    </div>
  )
}
