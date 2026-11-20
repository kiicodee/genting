import React from 'react'
import { Activity, Shield, Droplet } from 'lucide-react'

export function LoadingScreen({ message = 'MEMUAT SISTEM MEDIS DARURAT...' }: { message?: string }) {
  return (
    <div className="fixed inset-0 z-50 bg-[#09090b] flex flex-col items-center justify-center p-6 text-bone-100 select-none overflow-hidden">
      {/* Background Subtle Medical Grid */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Ambient Red Glow in Center */}
      <div className="absolute w-72 h-72 rounded-full bg-genting-900/20 blur-[100px] pointer-events-none animate-pulse" />

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
        {/* Pulsing Medical Heartbeat / Droplet Node */}
        <div className="relative mb-6">
          {/* Outer Pulsing Ripples */}
          <div className="absolute -inset-4 rounded-full border border-genting-600/30 animate-ping opacity-60" style={{ animationDuration: '2s' }} />
          <div className="absolute -inset-2 rounded-full border border-genting-500/40 animate-pulse" />
          
          {/* Center Core */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-genting-700 via-genting-800 to-genting-950 border border-genting-500/80 flex items-center justify-center shadow-lg shadow-genting-900/50">
            <Droplet size={28} className="text-white fill-white animate-pulse" />
          </div>
        </div>

        {/* Animated ECG Pulse Wave */}
        <div className="w-64 h-12 mb-4 relative overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 240 50" className="w-full h-full text-genting-500">
            {/* Background faint guide line */}
            <path d="M 0 25 L 240 25" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
            {/* Animated ECG Wave */}
            <path
              d="M 0 25 L 40 25 L 50 15 L 60 35 L 70 5 L 80 45 L 90 20 L 100 25 L 140 25 L 150 15 L 160 35 L 170 5 L 180 45 L 190 20 L 200 25 L 240 25"
              fill="none"
              stroke="#FF1F1F"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-ecg-trace"
              style={{
                strokeDasharray: 300,
                animation: 'ecg-loop 1.8s linear infinite'
              }}
            />
          </svg>
        </div>

        {/* Status Text & Monospaced Subtitle */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-genting-950 border border-genting-800/80 text-genting-400 font-mono text-[10px] tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-genting-500 animate-ping" />
            <span>GENTING RESCUE SYSTEM</span>
          </div>
          <p className="font-sans font-bold text-sm tracking-wide text-bone-100">
            {message}
          </p>
          <p className="font-mono text-xs text-bone-500">
            VITAL MONITORING • OFFLINE READY
          </p>
        </div>

        {/* Sleek Progress Bar */}
        <div className="w-48 h-1 bg-white/10 rounded-pill overflow-hidden mt-6">
          <div className="h-full bg-genting-500 rounded-pill w-1/2 animate-indeterminate" />
        </div>
      </div>

      <style>{`
        @keyframes ecg-loop {
          0% { stroke-dashoffset: 300; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes indeterminate {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-indeterminate {
          animation: indeterminate 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  )
}
