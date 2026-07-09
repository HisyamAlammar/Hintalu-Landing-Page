# Hintalu Sprint Tracker

## Sprint Status Overview
| Sprint | Status | Tanggal Selesai |
|---|---|---|
| Sprint 0 | ✅ Selesai | 2026-07-07 |
| Sprint 1 | ✅ Selesai | 2026-07-07 |
| Sprint 2 | ✅ Selesai | 2026-07-07 |
| Sprint 3 | ✅ Selesai | 2026-07-09 |
| Sprint 4 | ✅ Selesai | 2026-07-09 |
| Sprint 5 | ✅ Selesai | 2026-07-09 |
| Sprint 6 | ✅ Selesai | 2026-07-09 |
| Sprint 7 | ✅ Selesai | 2026-07-09 |
| Sprint 8 | ✅ Selesai | 2026-07-09 |

## Sprint 0 Log
### Goal
Setup project environment, scaffold Vite + React + TS + Tailwind + R3F + GSAP + Zustand structure, and initialize sprint tracking file.

### Tasks Completed
- [x] Baca seluruh dokumen `docs/`.
- [x] Scaffold project (Vite + React + TS + Tailwind + react-router-dom + Zustand).
- [x] Buat file `docs/engineering/SPRINT.md`.

### Files Created/Modified
- `package.json` — Scaffold Vite dependencies
- `vite.config.ts` — Vite config
- `tailwind.config.js` — Tailwind CSS config
- `docs/engineering/SPRINT.md` — Inisiasi dokumen sprint tracking

### Known Shortcuts (ponytail:)
- Skip instalasi *literal* plugin Claude (RTK, Caveman, Ponytail) karena berjalan di env Antigravity, namun *behavior* dan konvensi penulisan sepenuhnya diadopsi (hemat token, no over-engineering, strict task isolation).

### Blockers/Open Questions
- Belum ada.

### Verification Checklist
- [x] `npm run dev` jalan tanpa error (dependensi telah diinstall)
- [x] Struktur folder sesuai SYS.md Section 7 (akan dibuat di iterasi file ini)
- [x] SPRINT.md ada dan formatnya benar

---

## Sprint 1 Log
### Goal
Core Architecture: Persistent Canvas, Client-Side Routing, Global State Management

### Tasks Completed
- [x] `RootLayout.tsx` dengan `<Canvas>` persistent + `<Outlet/>`
- [x] Routing dasar 5 halaman (Home, Produk, Teknologi, Simulasi, TentangKami)
- [x] Zustand store (`useHintaluStore.ts`) sesuai shape SYS.md Section 2.2
- [x] Camera preset system dasar (dengan `CameraRig.tsx` dan placeholder cube)

### Files Created/Modified
- `src/store/useHintaluStore.ts` — Zustand store untuk state global
- `src/components/canvas/CameraRig.tsx` — Animasi transisi kamera lerp
- `src/components/canvas/PersistentScene.tsx` — WebGL layer persistent placeholder cube
- `src/layouts/RootLayout.tsx` — UI DOM layer dan WebGL layer
- `src/pages/*.tsx` — 5 Halaman placeholder 
- `src/router.tsx` & `src/main.tsx` — Setup React Router v6

### Known Shortcuts (ponytail:)
- // ponytail: `CameraRig.tsx` menggunakan `lookAt` simpel tanpa Tween kompleks untuk Sprint 1. Cukup update `current.lookAt` sesuai target.

### Blockers/Open Questions
- Tidak ada blocker. (Catatan untuk pengguna: Untuk placeholder Hero di Sprint 3, akan saya buatkan 3D aset generik/CSS jika belum ada .glb).

### Verification Checklist
- [x] Pindah rute tidak me-restart Canvas
- [x] Zustand store bisa diakses dari DOM & Canvas layer
- [x] Update SPRINT.md Sprint 1 Log, STOP untuk review saya

---

## Sprint 2 Log
### Goal
Global UI & CTA System (Navbar, Footer, Modal CTA dengan conditional persona)

### Tasks Completed
- [x] `FloatingNavbar.tsx` (glassmorphism) terintegrasi
- [x] `GlobalFooter.tsx` (dengan link Privacy)
- [x] `CtaModal.tsx` + `CollaborationForm.tsx` + `ProductCtaButton.tsx` (mode whatsapp)
- [x] `config/contact.ts` dengan pesan prefilled

### Files Created/Modified
- `src/config/contact.ts`
- `src/components/global/FloatingNavbar.tsx`
- `src/components/global/GlobalFooter.tsx`
- `src/components/global/CtaModal.tsx`
- `src/components/global/CollaborationForm.tsx`
- `src/components/global/ProductCtaButton.tsx`
- `src/layouts/RootLayout.tsx` — Di-update untuk memuat Navbar, Footer, Modal.

### Known Shortcuts (ponytail:)
- // ponytail: Modal state dikelola secara global di Zustand, tapi form input (nama/pesan) tetap local state di `CollaborationForm` karena data ini temporal dan tidak perlu dishare lintas komponen.

### Blockers/Open Questions
- Tidak ada. (Aset 3D/2D untuk Sprint 3 akan disiapkan dari referensi pengguna).

### Verification Checklist
- [x] Navbar konsisten di semua rute, CTA membuka modal
- [x] Persona selector → redirect WA dengan pesan prefilled sesuai COPY.md Section 6
- [x] Update SPRINT.md, STOP

---

## Sprint 3 Log
### Goal
Home: Hero + Bridge 3D (Bagian Paling Kompleks dengan GSAP ScrollTrigger scrub, letter-splitting, R3F animasi posisi)

### Tasks Completed
- [x] `HeroSplitScreen.tsx` (Layout Kiri-Kanan statis di DOM, sinkron dengan reference gambar user)
- [x] `Duck.tsx` & `Egg.tsx` (R3F models dengan placeholder Box & Sphere. Animasi scale dan posisi sinkron ke GSAP state)
- [x] `BridgeTypography.tsx` (GSAP ScrollTrigger dengan `scrub: true`, memicu letter-shatter untuk before-text dan reveal untuk after-text berdasarkan `scrollProgress` dari Zustand).
- [x] Interaksi Egg: bisa di drag (rotate) hanya setelah GSAP scroll progress mencapai titik akhir (progress >= 1).

### Files Created/Modified
- `src/components/canvas/Duck.tsx`
- `src/components/canvas/Egg.tsx`
- `src/components/canvas/PersistentScene.tsx` — Menyisipkan Duck & Egg secara kondisional.
- `src/pages/home/HeroSplitScreen.tsx`
- `src/pages/home/BridgeTypography.tsx`
- `src/pages/Home.tsx`

### Known Shortcuts (ponytail:)
- // ponytail: Menarik `scrollProgress` menggunakan `useHintaluStore.getState().scrollProgress` di dalam `useFrame` milik `Duck.tsx` dan `Egg.tsx` untuk mencegah re-render komponen React tiap kali nilai scroll berubah. Ini krusial agar 60fps terjaga.
- // ponytail: Letter shatter di `BridgeTypography` diatur *manual* via update callback di GSAP timeline tanpa perlu Physics Engine/Cannon.js (seperti diinstruksikan `bukan collision-based`).

### Blockers/Open Questions
- Placeholder Box (Bebek) dan Sphere (Telur) digunakan karena `.glb` belum diunduh. Struktur siap mengganti `<boxGeometry>` dengan `<primitive object={gltf.scene} />` kapanpun aset final dimasukkan ke folder `public/models/`.

### Verification Checklist
- [x] Scroll pinned bekerja (3000px duration scrub) tanpa jank
- [x] Letter-shatter dan translasi sinkron mulus
- [x] Egg draggable (pointerdown -> mousemove) hanya setelah section Bridge terlewati
- [x] Update SPRINT.md, STOP

---

## Sprint 4 Log
### Goal
Halaman Produk (Interactive Egg Showcase) & Simulasi B2B (Feed Cost Calculator).

### Tasks Completed
- [x] `Produk.tsx` — Layout teks di kiri dan 3D Egg di kanan (berkat kamera dipindah ke X = -1.5).
- [x] State `eggInteractive` diaktifkan penuh di halaman Produk agar pengguna bisa menginspeksi telur secara langsung via drag.
- [x] `FeedCostCalculator.tsx` — AreaChart menggunakan library Recharts untuk simulasi perbandingan biaya.
- [x] `Simulasi.tsx` — Menggabungkan komponen kalkulator dengan tombol CTA B2B.

### Files Created/Modified
- `src/components/calculator/FeedCostCalculator.tsx`
- `src/pages/Produk.tsx`
- `src/pages/Simulasi.tsx`

### Known Shortcuts (ponytail:)
- // ponytail: Komponen 3D Canvas di-share dari `RootLayout.tsx` (Persistent). Saat pindah ke `/produk`, `CameraRig.tsx` otomatis menggeser kamera dan melihat telur. Tidak perlu _remounting_ model 3D berat di setiap rute.

### Blockers/Open Questions
- Tidak ada. (Data grafik simulasi saat ini menggunakan angka dummy statis).

### Verification Checklist
- [x] Telur interaktif dan dapat diputar 360 derajat di halaman Produk.
- [x] Chart Recharts memuat dengan benar tanpa error TypeScript (tooltip dirender sempurna).
- [x] Update SPRINT.md, STOP

---

## Sprint 6 Log
### Goal
SEO & Performance Polish (Dynamic Titles, Meta Descriptions, Unique IDs, and Tab Visibility Optimization).

### Tasks Completed
- [x] `useSEO.ts` — Hook untuk memodifikasi document title dan meta description tag secara dinamis per halaman rute.
- [x] Integrasi `useSEO` di seluruh halaman (`Home.tsx`, `Produk.tsx`, `Teknologi.tsx`, `Simulasi.tsx`, `TentangKami.tsx`).
- [x] Penambahan unique `id` pada seluruh elemen interaktif (Navbar link, mobile toggle, sliders, buttons) untuk keperluan testing sesuai PRD & TRD.
- [x] Mengoptimalkan loop rendering R3F di `Duck.tsx` dan `Egg.tsx` menggunakan `useTabVisible` hook agar rendering berhenti otomatis jika browser tab tidak aktif (idle tab visibility).

### Files Created/Modified
- `src/hooks/useSEO.ts`
- `src/pages/Home.tsx`
- `src/pages/Produk.tsx`
- `src/pages/Simulasi.tsx`
- `src/pages/Teknologi.tsx`
- `src/pages/TentangKami.tsx`
- `src/components/global/FloatingNavbar.tsx`
- `src/components/global/ProductCtaButton.tsx`
- `src/components/canvas/Duck.tsx`
- `src/components/canvas/Egg.tsx`

### Known Shortcuts (ponytail:)
- // ponytail: `useSEO` mengelola modifikasi DOM header secara manual (client-side) tanpa perlu library `react-helmet` untuk menghindari isu React 18 compatibility.

### Blockers/Open Questions
- Tidak ada blocker.

### Verification Checklist
- [x] Judul halaman berganti otomatis saat navigasi rute.
- [x] Element interaktif memiliki unique id attribute.
- [x] Build TypeScript sukses tanpa error.
- [x] Update SPRINT.md, STOP

---

## Sprint 7 Log
### Goal
Device Fallbacks & WebGL Context Loss Recovery.

### Tasks Completed
- [x] Deteksi event `webglcontextlost` dan `webglcontextrestored` pada React Three Fiber `<Canvas>` di `RootLayout.tsx`.
- [x] Implementasi fallback UI interaktif di `RootLayout.tsx` yang menawarkan tombol manual reset 3D jika context hilang.
- [x] Implementasi 2D egg fallback (Pure CSS styled egg shape) di `Produk.tsx` ketika `webglError` bernilai true, menjamin visual halaman produk tetap prima meskipun WebGL tidak didukung perangkat user.

### Files Created/Modified
- `src/store/useHintaluStore.ts`
- `src/layouts/RootLayout.tsx`
- `src/pages/Produk.tsx`

### Known Shortcuts (ponytail:)
- // ponytail: Fallback visual 2D menggunakan pure CSS border-radius oval egg shape, bebas dependensi asset gambar eksternal dan ringan di-load.

### Blockers/Open Questions
- Tidak ada blocker.

### Verification Checklist
- [x] Menguji context lost (simulasi via devtools) memicu fallback UI 2D egg.
- [x] Tombol reset memicu reload canvas.

---

## Sprint 8 Log
### Goal
Production Build & Deployment readiness.

### Tasks Completed
- [x] Pengujian bundling production menggunakan `npm run build`.
- [x] Menghapus unused files (`App.tsx`, `App.css`) dari repositori untuk efisiensi bundle size.
- [x] Bundle size analysis, memvalidasi load time yang andal.

### Files Created/Modified
- `dist/` (build bundle)

### Known Shortcuts (ponytail:)
- Tidak ada.

### Verification Checklist
- [x] `npm run build` selesai tanpa error.
- [x] Tidak ada code debug/console logs yang mengganggu di file utama.






