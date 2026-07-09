# Hintalu PRD — Product Requirements Document

> **Document Type:** Product Requirements Document
> **Product / Venture:** Hintalu Digital Platform (Landing Page & Simulation SPA)
> **Lead Engineer:** Abyan Hisyam Al'ammar
> **Research Origin:** Fakultas Ilmu Komputer, Universitas Amikom Yogyakarta
> **Recommended Path:** `docs/product/PRD.md`
> **Primary Audience:** Engineering team, UI/UX designers, investors/accelerator evaluators (fi.co), B2B pilot partners, and prospective buyers
> **Related Documents:** `Hintalu TRD.md`, `Hintalu Data Room & Metrics Dictionary.md`, `Hintalu Regulatory & Food Safety Roadmap.md`, `Hintalu Unit Economics & Financial Model.md`, `Hintalu Protocol.md`, `Hintalu Farm Operations SOP.md`

---

## 1. PRODUCT SUMMARY

Hintalu Digital Platform adalah *Single Page Application* (SPA) publik yang berfungsi sebagai etalase bisnis interaktif, purwarupa *farm-feed-market intelligence*, dan pintu masuk komersial untuk produk telur itik premium.

Produk ini dirancang bukan sekadar brosur, melainkan sistem pembuktian (validation OS teaser) yang menampilkan kemampuan Hintalu menekan **feed cost per egg** melalui *Controlled Circular Feed Environment*. Aplikasi ini mendemonstrasikan penguasaan rekayasa perangkat lunak melalui arsitektur *Persistent WebGL Canvas*, transisi mulus, dan simulasi prediktif *real-time* — sekaligus menjadi bagian dari materi pendukung aplikasi Hintalu ke program akselerator tahap ideation (fi.co).

**Catatan status proyek (penting untuk seluruh copywriting):** Hintalu saat ini berada pada **Phase 0 — Research & Pre-Pilot** menurut Regulatory & Food Safety Roadmap. Belum ada penjualan komersial, belum ada sertifikasi, dan belum ada data pilot terukur. Seluruh konten platform harus konsisten dengan status ini.

---

## 2. PRODUCT VISION

> Membangun antarmuka digital yang imersif dan digerakkan oleh data untuk memvalidasi kepada investor, mitra peternak, dan pelaku usaha bahwa Hintalu mampu mendefinisikan ulang produktivitas peternakan itik tropis melalui *Controlled Circular Feed Environment*. Melalui visualisasi yang aman secara regulasi, platform ini menjadi fondasi awal untuk *strategic acquisition readiness* dan ekosistem *farm-feed-market intelligence*.

---

## 3. PRODUCT GOALS

### 3.1 MVP Goals
The MVP must allow the team to:
1. Menyajikan masalah ketergantungan pakan konvensional dalam 3 detik pertama.
2. Memberikan pengalaman visual *seamless* menggunakan animasi 3D WebGL (React Three Fiber) tanpa *loading* ulang halaman.
3. Menjelaskan 4 kontribusi pilar teknologi (Sensor & Barn Monitoring, Circular Protein Loop, Biomass Loop, CV & Productivity Early Warning) secara padat dan interaktif.
4. Membuktikan pemodelan efisiensi melalui dasbor Simulasi *Feed Cost per Egg* interaktif dengan asumsi biaya yang transparan.
5. Memperkenalkan produk telur itik premium sebagai pintu masuk komersial awal (halaman Produk).
6. Menyediakan jalur konversi yang terpisah untuk tiga persona: Kolaborasi Bisnis (Investor/Peternak) dan Daftar Minat Produk (Pelaku Usaha/Buyer).

### 3.2 Product Goals
* Make pilot metrics understandable, dan secara eksplisit membedakan *assumption*, *modeled result*, dan *measured result* (mengikuti Data Room Principle).
* Make risky claims impossible inside the product language.
* Make dashboard useful for operators, founders, and investors.
* Make product page useful and trustworthy for prospective buyers, tanpa melanggar batasan Phase 0.

---

## 4. NON-GOALS

The MVP will not include:
* AI disease diagnosis atau prediksi medis absolut.
* Multi-tenant SaaS billing.
* Full database management (deferred to actual Farm OS).
* User authentication/login.
* Penjualan produk aktif (checkout/payment) — MVP hanya sampai tahap "Daftar Minat", sesuai batasan Phase 0.
* Klaim sertifikasi (NKV, halal, organik) sebelum sertifikat resmi terbit.

---

## 5. TARGET USERS

### 5.1 User Persona 1 — Investor / VC / Accelerator Evaluator (fi.co)
**Main job:** Mengevaluasi unit ekonomi, validasi masalah, kejelasan model bisnis, dan kapabilitas eksekusi tim di tahap ideation.
* **Needs:** Bukti metrik (dengan transparansi modeled vs measured), dasbor interaktif, navigasi *seamless*, *regulatory awareness*, kredibilitas tim/founder.
* **Success:** Memahami Hintalu sebagai *production-backed, data-heavy agritech platform* yang jujur soal tahap perkembangannya.

### 5.2 User Persona 2 — Mitra Peternak (B2B)
**Main job:** Mencari solusi untuk menekan biaya pakan pabrikan.
* **Needs:** Penjelasan teknologi yang mudah dicerna, *form* pendaftaran kolaborasi yang instan.

### 5.3 User Persona 3 — Pelaku Usaha / Buyer (baru)
**Main job:** Mencari sumber telur itik berkualitas untuk kebutuhan usaha (reseller, kuliner, distribusi retail).
* **Needs:** Informasi kualitas/spesifikasi produk yang jelas, jalur kontak yang cepat (bukan form riset kemitraan yang panjang), kejelasan status ketersediaan (belum ada penjualan aktif, masih tahap pendaftaran minat).
* **Success:** Memahami keunggulan produk dan berhasil mendaftarkan minat melalui WhatsApp.

---

## 6. PRODUCT MODULES

MVP modules:
1. Global UI (Navbar & Footer)
2. Home (Hero, Bridge 3D, Kenapa Telur Hintalu, Core Value, Roadmap Validasi, CTA)
3. Produk (Katalog & Spesifikasi — single product)
4. Teknologi (Deep Dive — 4 pilar)
5. Simulasi (Data-Driven Calculator)
6. Tentang Kami (Storytelling, Founder Credibility, Status Compliance)
7. Modal CTA (Form Kolaborasi — conditional per persona)

---

## 7. MVP FEATURE PRIORITIZATION

### 7.1 Must Have
* Arsitektur *Persistent WebGL Canvas* pada *Root Layout* (`react-router-dom`), dengan camera preset per rute (termasuk `/produk`).
* *Floating Pill Navbar*: Home, Produk, Teknologi, Simulasi, Tentang Kami, CTA.
* *Split-Screen Hero* (Hook) — kontras telur konvensional vs Hintalu.
* Animasi GSAP ScrollTrigger memanipulasi model `.glb` (Ducks & Egg) dengan *letter-shatter typography* yang di-scrub terhadap posisi itik.
* Egg 3D interaktif (drag/rotate) setelah timeline scroll Bridge selesai.
* *Infinite Auto-Scrolling Cards* (Bento Grid) untuk Core Value & Teknologi.
* Dasbor interaktif *Feed Cost per Egg* 100% client-side, dengan grafik perbandingan konvensional vs Hintalu dan tooltip transparansi asumsi.
* Halaman Produk dengan CTA "Daftar Minat" via WhatsApp (scalable ke form popup).
* *Global Footer* ("© 2026 Hintalu").

### 7.2 Won't Have in MVP
* *Interactive SVG Blueprint* (diganti Infinite Cards).
* *Authentication flow*.
* Checkout/payment produk.
* Multi-varian katalog produk (fase ini hanya 1 produk utama).

---

## 8. USER STORIES AND ACCEPTANCE CRITERIA

### 8.1 Global UI Module
**User Story GLB-001 — Seamless Navigation**
Sebagai pengunjung, saya ingin berpindah halaman tanpa layar berkedip, sehingga pengalaman menjelajah terasa seperti aplikasi *native*.
* **Acceptance Criteria:**
  * Aplikasi menggunakan `react-router-dom` v6.
  * Komponen `<Canvas>` 3D diletakkan di *Root* agar tetap menyala saat rute berubah, dengan kamera bertransisi ke preset sesuai rute (Home, Simulasi, Produk).
  * Transisi menggunakan *fade in/out* (Framer Motion).
  * Klik tombol CTA di Navbar memunculkan *Modal Overlay* tanpa me-*reload* rute.

### 8.2 Home Module (Panggung Utama)
**User Story HOM-001 — The Hook & Bridge**
Sebagai pengunjung (investor, peternak, atau buyer), saya ingin langsung memahami masalah konvensional vs solusi sirkular dalam 3 detik, lalu menyaksikan transisi 3D yang imersif.
* **Acceptance Criteria:**
  * Seksi atas menampilkan layar terbelah (*Split-Screen*) 2D: kiri telur konvensional, kanan telur Hintalu.
  * Seksi tengah (*The Bridge*) mengunci layar (*pinned*) saat di-*scroll*.
  * Dua itik 3D bergerak dari kiri-kanan; tipografi di tengah hancur per huruf secara scroll-scrubbed (bukan collision detection fisik) seiring itik "melintasi" posisi huruf tersebut.
  * Setelah itik berpapasan dan menjauh, telur `.glb` muncul (scale-up) dan menjadi objek interaktif (drag-to-rotate).
  * Tipografi baru muncul per huruf dengan animasi terbalik (reverse) dari efek shatter, seiring itik menjauh.
  * Interaksi drag pada egg hanya aktif setelah scroll progress timeline mencapai akhir, untuk menghindari konflik gesture dengan scroll-hijacking.

**User Story HOM-002 — Kenapa Telur Hintalu (Teaser Produk)**
Sebagai pelaku usaha, saya ingin cepat memahami keunggulan produk telur Hintalu tanpa harus scroll jauh.
* **Acceptance Criteria:**
  * Menampilkan 2-3 poin keunggulan utama (nutrisi, traceability) menggunakan bahasa aman sesuai Section 11.
  * Tombol "Lihat Detail Produk" mengarahkan ke rute `/produk`.

**User Story HOM-003 — The Core Value**
Sebagai investor/peternak, saya ingin mengetahui pilar sistem Hintalu tanpa membaca teks paragraf panjang.
* **Acceptance Criteria:**
  * Menampilkan *Infinite Auto-Scrolling Cards*, berhenti saat *mouse* hover (*pause-on-hover*).
  * Memuat 4 kartu: Sensor & Barn Monitoring, Circular Protein Loop, Biomass Loop, CV & Productivity Early Warning.

**User Story HOM-004 — Roadmap Validasi**
Sebagai investor, saya ingin memahami rencana validasi Hintalu ke depan tanpa disesatkan sebagai data traksi yang sudah terjadi.
* **Acceptance Criteria:**
  * Konten berupa timeline milestone proyeksi (bukan angka traksi absolut), dengan label eksplisit "Proyeksi/Target" pada setiap item.
  * Visual style (misal dashed-line, badge "Projected") secara jelas berbeda dari visual data pilot real jika ada di masa depan.
  * Tidak menggunakan kata "hasil", "terbukti", atau "tercapai".

### 8.3 Produk Module (Baru)
**User Story PRD-001 — Product Showcase**
Sebagai pelaku usaha, saya ingin melihat spesifikasi dan keunggulan telur itik Hintalu secara jelas.
* **Acceptance Criteria:**
  * Hero produk (render/foto egg), nama produk, satu kalimat value proposition.
  * Bagian spesifikasi: nutrisi (bahasa "Targeting Omega-3 Enrichment"), traceability batch — tanpa klaim sertifikasi yang belum ada.
  * Bagian "Rencana Distribusi & Target Mitra Awal" sebagai pengganti social proof, secara eksplisit dikontekstualisasikan sebagai tahap riset/pre-pilot.
  * Background 3D menampilkan `egg.glb` dari sudut kamera berbeda dari Home, dengan idle rotation halus yang di-pause saat tab tidak fokus.

**User Story PRD-002 — Daftar Minat (bukan Pesan)**
Sebagai pelaku usaha, saya ingin mendaftarkan minat terhadap produk tanpa disesatkan bahwa produk sudah tersedia untuk dibeli.
* **Acceptance Criteria:**
  * CTA berlabel "Daftar Minat", bukan "Pesan Sekarang".
  * Klik CTA membuka WhatsApp dengan pesan pre-filled: *"Halo, saya tertarik mendaftar sebagai calon mitra/pembeli awal Telur Itik Hintalu."*
  * Komponen CTA dibangun dengan `mode` prop (`whatsapp` | `modal-form`) agar dapat di-upgrade ke form popup tanpa refactor besar di masa depan.

### 8.4 Teknologi Module
**User Story TEK-001 — Infrastructure Deep Dive**
Sebagai investor/peternak, saya ingin memahami infrastruktur teknis Hintalu secara ringkas namun kredibel.
* **Acceptance Criteria:**
  * Bento Grid menampilkan 4 card: Sensor & Barn Monitoring (suhu, kelembapan, ammonia proxy MQ-135), Circular Protein Loop (BSFL, pemisahan feed-grade/manure-grade), Biomass Loop (Azolla, Duckweed, Kangkung, Moringa), CV & Productivity Early Warning (bukan diagnosis penyakit — output kategori normal/watch/high-risk/needs inspection).
  * Setiap card secara eksplisit tidak melebih-lebihkan tingkat otomasi (sesuai prinsip "Do Not Overclaim" di Farm Operations SOP).

### 8.5 Simulasi Module
**User Story SIM-001 — Feed Economics Calculator**
Sebagai investor/peternak, saya ingin menggeser *slider* simulasi untuk melihat prediksi dampak *Internal Feed Ratio* terhadap biaya operasional, dengan asumsi yang transparan.
* **Acceptance Criteria:**
  * Kalkulasi 100% client-side (TypeScript), tanpa HTTP request ke backend/API apapun.
  * Perubahan slider meng-update state secara instan tanpa debouncing.
  * Menampilkan grafik perbandingan side-by-side: Biaya Konvensional (baseline) vs Biaya Hintalu (dinamis).
  * Formula Hintalu memperhitungkan bahwa pakan internal memiliki biaya produksi riil (tenaga kerja, listrik, air, penyusutan), bukan diskon arbitrer dari harga komersial.
  * Terdapat info-tooltip (ⓘ) yang menjelaskan dasar asumsi biaya internal secara singkat.
  * Hasil keluaran secara eksplisit dilabeli *"Modeled Estimate"*.

### 8.6 Tentang Kami Module
**User Story ABT-001 — Founder Credibility**
Sebagai investor/evaluator fi.co, saya ingin memahami kapabilitas tim di balik Hintalu.
* **Acceptance Criteria:**
  * Section khusus menampilkan latar belakang teknis founder yang relevan langsung terhadap kapabilitas eksekusi (data modeling, backend/AI engineering) — bukan klaim bahwa riset akademis founder secara langsung berkaitan dengan domain peternakan itik, kecuali memang relevan secara faktual.
  * Bahasa yang digunakan menekankan kapabilitas, bukan pencapaian ("memiliki latar belakang di..." bukan "telah berhasil membangun...").

**User Story ABT-002 — Status Compliance**
Sebagai investor, saya ingin memahami status regulasi Hintalu secara jujur.
* **Acceptance Criteria:**
  * Menampilkan status Phase 0 (Research & Pre-Pilot) secara eksplisit.
  * Menggunakan *investor-safe wording*, contoh: "Hintalu sedang membangun praktik higiene dan traceability yang NKV-ready sejak tahap riset dan pilot awal" — bukan klaim "tersertifikasi".

---

## 9. INFORMATION ARCHITECTURE

### 9.1 Main Navigation
```text
Root Layout (Persistent Canvas & UI Overlay)
├── Global Navbar (Floating Pill)
│   ├── Tombol Home
│   ├── Tombol Produk
│   ├── Tombol Teknologi
│   ├── Tombol Simulasi
│   ├── Tombol Tentang Kami
│   └── Tombol CTA (Kolaborasi/Daftar Minat) -> Triggers Modal (conditional per persona)
└── Global Footer (Copyright 2026, Socials, Contacts)
```

### 9.2 Page Routes
* **Home** (`/`): Hero split-screen ➔ Bridge 3D ➔ Kenapa Telur Hintalu ➔ Core Value Cards ➔ Roadmap Validasi ➔ CTA branching ➔ Footer.
* **Produk** (`/produk`): Hero produk ➔ Spesifikasi ➔ Rencana Distribusi & Target Mitra Awal ➔ CTA Daftar Minat (WhatsApp).
* **Teknologi** (`/teknologi`): Bento Grid — 4 pilar infrastruktur.
* **Simulasi** (`/simulasi`): Dasbor interaktif Feed Cost per Egg + grafik perbandingan.
* **Tentang Kami** (`/tentang-kami`): Narasi Misi, Foto Tim, Founder Credibility, Status Compliance.

---

## 10. CORE USER FLOWS

### 10.1 Cinematic Scroll Flow (Home)
```text
Scroll Home Page
→ Trigger GSAP ScrollTrigger (scrub-based, satu progress value tunggal)
→ Pinned Container locks viewport
→ Update posisi X itik kiri & kanan
→ Huruf tipografi hancur (fade/blur/scatter) sesuai progress yang match posisi itik
→ Itik berpapasan, menjauh
→ Scale up Egg.glb, aktifkan interaksi drag setelah progress = 1
→ Tipografi baru muncul per huruf (reverse animation)
→ Unpin and resume normal scroll
```

### 10.2 Page Transition Flow
```text
Klik "Simulasi"/"Produk" di Navbar
→ Framer Motion fade-out current HTML overlay
→ react-router-dom mengubah URL
→ WebGL Camera pan ke preset sesuai rute (didefinisikan di CAMERA_PRESETS)
→ Framer Motion fade-in HTML overlay halaman baru
```

### 10.3 Conditional CTA Flow
```text
Klik tombol CTA di Navbar
→ Modal muncul, menanyakan "Peran Anda?"
   ├── Investor/Peternak → Form Kolaborasi (Nama, Peran, Pesan)
   └── Pelaku Usaha/Buyer → Redirect ke WhatsApp dengan pesan pre-filled "Daftar Minat"
```

---

## 11. REGULATORY & CLAIM GUARDRAILS

Tim pengembang wajib mematuhi standar penulisan copywriting untuk manajemen risiko, mengikuti prinsip *Data Room Principle* (Assumption vs Modeled Result vs Measured Result) dan *Regulatory & Food Safety Roadmap*.

**Gunakan:**
* Productivity & Welfare Risk Early Warning (untuk sistem IoT/CV).
* Targeting Omega-3 Enrichment (untuk target telur premium, pending validasi lab).
* Controlled Circular Feed Environment (untuk arsitektur kandang).
* Modeled Estimate (wajib untuk data yang belum diukur secara riil).
* "Sedang membangun praktik NKV-ready" (untuk status hygiene/traceability).
* "Daftar Minat" (untuk CTA produk, bukan "Pesan").

**Dilarang:**
* Disease diagnosis atau prediksi medis absolut.
* 100% closed-loop.
* Certified/tersertifikasi sebelum sertifikat resmi terbit (NKV, halal, organik).
* Klaim penjualan aktif/komersial pada tahap Phase 0.
* Menyajikan proyeksi/asumsi dengan visual style yang identik dengan data pilot terukur.

---

## 12. UX REQUIREMENTS

### 12.1 General UX
* Efek Glassmorphism harus dapat dirender dengan CSS `backdrop-blur` tanpa lag.
* Scroll harus terasa ringan, tidak *hijacking* kemampuan native browser selain pada zona *pinned*.
* Preload semua aset `.glb` menggunakan `<Suspense>` milik R3F.
* Idle animation 3D (misal rotasi egg di halaman Produk) di-pause saat `document.visibilitychange` terdeteksi tab tidak fokus.

### 12.2 Modal UX
* Formulir Kolaborasi (Investor/Peternak): Nama, Peran, Pesan.
* Jalur Pelaku Usaha/Buyer: tidak melalui form, langsung redirect WhatsApp dengan pesan pre-filled (scalable ke form di masa depan melalui `mode` prop pada komponen CTA).

---

## 13. SYSTEM STATES

### 13.1 WebGL Loading State
Selama aset 3D (itik dan telur) sedang diunduh, website menampilkan loader estetik/skeleton UI sebelum mengizinkan scroll.

### 13.2 Client-Side Calculation State
Karena Simulasi 100% client-side, tidak ada state "API Error" — hanya perlu validasi input (misal mencegah nilai negatif/di luar rentang slider).

---

## 14. ACCEPTANCE CRITERIA FOR MVP RELEASE

MVP release is accepted when:
* Arsitektur Persistent Canvas berfungsi (pindah rute tidak me-restart WebGL, kamera bertransisi sesuai preset).
* Infinite Auto-Scrolling Cards berjalan otomatis dan responsif terhadap hover.
* Model 3D merespons nilai scroll dengan akurat tanpa artefak tekstur; letter-shatter typography scrub berjalan sinkron dengan posisi itik.
* Egg 3D interaktif berfungsi setelah scroll timeline selesai.
* UI Glassmorphism tidak menyebabkan layout thrashing di Safari/Chrome.
* Halaman Produk tayang dengan CTA "Daftar Minat" (WhatsApp) berfungsi.
* Dasbor Simulasi merender label "Modeled Estimate", grafik perbandingan, dan tooltip transparansi asumsi dengan jelas.
* Halaman Tentang Kami menampilkan status Phase 0 secara eksplisit dan jujur.
* Skor Google Lighthouse (Performance, SEO) > 85.

---

## 15. ONE-LINE SUMMARY

Platform Digital Hintalu secara seamless memadukan presentasi 3D interaktif, showcase produk telur itik premium, dan dasbor kalkulasi efisiensi biaya (feed cost per egg) untuk meyakinkan investor, mitra peternak, dan pelaku usaha — sembari menggunakan narasi yang sangat aman secara regulasi (Phase 0, Modeled Estimate, investor-safe wording) untuk mempersiapkan kesiapan akuisisi strategis dan aplikasi akselerator (fi.co) di masa depan.

---

**Version:** 3.0 (Multi-Persona & Regulatory-Grounded Revision)
**Document owner:** Abyan Hisyam Al'ammar (Lead Engineer)
**Document type:** Product Requirements Document
**Recommended path:** `docs/product/PRD.md`
