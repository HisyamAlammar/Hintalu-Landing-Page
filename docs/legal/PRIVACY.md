# Hintalu PRIVACY — Privacy & Data Handling Document

> **Document Type:** Privacy Policy Draft & Internal Data Handling Guideline
> **Recommended Path:** `docs/legal/PRIVACY.md`
> **Primary Audience:** Frontend engineer, founder, legal reviewer (sebelum publish resmi)
> **Related Documents:** `docs/product/PRD.md`, `docs/product/COPY.md`
> **Regulatory Basis:** UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)

> **PENTING:** Ini adalah draf kerja teknis untuk kebutuhan development, BUKAN dokumen legal final. Sebelum dipublikasikan sebagai halaman resmi `/kebijakan-privasi`, draf ini sebaiknya direview oleh yang punya kompetensi hukum, terutama karena UU PDP punya konsekuensi administratif dan pidana bagi pelanggaran. Dokumen ini disusun agar development bisa mulai berjalan sambil review legal berlangsung paralel.

---

## 1. MENGAPA DOKUMEN INI DIPERLUKAN SEBELUM DEVELOPMENT

**Update arsitektur (final):** seluruh jalur CTA di platform Hintalu — baik Form Kolaborasi (Investor/Peternak) maupun Daftar Minat Produk (Buyer) — sekarang bermuara ke redirect WhatsApp, bukan submit ke backend/layanan pihak ketiga manapun. Ini menyederhanakan eksposur data secara signifikan: Hintalu tidak pernah menyimpan data pengunjung di server sendiri.

Meski begitu, satu titik tetap perlu diperhatikan:

1. **Form Kolaborasi & Daftar Minat (redirect WhatsApp):** input Nama dan Pesan yang diketik pengguna dipakai untuk menyusun teks pesan WA, lalu membuka `wa.me` link — data ini tidak pernah dikirim ke server manapun milik Hintalu, hanya menjadi bagian dari percakapan WhatsApp antara pengguna dan nomor bisnis Hintalu.
2. **Percakapan WhatsApp itu sendiri** tetap merupakan pemrosesan data pribadi (nomor telepon, isi pesan) yang tersimpan di akun WhatsApp Business Hintalu — ini yang tetap perlu diinformasikan ke pengguna.

Di bawah UU PDP, **pengendali data** (dalam hal ini Hintalu) tetap wajib memberi tahu subjek data soal: data apa yang diproses, untuk apa, disimpan di mana, dan bagaimana cara menghubungi untuk permintaan hapus/akses data — meskipun jalurnya sekarang lebih sederhana (WA saja, tanpa database sendiri).

---

## 2. DATA YANG DIKUMPULKAN

| Sumber | Data | Tujuan |
|---|---|---|
| Form Kolaborasi (Investor/Peternak) | Nama, Pesan bebas — hanya dipakai untuk menyusun teks WA, tidak dikirim ke server manapun | Menindaklanjuti minat kemitraan/investasi via WhatsApp |
| CTA Daftar Minat (Buyer) | Nomor WhatsApp pengguna (terekspos ke aplikasi WA mereka sendiri), isi pesan chat | Komunikasi langsung terkait pendaftaran minat produk |
| Analitik dasar (jika dipasang, mis. Vercel Analytics/Plausible) | Data agregat non-personal (page view, referrer) | Memahami performa halaman, TIDAK untuk profiling individual |

**Catatan arsitektur final:** karena MVP ini 100% serverless/static (TRD Section 1 — no backend server) dan seluruh CTA (baik Investor/Peternak maupun Buyer) sekarang bermuara ke redirect WhatsApp, **tidak diperlukan layanan form-handling pihak ketiga sama sekali** (Formspree dkk tidak jadi dipakai). Nama & Pesan yang diketik user hanya hidup sementara di state React browser untuk menyusun template pesan, lalu hilang begitu tab ditutup — tidak pernah menyentuh server Hintalu maupun pihak ketiga manapun. Ini secara signifikan menyederhanakan kewajiban PDP dibanding skenario form-ke-database.

---

## 3. DRAF TEKS KEBIJAKAN PRIVASI (untuk halaman publik)

```text
KEBIJAKAN PRIVASI HINTALU

Terakhir diperbarui: [tanggal]

1. Data yang Kami Kumpulkan
Saat Anda mengisi Formulir Kolaborasi atau menggunakan tombol "Daftar Minat", nama 
dan pesan yang Anda ketik digunakan untuk menyusun pesan WhatsApp yang akan Anda 
kirim ke nomor bisnis Hintalu. Data ini TIDAK disimpan di server kami — seluruh 
percakapan berlangsung langsung melalui aplikasi WhatsApp Anda dan tersimpan sebagai 
percakapan WhatsApp Business kami.

2. Tujuan Penggunaan Data
Data yang Anda berikan digunakan semata-mata untuk menindaklanjuti minat kemitraan, 
investasi, atau pendaftaran minat produk Anda secara langsung oleh tim Hintalu melalui 
WhatsApp. Kami tidak menjual atau membagikan data Anda kepada pihak ketiga untuk 
tujuan pemasaran tanpa persetujuan Anda.

3. Penyimpanan Data
Kami tidak mengoperasikan server atau database untuk menyimpan data formulir. Data 
hanya tersimpan sebagai riwayat percakapan di WhatsApp Business Hintalu, mengikuti 
kebijakan penyimpanan WhatsApp itu sendiri.

4. Hak Anda
Anda berhak meminta akses, koreksi, atau penghapusan data pribadi Anda yang telah 
kami terima. Silakan hubungi kami melalui [email/WA kontak] untuk permintaan ini.

5. Perubahan Kebijakan
Kebijakan ini dapat diperbarui seiring perkembangan Hintalu. Perubahan akan 
diinformasikan melalui halaman ini.

Kontak: [email resmi Hintalu]
```

---

## 4. IMPLEMENTASI TEKNIS

* Tambahkan route `/kebijakan-privasi` (halaman statis sederhana, tidak perlu masuk Navbar utama — cukup link di Footer, konsisten dengan pola situs lain).
* Link "Kebijakan Privasi" wajib muncul di:
  * Footer global (`GlobalFooter.tsx`)
  * Di bawah Form Kolaborasi (`CollaborationForm.tsx`), sesuai string di `COPY.md` Section 6.
* Checkbox consent eksplisit di Form Kolaborasi direkomendasikan (opsional tapi best practice): `"Saya menyetujui Kebijakan Privasi"` sebelum tombol submit aktif.

---

## 5. TINDAKAN SELANJUTNYA (SEBELUM PUBLISH RESMI)

1. Isi placeholder `[email/WA kontak]`, `[tanggal]` dengan data riil.
2. Idealnya, minta review singkat dari yang paham UU PDP dasar sebelum halaman ini live ke publik — draf ini cukup untuk mulai development, tapi bukan pengganti nasihat hukum resmi.

---

**Version:** 1.0 (Working Draft)
**Document owner:** Abyan Hisyam Al'ammar (Lead Engineer)
