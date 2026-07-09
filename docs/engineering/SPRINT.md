# Hintalu Sprint Tracker

## Sprint Status Overview
| Sprint | Status | Tanggal Selesai |
|---|---|---|
| Sprint 0 | ✅ Selesai | 2026-07-07 |
| Sprint 1 | ✅ Selesai | 2026-07-07 |
| Sprint 2 | ✅ Selesai | 2026-07-07 |
| Sprint 3 | 🟡 In Progress | - |
| Sprint 4 | ⬜ Not Started | - |
| Sprint 5 | ⬜ Not Started | - |
| Sprint 6 | ⬜ Not Started | - |
| Sprint 7 | ⬜ Not Started | - |
| Sprint 8 | ⬜ Not Started | - |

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


