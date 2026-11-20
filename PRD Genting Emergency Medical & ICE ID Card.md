# PRD Genting: Emergency Medical & ICE ID Card

**Versi:** 1.0 (Draft) | **Tanggal:** 14 November 2026 | **Penulis:** Kii | **Status:** Perencanaan, belum ada implementasi

## 1. Ringkasan Produk

**Genting** adalah web app untuk membuat kartu identitas medis darurat digital (Emergency Medical & ICE ID Card). Pemilik mengisi data krusial seperti golongan darah, alergi obat dan makanan, riwayat penyakit, serta kontak darurat. Data tersebut lalu dibagikan lewat **QR Code** yang bisa ditempel di lockscreen HP, dicetak seperti kartu nama, atau disimpan di dompet. Siapa pun yang menemukan korban dalam keadaan genting (pingsan, kecelakaan, tidak bisa bicara) cukup scan QR untuk langsung melihat informasi yang menyelamatkan nyawa, **termasuk saat tidak ada internet**.

Nama "Genting" dipilih karena dalam bahasa Indonesia berarti keadaan kritis/mendesak, tepat dengan momen produk ini dipakai.

**Tagline usulan:** *Saat genting, datamu bicara.*

## 2. Latar Belakang & Masalah

- Dalam kondisi darurat, penolong dan tenaga medis sering tidak punya informasi dasar: golongan darah, alergi obat, penyakit penyerta, dan siapa yang harus dihubungi.
- HP biasanya terkunci, dan fitur bawaan (Medical ID di iOS/Android) tidak konsisten antar perangkat, banyak yang tidak mengisinya, dan tidak bisa dicetak sebagai kartu fisik.
- Kartu fisik tulisan tangan mudah usang dan tidak aman bagi data sensitif.
- Banyak orang tidak tahu pentingnya informasi ini sampai kejadian terjadi.

**Peluang:** satu halaman ringkas, mudah diisi, bisa dicetak, bisa dibaca tanpa aplikasi tambahan dan tanpa internet.

## 3. Tujuan, Non-Tujuan & Metrik

### 3.1 Tujuan

1. Pengguna bisa membuat kartu ICE lengkap dalam **kurang dari 3 menit**.
2. Penolong bisa membaca informasi kritis dalam **kurang dari 5 detik** setelah scan, tanpa login dan tanpa instal aplikasi.
3. Kartu bisa dibaca **offline** (QR membawa datanya sendiri).
4. Data sensitif hanya bisa diubah oleh pemilik yang sudah terautentikasi.
5. Kartu bisa dicetak dalam format kartu nama dan diunduh sebagai gambar (untuk wallpaper lockscreen).

### 3.2 Non-Tujuan (di luar scope)

- Bukan rekam medis elektronik dan tidak terintegrasi dengan rumah sakit/BPJS.
- Tidak memberi diagnosis, saran medis, atau notifikasi ke ambulans.
- Tidak ada fitur sosial atau berbagi publik di luar QR.
- Tidak ada aplikasi native pada rilis awal (cukup web + PWA).

### 3.3 Metrik Keberhasilan

- Aktivasi: persentase user yang mengisi minimal golongan darah + 1 kontak darurat (target > 70% dari yang register).
- Waktu rata-rata sampai QR pertama dibuat (target < 3 menit).
- Persentase user yang mengunduh atau mencetak QR (target > 50%).
- Keberhasilan scan: kartu terbaca di 95% percobaan scan pada uji perangkat (kamera bawaan Android dan iOS).
- Lighthouse: Performance, Accessibility, dan PWA masing-masing >= 90 pada halaman kartu publik.

## 4. Target Pengguna

- **Pemilik kartu (primer):** pengendara motor, pelajar/mahasiswa yang merantau, pekerja lapangan, pendaki, pelari, lansia, orang dengan alergi berat atau kondisi kronis, orang tua yang ingin kartu untuk anaknya.
- **Pembaca kartu (sekunder):** penolong awam, polisi, petugas keamanan, paramedis, tenaga kesehatan.

### Persona

**Rina (22), mahasiswa perantau.** Naik motor tiap hari, alergi obat tertentu, jauh dari keluarga. Ingin kartu kecil di dompet dan stiker QR di helm. Tidak mau ribet daftar atau isi form panjang.

**Pak Budi (58), pekerja dengan penyakit kronis.** Tidak terlalu mahir teknologi. Anaknya yang mengisi datanya, dan ia ingin kartu cetak yang selalu dibawa.

**Dimas (30), penolong di jalan.** Menemukan orang pingsan. Hanya punya HP sendiri, sinyal buruk, panik. Butuh info jelas dan tombol telepon kontak darurat satu ketuk.

## 5. User Stories

**Pemilik kartu**

- Sebagai pemilik, saya ingin mendaftar dan login dengan aman agar hanya saya yang bisa mengubah data sensitif.
- Sebagai pemilik, saya ingin mengisi golongan darah, alergi, riwayat penyakit, dan kontak darurat dalam satu form yang singkat.
- Sebagai pemilik, saya ingin memilih field mana yang tampil di kartu agar privasi saya terkontrol.
- Sebagai pemilik, saya ingin menghasilkan QR unik dan mencetaknya seperti kartu nama.
- Sebagai pemilik, saya ingin mengunduh gambar kartu untuk dijadikan wallpaper lockscreen.
- Sebagai pemilik, saya ingin menghapus akun dan seluruh data saya kapan pun.

**Pembaca kartu**

- Sebagai penolong, saya ingin scan QR dan langsung melihat golongan darah, alergi, dan kontak darurat tanpa login.
- Sebagai penolong, saya ingin menelepon kontak darurat dengan satu ketukan.
- Sebagai penolong, saya ingin kartu tetap terbaca walau tidak ada sinyal.

**Calon pengguna**

- Sebagai pengunjung, saya ingin memahami dengan cepat mengapa produk ini penting dan melihat contoh kartunya sebelum mendaftar.

## 6. Scope Rilis

### MVP (v1.0)

- Landing page (edukasi + preview kartu interaktif)
- Register, login, logout, lupa password
- Profile: data diri dasar, golongan darah, alergi obat, alergi makanan, riwayat penyakit, kontak darurat (maks 3)
- Pengaturan visibilitas per field
- Generator QR (mode offline dan mode online), download PNG, tampilan cetak ukuran kartu nama
- Halaman kartu ICE publik (hasil scan), mobile-first
- PWA dasar: halaman kartu bisa di-cache untuk pemilik
- Bahasa Indonesia (default) dan Inggris

### Pasca-MVP (v1.x)

- Obat rutin yang dikonsumsi, nomor asuransi/BPJS, dokter pribadi
- Beberapa kartu per akun (untuk anak/orang tua)
- Template kartu cetak (PDF) dengan beberapa desain
- Generator wallpaper lockscreen otomatis
- Verifikasi email dan login Google
- Log akses kartu mode online (kapan dibuka)
- Dark mode

### Ide Jauh ke Depan

- Aplikasi native/widget lockscreen, NFC tag, kartu untuk hewan peliharaan.

## 7. Kebutuhan Fungsional per Halaman

### 7.1 Landing Page (`/`)

**Tujuan:** edukasi singkat dan konversi ke register.

**Section:**

1. **Hero:** headline kuat, subheadline satu kalimat, CTA utama "Buat Kartu Genting" dan CTA sekunder "Lihat Contoh".
2. **Masalah:** 3 poin singkat tentang kenapa informasi medis darurat penting (misalnya "HP terkunci, keluarga jauh, alergi tidak diketahui").
3. **Cara kerja:** 3 langkah (Isi data, Cetak QR, Scan saat darurat), dengan ikon.
4. **Preview kartu ICE:** mockup kartu interaktif, bisa dibalik depan/belakang, berisi data contoh (bukan data asli).
5. **Keamanan & privasi:** penjelasan singkat data apa yang dibagikan dan kontrol yang dimiliki pengguna.
6. **FAQ:** minimal 5 pertanyaan (apakah gratis, apakah aman, apakah bisa offline, bagaimana jika ganti data, dll).
7. **Footer:** kebijakan privasi, syarat layanan, kontak, disclaimer medis.

**Kriteria:** LCP < 2,5 detik di 4G, responsif 320px sampai desktop, semua CTA mengarah ke `/register`.

### 7.2 Autentikasi (`/register`, `/login`, `/forgot-password`)

- **Register:** nama lengkap, email, password (min. 8 karakter, ada indikator kekuatan), persetujuan syarat dan kebijakan privasi (checkbox wajib).
- **Login:** email + password, opsi "ingat saya", link lupa password.
- **Lupa password:** kirim tautan reset ke email, kedaluwarsa dalam 30 menit.
- Validasi inline, pesan error jelas dan tidak membocorkan apakah email terdaftar.
- Pembatasan percobaan login (rate limit) dan proteksi brute force.
- Sesi aman (cookie httpOnly atau token dengan masa berlaku), logout menghapus sesi.
- Rute `/profile` dan turunannya hanya bisa diakses setelah login (protected route), redirect ke `/login` jika belum.

### 7.3 Profile / Dashboard Pemilik (`/profile`)

Halaman berupa dashboard dengan beberapa kartu bagian (section). Setiap section punya tombol simpan sendiri atau autosave dengan indikator "Tersimpan".

**A. Data diri dasar**

- Nama lengkap (wajib), tanggal lahir, jenis kelamin (opsional), foto (opsional, v1.x), bahasa kartu.

**B. Informasi medis kritis**

- **Golongan darah** (wajib): A, B, AB, O, plus rhesus (+/-) atau "Tidak tahu".
- **Alergi obat:** daftar bebas (tag input) dengan kolom reaksi opsional (misalnya "Penisilin: ruam, sesak").
- **Alergi makanan:** daftar bebas dengan reaksi opsional.
- **Riwayat penyakit / kondisi medis:** daftar (misalnya diabetes, asma, epilepsi, hipertensi, alat pacu jantung), dengan catatan singkat opsional.
- **Catatan penting:** teks bebas maks 200 karakter (misalnya "Gunakan EpiPen di tas").

**C. Kontak darurat**

- Minimal 1, maksimal 3 kontak.
- Field: nama, hubungan (orang tua, pasangan, teman, dll), nomor telepon (validasi format Indonesia dan internasional), urutan prioritas.
- Kontak utama ditandai dan tampil paling atas.

**D. Pengaturan visibilitas**

- Toggle per field: tampil atau sembunyikan di kartu.
- Golongan darah dan kontak utama **tidak bisa disembunyikan** (inti dari produk).

**E. Generator QR & Kartu**

- Pilihan mode QR (offline atau online, lihat bagian 9) dengan penjelasan singkat perbedaannya.
- Preview QR dan kartu secara langsung.
- Aksi: **Unduh PNG**, **Cetak** (layout ukuran kartu nama 85,6 x 54 mm, depan dan belakang), **Salin tautan** (mode online).
- Tombol "Regenerate" (membuat token baru dan menonaktifkan QR lama untuk mode online) dengan konfirmasi.
- Indikator "Data berubah, QR perlu dicetak ulang" jika data berubah setelah QR terakhir dibuat.

**F. Pengaturan akun**

- Ganti email, ganti password, ekspor data (JSON), hapus akun (konfirmasi dua langkah).

### 7.4 Halaman Kartu ICE Publik (hasil scan)

Ini halaman paling kritis. Tidak butuh login.

- **Rute (mode online):** `/c/:token` dengan token acak panjang, tidak berurutan, tidak bisa ditebak.
- **Rute (mode offline):** `/c#<payload>` atau tampilan teks langsung dari QR (lihat bagian 9).
- **Urutan informasi (atas ke bawah):**
  1. Banner merah "KARTU DARURAT MEDIS" dan nama pemilik
  2. **Golongan darah** (ukuran sangat besar)
  3. **Alergi** (obat dan makanan, ditandai ikon peringatan)
  4. **Kondisi medis**
  5. **Kontak darurat** dengan tombol **Telepon** besar (`tel:`), tombol WhatsApp opsional
  6. Catatan penting
  7. Tombol "Hubungi 112" (nomor darurat nasional)
- Tanpa navigasi, iklan, atau elemen pengganggu. Kontras tinggi, font minimal 18px.
- Memuat < 1 detik dan ringan (< 100 KB total) karena kondisi jaringan buruk.
- Meta tag `noindex, nofollow` agar tidak terindeks mesin pencari.
- Menampilkan tanggal "Terakhir diperbarui" agar penolong tahu seberapa baru datanya.

## 8. Model Data

**User**

- id, email, password\_hash, nama\_lengkap, bahasa, created\_at, updated\_at, email\_verified\_at

**MedicalProfile** (1:1 dengan User)

- user\_id, tanggal\_lahir, jenis\_kelamin, golongan\_darah, rhesus, catatan\_penting, updated\_at

**Allergy** (N:1)

- id, user\_id, tipe (`drug` atau `food`), nama, reaksi, keparahan (opsional: ringan/sedang/berat)

**MedicalCondition** (N:1)

- id, user\_id, nama, catatan

**EmergencyContact** (N:1, maks 3)

- id, user\_id, nama, hubungan, telepon, prioritas

**Visibility** (1:1)

- user\_id, tampilkan\_tanggal\_lahir, tampilkan\_alergi\_obat, tampilkan\_alergi\_makanan, tampilkan\_kondisi, tampilkan\_catatan, tampilkan\_kontak\_sekunder

**CardToken** (N:1)

- id, user\_id, token (acak, min. 128-bit), mode, aktif, created\_at, revoked\_at, last\_accessed\_at (opsional)

**Aturan data:** semua field medis dienkripsi saat disimpan (at rest). Validasi sisi klien dan server. Penghapusan akun menghapus semua data terkait secara permanen.

## 9. Strategi QR Code dan Akses Offline

Ini keputusan desain terpenting. **QR yang hanya berisi URL tidak bisa dibuka tanpa internet**, karena HP harus memuat halaman dari server. Karena itu Genting menyediakan dua mode:

### Mode Offline (rekomendasi default)

QR berisi **data kartu itu sendiri** sebagai teks ringkas yang terbaca manusia. Kamera bawaan HP akan menampilkan teks tersebut tanpa internet dan tanpa aplikasi tambahan.

Contoh payload (plain text):

```
GENTING - KARTU DARURAT
Nama: Rina Putri
Gol. Darah: O+
Alergi: Penisilin, Udang
Kondisi: Asma
Kontak: Ibu 0812xxxxxxx
Kontak 2: Ayah 0813xxxxxxx
Info: genting.app/c/abc123
```

- **Kelebihan:** benar-benar offline, tidak bergantung server, tidak ada pelacakan.
- **Kekurangan:** data statis (berubah berarti QR harus dicetak ulang), kapasitas terbatas, data terbaca siapa pun yang memegang kartunya.
- **Batas ukuran:** target payload maksimal sekitar 600 karakter agar QR tetap mudah dipindai saat dicetak kecil (error correction level M). Aplikasi harus menampilkan penghitung karakter dan memangkas otomatis dengan prioritas: golongan darah, alergi, kontak utama, kondisi, kontak lain, catatan.

### Mode Online

QR berisi URL `https://<domain>/c/:token`. Halaman kaya fitur (tombol telepon, tampilan penuh) dan datanya selalu terbaru.

- **Kelebihan:** data bisa diubah tanpa cetak ulang, token bisa dicabut jika kartu hilang, bisa ada log akses.
- **Kekurangan:** butuh internet saat scan.
- **Mitigasi:** halaman kartu di-cache lewat service worker untuk perangkat pemilik, dan halaman dioptimalkan sangat ringan.

### Mode Hybrid (opsi)

Payload teks mode offline ditambah satu baris URL di akhir. Jika ada sinyal, penolong bisa buka halaman terbaru. Jika tidak, teks tetap terbaca.

### Pertimbangan Teknis QR

- Library pembuat QR sisi klien, sehingga data tidak dikirim ke layanan pihak ketiga.
- Output QR dalam SVG (cetak tajam) dan PNG (unduhan).
- Ukuran cetak minimum QR: 2,5 x 2,5 cm dengan quiet zone yang cukup.
- Wajib diuji pada kamera bawaan Android dan iOS, serta pada hasil cetak dan layar lockscreen.

## 10. Privasi, Keamanan & Kepatuhan

Data kesehatan termasuk **data pribadi yang bersifat spesifik** menurut UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022). Karena itu:

- **Persetujuan eksplisit** saat register untuk pemrosesan data kesehatan, dengan penjelasan jelas data apa yang dibagikan lewat QR.
- **Minimisasi data:** hanya field yang dibutuhkan untuk keadaan darurat. Tidak ada field wajib selain golongan darah, nama, dan satu kontak.
- **Kontrol pengguna:** visibilitas per field, ekspor data, hapus akun, dan cabut QR (mode online).
- **Transparansi:** peringatan jelas bahwa siapa pun yang memegang QR mode offline dapat membaca isinya.
- **Keamanan teknis:**
  - Password di-hash dengan algoritma modern (argon2 atau bcrypt)
  - HTTPS wajib, HSTS aktif
  - Enkripsi data medis saat disimpan
  - Token kartu acak minimal 128-bit
  - Rate limiting pada login dan endpoint kartu publik
  - Proteksi XSS/CSRF, sanitasi seluruh input
  - Halaman kartu publik `noindex` dan tanpa pelacak pihak ketiga
- **Disclaimer medis:** Genting hanya menampilkan informasi yang diisi sendiri oleh pemilik, bukan saran atau diagnosis medis, dan akurasinya menjadi tanggung jawab pemilik.
- Dokumen wajib: Kebijakan Privasi dan Syarat Layanan sebelum rilis publik.

## 11. Kebutuhan Non-Fungsional

- **Performa:** halaman kartu publik < 100 KB, TTI < 2 detik di 3G cepat.
- **Ketersediaan:** target uptime 99,5% (halaman kartu adalah jalur kritis).
- **Aksesibilitas:** WCAG 2.1 AA, kontras tinggi, label form, navigasi keyboard, dukungan screen reader.
- **Responsif:** mobile-first (320px ke atas), diuji di Chrome, Safari, Firefox terbaru.
- **Internasionalisasi:** teks dipisah dari kode (i18n), default Bahasa Indonesia, tersedia Inggris.
- **PWA:** manifest, service worker, ikon, mode offline untuk halaman kartu milik sendiri.
- **Skalabilitas:** arsitektur stateless agar mudah diskalakan.

## 12. Arsitektur & Tech Stack

### Frontend (sesuai keputusan)

- **React** (rekomendasi: Vite + React + TypeScript)
- **Tailwind CSS** untuk seluruh styling
- **React Router** untuk routing dan protected routes
- **React Hook Form + Zod** untuk form dan validasi
- **Library QR sisi klien** (misalnya `qrcode` atau `qrcode.react`)
- **vite-plugin-pwa** untuk service worker dan manifest
- **react-i18next** untuk dua bahasa
- **Stylesheet cetak** (`@media print`) atau komponen khusus untuk layout kartu nama

### Backend (belum diputuskan, lihat Open Questions)

Kebutuhan minimal: autentikasi, penyimpanan database relasional, endpoint baca kartu publik berbasis token, rate limiting. Opsi: BaaS (Supabase/Firebase) untuk kecepatan, atau API sendiri (Node.js + PostgreSQL) untuk kontrol penuh.

### Struktur Rute

- `/` : Landing page
- `/login`, `/register`, `/forgot-password`, `/reset-password`
- `/profile` : Dashboard pemilik (protected)
- `/profile/qr` : Generator dan cetak QR (protected)
- `/c/:token` : Kartu ICE publik
- `/privacy`, `/terms` : Halaman legal

### Struktur Folder yang Disarankan

```
src/
  components/   (ui, card, qr, forms)
  pages/        (Landing, Login, Register, Profile, PublicCard)
  hooks/
  lib/          (api, validators, qr-payload)
  locales/      (id.json, en.json)
  routes/       (ProtectedRoute)
  styles/
```

## 13. Arah UI/UX (Tailwind)

### Sumber Desain

Seluruh tampilan Genting mengikuti [Death by Scroll](https://deathbyscroll.com/): situs studio animasi scroll dengan latar gelap bernuansa ritual, cerita visual yang bergerak mengikuti scroll, dan navigasi tiga tautan (The Offering, Death Scrolls, Summon us). Yang disalin adalah struktur layout, sistem token, dan pola interaksi, lalu semuanya dikonversi ke Tailwind CSS. Nilai warna, font, dan ukuran **tidak ditulis manual di PRD ini**; nilainya diambil dari hasil scrape.

### Alur Wajib: Scrape Dulu, Baru Konversi

1. **Capture.** Buka situs dengan browser headless (Playwright atau sejenisnya) pada lebar 375, 768, dan 1440 px. Simpan DOM hasil render, semua file CSS dan JS, daftar font, daftar aset (gambar, SVG, video), log jaringan, dan screenshot per section.
2. **Ekstrak token.** Catat CSS custom property di `:root`, palet warna, keluarga dan skala font (ukuran, berat, line-height), spasi, radius, bayangan, breakpoint, serta durasi dan easing animasi. Simpan sebagai `design/scrape/tokens.json`.
3. **Ekstrak struktur.** Catat hierarki elemen tiap section, pola flex/grid, lebar container, dan perilaku scroll (apa yang bergerak, pemicunya, dan library animasi yang terdeteksi di bundle JS).
4. **Review hasil scrape** sebelum menulis kode UI. Ringkasannya disimpan di `design/scrape/README.md`.
5. **Konversi ke Tailwind.**
   - Token masuk ke `theme.extend` di `tailwind.config` (colors, fontFamily, fontSize, spacing, borderRadius, screens, transitionTimingFunction, keyframes).
   - Layout ditulis sebagai kelas utilitas Tailwind; nilai arbitrer `[...]` hanya dipakai jika tidak ada padanan token.
   - Animasi scroll yang tidak bisa diungkapkan lewat utilitas dipisah ke modul `src/animations/`, bukan CSS inline.
6. **Verifikasi.** Bandingkan screenshot hasil build dengan screenshot sumber pada tiga lebar layar; selisih visual per section harus kecil dan dicatat.

### Pemetaan ke Halaman Genting

- **Landing (`/`):** alur edukasi dibuat sebagai cerita scroll per adegan, seperti hero situs sumber, dengan satu pesan per adegan (misalnya HP terkunci, alergi tidak diketahui, scan QR). CTA penutup “Buat Kartu Genting” menggantikan “Summon us”.
- **Navigasi:** tiga tautan ala situs sumber diganti sesuai Genting (misalnya Cara Kerja, Contoh Kartu, Masuk).
- **Pengaturan aksesibilitas:** modal Accessibility options milik situs sumber (matikan semua animasi, matikan animasi scroll) dipertahankan, ditambah dukungan `prefers-reduced-motion`.
- **Login, Register, Profile, Kartu Publik:** tidak punya padanan di situs sumber. Halaman ini memakai token dan komponen yang sama dengan layout sederhana.

### Penyesuaian dan Batasan

- Animasi scroll hanya di landing page. Halaman kartu publik memakai token yang sama tetapi tanpa animasi dan tanpa aset berat, agar target < 100 KB dan keterbacaan saat darurat tetap terpenuhi (bagian 7.4 dan 11).
- Setelah scrape, semua pasangan warna teks dan latar dicek ke WCAG AA. Pasangan yang gagal disesuaikan, terutama di halaman kartu publik (golongan darah dan alergi harus terbaca jelas).
- Teks, ilustrasi, animasi, logo, dan font berlisensi milik Death by Scroll tidak dipakai langsung. Aset visual dibuat ulang untuk tema Genting, kecuali ada izin tertulis dari pemilik situs.
- Target performa landing (LCP < 2,5 detik) tetap berlaku; aset animasi dioptimalkan (SVG/WebP, lazy load).

### Design Token

Diisi dari `tokens.json` hasil scrape:

- Warna → `theme.extend.colors`
- Tipografi → `fontFamily`, `fontSize`
- Spasi dan radius → `spacing`, `borderRadius`
- Breakpoint → `screens`
- Durasi dan easing animasi → `transitionDuration`, `transitionTimingFunction`, `keyframes`
- Tetap berlaku: target sentuh minimal 44x44 px, font halaman kartu publik minimal 18px

### Komponen Inti

Button (primary/secondary/danger), Input, TagInput (alergi), Select golongan darah (pill selector besar), Card section, Toggle visibilitas, Toast, Modal konfirmasi, ICECard (komponen kartu yang dipakai di landing, profile, dan cetak), QRPanel, PhoneButton.

### Prinsip UX

1. **Halaman kartu publik adalah prioritas utama:** satu kolom, tanpa distraksi, informasi terpenting paling atas.
2. **Onboarding bertahap:** setelah register, wizard 3 langkah (data dasar, medis, kontak) dengan progress bar.
3. **Progress kelengkapan profil** (misalnya "Kartu 70% lengkap") untuk mendorong pengisian.
4. **Konfirmasi untuk aksi destruktif** (hapus akun, regenerate QR).
5. **Bahasa sederhana**, hindari istilah medis rumit pada label form.
6. **Mobile-first**, desktop menyesuaikan.

## 14. Edge Cases & Risiko

- **QR offline berisi data usang:** tampilkan peringatan "perlu cetak ulang" setelah data berubah, dan cantumkan tanggal pembuatan kecil di kartu cetak.
- **Payload terlalu panjang:** penghitung karakter, pemangkasan berprioritas, peringatan ke pengguna.
- **Kartu hilang atau dicuri:** mode online memungkinkan cabut token. Mode offline tidak bisa dicabut, jadi pengguna diberi tahu risikonya di awal dan disarankan menyembunyikan field sensitif.
- **Penyalahgunaan data oleh pihak yang menemukan kartu:** minimisasi field, kontrol visibilitas, edukasi.
- **Data salah atau tidak akurat:** disclaimer dan tanggal pembaruan.
- **Kamera tidak mengenali QR cetak kecil:** panduan ukuran minimum dan uji cetak.
- **Pengguna lupa memperbarui data:** pengingat berkala via email (v1.x).
- **Akun anak di bawah umur:** perlu kebijakan persetujuan orang tua (pasca-MVP).
- **Risiko hukum:** konsultasi singkat terkait UU PDP sebelum rilis publik.

## 15. Rencana Milestone (estimasi)

1. **Minggu 1: Fondasi.** Setup proyek, design token Tailwind, komponen UI dasar, routing.
2. **Minggu 2: Landing & Auth.** Landing page lengkap, register/login/lupa password, protected route.
3. **Minggu 3: Profile.** Semua section profile, validasi, penyimpanan data, visibilitas.
4. **Minggu 4: QR & Kartu.** Generator payload, QR offline/online, halaman kartu publik, download dan cetak.
5. **Minggu 5: PWA, i18n, polish.** Service worker, dua bahasa, aksesibilitas, optimasi performa.
6. **Minggu 6: QA & rilis.** Uji scan di berbagai perangkat dan cetak, uji keamanan, dokumen legal, deploy.

## 16. Kriteria Penerimaan MVP

- [ ] User bisa register, login, logout, dan reset password.
- [ ] Rute profile tidak bisa diakses tanpa login.
- [ ] User bisa mengisi seluruh field profile dan menyimpannya.
- [ ] Golongan darah dan minimal 1 kontak darurat wajib diisi sebelum QR bisa dibuat.
- [ ] Pengaturan visibilitas berpengaruh nyata pada isi kartu dan payload QR.
- [ ] QR mode offline terbaca oleh kamera bawaan Android dan iOS dalam mode pesawat dan menampilkan data yang benar.
- [ ] QR mode online membuka halaman kartu yang benar dan token bisa dicabut.
- [ ] Kartu bisa diunduh sebagai PNG dan dicetak ukuran kartu nama dengan hasil QR terbaca.
- [ ] Halaman kartu publik tidak butuh login, ringan, dan `noindex`.
- [ ] Tombol telepon pada kartu membuka dialer dengan nomor yang benar.
- [ ] Landing page memuat edukasi, preview kartu, dan CTA yang berfungsi.
- [ ] Lighthouse Accessibility >= 90 di landing dan kartu publik.
- [ ] Hapus akun menghapus seluruh data terkait.

## 17. Keputusan (jawaban Open Questions)

1. **Backend:** Supabase.
2. **Mode QR default:** hybrid (teks + URL).
3. **Domain dan URL kartu:** pendek.
4. **Model bisnis:** gratis penuh.
5. **Verifikasi email:** tidak wajib.
6. **Target pasar awal:** bahasa Inggris dan Indonesia sejak MVP.
7. **Konsultasi legal:** tidak dilakukan, karena proyek ini hanya tugas.
