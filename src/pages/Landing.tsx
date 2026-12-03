import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { PhysicalIDCard } from '@/components/card/PhysicalIDCard'
import type { CardData } from '@/types'

const SAMPLE_CARD_DATA: Partial<CardData> = {
  user: { nama_lengkap: 'Rina Putri', bahasa: 'id' },
  medical: {
    user_id: 'demo',
    golongan_darah: 'O',
    rhesus: '+',
    catatan_penting: 'EpiPen ada di kantong ransel merah',
    updated_at: '2026-11-14T10:00:00Z',
  },
  allergies: [
    { id: '1', user_id: 'demo', tipe: 'drug', nama: 'Penisilin', reaksi: 'Sesak napas', keparahan: 'berat' },
    { id: '2', user_id: 'demo', tipe: 'food', nama: 'Udang', reaksi: 'Ruam kulit', keparahan: 'sedang' },
  ],
  conditions: [{ id: '1', user_id: 'demo', nama: 'Asma' }],
  contacts: [
    { id: '1', user_id: 'demo', nama: 'Ibu Rina', hubungan: 'Orang tua', telepon: 'Telepon 1-ketuk', prioritas: 1 },
    { id: '2', user_id: 'demo', nama: 'Ayah Rina', hubungan: 'Orang tua', telepon: 'Kontak cadangan', prioritas: 2 },
  ],
  visibility: {
    user_id: 'demo',
    tampilkan_tanggal_lahir: false,
    tampilkan_alergi_obat: true,
    tampilkan_alergi_makanan: true,
    tampilkan_kondisi: true,
    tampilkan_catatan: true,
    tampilkan_kontak_sekunder: true,
  },
}

const SAMPLE_QR_PAYLOAD =
  'GENTING KARTU DARURAT\nNama: Rina Putri\nGol: O+\nAlergi: Penisilin, Udang\nKondisi: Asma\nKontak: Ibu Rina\ngenting.aeteic.com/c/demo'

const DIAGRAM_SCAN_SPEC = JSON.stringify({
  layout: 'lanes',
  alt: 'Kamera ponsel memindai kode QR Genting lalu menampilkan golongan darah, alergi, dan kontak darurat tanpa internet.',
  iconBase: '/assets/icons/',
  input: {
    label: 'Kamera',
    icon: 'ui:camera',
    kindCompact: 'pill',
  },
  core: {
    label: 'QR Genting',
    icon: 'ui:qr-code',
  },
  lanes: [
    {
      label: 'Gol. darah',
      icon: 'ui:droplet',
      done: true,
      kindCompact: 'pill',
    },
    {
      label: 'Alergi',
      icon: 'ui:triangle-alert',
      done: true,
      kindCompact: 'pill',
    },
    {
      label: 'Kontak',
      icon: 'ui:phone',
      done: true,
      kindCompact: 'pill',
    },
  ],
})

const GIANT_TYPE_OPTS = JSON.stringify({
  image: '/assets/img/photo-f83329823.webp',
  travel: 60,
  focusY: 62,
})

export default function Landing() {
  const [cardTheme, setCardTheme] = useState<'dark' | 'light'>('dark')
  const [showPhoto, setShowPhoto] = useState(true)
  const [floatPaused, setFloatPaused] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    const ids = ['hero', 'aplikasi', 'fitur', 'momen', 'kartu', 'faq']
    const els = ids.map(id => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    if (!els.length) return

    const obs = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          const id = visible[0].target.id
          setActiveSection(id === 'hero' || id === 'momen' ? '' : id)
        }
      },
      { threshold: [0.25, 0.5], rootMargin: '-72px 0px -30% 0px' }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const page = (
    <>
      {/* 1. NAV (nav-centre) */}
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top" aria-label="Genting beranda">
            <span className="mark" data-mark="arc" aria-hidden="true" />
            Genting
          </a>

          <nav className="nav__links" aria-label="Utama">
            <div className="nav__item">
              <a
                className="nav__link"
                href="#fitur"
                aria-current={activeSection === 'fitur' ? 'location' : undefined}
              >
                Kartu &amp; QR{' '}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path
                    d="M3 4.5l3 3 3-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Kartu medis</p>
                    <a href="#kartu">
                      Cetak kartu fisik<span>Standar 85,6 × 54 mm siap cetak</span>
                    </a>
                    <a href="#aplikasi">
                      Profil medis<span>Golongan darah, alergi, dan kontak</span>
                    </a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Kode QR</p>
                    <a href="#fitur">
                      Kartu medis dan QR<span>Terbaca kamera tanpa sinyal internet</span>
                    </a>
                    <Link to="/c/demo-token">
                      Kartu publik<span>Pratinjau tampilan saat dipindai</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a
                className="nav__link"
                href="#aplikasi"
                aria-current={activeSection === 'aplikasi' ? 'location' : undefined}
              >
                Profil medis
              </a>
            </div>
            <div className="nav__item">
              <a
                className="nav__link"
                href="#kartu"
                aria-current={activeSection === 'kartu' ? 'location' : undefined}
              >
                Cetak kartu
              </a>
            </div>
            <div className="nav__item">
              <a
                className="nav__link"
                href="#faq"
                aria-current={activeSection === 'faq' ? 'location' : undefined}
              >
                Pertanyaan
              </a>
            </div>
          </nav>

          <div className="nav__actions">
            <Link className="nav__link" to="/login">
              Masuk
            </Link>
            <Link className="btn btn--primary" to="/register">
              Buat kartu Genting
            </Link>
          </div>

          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* 2. FLOATING CARD HERO (Split Editorial + Floating Hitam & Putih Physical Cards) */}
        <section className="hero hero--split bg-halo" id="hero" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero-split">
              <div className="span-5 hero-copy">
                <h1 id="hero-h">Kartu medis darurat untuk dompetmu</h1>
                <p className="hero__lead">
                  Cetak kartu 85,6 × 54 mm dan kode QR offline gratis. Golongan darah, alergi, dan
                  kontak keluarga terbaca tanpa sinyal.
                </p>
                <div className="btn-row">
                  <Link className="btn btn--primary" to="/register">
                    Buat kartu Genting
                  </Link>
                  <Link className="btn btn--secondary" to="/c/demo-token">
                    Lihat kartu publik
                  </Link>
                </div>
                <dl className="hero-facts">
                  <div>
                    <dt>Ukuran dompet</dt>
                    <dd>{'85,6 × 54\u00A0mm'}</dd>
                  </div>
                  <div>
                    <dt>Kode QR</dt>
                    <dd>Offline</dd>
                  </div>
                  <div>
                    <dt>Biaya</dt>
                    <dd>Gratis</dd>
                  </div>
                </dl>
              </div>

              <div
                className={`span-6 start-7 hero-visual gt-hero-float ${floatPaused ? 'is-paused' : ''}`}
              >
                <div className="gt-hero-card gt-hero-card--front">
                  <PhysicalIDCard
                    data={SAMPLE_CARD_DATA}
                    qrValue={SAMPLE_QR_PAYLOAD}
                    defaultSide="front"
                    interactiveFlip={false}
                    showControls={false}
                    theme="dark"
                    showPhoto={true}
                  />
                </div>
                <div className="gt-hero-card gt-hero-card--back">
                  <PhysicalIDCard
                    data={SAMPLE_CARD_DATA}
                    qrValue={SAMPLE_QR_PAYLOAD}
                    defaultSide="back"
                    interactiveFlip={false}
                    showControls={false}
                    theme="light"
                    showPhoto={false}
                  />
                </div>
                <button
                  type="button"
                  className="loop-pause"
                  aria-pressed={floatPaused}
                  aria-label={floatPaused ? 'Lanjutkan animasi kartu' : 'Jeda animasi kartu'}
                  onClick={() => setFloatPaused(p => !p)}
                >
                  {floatPaused ? (
                    <svg viewBox="0 0 14 14" aria-hidden="true">
                      <path d="M4 2.5 11.5 7 4 11.5z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 14 14" aria-hidden="true">
                      <rect x="3" y="2.5" width="2.8" height="9" rx="0.8" />
                      <rect x="8.2" y="2.5" width="2.8" height="9" rx="0.8" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. APP FRAME (#aplikasi — Real Genting Medical Profile Editor -> Live Card & QR Sync) */}
        <section className="section" id="aplikasi" aria-labelledby="aplikasi-h">
          <div className="wrap">
            <div className="grid">
              <h2 className="span-5" id="aplikasi-h">
                Satu profil medis untuk kartu dan QR
              </h2>
              <div className="span-6 start-7 stack-4">
                <p>
                  Isi data medis sekali di Genting. Setiap pembaruan langsung menyinkronkan kartu
                  dompet, lembar cetak A4, dan kode QR.
                </p>
                <p>
                  <Link className="link" to="/c/demo-token">
                    Coba kartu publik
                  </Link>
                </p>
              </div>
            </div>

            <div
              className="ui app fill"
              role="img"
              aria-label="Editor profil medis Genting di kiri yang otomatis menyinkronkan kartu dompet fisik dan kode QR offline di kanan"
            >
              {/* Left Pane: Real Medical Profile Form */}
              <div className="gt-ws-pane gt-ws-pane--editor">
                <div className="gt-ws-bar">
                  <span className="gt-ws-bar__title">Editor Profil Medis</span>
                  <span className="gt-ws-bar__badge">Tersinkron</span>
                </div>
                <div className="gt-ws-body">
                  <div className="gt-ws-field">
                    <span className="gt-ws-lbl">Nama lengkap</span>
                    <div className="gt-ws-input">
                      <span>Rina Putri</span>
                    </div>
                  </div>
                  <div className="gt-ws-field">
                    <span className="gt-ws-lbl">Golongan darah &amp; rhesus</span>
                    <div className="gt-ws-seg">
                      <span className="gt-ws-seg__cell">A</span>
                      <span className="gt-ws-seg__cell">B</span>
                      <span className="gt-ws-seg__cell">AB</span>
                      <span className="gt-ws-seg__cell is-on">O+</span>
                      <span className="gt-ws-seg__cell">O-</span>
                    </div>
                  </div>
                  <div className="gt-ws-field">
                    <span className="gt-ws-lbl">Alergi obat &amp; makanan</span>
                    <div className="gt-ws-input">
                      <span>Penisilin (berat) · Udang (sedang)</span>
                    </div>
                  </div>
                  <div className="gt-ws-field">
                    <span className="gt-ws-lbl">Kondisi &amp; catatan medis</span>
                    <div className="gt-ws-input">
                      <span>Asma · EpiPen di ransel merah</span>
                    </div>
                  </div>
                  <div className="gt-ws-field">
                    <span className="gt-ws-lbl">Kontak darurat utama</span>
                    <div className="gt-ws-input">
                      <span>Ibu Rina (Orang tua)</span>
                      <span style={{ color: '#b81a0e', fontSize: '12px', fontWeight: 600 }}>1-ketuk</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Pane: Live Synchronized Card & QR Output */}
              <div className="gt-ws-pane gt-ws-pane--preview">
                <div className="gt-ws-bar">
                  <span className="gt-ws-bar__title">Keluaran Kartu &amp; QR</span>
                  <span style={{ color: '#4f4e57', fontSize: '12px', fontWeight: 500 }}>
                    Otomatis diperbarui
                  </span>
                </div>
                <div className="gt-ws-body">
                  <div className="gt-ws-mini-card">
                    <div className="gt-ws-mini-card__top">
                      <strong style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <rect width="16" height="16" rx="4" fill="#d61f11" />
                          <path d="M7 3.5h2V7h3.5v2H9v3.5H7V9H3.5V7H7V3.5z" fill="#ffffff" />
                        </svg>
                        Genting · Kartu Dompet
                      </strong>
                      <span style={{ color: '#a8a8b3', fontFamily: 'var(--font-mono)' }}>85,6×54 mm</span>
                    </div>
                    <div className="gt-ws-mini-card__main">
                      <div>
                        <span style={{ color: '#a8a8b3', fontSize: '11px', display: 'block' }}>
                          Pemilik kartu
                        </span>
                        <strong style={{ fontSize: '18px', fontWeight: 600, letterSpacing: '-0.02em' }}>
                          Rina Putri
                        </strong>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ color: '#a8a8b3', fontSize: '10px', fontFamily: 'var(--font-mono)', display: 'block' }}>
                          GOL. DARAH
                        </span>
                        <strong style={{ color: '#ff7a6b', fontSize: '22px', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
                          O+
                        </strong>
                      </div>
                    </div>
                    <div className="gt-ws-mini-card__meta">
                      <span>
                        <span style={{ color: '#ff8478' }}>Alergi:</span> Penisilin, Udang
                      </span>
                      <span>
                        <span style={{ color: '#a8a8b3' }}>Kontak:</span> Ibu Rina
                      </span>
                    </div>
                  </div>

                  <div className="gt-ws-qr-box">
                    <div className="gt-ws-qr-frame">
                      <QRCodeSVG
                        value={SAMPLE_QR_PAYLOAD}
                        size={86}
                        level="M"
                        includeMargin={false}
                        fgColor="#111113"
                        bgColor="#ffffff"
                      />
                    </div>
                    <div className="gt-ws-qr-info">
                      <strong>Kode QR Offline Aktif</strong>
                      <span>Terbaca kamera bawaan tanpa sinyal internet.</span>
                      <span>Siap dicetak pada kertas A4 atau stiker helm.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURES 2x2 (#fitur, .g2 — Crimson-red grounds & fluted-glass) */}
        <section className="section g2" id="fitur" aria-labelledby="fitur-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="fitur-h">
                  Kartu medis dan QR cepat dibaca.{' '}
                  <span className="muted">Ponsel terkunci bukan masalah.</span>
                </h2>
              </div>

              <div className="grid">
                {/* Card 1: Pulsing diagram card on red ground */}
                <article className="card card--row card--open span-6 m-nolift">
                  <h3>Kode QR offline terbaca tanpa sinyal</h3>
                  <p>
                    Mode offline menyimpan golongan darah, alergi, dan kontak keluarga langsung di
                    pola QR.
                  </p>
                  <div className="panel">
                    <div className="dg" data-diagram={DIAGRAM_SCAN_SPEC} />
                  </div>
                </article>

                {/* Card 2: Visibility toggles fragment on red fluted-glass */}
                <article className="card card--row card--open span-6 m-nolift">
                  <h3>Pengaturan data pada kartu publik</h3>
                  <p>
                    Pilih sendiri bagian profil medis yang terbuka saat kode QR kamu dipindai orang
                    lain.
                  </p>
                  <div
                    className="panel"
                    data-fx="fluted-glass"
                    data-fx-seed="11"
                    data-fx-params='{"speed":0}'
                  >
                    <div className="stage">
                      <div
                        className="at-right to-edge"
                        style={{ '--ax': '24px', '--ay': '20px' } as React.CSSProperties}
                      >
                        <div className="ui ui-panel ui-toggles" data-ui="toggles">
                          <div className="ui-head">
                            <div className="ui-title">Tampil di kartu publik</div>
                            <span className="ui-spacer" />
                            <div className="ui-meta" data-tg-count="">
                              2 dari 3 aktif
                            </div>
                          </div>
                          <ul className="ui-toggles__list">
                            <li className="ui-tg">
                              <span className="ui-tg__text">
                                <span className="ui-tg__label">Alergi obat</span>
                                <span className="ui-tg__sub">Penisilin, reaksi berat</span>
                              </span>
                              <button
                                className="ui-switch is-on"
                                type="button"
                                role="switch"
                                aria-checked="true"
                                aria-label="Tampilkan alergi obat"
                              >
                                <i />
                              </button>
                            </li>
                            <li className="ui-tg">
                              <span className="ui-tg__text">
                                <span className="ui-tg__label">Tanggal lahir</span>
                                <span className="ui-tg__sub">Disembunyikan dari kartu</span>
                              </span>
                              <button
                                className="ui-switch"
                                type="button"
                                role="switch"
                                aria-checked="false"
                                aria-label="Tampilkan tanggal lahir"
                              >
                                <i />
                              </button>
                            </li>
                            <li className="ui-tg">
                              <span className="ui-tg__text">
                                <span className="ui-tg__label">Kondisi medis</span>
                                <span className="ui-tg__sub">Asma dan catatan inhaler</span>
                              </span>
                              <button
                                className="ui-switch is-on"
                                type="button"
                                role="switch"
                                aria-checked="true"
                                aria-label="Tampilkan kondisi medis"
                              >
                                <i />
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            {/* Second row of 2x2 (second screen of .g2) */}
            <div className="grid">
              {/* Card 3: Checklist fragment on red fluted-glass */}
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Lembar cetak kartu A4 siap potong</h3>
                <p>
                  Genting menyusun sisi depan dan belakang pada ukuran standar dompet 85,6 × 54 mm.
                </p>
                <div
                  className="panel"
                  data-fx="fluted-glass"
                  data-fx-seed="24"
                  data-fx-params='{"speed":0}'
                >
                  <div className="stage">
                    <div
                      className="at-rise fit"
                      style={
                        {
                          '--fit-max': '380px',
                          '--ax': 'max(24px, 50% - 190px)',
                          '--ay': '72px',
                          '--ay-sm': '12px',
                        } as React.CSSProperties
                      }
                      data-ui-loop=""
                    >
                      <div className="ui ui-panel ui-checks" data-ui="checklist">
                        <div className="ui-checks__head">
                          <div className="ui-title">Persiapan kartu Genting</div>
                          <span className="ui-spacer" />
                          <div className="ui-meta" data-checks-count="">
                            3 dari 4
                          </div>
                        </div>
                        <div className="ui-checks__bar">
                          <i data-checks-bar="" style={{ '--k': '0.75' } as React.CSSProperties} />
                        </div>
                        <ul className="ui-checks__list">
                          <li className="ui-check is-done">
                            <span className="ui-check__box">
                              <svg viewBox="0 0 16 16">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-check__label">Isi golongan darah dan alergi</span>
                          </li>
                          <li className="ui-check is-done">
                            <span className="ui-check__box">
                              <svg viewBox="0 0 16 16">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-check__label">Tambahkan kontak darurat utama</span>
                          </li>
                          <li className="ui-check is-done">
                            <span className="ui-check__box">
                              <svg viewBox="0 0 16 16">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-check__label">Pilih mode QR hybrid offline</span>
                          </li>
                          <li className="ui-check">
                            <span className="ui-check__box">
                              <svg viewBox="0 0 16 16">
                                <path d="m4.5 8.2 2.3 2.3 4.7-5" />
                              </svg>
                            </span>
                            <span className="ui-check__label">Cetak lembar A4 dan laminasi</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Card 4: Notify fragment on red fluted-glass */}
              <article className="card card--row card--open span-6 m-nolift">
                <h3>Kontak darurat satu ketuk di kartu</h3>
                <p>
                  Penolong langsung menekan tombol telepon atau WhatsApp pada layar kartu publik.
                </p>
                <div
                  className="panel"
                  data-fx="fluted-glass"
                  data-fx-seed="37"
                  data-fx-params='{"speed":0}'
                >
                  <div className="stage">
                    <div
                      className="at-rise fit"
                      style={
                        {
                          '--fit-max': '400px',
                          '--ax': 'max(24px, 50% - 200px)',
                          '--ay': '72px',
                          '--ay-sm': '10px',
                        } as React.CSSProperties
                      }
                    >
                      <div className="ui ui-notify" data-ui="notify">
                        <ul className="ui-notify__list" data-notify-list="">
                          <li className="ui-note">
                            <span className="ui-avatar ui-note__av" data-tone="1">
                              IR
                            </span>
                            <span className="ui-note__text">
                              <span className="ui-note__title">
                                Ibu Rina · Utama<time>1-ketuk</time>
                              </span>
                              <span className="ui-note__body">Orang tua · 1-ketuk</span>
                            </span>
                            <span className="ui-btn ui-btn--sm ui-note__btn">Telepon</span>
                          </li>
                          <li className="ui-note">
                            <span className="ui-avatar ui-note__av" data-tone="2">
                              AR
                            </span>
                            <span className="ui-note__text">
                              <span className="ui-note__title">
                                Ayah Rina · Cadangan<time>Prioritas 2</time>
                              </span>
                              <span className="ui-note__body">Orang tua · Siap dihubungi</span>
                            </span>
                          </li>
                          <li className="ui-note">
                            <span className="ui-agent ui-note__av" aria-hidden="true" />
                            <span className="ui-note__text">
                              <span className="ui-note__title">
                                Layanan darurat 112<time>24 jam</time>
                              </span>
                              <span className="ui-note__body">Bebas pulsa seluruh Indonesia</span>
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 5. DEALT MOMENT (#momen — giant-type-pass) */}
        <section
          className="section"
          id="momen"
          data-moment="giant-type-pass"
          data-moment-opts={GIANT_TYPE_OPTS}
          aria-labelledby="momen-h"
        >
          <div className="wrap">
            <h2 id="momen-h" className="mo-gt__type">
              Kartu QR
              <br />
              offline
            </h2>
            <div className="mo-gt__row">
              <p>
                Saat kecelakaan terjadi di jalan dan layar ponsel terkunci, satu kartu di dompet
                memberi penolong informasi golongan darah, alergi obat, dan kontak keluarga.
              </p>
              <Link className="link" to="/c/demo-token">
                Buka contoh kartu
              </Link>
            </div>
            <ul className="rows gt-momen-rows">
              <li>
                <span className="rows__name">Pembacaan QR</span>
                <span className="rows__value">Tanpa sinyal</span>
              </li>
              <li>
                <span className="rows__name">Data medis inti</span>
                <span className="rows__value">Darah, alergi, kontak</span>
              </li>
              <li>
                <span className="rows__name">Ukuran kartu</span>
                <span className="rows__value">85,6 × 54 mm</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 6. PHYSICAL CARD STUDIO (#kartu — Clean White ground, Hitam & Putih Card Switcher) */}
        <section className="section" id="kartu" aria-labelledby="kartu-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 split-col">
                <h2 id="kartu-h">Cetak kartu medis dari browser</h2>
                <p className="t-lead">
                  Pilih warna kartu hitam atau putih, atur pas foto 3:4, lalu cetak di kertas A4
                  dengan garis potong.
                </p>
                <ul className="rows">
                  <li>
                    <span className="rows__name">Ukuran fisik</span>
                    <span className="rows__value">85,6 × 54 mm</span>
                  </li>
                  <li>
                    <span className="rows__name">Pilihan warna</span>
                    <span className="rows__value">Hitam &amp; Putih</span>
                  </li>
                  <li>
                    <span className="rows__name">Biaya cetak</span>
                    <span className="rows__value">Gratis</span>
                  </li>
                </ul>

                <div className="gt-card-controls">
                  <div className="tabs gt-pill-tabs" role="tablist" aria-label="Pilih warna kartu medis">
                    <button
                      type="button"
                      role="tab"
                      className="tab"
                      aria-selected={cardTheme === 'dark'}
                      onClick={() => setCardTheme('dark')}
                    >
                      Pilih hitam
                    </button>
                    <button
                      type="button"
                      role="tab"
                      className="tab"
                      aria-selected={cardTheme === 'light'}
                      onClick={() => setCardTheme('light')}
                    >
                      Pilih putih
                    </button>
                  </div>

                  <div className="tabs gt-pill-tabs">
                    <button
                      type="button"
                      className="tab"
                      aria-pressed={showPhoto}
                      onClick={() => setShowPhoto(p => !p)}
                    >
                      {showPhoto ? 'Tutup foto' : 'Pasang foto'}
                    </button>
                  </div>
                </div>

                <p>
                  <Link className="link" to="/profile/qr">
                    Buka cetak A4
                  </Link>
                </p>
              </div>

              <div className="frame ui gt-card-stage span-6 start-7">
                <PhysicalIDCard
                  data={SAMPLE_CARD_DATA}
                  qrValue={SAMPLE_QR_PAYLOAD}
                  interactiveFlip={false}
                  showControls={true}
                  theme={cardTheme}
                  showPhoto={showPhoto}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ (#faq — aligned on shared start-7 split line) */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 split-col">
                <h2 id="faq-h">Pertanyaan kartu medis Genting</h2>
                <div
                  className="ui gt-faq-panel"
                  role="img"
                  aria-label="Ringkasan kesiapan kartu medis Genting: QR offline, kendali privasi, dan cetak A4 gratis"
                >
                  <div className="gt-faq-item">
                    <span className="gt-faq-ic">
                      <img src="/assets/icons/ui-qr-code.svg" alt="" width={18} height={18} loading="lazy" />
                    </span>
                    <div>
                      <strong>QR offline</strong>
                      <span>Terbaca kamera tanpa sinyal</span>
                    </div>
                  </div>
                  <div className="gt-faq-item">
                    <span className="gt-faq-ic">
                      <img src="/assets/icons/ui-shield.svg" alt="" width={18} height={18} loading="lazy" />
                    </span>
                    <div>
                      <strong>Kendali privasi</strong>
                      <span>Pilih data yang boleh tampil</span>
                    </div>
                  </div>
                  <div className="gt-faq-item">
                    <span className="gt-faq-ic">
                      <img src="/assets/icons/ui-heart-pulse.svg" alt="" width={18} height={18} loading="lazy" />
                    </span>
                    <div>
                      <strong>Gratis dicetak</strong>
                      <span>Ukuran dompet 85,6 × 54 mm</span>
                    </div>
                  </div>
                </div>
                <p className="split-col__end">
                  <Link className="link" to="/c/demo-token">
                    Buka pratinjau kartu publik
                  </Link>
                </p>
              </div>

              <div className="faq span-6 start-7">
                <div className="faq__item">
                  <h3>Apakah kartu Genting berbayar?</h3>
                  <p>Tidak. Profil medis, kode QR, dan cetak A4 gratis tanpa langganan.</p>
                </div>
                <div className="faq__item">
                  <h3>Apakah kode QR terbaca tanpa internet?</h3>
                  <p>Ya. Mode offline menyimpan data medis langsung di pola QR.</p>
                </div>
                <div className="faq__item">
                  <h3>Apakah kartu QR butuh aplikasi khusus?</h3>
                  <p>Tidak. Kamera bawaan Android dan iPhone langsung membaca isinya.</p>
                </div>
                <div className="faq__item">
                  <h3>Bagaimana jika data medis kartu berubah?</h3>
                  <p>Ubah di halaman profil untuk kartu online, lalu cetak ulang lembar A4.</p>
                </div>
                <div className="faq__item">
                  <h3>Apakah kartu Genting pengganti rekam medis?</h3>
                  <p>Bukan. Kartu ini ringkasan dari pemilik, bukan diagnosis resmi.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER.CLOSING (close-word + footer-columns) */}
      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">Siapkan kartu medis daruratmu</h2>
                <p className="t-lead">Gratis selamanya, selesai diisi dalam 3 menit.</p>
              </div>
              <Link className="btn btn--primary" to="/register">
                Buat kartu Genting
              </Link>
            </div>
            <p className="close__word" aria-hidden="true">
              Genting
            </p>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-4">
                <a className="nav__logo" href="#top" aria-label="Genting ke atas">
                  <span className="mark" data-mark="arc" aria-hidden="true" />
                  Genting
                </a>
                <p className="footer__lede">
                  Kartu identitas medis darurat dan kode QR offline untuk dompetmu.
                </p>
              </div>
              <div className="span-3 start-7 footer__col">
                <h3>Aplikasi</h3>
                <ul>
                  <li>
                    <a href="#aplikasi">Profil medis</a>
                  </li>
                  <li>
                    <a href="#fitur">Kartu &amp; QR</a>
                  </li>
                  <li>
                    <a href="#kartu">Cetak kartu</a>
                  </li>
                </ul>
              </div>
              <div className="span-3 footer__col">
                <h3>Bantuan</h3>
                <ul>
                  <li>
                    <Link to="/c/demo-token">Kartu publik</Link>
                  </li>
                  <li>
                    <Link to="/privacy">Kebijakan privasi</Link>
                  </li>
                  <li>
                    <Link to="/terms">Syarat layanan</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer__legal">
              <span>&copy; 2026 Genting</span>
              <details className="credits">
                <summary>Photographs: Kitabc12345, via Wikimedia Commons</summary>
                <p>
                  Dusk Street, Maidstone Road by Kitabc12345 (CC BY-SA 3.0), via Wikimedia Commons.{' '}
                  <a href="/credits.html">Detail kredit</a>
                </p>
              </details>
            </div>
          </div>
        </div>
      </footer>
    </>
  )

  return createPortal(page, document.body)
}
