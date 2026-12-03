import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['index.html', 'manifest.webmanifest', 'favicon.svg', 'assets/index-*.{js,css}'],
      },
      manifest: {
        name: 'Genting — Kartu Darurat Medis',
        short_name: 'Genting',
        description: 'Kartu identitas medis darurat ukuran dompet dan kode QR offline',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
      },
    }),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
