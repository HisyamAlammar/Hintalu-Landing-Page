# 🥚 Hintalu — Controlled Circular Feed Environment Landing Page

[![Vite Build](https://img.shields.io/badge/Vite-v8.1.3-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-v19.0.0-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![React Three Fiber](https://img.shields.io/badge/R3F-Three.js-black?logo=three.js&logoColor=white)](https://r3f.docs.pmnd.rs)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-green?logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict_Mode-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

Hintalu adalah platform agritech inovatif yang menghadirkan solusi **Controlled Circular Feed Environment** untuk mendemokratisasi peternakan itik modern. Platform ini dirancang secara imersif menggabungkan WebGL 3D, animasi berbasis scroll (scroll-scrubbed choreography), dan kalkulator finansial interaktif guna memberikan visualisasi bernilai tinggi (B2B/B2C) bagi calon mitra, investor, dan pembeli.

---

## ✨ Fitur Utama

1. **Persistent 3D Canvas (R3F)**:
   - Rendering aset 3D (`duck.glb`, `egg.glb`) secara persistent di latar belakang menggunakan React Three Fiber.
   - Pindah rute halaman tidak me-mount ulang Canvas, menjamin performa rendering tetap 60fps tanpa jeda (*zero lag routing*).
   - Animasi posisi kamera halus melalui `CameraRig` yang terikat pada router state global.

2. **Scroll Choreography (Bridge Section)**:
   - Animasi linier berbasis scroll menggunakan GSAP ScrollTrigger.
   - Efek *shatter* (hancur) pada teks tipografi konvensional seiring mendekatnya bebek 3D, diikuti kemunculan telur emas (*reveal*) dan teks sirkular Hintalu.
   - Tanpa collision engine fisik (Cannon.js), murni linear interpolasi presisi tinggi.

3. **Showcase Telur Interaktif (`/produk`)**:
   - Visualisasi produk telur itik premium 3D berukuran penuh.
   - Dilengkapi *auto-rotation* (idle) dan interaksi putar bebas menggunakan drag kursor.
   - Transisi latar belakang transparan sehingga telur tampak *fixed* mengapung di viewport kanan saat teks di sisi kiri di-scroll.

4. **Kalkulator Stabilitas Pakan (`/simulasi`)**:
   - Simulasi interaktif B2B menggunakan parameter slider real-time (Jumlah Itik, Internal Feed Ratio, Harga Pakan Komersial).
   - Logika kalkulator menghitung substitusi biaya internal riil (tidak mengasumsikan pakan internal gratis).
   - Visualisasi perbandingan biaya pakan Konvensional vs Hintalu secara grafis menggunakan Area/Bar Chart Recharts.

5. **Kepatuhan Regulasi & Transparansi (Phase 0)**:
   - Penegakan klaim keselamatan (*Claim-Safety*): pelabelan eksplisit **"Modeled Estimate"** dan disclaimer pra-pilot di seluruh visual data.
   - Storytelling founder, status compliance higiene (NKV-ready), dan formulir pendaftaran minat bercabang berdasarkan persona user (Investor, Peternak, Buyer).

---

## 🛠️ Tech Stack & Library

- **Vite & React 19** — Build tool ultra cepat dan UI library modern.
- **Three.js & React Three Fiber (R3F)** — Engine grafis 3D WebGL.
- **GSAP & ScrollTrigger** — Koreografi animasi berbasis scroll.
- **Zustand** — State management global yang ringan dan reaktif.
- **Tailwind CSS v4** — Framework CSS utilitas untuk tata letak responsif dan glassmorphism.
- **Recharts** — Grafik perbandingan biaya pakan interaktif.
- **Framer Motion** — Animasi transisi halaman (*route crossfade*).

---

## 📂 Struktur Repositori

```text
├── docs/                     # Spesifikasi desain, produk, & teknis
│   ├── design/DESIGN.md      # Panduan visual & token warna
│   ├── engineering/SYS.md    # Detail arsitektur sistem
│   └── product/PRD.md        # Persyaratan fungsional produk
├── public/                   # Aset statis & file model 3D (.glb)
│   ├── duck.glb              # Model 3D Bebek
│   └── egg.glb               # Model 3D Telur
├── src/
│   ├── components/
│   │   ├── canvas/           # Komponen 3D (Duck, Egg, CameraRig, PersistentScene)
│   │   ├── global/           # Komponen UI global (Navbar, Footer, CtaModal, InfoTooltip)
│   │   └── ui/               # Komponen UI interaktif (ScrollingCards, RoadmapValidasi)
│   ├── content/copy.ts       # Registry teks klaim-safety terpusat
│   ├── hooks/                # Custom hook (useTabVisible, useSEO)
│   ├── layouts/RootLayout.tsx# Tata letak root persistent canvas & outlet
│   ├── pages/                # Halaman utama (Home, Produk, Teknologi, Simulasi, TentangKami)
│   ├── store/                # Zustand global store
│   ├── utils/calculator.ts   # Logika aritmatika pakan
│   ├── index.css             # Desain token warna & font global
│   ├── main.tsx              # React bootstrap
│   └── router.tsx            # Client-side router configuration
```

---

## 🚀 Memulai Proyek

### Prasyarat
Pastikan Anda telah menginstal **Node.js** (versi 18+) di komputer Anda.

### 1. Instalasi Dependensi
Jalankan perintah berikut untuk menginstal seluruh dependensi modul:
```bash
npm install
```

### 2. Menjalankan Server Pengembangan Lokal
Untuk menjalankan server pengembangan lokal dengan fitur Hot Module Replacement (HMR):
```bash
npm run dev
```
Setelah berjalan, buka [http://localhost:5173](http://localhost:5173) pada browser Anda.

### 3. Build untuk Produksi
Untuk melakukan compile dan bundling proyek untuk keperluan publikasi/deployment:
```bash
npm run build
```
Hasil kompilasi yang terkompresi akan berada di folder `dist/`.

---

## ⚡ Optimasi & Penanganan Error

1. **Efisiensi CPU/GPU (Tab Visibility)**:
   Platform menggunakan custom hook `useTabVisible` untuk mendeteksi status keaktifan tab browser. Jika pengguna beralih ke tab lain, loop rendering Three.js akan otomatis di-pause demi menghemat baterai dan daya komputasi perangkat.

2. **WebGL Context Loss Recovery**:
   Persistent Canvas terintegrasi dengan listener event `webglcontextlost`. Jika context WebGL crash/hilang, platform tidak akan menampilkan layar hitam kosong, melainkan bertransisi otomatis ke **mode performa tinggi 2D** dengan rendering SVG/CSS statis telur oval yang di-styling premium, serta menampilkan tombol pemulihan interaktif.

3. **Aksesibilitas & SEO**:
   Seluruh halaman dilengkapi dengan judul dinamis dan deskripsi meta tag yang ramah mesin pencari, serta struktur heading HTML5 semantik dan unique ID pada seluruh tombol interaktif untuk mempermudah E2E testing.
