# 🚨 GENTING — Emergency Medical & ICE ID Card

> **Get Emergency Notice Through ID Card**  
> Kartu Identitas Medis Darurat berbasis web — cetak seukuran KTP, simpan di dompet.

---

## Latar Belakang

Ketika seseorang mengalami kecelakaan atau kehilangan kesadaran di tempat umum, petugas medis sering kali menghadapi hambatan kritis:

- Ponsel terkunci — tidak bisa diakses oleh orang lain
- Golongan darah tidak diketahui — risiko transfusi yang salah
- Riwayat alergi obat tidak tercatat — potensi reaksi fatal
- Kontak darurat tidak diketahui — keluarga tidak bisa dihubungi

**GENTING** hadir sebagai solusi sederhana namun kritis: kartu fisik seukuran KTP yang menyimpan semua informasi medis penting — bisa dibaca oleh siapa saja, kapan saja, tanpa memerlukan internet.

---

## Fitur

| Fitur | Deskripsi |
|-------|-----------|
| 🪪 Kartu Fisik | Desain seukuran KTP (85.6 × 54 mm), siap cetak bolak-balik |
| 📸 Pas Foto | Upload & tampilkan pas foto gaya KTP di kartu |
| 📱 QR Code | Scan → buka profil medis lengkap di browser |
| 🩸 Data Medis | Golongan darah, alergi, kondisi kronis, kontak darurat |
| 🖨️ Print Ready | Cetak A4 langsung dari browser, warna tercetak sempurna |
| 🌙 Dual Theme | Dark Obsidian & Clean White |
| 📲 PWA | Install di HP seperti aplikasi native |
| 🔒 Privasi | Data tersimpan di localStorage — tidak dikirim ke server |

---

## Demo

| Field | Value |
|-------|-------|
| Email | `demo@genting.id` |
| Password | `demo12345` |

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v3
- **Icons:** Lucide React
- **PWA:** vite-plugin-pwa + Workbox
- **QR Code:** qrcode.react
- **Print:** CSS `print-color-adjust: exact`

---

## Cara Menjalankan Lokal

```bash
# Clone repo
git clone https://github.com/kiicodee/genting.git
cd genting

# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build production
npm run build
```

---

## Deploy ke Vercel

1. Fork atau clone repo ini ke akun GitHub kamu
2. Masuk ke [vercel.com](https://vercel.com) → **New Project**
3. Import repo `genting`
4. Vercel otomatis deteksi Vite → klik **Deploy**
5. Selesai — project langsung live!

> `vercel.json` sudah dikonfigurasi dengan SPA rewrite rule agar routing React berjalan dengan benar.

---

## Struktur Folder

```
src/
├── components/
│   ├── card/          # PhysicalIDCard, kartu fisik cetak
│   └── ui/            # LoadingScreen, komponen UI umum
├── hooks/
│   └── useAuth.tsx    # Auth via localStorage
├── pages/
│   ├── Landing.tsx    # Hero + landing page
│   ├── Login.tsx      # Halaman login
│   ├── Dashboard.tsx  # Dashboard user
│   ├── ProfileQR.tsx  # Pratinjau & cetak kartu
│   └── NotFound.tsx   # 404 flatline theme
└── main.tsx
```

---

## Lisensi

MIT — bebas digunakan, dimodifikasi, dan didistribusikan.

---

> *"Di momen kritis, satu lembar kartu bisa menyelamatkan nyawa."*
