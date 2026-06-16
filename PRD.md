# Product Requirements Document (PRD)
## Website Portofolio — Software/Web Developer

| | |
|---|---|
| **Nama Produk** | Website Portofolio Pribadi |
| **Tipe Produk** | Personal Branding / Single-page → Multi-section Website |
| **Versi Dokumen** | 1.0 |
| **Tanggal** | 16 Juni 2026 |
| **Status** | Draft |
| **Tech Stack Utama** | Next.js (Full-stack, App Router) |

---

## 1. Ringkasan Eksekutif

Dokumen ini mendefinisikan kebutuhan untuk membangun **website portofolio** yang menampilkan keahlian, proyek, dan pengalaman seorang Software/Web Developer. Tujuannya adalah menghadirkan personal branding yang **minimalis, profesional, dan modern**, dengan sentuhan visual berupa **warna gradient** yang menarik namun tetap elegan dan tidak berlebihan.

Website ini menjadi titik kontak utama bagi recruiter, calon klien, dan sesama developer untuk menilai kapabilitas pemilik portofolio secara cepat dan meyakinkan.

---

## 2. Latar Belakang & Tujuan

### 2.1 Latar Belakang
Seorang developer membutuhkan satu kanal terpusat yang merepresentasikan kemampuan teknis dan hasil karyanya. CV teks saja tidak cukup untuk menunjukkan kualitas pekerjaan dan rasa estetika seorang developer. Website portofolio yang dirancang baik menjadi bukti nyata (proof of work) sekaligus alat personal branding.

### 2.2 Tujuan (Goals)
- Menampilkan identitas, keahlian, dan proyek secara profesional dalam satu tempat.
- Memberi kesan pertama yang kuat dalam **< 5 detik** kunjungan.
- Memudahkan recruiter/klien untuk menghubungi pemilik portofolio.
- Menjadi showcase kemampuan teknis (kualitas kode website itu sendiri menjadi bukti).

### 2.3 Objectives (terukur)
- Skor **Lighthouse ≥ 90** untuk Performance, Accessibility, Best Practices, dan SEO.
- **Largest Contentful Paint (LCP) < 2,5 detik** pada koneksi 4G.
- Conversion: minimal **5%** pengunjung melakukan aksi kontak (klik email/CTA).
- Bounce rate halaman utama **< 50%**.

---

## 3. Target Pengguna

| Persona | Kebutuhan Utama | Implikasi Desain |
|---|---|---|
| **Recruiter / HR** | Menilai kandidat cepat, akses CV & kontak | CTA "Download CV" & "Contact" mudah ditemukan; ringkasan skill di atas (above the fold) |
| **Calon Klien** | Melihat hasil kerja & kredibilitas | Showcase proyek dengan studi kasus dan hasil terukur |
| **Sesama Developer** | Menilai kualitas teknis & stack | Link GitHub, detail teknologi tiap proyek, kode bersih |

---

## 4. Ruang Lingkup

### 4.1 Termasuk (In Scope)
- Halaman/section: Hero, About, Skills, Projects, Experience, Contact.
- Formulir kontak fungsional (mengirim email).
- Mode terang & gelap (light/dark mode).
- Desain responsif (mobile, tablet, desktop).
- Optimasi SEO dasar & metadata.

### 4.2 Tidak Termasuk (Out of Scope) — Fase 1
- Sistem blog/CMS dinamis penuh (opsional di Fase 2).
- Autentikasi pengguna / dashboard admin.
- Multi-bahasa (i18n) — opsional Fase 2.
- E-commerce atau pembayaran.

---

## 5. Sitemap & Struktur Halaman

```
/ (Home — single page scroll)
├── #hero        → Nama, tagline, CTA utama
├── #about       → Ringkasan diri + foto/ilustrasi
├── #skills      → Tech stack & tools
├── #projects    → Daftar proyek unggulan
├── #experience  → Timeline pengalaman & pendidikan
└── #contact     → Form kontak + sosial media

/projects/[slug]  → Halaman detail proyek (studi kasus)
/resume           → (opsional) Halaman/PDF CV
```

---

## 6. Functional Requirements

Prioritas menggunakan metode **MoSCoW** (Must / Should / Could / Won't).

| ID | Section / Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| FR-01 | **Hero** | Nama, role/tagline, animasi halus, CTA "Lihat Proyek" & "Hubungi Saya" | Must |
| FR-02 | **About** | Bio singkat (2–3 paragraf), foto/ilustrasi, highlight nilai jual | Must |
| FR-03 | **Skills** | Daftar bahasa, framework, dan tools dikelompokkan per kategori | Must |
| FR-04 | **Projects (list)** | Grid kartu proyek: thumbnail, judul, deskripsi singkat, tag teknologi, link demo & repo | Must |
| FR-05 | **Project Detail** | Studi kasus: problem, solusi, peran, teknologi, hasil, galeri gambar | Should |
| FR-06 | **Experience** | Timeline pengalaman kerja/organisasi & pendidikan | Should |
| FR-07 | **Contact Form** | Field nama, email, pesan; validasi; kirim via API route; notifikasi sukses/gagal | Must |
| FR-08 | **Social Links** | Tautan GitHub, LinkedIn, email, dll. | Must |
| FR-09 | **Dark/Light Mode** | Toggle tema dengan preferensi tersimpan | Should |
| FR-10 | **Download CV** | Tombol unduh CV (PDF) | Should |
| FR-11 | **Smooth Navigation** | Navbar sticky dengan smooth scroll & active state | Should |
| FR-12 | **Blog/Writing** | Daftar artikel teknis (MDX) | Could |
| FR-13 | **Multi-bahasa (i18n)** | ID/EN switch | Won't (Fase 1) |

---

## 7. Design Requirements

### 7.1 Prinsip Desain
- **Minimalis** — banyak ruang kosong (white space), hierarki visual jelas, tanpa elemen dekoratif berlebihan.
- **Profesional** — konsisten, rapi, tipografi terbaca, kontras yang aman.
- **Modern** — sudut membulat (rounded), bayangan halus, micro-interaction, glassmorphism ringan jika sesuai.
- **Gradient sebagai aksen, bukan dominan** — gradient dipakai pada elemen kunci (judul, tombol, latar hero, garis pembatas), bukan menutupi seluruh halaman, agar tetap elegan.

### 7.2 Palet Warna Gradient (rekomendasi)
Pilih salah satu sebagai *primary gradient*. Disediakan dalam mode terang & gelap.

**Opsi A — Indigo → Violet → Fuchsia (energik & modern)**
```
#6366F1  →  #8B5CF6  →  #D946EF
linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #D946EF 100%)
```

**Opsi B — Blue → Teal (kalem & profesional)**
```
#0EA5E9  →  #06B6D4  →  #14B8A6
linear-gradient(135deg, #0EA5E9 0%, #06B6D4 50%, #14B8A6 100%)
```

**Opsi C — Sunset (hangat & berani)**
```
#F97316  →  #EC4899  →  #8B5CF6
linear-gradient(135deg, #F97316 0%, #EC4899 50%, #8B5CF6 100%)
```

**Warna Netral Pendukung**
| Peran | Light Mode | Dark Mode |
|---|---|---|
| Background | `#FFFFFF` / `#F8FAFC` | `#0A0A0F` / `#111827` |
| Surface (card) | `#F1F5F9` | `#1F2937` |
| Teks utama | `#0F172A` | `#F8FAFC` |
| Teks sekunder | `#64748B` | `#94A3B8` |
| Border | `#E2E8F0` | `#334155` |

### 7.3 Tipografi
- **Heading:** font sans-serif modern dengan karakter, mis. *Inter*, *Geist*, *Sora*, atau *Space Grotesk*.
- **Body:** *Inter* atau *Geist* untuk keterbacaan tinggi.
- Skala tipografi konsisten (mis. 12 / 14 / 16 / 20 / 24 / 32 / 48 px).
- Judul hero boleh memakai gradient text (`background-clip: text`).

### 7.4 Layout & Spacing
- Sistem grid 12 kolom, max-width konten **1200–1280px**.
- Spacing berbasis kelipatan **4px / 8px**.
- Border-radius konsisten (mis. `0.75rem` untuk kartu, `9999px` untuk tombol pill).

### 7.5 Motion & Interaksi
- Animasi masuk saat scroll (fade/slide) yang halus, durasi **150–300ms**.
- Hover state pada tombol & kartu (sedikit lift + perubahan gradient/bayangan).
- Hormati `prefers-reduced-motion` untuk aksesibilitas.

---

## 8. Non-Functional Requirements

| ID | Kategori | Kebutuhan |
|---|---|---|
| NFR-01 | **Performance** | LCP < 2,5s; CLS < 0,1; Lighthouse Performance ≥ 90 |
| NFR-02 | **Responsiveness** | Tampil baik di breakpoint 360px, 768px, 1024px, 1440px |
| NFR-03 | **Accessibility** | Memenuhi WCAG 2.1 AA: kontras min. 4.5:1, navigasi keyboard, alt text, focus visible |
| NFR-04 | **SEO** | Metadata lengkap, Open Graph, sitemap.xml, robots.txt, structured data |
| NFR-05 | **Security** | Validasi & sanitasi input form, rate limiting endpoint, HTTPS, env variable untuk secret |
| NFR-06 | **Kompatibilitas** | Mendukung 2 versi terakhir Chrome, Firefox, Safari, Edge |
| NFR-07 | **Maintainability** | Struktur komponen modular, kode bersih, konten mudah diperbarui |

---

## 9. Technical Requirements

### 9.1 Stack
- **Framework:** Next.js (App Router) — full-stack, mendukung Server Components & API Routes.
- **Bahasa:** TypeScript.
- **Styling:** Tailwind CSS (+ opsional shadcn/ui untuk komponen).
- **Animasi:** Framer Motion (animasi) / CSS transitions.
- **Icon:** lucide-react.

### 9.2 Data & Konten
- Konten proyek & pengalaman disimpan sebagai **data lokal (TypeScript/JSON)** atau **MDX** untuk fleksibilitas — tanpa database di Fase 1.
- Gambar dioptimasi via komponen `next/image`.

### 9.3 Formulir Kontak (Full-stack)
- Menggunakan **Next.js API Route / Server Action** untuk memproses submit.
- Pengiriman email via layanan seperti **Resend / Nodemailer + SMTP**.
- Validasi sisi server (mis. **Zod**) + proteksi spam (honeypot / rate limit).

### 9.4 Deployment & Tooling
- **Hosting:** Vercel (rekomendasi, native untuk Next.js) — domain kustom.
- **Version control:** Git + GitHub.
- **Analytics:** Vercel Analytics atau Google Analytics.
- **CI:** Build & preview otomatis pada setiap push/PR.

### 9.5 Struktur Folder (acuan)
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── projects/[slug]/page.tsx
│   └── api/contact/route.ts
├── components/         # Komponen UI (Hero, Navbar, Card, dst.)
├── content/            # Data proyek & pengalaman (MDX/TS)
├── lib/                # Helper, validasi (zod), util
└── styles/             # globals.css, token tema
```

---

## 10. Content Requirements

Konten yang perlu disiapkan oleh pemilik portofolio:
- Nama lengkap, role/title, tagline 1 kalimat.
- Bio singkat (2–3 paragraf) + foto profil profesional.
- Daftar skill (bahasa, framework, tools).
- 3–6 proyek unggulan: judul, deskripsi, peran, teknologi, link demo/repo, screenshot.
- Riwayat pengalaman & pendidikan.
- Tautan sosial (GitHub, LinkedIn, dll.) & email.
- File CV (PDF).

---

## 11. Success Metrics (KPI)

| Metrik | Target |
|---|---|
| Lighthouse (semua kategori) | ≥ 90 |
| LCP | < 2,5 detik |
| Bounce rate (Home) | < 50% |
| Conversion (aksi kontak) | ≥ 5% pengunjung |
| Waktu rata-rata di halaman | ≥ 45 detik |

---

## 12. Timeline / Milestones (estimasi)

| Fase | Aktivitas | Estimasi |
|---|---|---|
| 1. Perencanaan | Finalisasi konten, wireframe, pilih palet gradient | 2–3 hari |
| 2. Setup | Inisialisasi Next.js, Tailwind, struktur, tema | 1–2 hari |
| 3. Pengembangan UI | Bangun semua section & komponen | 4–6 hari |
| 4. Integrasi | Form kontak, API route, animasi | 2–3 hari |
| 5. QA & Optimasi | Responsif, aksesibilitas, performa, SEO | 2 hari |
| 6. Deploy | Hosting Vercel + domain + analytics | 1 hari |

---

## 13. Asumsi, Batasan & Risiko

### Asumsi
- Konten (teks, gambar, CV) disediakan oleh pemilik portofolio.
- Tidak diperlukan database untuk Fase 1.

### Batasan
- Anggaran terbatas → memanfaatkan tier gratis (Vercel, Resend).
- Tanpa CMS dinamis pada Fase 1; perubahan konten melalui edit kode/MDX.

### Risiko & Mitigasi
| Risiko | Mitigasi |
|---|---|
| Gradient berlebihan menurunkan kesan profesional | Gunakan gradient sebagai aksen + cek kontras teks |
| Performa turun karena gambar besar | Optimasi `next/image`, format WebP/AVIF, lazy load |
| Spam pada form kontak | Honeypot + rate limiting + validasi server |
| Aksesibilitas terabaikan | Audit WCAG AA sebelum rilis |

---

## 14. Lampiran — Checklist Sebelum Rilis

- [ ] Semua section tampil benar di mobile, tablet, desktop
- [ ] Dark/light mode berfungsi & kontras aman
- [ ] Form kontak mengirim email dengan sukses
- [ ] Metadata & Open Graph terisi (judul, deskripsi, gambar)
- [ ] sitemap.xml & robots.txt tersedia
- [ ] Lighthouse ≥ 90 di semua kategori
- [ ] Tautan eksternal valid & membuka tab baru
- [ ] Domain kustom + HTTPS aktif
- [ ] Analytics terpasang

---

*Dokumen ini bersifat acuan dan dapat disesuaikan seiring perkembangan kebutuhan.*
