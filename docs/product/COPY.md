# Hintalu COPY — Microcopy & Claim-Safe String Registry

> **Document Type:** Content/Copy Registry (Single Source of Truth)
> **Recommended Path:** `docs/product/COPY.md`
> **Primary Audience:** Frontend engineer, copywriter
> **Related Documents:** `docs/product/PRD.md` Section 11, `Hintalu Regulatory & Food Safety Roadmap.md`

**Aturan penggunaan:** Setiap string di dokumen ini WAJIB dipakai persis (atau melalui `src/content/copy.ts` sebagai constants — lihat Section 5) — tidak boleh diparafrase ulang secara ad-hoc di dalam komponen. Kalau butuh variasi kalimat yang belum ada di sini, tambahkan dulu ke dokumen ini dan review terhadap guardrail regulatory sebelum dipakai di kode.

---

## 1. CLAIM-SAFE TERMS (Wajib Dipakai)

| Konteks | String Resmi | Jangan Pakai |
|---|---|---|
| Arsitektur kandang/pakan | "Controlled Circular Feed Environment" | "100% closed-loop" |
| Target nutrisi telur | "Targeting Omega-3 Enrichment" | "Omega-3 Enriched" (tanpa "targeting") |
| Sistem IoT/CV | "Productivity & Welfare Risk Early Warning" | "Deteksi Penyakit AI", "AI Health Diagnosis" |
| Hasil kalkulator Simulasi | "Modeled Estimate" | "Hasil Terukur", "Data Aktual" |
| Data belum divalidasi lapangan | "Estimasi berbasis model, belum data lapangan terukur" | "Terbukti", "Tercapai" |
| CTA Produk | "Daftar Minat" | "Pesan Sekarang", "Beli Sekarang" |
| Status hygiene/NKV | "Sedang membangun praktik higiene dan traceability yang NKV-ready sejak tahap riset dan pilot awal" | "Tersertifikasi NKV" (kecuali sertifikat sudah terbit) |
| Status sertifikasi lain (halal/organik) | "Sedang dalam proses/perencanaan menuju [sertifikasi]" | "Halal Certified", "Organic Certified" (sebelum ada sertifikat) |
| Section proyeksi Home | "Roadmap Validasi" / badge "Projected" | "Traction", "Hasil Pilot" |
| Status proyek secara umum | "Tahap Riset & Pre-Pilot (Phase 0)" | "Sudah beroperasi", "Sudah terjual di X mitra" |

---

## 2. HOME PAGE STRINGS

### 2.1 Hero
```text
Headline: "Pilih Masa Depan Peternakan Itik Anda"
Sub-kiri (konvensional): "Ketergantungan pakan pabrikan. Biaya naik-turun tak terkendali."
Sub-kanan (Hintalu): "Controlled Circular Feed Environment. Pakan terkontrol, biaya terukur."
```

### 2.2 Bridge (Typography sebelum shatter)
```text
"Pakan mahal. Produktivitas tak menentu."
```

### 2.3 Bridge (Typography setelah reveal)
```text
"Hintalu: Ekosistem Pakan Sirkular untuk Telur Itik Premium."
```

### 2.4 Kenapa Telur Hintalu
```text
Poin 1: "Targeting Omega-3 Enrichment — nutrisi unggul, menyasar standar premium."
Poin 2: "Traceability penuh — setiap batch tercatat dari pakan hingga panen."
CTA: "Lihat Detail Produk →"
```

### 2.5 Core Value Cards
```text
Card 1: "Sensor & Barn Monitoring" — "Suhu, kelembapan, dan kualitas udara kandang terpantau berkelanjutan."
Card 2: "Circular Protein Loop" — "Sumber protein internal yang diproses dengan pemisahan jalur pangan dan pupuk demi keamanan."
Card 3: "Biomass Loop" — "Azolla, Duckweed, Kangkung, dan Moringa sebagai sumber pakan internal terkontrol."
Card 4: "Productivity & Welfare Risk Early Warning" — "Sistem peringatan dini berbasis data, bukan diagnosis medis."
```

### 2.6 Roadmap Validasi
```text
Header: "Roadmap Validasi Hintalu"
Disclaimer wajib (tampil jelas, bukan footnote kecil):
"Seluruh milestone berikut adalah proyeksi rencana, bukan hasil yang telah tercapai."
```

---

## 3. PRODUK PAGE STRINGS

```text
Hero value prop: "Telur Itik Premium dari Sistem Pakan Terkontrol."
Spesifikasi: 
  - "Targeting Omega-3 Enrichment (menunggu validasi laboratorium terakreditasi)"
  - "Traceability per batch produksi"
  - "Dihasilkan dari Controlled Circular Feed Environment"

Rencana Distribusi (header): "Rencana Distribusi & Target Mitra Awal"
Rencana Distribusi (body): 
  "Hintalu saat ini berada pada tahap riset dan pra-pilot. Kami membuka pendaftaran 
   minat awal untuk calon mitra usaha dan pembeli yang tertarik menjadi bagian dari 
   fase validasi pasar berikutnya."

CTA: "Daftar Minat via WhatsApp"
Prefilled WA message: 
  "Halo, saya tertarik mendaftar sebagai calon mitra/pembeli awal Telur Itik Hintalu."
```

---

## 4. SIMULASI PAGE STRINGS

```text
Header: "Simulasi Feed Cost per Egg"
Label output: "Modeled Estimate"
Tooltip (ⓘ) — Internal Feed Ratio:
  "Estimasi biaya internal mengasumsikan biaya produksi (tenaga kerja, listrik, air, 
   penyusutan alat) — bukan pakan gratis. Berdasarkan model, belum data lapangan terukur."
Caption grafik perbandingan:
  "Estimasi berbasis model, bukan data pilot terukur."
```

---

## 5. TENTANG KAMI PAGE STRINGS

```text
Founder Credibility (template, isi sesuai fakta):
  "[Nama Founder] memiliki latar belakang di [bidang teknis relevan], 
   dengan fokus keahlian pada [skill spesifik yang applicable ke Hintalu]."

Status Compliance Badge: "Phase 0 — Research & Pre-Pilot"
Status Compliance Body:
  "Hintalu sedang membangun praktik higiene dan traceability yang NKV-ready 
   sejak tahap riset dan pilot awal."
```

---

## 6. MODAL & FORM STRINGS

```text
Modal header: "Tertarik dengan Hintalu?"
Persona selector: "Investor" | "Mitra Peternak" | "Pelaku Usaha / Buyer"

Form Kolaborasi (Investor/Peternak) — komposer pesan, redirect ke WhatsApp:
  Label Nama: "Nama Lengkap"
  Label Pesan: "Ceritakan kebutuhan/ketertarikan Anda"
  Tombol: "Lanjutkan via WhatsApp"

Template WA prefilled (Investor):
  "Halo, saya [Nama], tertarik sebagai Investor untuk Hintalu. [Pesan dari user]"

Template WA prefilled (Peternak):
  "Halo, saya [Nama], tertarik sebagai Mitra Peternak untuk Hintalu. [Pesan dari user]"

Privacy notice (wajib tampil di bawah form, lihat PRIVACY.md):
  "Data yang Anda isi hanya digunakan untuk menyusun pesan WhatsApp — 
   tidak disimpan di server kami. Lihat Kebijakan Privasi."
  (teks "Kebijakan Privasi" adalah link ke halaman privacy)
```

---

## 7. IMPLEMENTATION NOTE

Untuk implementasi teknis, string-string di atas sebaiknya dipindahkan ke:

```typescript
// src/content/copy.ts
export const COPY = {
  claimSafe: {
    circularFeedEnvironment: "Controlled Circular Feed Environment",
    omega3Targeting: "Targeting Omega-3 Enrichment",
    earlyWarning: "Productivity & Welfare Risk Early Warning",
    modeledEstimate: "Modeled Estimate",
    // ...dst
  },
  home: {
    heroHeadline: "Pilih Masa Depan Peternakan Itik Anda",
    // ...dst
  },
  // ...
} as const;
```

Ini memastikan satu perubahan string (misal setelah sertifikasi NKV terbit dan bahasa perlu di-upgrade) cukup diedit di satu file, bukan dicari manual di seluruh komponen.

---

**Version:** 1.0
**Document owner:** Abyan Hisyam Al'ammar (Lead Engineer)
