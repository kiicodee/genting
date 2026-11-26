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

function ArrowIcon() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

export default function Landing() {
  const [cardTheme, setCardTheme] = useState<'dark' | 'light'>('dark')
  const [showPhoto, setShowPhoto] = useState(true)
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
      {/* 1. NAV (nav-centre, dealt) */}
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
              <ArrowIcon />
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
        {/* 2. HERO (triptych, dealt — Figma's hero for multi-output software) */}
        <section className="hero hero--triptych bg-halo" id="hero" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="span-3">
                <h1 id="hero-h">Kartu medis darurat untuk dompetmu</h1>
                <p className="hero__lead">
                  Cetak kartu 85,6 × 54 mm dan kode QR offline gratis. Golongan darah, alergi, dan
                  kontak keluarga terbaca tanpa sinyal.
                </p>
              </div>

              <div
                className="ly-collage span-6 start-4"
                role="img"
                aria-label="Keluaran Genting: kartu identitas medis dompet, kode QR offline, dan layar darurat ponsel"
              >
                {/* Set 1: all pieces <= 48% wide so stacked collage never breaks SR-6; bottom-right at 96%x96% */}
                <div className="ly-collage__set is-on">
                  <div
                    className="ly-piece gt-qr-card"
                    style={{ left: '48%', top: '44%', width: '48%', height: '52%' }}
                  >
                    <span className="gt-id__lbl">Kode QR offline</span>
                    <div className="gt-qr-card__box">
                      <QRCodeSVG
                        value={SAMPLE_QR_PAYLOAD}
                        size={112}
                        level="M"
                        includeMargin={false}
                        fgColor="#141311"
                        bgColor="#ffffff"
                      />
                    </div>
                    <span className="gt-qr-card__foot">Terbaca tanpa sinyal</span>
                  </div>

                  <div className="ly-piece gt-id" style={{ left: '2%', top: '4%', width: '48%' }}>
                    <div className="gt-id__top">
                      <span className="gt-id__brand">Genting</span>
                      <span className="gt-id__tag">ICE ID-1</span>
                    </div>
                    <div className="gt-id__body">
                      <div>
                        <span className="gt-id__lbl">Pemilik kartu</span>
                        <p className="gt-id__name">Rina Putri</p>
                      </div>
                      <span className="gt-id__blood">O+</span>
                    </div>
                    <div className="gt-id__meta">
                      <div>
                        <span className="gt-id__lbl">Alergi</span>
                        <span className="gt-id__val">Penisilin, Udang</span>
                      </div>
                      <div>
                        <span className="gt-id__lbl">Kontak</span>
                        <span className="gt-id__val">Ibu Rina</span>
                      </div>
                    </div>
                  </div>

                  <div className="ly-piece gt-edit" style={{ left: '53%', top: '4%', width: '45%' }}>
                    <span className="gt-edit__lbl">Profil medis · Darurat</span>
                    <div className="gt-edit__field">
                      <span>Golongan darah</span>
                      <span>
                        <em>O+</em>
                      </span>
                    </div>
                    <div className="gt-edit__row">
                      <span>Tampil publik</span>
                      <span className="gt-edit__tg" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Set 2: Paper card + Mobile Emergency Screen + Theme Swatch */}
                <div className="ly-collage__set" aria-hidden="true">
                  <div
                    className="ly-piece gt-id gt-id--light"
                    style={{ left: '2%', top: '5%', width: '48%' }}
                  >
                    <div className="gt-id__top">
                      <span className="gt-id__brand">Genting</span>
                      <span className="gt-id__tag">Kertas A4</span>
                    </div>
                    <div className="gt-id__body">
                      <div>
                        <span className="gt-id__lbl">Pemilik kartu</span>
                        <p className="gt-id__name">Rina Putri</p>
                      </div>
                      <span className="gt-id__blood">O+</span>
                    </div>
                    <div className="gt-id__meta">
                      <div>
                        <span className="gt-id__lbl">Kondisi</span>
                        <span className="gt-id__val">Asma</span>
                      </div>
                      <div>
                        <span className="gt-id__lbl">Catatan</span>
                        <span className="gt-id__val">EpiPen di tas</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="ly-piece gt-phone"
                    style={{ left: '55%', top: '28%', width: '41%', height: '68%' }}
                  >
                    <div className="gt-phone__in">
                      <div className="gt-phone__bar">Kartu Darurat Medis</div>
                      <div className="gt-phone__body">
                        <span className="gt-id__lbl">Rina Putri</span>
                        <span className="gt-phone__blood">O+</span>
                        <span className="gt-id__val">Alergi: Penisilin, Udang</span>
                        <span className="gt-id__lbl">Kondisi: Asma</span>
                      </div>
                      <div className="gt-phone__call">Telepon Ibu Rina</div>
                    </div>
                  </div>

                  <div className="ly-piece gt-swatch" style={{ left: '4%', top: '62%', width: '44%' }}>
                    <span>Tema cetak</span>
                    <div className="gt-swatch__dots">
                      <i className="on" style={{ background: '#141311' }} />
                      <i style={{ background: '#f8f7f4', boxShadow: 'inset 0 0 0 1px #ccc' }} />
                      <i style={{ background: '#c92616' }} />
                    </div>
                  </div>
                </div>

                {/* Set 3: Contacts + Print sheet */}
                <div className="ly-collage__set" aria-hidden="true">
                  <div className="ly-piece gt-edit" style={{ left: '2%', top: '5%', width: '48%' }}>
                    <span className="gt-edit__lbl">Kontak darurat</span>
                    <div className="gt-edit__field">
                      <span>Ibu Rina</span>
                      <span>
                        <em>Utama</em>
                      </span>
                    </div>
                    <div className="gt-edit__field">
                      <span>Ayah Rina</span>
                      <span>Prioritas 2</span>
                    </div>
                  </div>

                  <div
                    className="ly-piece gt-qr-card"
                    style={{ left: '48%', top: '44%', width: '48%', height: '52%' }}
                  >
                    <span className="gt-id__lbl">Lembar cetak A4</span>
                    <div className="gt-qr-card__box">
                      <QRCodeSVG
                        value={SAMPLE_QR_PAYLOAD}
                        size={100}
                        level="M"
                        includeMargin={false}
                        fgColor="#141311"
                        bgColor="#ffffff"
                      />
                    </div>
                    <span className="gt-qr-card__foot">85,6 × 54 mm</span>
                  </div>

                  <div className="ly-piece gt-swatch" style={{ left: '3%', top: '58%', width: '36%' }}>
                    <span>Mode QR</span>
                    <span className="gt-id__lbl">Hybrid aktif</span>
                  </div>
                </div>
              </div>

              <div className="span-3 start-10 hero__cta">
                <Link className="btn btn--primary" to="/register">
                  Buat kartu Genting
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. APP FRAME (#aplikasi — real Genting 2-pane workspace across .wrap) */}
        <section className="section" id="aplikasi" aria-labelledby="aplikasi-h">
          <div className="wrap">
            <div className="grid">
              <h2 className="span-5" id="aplikasi-h">
                Satu profil medis untuk kartu dan QR
              </h2>
              <div className="span-6 start-7 stack-4">
                <p>
                  Isi data medis sekali di Genting. Setiap pembaruan langsung memperbarui kartu
                  publik, lembar cetak A4, dan kode QR.
                </p>
                <p>
                  <Link className="link" to="/c/demo-token">
                    Lihat kartu publik
                  </Link>
                </p>
              </div>
            </div>

            <div
              className="ui app fill"
              role="img"
              aria-label="Dashboard profil medis Genting dengan daftar bagian profil di kiri dan kartu darurat di kanan"
              data-ui-pause-host=""
            >
              {/* Left pane: window fragment rewritten to Genting (6 clean rows, zero truncation) */}
              <div className="app__pane app__pane--list">
                <div
                  className="ui ui-panel ui-win"
                  data-ui="window"
                  data-open="Aktif"
                  data-work="Menyimpan"
                  data-done="Tersimpan"
                >
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ui-win__crumb">
                      Genting <i>/</i> <b>Profil medis</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-win__search" aria-hidden="true">
                      <span className="ui-win__ph">Cari bagian</span>
                      <span className="ui-kbd">/</span>
                    </span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">
                        Profil<em>6</em>
                      </span>
                      <span className="ui-win__nav">
                        Alergi<em>2</em>
                      </span>
                      <span className="ui-win__nav">
                        Kontak<em>2</em>
                      </span>
                      <span className="ui-win__nav">Cetak A4</span>
                      <span className="ui-win__label">Keluaran</span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>Dompet
                      </span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>Helm
                      </span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true">
                        <span>Bagian</span>
                        <span>Isi kartu</span>
                        <span>Status</span>
                        <span>Sisi</span>
                      </div>
                      <ul className="ui-win__rows">
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="1">
                            GD
                          </span>
                          <span className="ui-win__who">Golongan darah</span>
                          <span className="ui-win__sub">O positif (wajib)</span>
                          <span className="ui-win__st" data-st="">
                            Aktif
                          </span>
                          <span className="ui-win__age">Depan</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="2">
                            AO
                          </span>
                          <span className="ui-win__who">Alergi obat</span>
                          <span className="ui-win__sub">Penisilin · Berat</span>
                          <span className="ui-win__st" data-st="">
                            Aktif
                          </span>
                          <span className="ui-win__age">Depan</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="3">
                            AM
                          </span>
                          <span className="ui-win__who">Alergi makanan</span>
                          <span className="ui-win__sub">Udang · Ruam kulit</span>
                          <span className="ui-win__st" data-st="">
                            Aktif
                          </span>
                          <span className="ui-win__age">Depan</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="4">
                            KM
                          </span>
                          <span className="ui-win__who">Kondisi medis</span>
                          <span className="ui-win__sub">Asma · Inhaler</span>
                          <span className="ui-win__st is-done" data-st="">
                            Tersimpan
                          </span>
                          <span className="ui-win__age">Sisi 2</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="5">
                            KU
                          </span>
                          <span className="ui-win__who">Kontak utama</span>
                          <span className="ui-win__sub">Ibu Rina · 1-ketuk</span>
                          <span className="ui-win__st is-done" data-st="">
                            Tersimpan
                          </span>
                          <span className="ui-win__age">Depan</span>
                        </li>
                        <li className="ui-win__row" data-row="">
                          <span className="ui-avatar" data-tone="1">
                            QR
                          </span>
                          <span className="ui-win__who">Kode QR</span>
                          <span className="ui-win__sub">Hybrid · Siap pindai</span>
                          <span className="ui-win__st is-done" data-st="">
                            Tersimpan
                          </span>
                          <span className="ui-win__age">Siap</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right pane: live Genting emergency record preview (5 crisp rows, fits cleanly at 390px) */}
              <div className="app__pane app__pane--open">
                <div className="gt-app-card">
                  <div className="gt-app-card__head">
                    <div>
                      <strong>Kartu Darurat Medis</strong>
                      <div style={{ color: 'var(--u-muted)', fontSize: '12px' }}>
                        Pratinjau layar penolong · Tanpa login
                      </div>
                    </div>
                    <span className="ui-chip">Mode offline</span>
                  </div>

                  <div className="gt-app-card__grid">
                    <div>
                      <div style={{ color: 'var(--u-muted)', fontSize: '12px' }}>Nama pemilik</div>
                      <div style={{ fontSize: '22px', fontWeight: 500, letterSpacing: '-0.02em' }}>
                        Rina Putri
                      </div>
                      <div style={{ color: 'var(--u-muted)', marginTop: '4px' }}>
                        Diperbarui 14 November 2026
                      </div>
                    </div>
                    <div className="gt-app-card__blood">
                      <span>Golongan darah</span>
                      <strong>O+</strong>
                    </div>
                  </div>

                  <div className="gt-app-card__rows">
                    <div className="gt-app-card__row">
                      <span>Alergi obat</span>
                      <strong>Penisilin (sesak napas)</strong>
                    </div>
                    <div className="gt-app-card__row">
                      <span>Alergi makanan</span>
                      <strong>Udang (ruam kulit)</strong>
                    </div>
                    <div className="gt-app-card__row">
                      <span>Kondisi medis</span>
                      <strong>Asma · Inhaler di tas</strong>
                    </div>
                    <div className="gt-app-card__row">
                      <span>Catatan khusus</span>
                      <strong>EpiPen di ransel merah</strong>
                    </div>
                    <div className="gt-app-card__row">
                      <span>Kontak utama</span>
                      <strong>Ibu Rina (Orang tua)</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURES 2x2 (#fitur, .g2 — two screens of two cards each) */}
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
                {/* Card 1: Pulsing diagram card */}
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

                {/* Card 2: Visibility toggles fragment */}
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
              {/* Card 3: Checklist fragment (the one fragment loop on screen 2) */}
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

              {/* Card 4: Notify fragment (1-tap emergency calls) */}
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

        {/* 5. DEALT MOMENT (#momen — giant-type-pass, scroll statement with verified local photo) */}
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

        {/* 6. PHYSICAL CARD WORKBENCH (#kartu — split-text-left + dealt bg-band) */}
        <section className="section bg-band" id="kartu" aria-labelledby="kartu-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 split-col">
                <h2 id="kartu-h">Cetak kartu medis dari browser</h2>
                <p className="t-lead">
                  Pilih tema gelap atau kertas terang, atur pas foto, lalu cetak di kertas A4 dengan
                  garis potong.
                </p>
                <ul className="rows">
                  <li>
                    <span className="rows__name">Ukuran fisik</span>
                    <span className="rows__value">85,6 × 54 mm</span>
                  </li>
                  <li>
                    <span className="rows__name">Biaya pembuatan</span>
                    <span className="rows__value">Gratis</span>
                  </li>
                  <li>
                    <span className="rows__name">Akses kamera</span>
                    <span className="rows__value">Tanpa aplikasi</span>
                  </li>
                </ul>

                <div className="tabs" role="group" aria-label="Pengaturan pratinjau kartu">
                  <button
                    type="button"
                    className="tab"
                    aria-pressed={cardTheme === 'dark'}
                    aria-selected={cardTheme === 'dark'}
                    onClick={() => setCardTheme(t => (t === 'dark' ? 'light' : 'dark'))}
                  >
                    {cardTheme === 'dark' ? 'Ganti tema terang' : 'Ganti tema gelap'}
                  </button>
                  <button
                    type="button"
                    className="tab"
                    aria-pressed={showPhoto}
                    aria-selected={showPhoto}
                    onClick={() => setShowPhoto(p => !p)}
                  >
                    {showPhoto ? 'Sembunyikan foto' : 'Tampilkan foto'}
                  </button>
                </div>

                <p>
                  <Link className="link" to="/profile/qr">
                    Buka studio cetak A4
                  </Link>
                </p>
              </div>

              <div className="gt-card-stage span-6 start-7">
                <PhysicalIDCard
                  data={SAMPLE_CARD_DATA}
                  qrValue={SAMPLE_QR_PAYLOAD}
                  interactiveFlip={true}
                  showControls={true}
                  theme={cardTheme}
                  showPhoto={showPhoto}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ (#faq — aligned on shared start-7 split line + 5 open questions filling screen cleanly) */}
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

      {/* 8. FOOTER.CLOSING (close-word + footer-columns, dealt) */}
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
                <ArrowIcon />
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
