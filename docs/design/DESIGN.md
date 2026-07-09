# Hintalu DESIGN — Design System & Page Layout Document

> **Document Type:** Design System + Wireframe/Layout Specification
> **Recommended Path:** `docs/design/design.md`
> **Product:** Hintalu Digital Platform (Landing Page & Simulation SPA)
> **Primary Audience:** UI/UX designer, frontend engineer
> **Related Documents:** `docs/product/PRD.md`, `docs/engineering/TRD.md`, `docs/engineering/sys.md`

---

## PART A — DESIGN SYSTEM

### A.1 Design Principle

**Satu bahasa visual dari Hero sampai Footer.** Masalah utama yang harus dihindari (dibahas di sesi diskusi sebelumnya): Hero 2D yang flat-fotografis tidak boleh terasa seperti situs berbeda dari Bridge 3D di bawahnya. Solusinya: seluruh aset visual — baik ilustrasi 2D di Hero maupun material 3D di Bridge/Produk — menggunakan palet warna, gradasi, dan gaya shading yang sama. Threshold antar-section harus terasa "makin masuk lebih dalam ke sistem yang sama", bukan pindah tema.

### A.2 Color Palette

| Token | Hex (indikatif) | Penggunaan |
|---|---|---|
| `--hintalu-primary` | `#1F4D3D` (hijau tua sirkular) | Brand utama, CTA aktif, aksen "solusi" |
| `--hintalu-primary-light` | `#4A8B6F` | Hover state, aksen sekunder |
| `--hintalu-conventional` | `#8A8478` (abu-cokelat gersang) | Sisi "konvensional" di Hero split-screen — sengaja desaturated |
| `--hintalu-accent-gold` | `#D4A94E` (kuning telur/egg yolk) | Highlight egg 3D, CTA hover, data poin penting |
| `--hintalu-bg-light` | `#FAF8F3` | Background utama, light mode |
| `--hintalu-bg-dark` | `#12201A` | Background section Bridge/3D immersive |
| `--hintalu-text-primary` | `#1A1A1A` | Body text |
| `--hintalu-text-muted` | `#6B6B6B` | Caption, disclaimer, tooltip text |
| `--hintalu-projected` | `#B0A48F` dashed | Khusus untuk data proyeksi/modeled (Roadmap Validasi, grafik Simulasi) — **wajib visual berbeda dari data measured** |

**Aturan claim-safety warna:** data "Modeled Estimate" atau "Projected" tidak boleh menggunakan warna solid penuh yang sama dengan elemen yang menyiratkan kepastian (`--hintalu-primary` solid). Gunakan varian dashed/muted/opacity lebih rendah — ini bukan preferensi estetik, tapi requirement langsung dari guardrail regulatory (PRD Section 11).

### A.3 Typography

| Elemen | Font (indikatif) | Ukuran | Berat |
|---|---|---|---|
| Headline Hero | Sans-serif geometris bold (mis. Clash Display / Satoshi Bold) | 56–96px (responsive clamp) | 700–800 |
| Sub-headline / Bridge Typography | Sama dengan Headline, ukuran diperkecil untuk kata yang di-shatter | 40–64px | 700 |
| Body copy | Sans-serif netral (mis. Inter / General Sans) | 16–18px | 400 |
| Caption/tooltip/disclaimer | Sama dengan body, italic atau warna muted | 12–13px | 400 |
| Angka besar (Simulasi output) | Monospace atau tabular-nums | 32–48px | 600 |

**Catatan teknis untuk letter-shatter:** setiap `<span>` huruf di Bridge Typography harus mempertahankan `font-variant-ligatures: none` dan `white-space: pre` agar spasi antar huruf tidak collapse saat di-split — masalah umum saat split text manual di React tanpa GSAP SplitText plugin.

### A.4 Spacing Scale

Gunakan skala 4px base (Tailwind default: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Section vertical padding minimal `py-24` (96px) di desktop, `py-12` (48px) di mobile, agar tiap section Home terasa punya "napas" dan tidak terburu-buru — penting mengingat Bridge 3D butuh ruang scroll yang cukup untuk timeline pinned.

### A.5 Glassmorphism Spec

```css
.glass-panel {
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 24px;
}
```
Dipakai untuk: Floating Pill Navbar, Modal CTA, Info Tooltip. **Batasan performa:** `backdrop-filter: blur()` mahal di Safari terutama saat elemen ini ikut ter-scroll bersamaan animasi lain — batasi jumlah elemen glass yang aktif bersamaan di viewport (idealnya maksimal 2: Navbar + 1 modal/tooltip).

### A.6 3D Material & Lighting Style

* **Duck model (`duck.glb`):** shading matte/soft, palet warna selaras `--hintalu-primary-light` dan aksen putih — hindari tekstur fotorealistik tajam yang kontras dengan flat design 2D di Hero.
* **Egg model (`egg.glb`):** subtle emissive glow warna `--hintalu-accent-gold` saat reveal di Bridge, konsisten dipakai lagi sebagai hero visual di halaman Produk (bukan render terpisah dengan gaya berbeda).
* **Lighting:** satu directional light + ambient light lembut, hindari multiple point lights yang mahal secara performa untuk scene yang persistent di seluruh sesi browsing.

### A.7 Motion & Animation Principles

* **Easing default:** `power2.inOut` (GSAP) untuk transisi kamera dan fade; `power1.out` untuk letter-shatter (kesan lebih ringan/particle-like).
* **Durasi transisi rute:** 0.6–0.8s fade, jangan lebih dari 1s agar tidak terasa lambat bagi persona Peternak/Buyer yang ingin cepat sampai ke informasi.
* **Idle animation (egg rotation):** amplitudo kecil, siklus penuh 8–12 detik, tidak boleh distraktif.
* **Prefers-reduced-motion:** semua animasi non-esensial (idle rotation, letter-shatter) di-skip menjadi crossfade sederhana jika media query ini aktif.

---

## PART B — PAGE LAYOUT / WIREFRAME SPECIFICATION

### B.1 Global — Floating Pill Navbar

```text
┌──────────────────────────────────────────────────────────┐
│  [Logo]   Home  Produk  Teknologi  Simulasi  Tentang Kami │
│                                          [ CTA Button ]    │
└──────────────────────────────────────────────────────────┘
```
* Posisi: fixed top, floating dengan margin dari edge (bukan full-width menempel).
* Style: `.glass-panel`, rounded-full.
* Mobile: nav items collapse ke hamburger/drawer, CTA button tetap visible.

### B.2 Home Page

```text
┌─────────────── SECTION 1: HERO ───────────────────────────┐
│  [Kiri: Telur Konvensional]  │  [Kanan: Telur Hintalu]     │
│  Headline besar di tengah, terbaca instan tanpa scroll     │
└──────────────────────────────────────────────────────────┘

┌─────────────── SECTION 2: BRIDGE 3D (pinned) ─────────────┐
│         🦆 ──────►     [Tipografi]     ◄────── 🦆          │
│              (huruf hancur seiring itik mendekat)           │
│                                                              │
│                    🥚 (reveal, interaktif)                   │
│         🦆 ◄──────                       ──────► 🦆         │
│              (tipografi baru muncul per huruf)               │
└──────────────────────────────────────────────────────────┘

┌────────── SECTION 3: KENAPA TELUR HINTALU ────────────────┐
│  [Egg close-up visual]   Poin 1: Nutrisi                   │
│                          Poin 2: Traceability               │
│                          [Tombol: Lihat Detail Produk →]    │
└──────────────────────────────────────────────────────────┘

┌────────── SECTION 4: CORE VALUE (Infinite Cards) ─────────┐
│  ◄── [Sensor] [Protein Loop] [Biomass] [CV Warning] ──►   │
│         (auto-scroll, pause on hover)                       │
└──────────────────────────────────────────────────────────┘

┌────────── SECTION 5: ROADMAP VALIDASI ────────────────────┐
│  Q3 2026 ┄┄┄► Q4 2026 ┄┄┄► Q1 2027                         │
│  [badge: Projected]  [badge: Projected]  [badge: Projected] │
│  (dashed line style, TIDAK solid seperti data real)         │
└──────────────────────────────────────────────────────────┘

┌────────── SECTION 6: CTA BRANCHING ────────────────────────┐
│         [Jelajahi Simulasi]  [Lihat Teknologi]  [CTA Utama] │
└──────────────────────────────────────────────────────────┘

┌────────── SECTION 7: FOOTER ───────────────────────────────┐
│  © 2026 Hintalu   |  Sosial media  |  Kontak                │
└──────────────────────────────────────────────────────────┘
```

### B.3 Produk Page (`/produk`)

```text
┌─────────────── HERO PRODUK ────────────────────────────────┐
│   [Background 3D: egg.glb sudut berbeda, idle rotation]     │
│   Nama Produk                                               │
│   Satu kalimat value proposition                             │
└──────────────────────────────────────────────────────────┘

┌─────────────── SPESIFIKASI ────────────────────────────────┐
│  [Icon] Targeting Omega-3 Enrichment                        │
│  [Icon] Traceability per batch                              │
│  [Icon] Controlled Circular Feed Environment                │
└──────────────────────────────────────────────────────────┘

┌────────── RENCANA DISTRIBUSI & TARGET MITRA AWAL ──────────┐
│  Narasi singkat: target awal (UMKM kuliner, reseller, dll)  │
│  Framing eksplisit: tahap riset/pre-pilot                    │
└──────────────────────────────────────────────────────────┘

┌────────── CTA DAFTAR MINAT ────────────────────────────────┐
│              [ Daftar Minat via WhatsApp ]                  │
└──────────────────────────────────────────────────────────┘
```

### B.4 Teknologi Page (`/teknologi`)

```text
┌─────────────── BENTO GRID (2x2 atau asimetris) ────────────┐
│  ┌────────────────┐  ┌────────────────┐                    │
│  │ Sensor & Barn  │  │ Circular       │                    │
│  │ Monitoring     │  │ Protein Loop   │                    │
│  └────────────────┘  └────────────────┘                    │
│  ┌────────────────┐  ┌────────────────┐                    │
│  │ Biomass Loop   │  │ CV & Early     │                    │
│  │                │  │ Warning        │                    │
│  └────────────────┘  └────────────────┘                    │
└──────────────────────────────────────────────────────────┘
```
Setiap card: ikon representatif + judul + 1-2 kalimat penjelasan + tidak melebih-lebihkan tingkat otomasi (bahasa "semi-automated" sesuai SOP jika relevan).

### B.5 Simulasi Page (`/simulasi`)

```text
┌─────────────── DASHBOARD LAYOUT (2 kolom) ─────────────────┐
│  KIRI: Slider Input          │  KANAN: Output               │
│  ─ Jumlah Itik               │  [Angka besar: Feed Cost/Egg] │
│  ─ Internal Feed Ratio  (ⓘ)  │  [Grafik: Konvensional vs     │
│  ─ Harga Pakan Komersial     │   Hintalu — bar chart]        │
│                                │  Label: "Modeled Estimate"   │
└──────────────────────────────────────────────────────────┘
```
`(ⓘ)` di samping slider "Internal Feed Ratio" adalah trigger `InfoTooltip` yang menjelaskan asumsi biaya (lihat sys.md Section 5 & TRD Section 5.2).

### B.6 Tentang Kami Page (`/tentang-kami`)

```text
┌─────────────── NARASI MISI ────────────────────────────────┐
│  Cerita singkat asal-usul & visi Hintalu                     │
└──────────────────────────────────────────────────────────┘

┌─────────────── FOUNDER CREDIBILITY ────────────────────────┐
│  [Foto]  Nama Founder                                        │
│          Latar belakang teknis (kapabilitas, bukan klaim     │
│          riset yang tidak terkait langsung)                  │
└──────────────────────────────────────────────────────────┘

┌─────────────── FOTO TIM ───────────────────────────────────┐
│  [Grid foto anggota tim]                                     │
└──────────────────────────────────────────────────────────┘

┌─────────────── STATUS COMPLIANCE ──────────────────────────┐
│  Badge: "Phase 0 — Research & Pre-Pilot"                     │
│  "Hintalu sedang membangun praktik higiene dan traceability  │
│   yang NKV-ready sejak tahap riset dan pilot awal."           │
└──────────────────────────────────────────────────────────┘
```

---

## PART C — RESPONSIVE NOTES

* Breakpoint utama: mobile (<640px), tablet (640–1024px), desktop (>1024px).
* Bridge 3D di mobile: pertimbangkan menyederhanakan jarak lintasan itik (viewport lebih sempit) agar collision-point tetap terjadi di tengah layar secara proporsional, bukan di luar frame.
* Bento Grid Teknologi: 2x2 di desktop, stack vertikal 1 kolom di mobile.
* Dashboard Simulasi: 2 kolom di desktop menjadi stack (slider di atas, output di bawah) di mobile.

---

**Version:** 1.0
**Document owner:** Abyan Hisyam Al'ammar (Lead Engineer)
