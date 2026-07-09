# Hintalu TRD — Technical Requirements Document

> **Document Type:** Technical Requirements Document
> **Recommended Path:** `docs/engineering/trd.md`
> **Product:** Hintalu Digital Platform (Landing Page & Simulation SPA)
> **System Type:** High-Performance Interactive 3D Web Platform & Client-Side Simulator
> **Primary Stack:** React + TypeScript + Vite, React Three Fiber, GSAP, Tailwind CSS
> **Primary Audience:** Frontend engineer, UI/UX developer, and technical lead
> **Related Documents:** `docs/product/prd.md`, `Hintalu Data Room & Metrics Dictionary.md`, `Hintalu Unit Economics & Financial Model.md`, `Hintalu Regulatory & Food Safety Roadmap.md`, `Hintalu Farm Operations SOP.md`

---

## 1. TECHNICAL OBJECTIVE

The purpose of this TRD is to define how the Hintalu Landing Page and Simulation SPA should be technically implemented.

The MVP must support:
* **Persistent WebGL Architecture:** Memisahkan lapisan render 3D dari lapisan navigasi agar transisi antar halaman terasa instan, dengan sistem kamera preset per rute.
* **Client-Side Routing:** Menggunakan `react-router-dom` v6 untuk navigasi SPA murni (Home, Produk, Teknologi, Simulasi, Tentang Kami).
* **Pinned Scroll Choreography:** Menautkan DOM *scroll* ke manipulasi objek 3D `.glb` (Ducks & Egg) dan tipografi *letter-shatter* menggunakan GSAP dan React Three Fiber, seluruhnya digerakkan oleh satu progress value scroll tunggal.
* **UI Components:** Eksekusi *Infinite Auto-Scrolling Cards* (Bento Grid) dan UI *Glassmorphism* yang ringan untuk *browser*.
* **Zero-Latency Simulation:** Kalkulasi *Feed Cost per Egg* dan margin dilakukan 100% di sisi klien menggunakan TypeScript, dengan model biaya yang merefleksikan struktur biaya riil (bukan diskon arbitrer), menghasilkan pembaruan grafik secara instan.
* **Claim-Safe Copywriting:** Menyematkan label keamanan data ("Modeled Estimate") pada UI hasil kalkulasi dan komponen tooltip transparansi asumsi yang reusable.
* **Scalable CTA Component:** Komponen CTA produk yang saat ini berjalan mode WhatsApp, namun dapat di-upgrade ke form popup tanpa refactor besar.

The system must be lightweight, reliable, and not overengineered.

MVP must not include:
* Backend API Server (Node.js/Python).
* Full PostgreSQL database (deferred to Farm OS phase).
* User authentication / Complex RBAC.
* Payment/checkout processing.

---

## 2. FINAL TECHNOLOGY STACK

### 2.1 Frontend
* React.js + TypeScript + Vite (Build & HMR).
* **Router:** `react-router-dom` v6 (menggunakan `createBrowserRouter`).
* **3D Engine:** Three.js & React Three Fiber (R3F) + `@react-three/drei`.
* **Animation & Transition:** GSAP (ScrollTrigger) & Framer Motion (`<AnimatePresence>`).
* **Charting:** Recharts (untuk grafik perbandingan biaya pada Simulasi).
* **Styling:** Tailwind CSS.

### 2.2 Dev Environment & Deployment
* **Architecture Concept:** 100% Serverless / Static SPA.
* **Production Deployment:** Vercel atau Netlify. Karena tidak ada *backend*, platform hanya mem-*build* artefak HTML/JS/CSS statis.

---

## 3. ARCHITECTURE PRINCIPLES

### 3.1 The "Persistent Canvas" Pattern
Elemen `<Canvas>` dari WebGL **tidak boleh** berada di dalam komponen rute spesifik (seperti `Home.tsx`). Kanvas harus diletakkan di *Root Layout* (`App.tsx`) dengan nilai `z-index` terendah, sementara `<Outlet />` dari React Router berada di atasnya. Ini memastikan perpindahan URL tidak me-*restart* *rendering* aset 3D.

### 3.2 Camera Preset per Route
Alih-alih hardcode transisi kamera satu-per-satu, gunakan sistem preset terpusat di `PersistentScene.tsx`:

```typescript
interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
  focusObject: string;
}

const CAMERA_PRESETS: Record<string, CameraPreset> = {
  "/": { position: [0, 0, 5], target: [0, 0, 0], focusObject: "duck-bridge" },
  "/simulasi": { position: [2, 1, 3], target: [0, 0, 0], focusObject: "dashboard-static" },
  "/produk": { position: [-1.5, 0.5, 2.5], target: [0, 0.2, 0], focusObject: "egg-hero" },
};
```

`useLocation()` dari `react-router-dom` men-trigger transisi kamera (GSAP atau lerp manual via `useThree`) ke preset yang sesuai path saat ini. Transisi kamera bersifat *one-shot* (triggered by route change), terpisah dari idle animation berkelanjutan (misal rotasi egg di halaman Produk) yang berjalan independen selama komponen ter-mount.

**Performance guard:** idle animation 3D wajib di-pause ketika `document.visibilitychange` mendeteksi tab tidak fokus, untuk menghindari pemborosan CPU/battery.

### 3.3 Seamless Route Transitions
Gunakan Framer Motion pada tingkat rute. Saat navigasi, *state* komponen saat ini akan `fade-out`, kamera 3D di latar belakang bergerak ke preset baru, lalu komponen rute baru akan `fade-in`.

### 3.4 Scroll Choreography via Single Progress Value
Letter-shatter typography, posisi X itik, dan scale egg **tidak boleh** di-drive oleh observer terpisah (rawan desync). Semua di-drive oleh satu `ScrollTrigger` dengan `scrub: true`, menghasilkan satu progress value (0–1) yang menjadi input bagi seluruh sub-animasi:

```typescript
// Precompute posisi huruf saat mount, bukan tiap frame
const letterPositions = useMemo(() => computeLetterPositions(headlineText), [headlineText]);

// Progress value tunggal dari GSAP ScrollTrigger
function onScrollProgress(progress: number) {
  duckPositionX = lerp(startX, endX, progress);
  letterPositions.forEach((letter, i) => {
    const letterProgress = clamp((progress - letter.triggerStart) / letter.triggerRange, 0, 1);
    letter.opacity = 1 - letterProgress; // shatter phase
  });
  eggScale = progress >= COLLISION_POINT ? lerp(0, 1, (progress - COLLISION_POINT) / (1 - COLLISION_POINT)) : 0;
}
```

Efek shatter dibuat dengan cara memetakan posisi X itik terhadap progress scroll — **bukan** collision detection fisik (bounding box check tiap frame), karena itu mahal secara komputasi dan fragile terhadap re-render.

### 3.5 Client-Side Computation Logic
Semua perhitungan pada halaman Simulasi menggunakan logika TypeScript murni (`useMemo` atau fungsi utilitas statis). Perubahan *slider* langsung meng-*update* *state* React tanpa perlu *debouncing* API.

---

## 4. REPOSITORY STRUCTURE

```text
hintalu-digital-platform/
├── package.json
├── vite.config.ts
└── src/
    ├── assets/
    │   └── models/ (duck.glb, egg.glb)
    ├── components/
    │   ├── global/
    │   │   ├── FloatingNavbar.tsx
    │   │   ├── GlobalFooter.tsx
    │   │   ├── CtaModal.tsx (conditional per persona)
    │   │   ├── ProductCtaButton.tsx (mode: "whatsapp" | "modal-form")
    │   │   └── InfoTooltip.tsx (reusable, untuk transparansi asumsi)
    │   ├── ui/ (ScrollingCards.tsx, BentoGrid.tsx, RangeSlider.tsx, ComparisonChart.tsx)
    │   └── canvas/ (PersistentScene.tsx, Duck.tsx, Egg.tsx)
    ├── pages/
    │   ├── Home.tsx
    │   ├── Produk.tsx
    │   ├── Teknologi.tsx
    │   ├── Simulasi.tsx
    │   └── TentangKami.tsx
    ├── layouts/
    │   └── RootLayout.tsx (Contains <Canvas> and <Outlet/>)
    ├── utils/
    │   └── calculator.ts (TypeScript arithmetic logic for Simulation)
    ├── config/
    │   └── contact.ts (WhatsApp number, prefilled messages)
    ├── router.tsx
    └── main.tsx
```

---

## 5. SIMULATION LOGIC STANDARD (TYPESCRIPT)

Alih-alih menggunakan API, aplikasi menggunakan utilitas fungsi TypeScript murni di `src/utils/calculator.ts`. Formula berikut disusun berdasarkan *Hintalu Unit Economics & Financial Model* (Section 8–9) dan *Hintalu Data Room & Metrics Dictionary* (Section 3.1), bukan asumsi arbitrer.

### 5.1 Interface Contract

```typescript
interface SimulationInput {
  duckCount: number;
  internalFeedRatio: number; // Percentage 0-100
  commercialFeedPricePerKg: number; // default asumsi: IDR 10,000
  feedIntakePerDuckPerDay: number; // default asumsi: 0.13 kg (dari Data Room)
  eggsPerDuckPerDay: number; // default asumsi: 0.65 (dari Data Room)
}

interface SimulationOutput {
  conventionalFeedCostPerEgg: number;
  hintaluFeedCostPerEgg: number;
  feedCostReductionPercent: number;
  projectedGrossMarginPercent: number;
  dataSourceType: "Modeled Estimate";
  assumptionNote: string; // ditampilkan via InfoTooltip
}
```

### 5.2 Implementation Example

Fungsi ini dipanggil langsung di dalam komponen `Simulasi.tsx` setiap kali slider berubah.

```typescript
// Konstanta asumsi — didokumentasikan secara eksplisit, bukan magic number tersembunyi.
// Internal feed TIDAK gratis: mencakup tenaga kerja, listrik, air, penyusutan alat,
// sesuai prinsip "Correct Feed Cost Logic" (Unit Economics & Financial Model, Section 9.4).
const INTERNAL_FEED_COST_RATIO_ASSUMPTION = 0.6; // internal feed cost diasumsikan 60% dari harga komersial

export function calculateEconomics(input: SimulationInput): SimulationOutput {
  const {
    duckCount,
    internalFeedRatio,
    commercialFeedPricePerKg,
    feedIntakePerDuckPerDay,
    eggsPerDuckPerDay,
  } = input;

  // Baseline konvensional (Unit Economics Section 9.1 & Data Room Section 3.1)
  const conventionalDailyFeedCost = duckCount * feedIntakePerDuckPerDay * commercialFeedPricePerKg;
  const conventionalFeedCostPerEgg = conventionalDailyFeedCost / (duckCount * eggsPerDuckPerDay);

  // Model Hintalu: sebagian pakan digantikan pakan internal dengan biaya produksi riil,
  // bukan potongan harga arbitrer dari harga komersial.
  const internalRatio = internalFeedRatio / 100;
  const blendedFeedCostPerKg =
    internalRatio * (commercialFeedPricePerKg * INTERNAL_FEED_COST_RATIO_ASSUMPTION) +
    (1 - internalRatio) * commercialFeedPricePerKg;

  const hintaluDailyFeedCost = duckCount * feedIntakePerDuckPerDay * blendedFeedCostPerKg;
  const hintaluFeedCostPerEgg = hintaluDailyFeedCost / (duckCount * eggsPerDuckPerDay);

  // Feed Cost Reduction Formula (Unit Economics Section 9.5)
  const feedCostReductionPercent =
    ((conventionalFeedCostPerEgg - hintaluFeedCostPerEgg) / conventionalFeedCostPerEgg) * 100;

  return {
    conventionalFeedCostPerEgg: Math.round(conventionalFeedCostPerEgg),
    hintaluFeedCostPerEgg: Math.round(hintaluFeedCostPerEgg),
    feedCostReductionPercent: Math.round(feedCostReductionPercent),
    projectedGrossMarginPercent: Math.round(feedCostReductionPercent), // placeholder, refine saat harga jual final ditentukan
    dataSourceType: "Modeled Estimate",
    assumptionNote:
      "Estimasi biaya internal mengasumsikan biaya produksi (tenaga kerja, listrik, air, penyusutan alat) — bukan pakan gratis. Berdasarkan model, belum data lapangan terukur.",
  };
}
```

**Catatan penting:** `INTERNAL_FEED_COST_RATIO_ASSUMPTION` adalah satu-satunya angka asumsi yang perlu divalidasi lebih lanjut seiring data pilot masuk. Nilai ini harus didefinisikan sebagai konstanta bernama (bukan angka literal tersembunyi di dalam formula) persis agar mudah diaudit dan diperbarui.

---

## 6. UX & PERFORMANCE REQUIREMENTS

### 6.1 Component Level Performance
* **Infinite Scrolling Cards:** Animasi `translateX` pada kartu Core Value/Teknologi harus menggunakan CSS murni (hardware acceleration via `transform`/`translate3d`). Event `hover:[animation-play-state:paused]` diterapkan pada kontainer.
* **React State Updates:** Karena kalkulasi berjalan di client-side, pastikan grafik atau elemen numerik hasil simulasi diisolasi ke dalam komponen tersendiri (`ComparisonChart.tsx`) untuk mencegah re-render seluruh halaman saat slider digeser.

### 6.2 3D Optimization
* Kompres aset `.glb` menggunakan Draco compression.
* Gunakan `<Suspense>` dari React untuk menampilkan loader UI global yang mencegah interaksi sampai seluruh mesh WebGL siap.
* Idle rotation animation (misal egg di halaman Produk) menggunakan amplitudo kecil dan di-pause saat tab tidak fokus (lihat Section 3.2).

### 6.3 Device-Tier Fallback
Untuk device dengan performa rendah (deteksi kasar via `navigator.hardwareConcurrency` atau `prefers-reduced-motion`), efek letter-shatter dapat disederhanakan menjadi crossfade biasa untuk menjaga skor Lighthouse Performance > 85.

---

## 7. CLAIM-SAFETY BUSINESS RULES

UI dan copywriting harus mematuhi batasan berikut, merujuk pada *Hintalu Regulatory & Food Safety Roadmap*:

* Dilarang menggunakan istilah absolut seperti "100% closed-loop" (Ganti dengan: "Controlled Circular Feed Environment").
* Label hasil kalkulator wajib menampilkan teks "Modeled Estimate" beserta `InfoTooltip` penjelasan asumsi.
* CTA produk wajib menggunakan bahasa "Daftar Minat", bukan "Pesan Sekarang" — karena Hintalu berada di Phase 0 (Research & Pre-Pilot), belum ada penjualan komersial aktif.
* Dilarang klaim "tersertifikasi" (NKV, halal, organik) sebelum sertifikat resmi terbit. Gunakan bahasa "sedang membangun praktik ... yang ready sejak tahap pilot".
* Section proyeksi/roadmap (Home) wajib menggunakan visual style yang berbeda secara jelas dari representasi data pilot real (misal dashed-line chart, badge "Projected").

---

## 8. MVP RELEASE CHECKLIST

MVP is technically accepted when:

- [ ] Arsitektur Persistent Canvas berfungsi sempurna, termasuk sistem `CAMERA_PRESETS` per rute.
- [ ] GSAP mengatur translasi X pada itik 3D saat pengguna melakukan scroll, dengan letter-shatter typography yang scrub sinkron terhadap satu progress value.
- [ ] Egg 3D interaktif (drag-to-rotate) aktif setelah scroll timeline Bridge selesai.
- [ ] Infinite Auto-Scrolling Cards berjalan dan merespons interaksi hover.
- [ ] Form Modal CTA muncul tepat di tengah layar dengan backdrop blur, dengan percabangan conditional per persona (Investor/Peternak vs Pelaku Usaha).
- [ ] Halaman `/produk` tayang dengan `ProductCtaButton` mode "whatsapp" berfungsi dan siap di-switch ke "modal-form".
- [ ] Global Footer di-render di bawah setiap halaman (Home, Produk, Teknologi, Simulasi, Tentang Kami).
- [ ] Kalkulator simulasi TypeScript merespons pergeseran slider tanpa jeda (0ms), formula merefleksikan biaya internal riil (bukan diskon arbitrer), dan menampilkan grafik perbandingan + tooltip asumsi.
- [ ] Tidak ada referensi, library, atau script backend yang tertinggal di dalam repositori.
- [ ] Skor Google Lighthouse (Performance, SEO) > 85.

---

**Version:** 3.0 (Multi-Persona & Regulatory-Grounded Revision)
**Document owner:** Abyan Hisyam Al'ammar (Lead Engineer)
