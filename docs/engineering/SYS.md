# Hintalu SYS — System Architecture Document

> **Document Type:** System Architecture Document
> **Recommended Path:** `docs/engineering/sys.md`
> **Product:** Hintalu Digital Platform (Landing Page & Simulation SPA)
> **Primary Audience:** Frontend engineer, technical lead
> **Related Documents:** `docs/product/PRD.md`, `docs/engineering/TRD.md`, `docs/design/design.md`

---

## 1. ARCHITECTURE OVERVIEW

Hintalu Digital Platform terdiri dari tiga lapisan yang berjalan independen tapi saling sinkron melalui satu sumber kebenaran (*single source of truth*) per domain:

```text
┌─────────────────────────────────────────────────────┐
│  ROUTING LAYER (react-router-dom v6)                 │
│  Menentukan komponen HTML mana yang aktif di Outlet   │
└───────────────────────┬───────────────────────────────┘
                        │ route change events
┌───────────────────────▼───────────────────────────────┐
│  GLOBAL STATE LAYER (Zustand)                          │
│  scrollProgress, cameraPreset, eggInteractive,         │
│  modalState, simulationInput/Output                    │
└───────────────────────┬───────────────────────────────┘
                        │ subscribed by
        ┌───────────────┴───────────────┐
┌───────▼────────┐              ┌───────▼────────┐
│  WEBGL LAYER    │              │  DOM/HTML LAYER │
│  (Persistent    │              │  (Outlet pages, │
│  Canvas, R3F)   │              │  overlay UI)    │
└─────────────────┘              └─────────────────┘
```

Prinsip inti: **WebGL layer dan DOM layer tidak boleh saling memanggil langsung.** Keduanya membaca dan menulis ke Global State Layer yang sama. Ini mencegah *prop drilling* lintas Canvas-DOM boundary dan menjaga agar transisi rute tidak me-restart render 3D (sesuai TRD Section 3.1).

---

## 2. STATE MANAGEMENT STRATEGY

### 2.1 Kapan Pakai Global State vs Local State

| Kebutuhan | Scope | Alasan |
|---|---|---|
| `scrollProgress` (Bridge Home) | Global (Zustand) | Dibaca oleh Canvas (posisi itik, scale egg) DAN DOM (opacity huruf) secara bersamaan |
| `cameraPreset` aktif | Global (Zustand) | Diubah oleh route change, dibaca oleh `PersistentScene.tsx` |
| `eggInteractive` (boolean) | Global (Zustand) | Diset true setelah scroll progress = 1, dibaca oleh `Egg.tsx` untuk enable/disable drag |
| `modalState` (open, selectedPersona) | Global (Zustand) | Navbar men-trigger, Modal component membaca, form conditional bergantung padanya |
| `simulationInput` (slider values) | Local (`useState` di `Simulasi.tsx`) | Hanya dipakai dalam satu halaman, tidak perlu bocor ke Canvas atau halaman lain |
| `simulationOutput` (hasil kalkulasi) | Local (`useMemo` turunan dari input) | Derived state — jangan disimpan sebagai state terpisah, cukup dihitung ulang dari input via `useMemo` |
| Tab visibility (idle animation pause) | Local (custom hook `useTabVisible()`) | Hanya relevan untuk komponen 3D yang punya idle animation, tidak perlu global |

**Aturan:** Simulation output TIDAK BOLEH disimpan sebagai state independen yang di-`setState` manual saat slider berubah — itu rawan desync dan memicu re-render tambahan. Selalu turunan (`useMemo`) dari input.

### 2.2 Zustand Store Shape

```typescript
interface HintaluStore {
  // Scroll & 3D
  scrollProgress: number; // 0-1, updated by GSAP ScrollTrigger onUpdate
  cameraPreset: keyof typeof CAMERA_PRESETS;
  eggInteractive: boolean;
  eggRotation: [number, number, number]; // user-driven via drag, persisted per session only

  // Modal / CTA
  isModalOpen: boolean;
  selectedPersona: "investor" | "peternak" | "buyer" | null;

  // Actions
  setScrollProgress: (v: number) => void;
  setCameraPreset: (route: string) => void;
  setEggInteractive: (v: boolean) => void;
  openModal: () => void;
  closeModal: () => void;
  selectPersona: (p: HintaluStore["selectedPersona"]) => void;
}
```

Store ini tinggal satu instance global (`useHintaluStore` hook), tidak perlu dipecah jadi multiple stores untuk aplikasi seukuran ini — memecahnya lebih awal hanya menambah kompleksitas tanpa manfaat nyata (over-engineering, bertentangan dengan prinsip TRD Section 1).

---

## 3. DATA FLOW — CINEMATIC SCROLL (HOME)

```text
User scrolls
   │
   ▼
GSAP ScrollTrigger (scrub: true) fires onUpdate(progress)
   │
   ▼
useHintaluStore.setScrollProgress(progress)
   │
   ├──► PersistentScene.tsx (subscribed)
   │       │
   │       ├─► Duck.tsx (left): position.x = lerp(startX, midX, progress)
   │       ├─► Duck.tsx (right): position.x = lerp(startX2, midX2, progress)
   │       └─► Egg.tsx: scale = progress >= COLLISION_POINT
   │                     ? lerp(0, 1, normalize(progress, COLLISION_POINT, 1))
   │                     : 0
   │
   └──► Home.tsx (DOM overlay, subscribed)
           │
           └─► LetterSpan components: opacity computed per-letter
               berdasarkan letterPositions (precomputed via useMemo saat mount)
               vs current progress — BUKAN collision detection real-time.

useEffect(() => {
  if (scrollProgress >= 1) setEggInteractive(true);
}, [scrollProgress]);
```

**Kenapa precompute letterPositions saat mount, bukan tiap frame:** posisi tiap huruf di layar itu statis relatif terhadap container (tidak berubah kecuali resize/reflow). Menghitungnya tiap frame scroll adalah layout thrashing yang sia-sia. Precompute sekali, lalu tiap frame hanya menghitung opacity berdasarkan progress — komputasi O(1) per huruf, bukan re-measure DOM.

---

## 4. DATA FLOW — ROUTE TRANSITION & CAMERA

```text
User klik nav item ("Simulasi")
   │
   ▼
react-router-dom navigate() → URL berubah
   │
   ▼
useLocation() di RootLayout.tsx mendeteksi perubahan pathname
   │
   ▼
useHintaluStore.setCameraPreset(pathname)
   │
   ├──► PersistentScene.tsx: GSAP tween camera.position & camera.lookAt
   │       menuju CAMERA_PRESETS[pathname] (one-shot animation, ~1.2s)
   │
   └──► Framer Motion <AnimatePresence>: fade-out Outlet lama,
           fade-in Outlet baru (durasi disinkronkan agar terasa satu transisi)
```

Idle animation (misal rotasi egg di `/produk`) berjalan di `useFrame` R3F secara independen dari transisi kamera — dua sistem animasi ini **tidak saling menunggu**. Idle animation dimulai begitu komponen `Egg.tsx` mount di rute tersebut, terlepas dari apakah transisi kamera sudah selesai.

---

## 5. DATA FLOW — SIMULATION CALCULATOR

```text
User menggeser slider (mis. internalFeedRatio)
   │
   ▼
onChange handler → setState lokal di Simulasi.tsx (React state, bukan Zustand)
   │
   ▼
useMemo(() => calculateEconomics(input), [input]) — recompute otomatis
   │
   ▼
SimulationOutput di-render ke:
   ├─► <NumberDisplay /> (feed cost per egg, terisolasi agar re-render
   │       tidak memicu re-render seluruh halaman Simulasi)
   └─► <ComparisonChart /> (Recharts, menerima output sebagai props,
           di-memo dengan React.memo agar tidak re-render jika props identik)
```

**Isolasi re-render** (TRD Section 6.1) dicapai dengan memecah `Simulasi.tsx` menjadi: parent yang mengelola state slider, dan child components (`NumberDisplay`, `ComparisonChart`) yang menerima hasil sebagai props dan dibungkus `React.memo`. Ini mencegah re-render seluruh page tree (termasuk elemen statis seperti heading/copywriting) setiap kali slider bergeser.

---

## 6. DATA FLOW — CONDITIONAL CTA MODAL

```text
User klik CTA di Navbar
   │
   ▼
useHintaluStore.openModal()
   │
   ▼
<CtaModal /> render, initial state: selectedPersona = null
   │
   ▼
User pilih persona (Investor / Peternak / Pelaku Usaha)
   │
   ├─► selectedPersona = "investor" | "peternak"
   │       → render <CollaborationForm /> (Nama, Peran, Pesan)
   │
   └─► selectedPersona = "buyer"
           → render <ProductCtaButton mode="whatsapp" />
             (redirect ke WA, modal ditutup otomatis setelah klik)
```

`CtaModal.tsx` adalah satu komponen dengan conditional rendering internal berdasarkan `selectedPersona` — bukan tiga modal terpisah. Ini konsisten dengan prinsip "satu tombol CTA generik di Navbar" yang sudah disepakati di PRD Section 10.3.

---

## 7. COMPONENT TREE (Detail)

```text
main.tsx
└── router.tsx (createBrowserRouter)
    └── RootLayout.tsx
        ├── <Canvas> (persistent, z-index terendah)
        │   └── PersistentScene.tsx
        │       ├── Duck.tsx (x2 instance: left, right)
        │       ├── Egg.tsx (interactive setelah eggInteractive=true)
        │       └── CameraRig.tsx (mengelola transisi CAMERA_PRESETS)
        │
        ├── FloatingNavbar.tsx
        │   └── CtaModal.tsx
        │       ├── PersonaSelector.tsx
        │       ├── CollaborationForm.tsx
        │       └── ProductCtaButton.tsx (mode="whatsapp")
        │
        ├── <AnimatePresence>
        │   └── <Outlet />
        │       ├── Home.tsx
        │       │   ├── HeroSplitScreen.tsx
        │       │   ├── BridgeTypography.tsx (LetterSpan[] via useMemo)
        │       │   ├── ProductTeaser.tsx
        │       │   ├── ScrollingCards.tsx (Core Value)
        │       │   └── RoadmapValidasi.tsx (dashed-line visual, badge "Projected")
        │       │
        │       ├── Produk.tsx
        │       │   ├── ProductHero.tsx
        │       │   ├── ProductSpec.tsx
        │       │   ├── DistributionPlan.tsx
        │       │   └── ProductCtaButton.tsx (mode="whatsapp")
        │       │
        │       ├── Teknologi.tsx
        │       │   └── BentoGrid.tsx (4 card: Sensor, Protein Loop, Biomass, CV)
        │       │
        │       ├── Simulasi.tsx
        │       │   ├── RangeSlider.tsx (x3: duckCount, internalFeedRatio, feedPrice)
        │       │   ├── NumberDisplay.tsx (React.memo)
        │       │   ├── ComparisonChart.tsx (React.memo, Recharts)
        │       │   └── InfoTooltip.tsx
        │       │
        │       └── TentangKami.tsx
        │           ├── MissionNarrative.tsx
        │           ├── FounderCredibility.tsx
        │           ├── TeamPhotos.tsx
        │           └── ComplianceStatus.tsx
        │
        └── GlobalFooter.tsx
```

---

## 8. FOLDER RESPONSIBILITY BREAKDOWN

| Path | Tanggung Jawab |
|---|---|
| `layouts/RootLayout.tsx` | Host `<Canvas>` persistent + `<Outlet/>`, subscribe ke `useLocation()` untuk trigger camera preset |
| `components/canvas/` | Semua logic Three.js/R3F — tidak boleh import komponen dari `pages/` untuk menghindari circular concern |
| `components/global/` | Komponen lintas halaman (Navbar, Footer, Modal, CTA button, Tooltip) |
| `components/ui/` | Komponen presentational reusable (slider, card, chart) — tidak menyimpan business logic |
| `utils/calculator.ts` | Satu-satunya tempat logika aritmatika simulasi — tidak boleh ada kalkulasi feed cost di tempat lain |
| `store/useHintaluStore.ts` | Zustand store tunggal — lihat Section 2.2 |
| `config/contact.ts` | Nomor WA, template pesan prefilled — satu sumber kebenaran, tidak hardcode di komponen |
| `hooks/useTabVisible.ts` | Custom hook untuk pause idle animation saat tab tidak fokus |

---

## 9. ERROR & EDGE CASE HANDLING

* **WebGL context loss** (device low-end/driver crash): `PersistentScene.tsx` harus subscribe ke event `webglcontextlost` dan menampilkan fallback UI statis (bukan crash blank canvas).
* **`.glb` gagal load:** `<Suspense>` boundary di level `PersistentScene.tsx` menangkap loading state; jika fetch gagal total, tampilkan pesan non-blocking dan lanjutkan render DOM overlay (jangan blokir seluruh halaman karena aset 3D gagal).
* **Slider input di luar rentang wajar:** validasi di level `RangeSlider.tsx` (min/max clamp), bukan di `calculator.ts` — supaya `calculator.ts` tetap fungsi murni tanpa side-effect validasi.

---

**Version:** 1.0
**Document owner:** Abyan Hisyam Al'ammar (Lead Engineer)
