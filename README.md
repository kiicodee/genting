<div align="center">

# GENTING

**Emergency Medical & ICE ID Card — Kartu Medis Darurat & Kode QR Offline untuk Dompetmu**

[![Live Demo](https://img.shields.io/badge/Live_Demo-genting.aeteic.com-d61f11?style=for-the-badge)](https://genting.aeteic.com)
[![React 18](https://img.shields.io/badge/React-18-141316?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-141316?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite + PWA](https://img.shields.io/badge/Vite-PWA-141316?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-52525c?style=for-the-badge)](#lisensi)

<br />

<a href="https://genting.aeteic.com">
  <img src="docs/screenshots/hero.jpg" alt="Genting — Kartu medis darurat untuk dompetmu" width="100%" />
</a>

<br />

[Buka Aplikasi Live](https://genting.aeteic.com) · [Pratinjau Kartu Publik](https://genting.aeteic.com/c/demo-token) · [Jalankan Lokal](#cara-menjalankan-lokal) · [Deploy ke Vercel](#deploy-ke-vercel)

</div>

---

## Mengapa Genting?

Saat kecelakaan atau keadaan darurat medis terjadi di jalan dan layar ponsel terkunci, penolong pertama sering kehilangan menit krusial karena tidak mengetahui **golongan darah**, **riwayat alergi obat**, **kondisi medis**, maupun **kontak keluarga** korban.

**Genting** adalah aplikasi web gratis berbasis PWA untuk membuat **kartu identitas medis darurat (ICE) berstandar dompet ISO ID-1 (`85,6 × 53,98 mm`)** lengkap dengan **kode QR offline, online, dan hybrid**. Cukup isi profil medis sekali, pilih tema kartu **Hitam** atau **Putih**, tambahkan pas foto 3:4 bila perlu, lalu cetak langsung di kertas A4 dari browser.

---

## Pratinjau Antarmuka

### Pengalaman Desktop

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/workspace.jpg" alt="Sinkronisasi Profil Medis ke Kartu dan QR" width="100%" />
      <br />
      <strong>Sinkronisasi Profil ke Kartu &amp; QR</strong> — Satu profil medis langsung memutakhirkan kartu dompet dan pola QR offline.
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/features.jpg" alt="Alur QR Offline dan Kendali Privasi" width="100%" />
      <br />
      <strong>QR Offline &amp; Kendali Privasi</strong> — Data inti tersimpan di pola QR tanpa internet, dengan tombol visibilitas per bidang.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/dashboard-profile.jpg" alt="Dashboard Profil Medis dengan Pratinjau Kartu Live" width="100%" />
      <br />
      <strong>Dashboard &amp; Editor Profil Medis</strong> — Pratinjau kartu Hitam/Putih real-time, unggah pas foto 3:4, dan indikator kelengkapan.
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/studio-qr.jpg" alt="Studio QR dan Cetak Kartu A4" width="100%" />
      <br />
      <strong>Studio QR &amp; Cetak A4</strong> — Mode bolak-balik, dua sisi, lembar potong A4 skala 1:1, serta pilihan QR Offline, Online, atau Hybrid.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/card-studio.jpg" alt="Pratinjau Kartu Fisik ISO ID-1 Hitam dan Putih" width="100%" />
      <br />
      <strong>Kartu Fisik Standar ISO ID-1</strong> — Proporsi dompet 85,6 × 54 mm dengan strip prioritas alergi dan tata letak bersih.
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/login.jpg" alt="Halaman Masuk Genting" width="100%" />
      <br />
      <strong>Autentikasi &amp; Mode Demo</strong> — Masuk cepat atau langsung mencoba seluruh fitur lewat tombol akun demo satu klik.
    </td>
  </tr>
</table>

### Pengalaman Mobile & Layar Penolong Pertama

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="docs/screenshots/mobile-hero.jpg" alt="Landing Mobile Genting" width="100%" />
      <br />
      <sub><strong>Landing Mobile</strong></sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="docs/screenshots/mobile-profile.jpg" alt="Dashboard Mobile Genting" width="100%" />
      <br />
      <sub><strong>Dashboard &amp; Pratinjau Kartu</strong></sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="docs/screenshots/mobile-public-card.jpg" alt="Kartu Darurat Publik saat Dipindai" width="100%" />
      <br />
      <sub><strong>Kartu Darurat Publik (1-Ketuk)</strong></sub>
    </td>
  </tr>
</table>

---

## Fitur Utama

| Fitur | Ringkasan |
| --- | --- |
| **Kartu Fisik ISO ID-1** | Ukuran standar dompet `85,6 × 53,98 mm` sisi depan & belakang dalam tema **Hitam** dan **Putih**. |
| **Pas Foto 3:4 Otomatis** | Unggah pas foto langsung dari perangkat; otomatis dipotong ke rasio 3:4 dan ikut tercetak di lembar A4. |
| **3 Mode Kode QR** | **Offline** (teks medis murni tanpa sinyal), **Online** (tautan kartu publik), dan **Hybrid** (keduanya). |
| **Cetak A4 dari Browser** | Garis potong siap gunting dengan `print-color-adjust: exact` sehingga warna latar tercetak akurat. |
| **Kartu Publik 1-Ketuk** | Tampilan darurat berfokus kontras tinggi dengan tombol telepon langsung, WhatsApp keluarga, dan hotline **112**. |
| **Kendali Privasi & Ekspor** | Atur visibilitas tiap data medis, ekspor cadangan JSON kapan saja, dan simpan lokal di browser tanpa server pihak ketiga. |
| **PWA Siap Pasang** | Didukung service worker Workbox agar dapat dipasang di layar utama ponsel dan tetap cepat diakses. |

---

## Akun Demo

Ingin langsung mencoba tanpa mendaftar? Gunakan tombol **Coba dengan akun demo** di halaman `/login` atau masukkan kredensial berikut:

| Bidang | Nilai |
| --- | --- |
| **URL Live** | [https://genting.aeteic.com](https://genting.aeteic.com) |
| **Email Demo** | `demo@genting.id` |
| **Kata Sandi** | `demo12345` |
| **Contoh Kartu Publik** | [https://genting.aeteic.com/c/demo-token](https://genting.aeteic.com/c/demo-token) |

---

## Teknologi

- **UI & Bahasa:** React 18, TypeScript 5, Vite 6
- **Styling & Tipografi:** Tailwind CSS v3, Plus Jakarta Sans & DM Mono
- **Routing & Validasi:** React Router v6, React Hook Form, Zod
- **QR & Ikon:** `qrcode.react`, Lucide React
- **PWA & Cetak:** `vite-plugin-pwa` (Workbox), CSS `@media print` ISO ID-1

---

## Struktur Proyek

```text
├── docs/
│   └── screenshots/                # Tangkapan layar dokumentasi desktop & mobile
├── public/                         # Aset statis, ikon, manifest & OG share.jpg
├── src/
│   ├── components/
│   │   ├── card/
│   │   │   └── PhysicalIDCard.tsx  # Kartu fisik ISO ID-1 (Hitam & Putih, depan/belakang & print)
│   │   └── ui/
│   │       ├── AppHeader.tsx       # Navbar terpusat untuk auth, dashboard, studio QR & legal
│   │       └── LoadingScreen.tsx   # Layar pemuatan aplikasi
│   ├── hooks/
│   │   └── useAuth.tsx             # Manajemen sesi lokal & akun demo
│   ├── lib/
│   │   ├── qr-payload.ts           # Generator payload QR offline, online & hybrid
│   │   └── validators.ts           # Skema validasi form Zod
│   ├── pages/
│   │   ├── Landing.tsx             # Halaman utama dengan kartu melayang & pratinjau cetak
│   │   ├── Login.tsx               # Halaman masuk + demo 1-klik
│   │   ├── Register.tsx            # Pendaftaran akun baru + indikator kekuatan sandi
│   │   ├── ForgotPassword.tsx      # Alur atur ulang kata sandi
│   │   ├── Profile.tsx             # Dashboard profil medis, pas foto 3:4 & pratinjau live
│   │   ├── ProfileQR.tsx           # Studio QR, pratinjau lembar potong & cetak A4
│   │   ├── PublicCard.tsx          # Tampilan kartu darurat publik saat QR dipindai
│   │   ├── Privacy.tsx             # Kebijakan privasi
│   │   ├── Terms.tsx               # Syarat layanan
│   │   └── NotFound.tsx            # Halaman 404
│   ├── routes/
│   │   ├── AppRouter.tsx           # Konfigurasi rute SPA + lazy loading
│   │   └── ProtectedRoute.tsx      # Penjaga rute terautentikasi
│   ├── index.css                   # Desain sistem, tombol pill & utilitas halaman dalam
│   └── main.tsx                    # Entry point aplikasi
├── vercel.json                     # Aturan SPA rewrite untuk deployment Vercel
└── vite.config.ts                  # Konfigurasi Vite + PWA Workbox
```

---

## Cara Menjalankan Lokal

```bash
# 1. Clone repositori
git clone https://github.com/kiicodee/genting.git
cd genting

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev

# 4. Build produksi & pratinjau lokal
npm run build
npm run preview
```

---

## Deploy ke Vercel

1. Fork atau impor repositori `kiicodee/genting` di [vercel.com](https://vercel.com) → **Add New Project**.
2. Framework **Vite** akan terdeteksi otomatis (`npm run build` dengan direktori output `dist`).
3. Klik **Deploy**. File `vercel.json` sudah menyiapkan rewrite SPA agar semua rute seperti `/profile`, `/profile/qr`, dan `/c/:token` berjalan lancar.

---

## Catatan Medis

Genting menyajikan ringkasan informasi medis yang diisi sendiri oleh pemilik kartu untuk membantu penolong pertama pada situasi darurat. Aplikasi ini bukan rekam medis resmi maupun pengganti diagnosis tenaga kesehatan berlisensi.

## Lisensi

Dirilis di bawah lisensi **MIT** — bebas digunakan, dimodifikasi, dan disebarluaskan.
