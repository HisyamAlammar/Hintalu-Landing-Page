/**
 * COPY REGISTRY — Single Source of Truth
 * Setiap string claim-safe WAJIB dipakai persis dari sini.
 * Referensi: docs/product/COPY.md
 */
export const COPY = {
  claimSafe: {
    circularFeedEnvironment: "Controlled Circular Feed Environment",
    omega3Targeting: "Targeting Omega-3 Enrichment",
    earlyWarning: "Productivity & Welfare Risk Early Warning",
    modeledEstimate: "Modeled Estimate",
    estimasiModel: "Estimasi berbasis model, belum data lapangan terukur",
    daftarMinat: "Daftar Minat",
    nkvReady: "Sedang membangun praktik higiene dan traceability yang NKV-ready sejak tahap riset dan pilot awal",
    phase0: "Tahap Riset & Pre-Pilot (Phase 0)",
  },
  home: {
    heroHeadline: "Pilih Masa Depan Peternakan Itik Anda",
    heroSubKiri: "Ketergantungan pakan pabrikan. Biaya naik-turun tak terkendali.",
    heroSubKanan: "Controlled Circular Feed Environment. Pakan terkontrol, biaya terukur.",
    bridgeBefore: "Pakan mahal. Produktivitas tak menentu.",
    bridgeAfter: "Hintalu: Ekosistem Pakan Sirkular untuk Telur Itik Premium.",
    kenapaP1: "Targeting Omega-3 Enrichment — nutrisi unggul, menyasar standar premium.",
    kenapaP2: "Traceability penuh — setiap batch tercatat dari pakan hingga panen.",
    kenapaCta: "Lihat Detail Produk →",
    coreValueCards: [
      { title: "Sensor & Barn Monitoring", desc: "Suhu, kelembapan, dan kualitas udara kandang terpantau berkelanjutan." },
      { title: "Circular Protein Loop", desc: "Sumber protein internal yang diproses dengan pemisahan jalur pangan dan pupuk demi keamanan." },
      { title: "Biomass Loop", desc: "Azolla, Duckweed, Kangkung, dan Moringa sebagai sumber pakan internal terkontrol." },
      { title: "Productivity & Welfare Risk Early Warning", desc: "Sistem peringatan dini berbasis data, bukan diagnosis medis." },
    ],
    roadmapHeader: "Roadmap Validasi Hintalu",
    roadmapDisclaimer: "Seluruh milestone berikut adalah proyeksi rencana, bukan hasil yang telah tercapai.",
  },
  produk: {
    heroValueProp: "Telur Itik Premium dari Sistem Pakan Terkontrol.",
    specs: [
      "Targeting Omega-3 Enrichment (menunggu validasi laboratorium terakreditasi)",
      "Traceability per batch produksi",
      "Dihasilkan dari Controlled Circular Feed Environment",
    ],
    distribusiHeader: "Rencana Distribusi & Target Mitra Awal",
    distribusiBody: "Hintalu saat ini berada pada tahap riset dan pra-pilot. Kami membuka pendaftaran minat awal untuk calon mitra usaha dan pembeli yang tertarik menjadi bagian dari fase validasi pasar berikutnya.",
    cta: "Daftar Minat via WhatsApp",
    prefillWa: "Halo, saya tertarik mendaftar sebagai calon mitra/pembeli awal Telur Itik Hintalu.",
  },
  simulasi: {
    header: "Simulasi Feed Cost per Egg",
    labelOutput: "Modeled Estimate",
    tooltipInternal: "Estimasi biaya internal mengasumsikan biaya produksi (tenaga kerja, listrik, air, penyusutan alat) — bukan pakan gratis. Berdasarkan model, belum data lapangan terukur.",
    captionGrafik: "Estimasi berbasis model, bukan data pilot terukur.",
  },
  tentangKami: {
    founderTemplate: (nama: string, bidang: string, skill: string) =>
      `${nama} memiliki latar belakang di ${bidang}, dengan fokus keahlian pada ${skill}.`,
    complianceBadge: "Phase 0 — Research & Pre-Pilot",
    complianceBody: "Hintalu sedang membangun praktik higiene dan traceability yang NKV-ready sejak tahap riset dan pilot awal.",
  },
  modal: {
    header: "Tertarik dengan Hintalu?",
    personas: ["Investor", "Mitra Peternak", "Pelaku Usaha / Buyer"] as const,
    formNama: "Nama Lengkap",
    formPesan: "Ceritakan kebutuhan/ketertarikan Anda",
    formSubmit: "Lanjutkan via WhatsApp",
    privacyNotice: "Data yang Anda isi hanya digunakan untuk menyusun pesan WhatsApp — tidak disimpan di server kami.",
    privacyLink: "Lihat Kebijakan Privasi.",
  },
} as const;
