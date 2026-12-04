# Landing Page PPDB SMK Bina Nusantara — Project Planning & Design Brief

## Project Overview
- **Nama proyek**: Landing Page PPDB SMK Bina Nusantara
- **Identitas sekolah**: Single-school (SMK only)
- **Jenjang**: SMK saja
- **Tahun ajaran**: 2027/2028
- **Target pengguna**: Calon siswa, orang tua/wali, pengunjung informasi sekolah
- **Karakter desain**: Premium, Modern, Elegan, Profesional, Informative, Responsif
- **Design tool**: FigCraft
- **Lingkup**: Project Planning & Design Brief hanya (tidak ada coding/instalasi/backend/database)

## Teknologi yang Telah Ditentukan (akan diimplementasikan tahap selanjutnya)
- Frontend: React, Vite, JavaScript, Tailwind CSS, shadcn/ui
- Backend: Node.js, Express.js, JavaScript ES Modules
- Database: PostgreSQL, Prisma ORM
- API: REST API dengan format JSON

## Desain Token System

### Color Palette (4-6 named hex values)
Primary suggestions for Premium/Modern/SMK identity:
- `--color-brand-primary`: #1e293b (Deep navy — professional, trust)
- `--color-brand-secondary`: #3b82f6 (Bright blue — modern accent)
- `--color-background-page`: #f8fafc (Light slate, warm cream alternative: #f4f1ea)
- `--color-background-card`: #ffffff (White, or #f1f5f9 for subtle depth)
- `--color-text-primary`: #0f172a (Very dark navy for readability)
- `--color-text-secondary`: #64748b (Muted slate for secondary text)

**Note**: Avoid warm cream (#F4F1EA) and terracotta (#D97757) defaults — this brief demands premium modern, not generic AI defaults.

### Typography
- **Typeface family**: One deliberate family, or two clearly distinct
- Suggestions for professional/elegant SMK identity:
  - Display/headline: *Playfair Display* (serif, elegant, high contrast) — or *Merriweather* for readability
  - Body: *Inter* (sans-serif, highly readable, modern) — or *Source Sans 3*
- Type scale following *The Elements of Typographic Style* guidance
- Line length: <80 characters for body text
- Serif body: slightly more line-height than sans-serif

### Layout Concept
- **Alignment**: Left-aligned main content, center-aligned hero headline for impact
- **Grid structure**: 12-column responsive grid, gutters consistent
- **Section spacing**: Consistent vertical rhythm (4rem or 6rem increments)
- **Max width**: 1280px or 1440px, centered with auto margins

**ASCII Wireframe Ideation** (structure outline):

```
[NAV] [Hero]
  ──┬──────────────────────────────┬──
    │                                │
    │   SEKOLAH NAME & LOGO          │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │       HER HEADLINE + CTA       │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   PROFIL SEKOLAH               │
    │  • Visi, Misi, Sejarah         │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   KEUNGGULAN SEKOLAH           │
    │  • Lab, Kompetensi, Prestasi   │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   PROGRAM KEAHLIAN             │
    │  • List 5-8 kompetensi         │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   INFORMASI PPDB 2027/2028     │
    │  • Tahap, tanggal, syarat      │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   JALUR PENDAFTARAN            │
    │  • Online, offline, bersama SMA│
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   PERSYARATAN PENDAFTARAN      │
    │  • Daftar berkas, prasyarat    │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   ALUR PENDAFTARAN             │
    │  • 6-8 tahap dari mulai hingga   │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   FAQ                          │
    │  • 6-10 pertanyaan umum        │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   KONTAK & LOKASI              │
    │  • Alamat, peta, telepon, email │
    │                                │
  ──┼──────────────────────────────┼──
    │                                │
    │   FOOTER                       │
    │  • Link, hak cipta, media sosial │
    │                                │
  ──┴──────────────────────────────┴──
```

## Section-by-Section Content Planning

### 1. Navbar dan Identitas Sekolah
- Logo SMK Bina Nusantara
- Nama sekolah: "SMK Bina Nusantara"
- Navigasi utama (link ke section di halaman)
- Tombol CTA "Daftar Sekarang" (primary)
- Menu mobil untuk mobile (hamburger)

### 2. Hero Section
- headline utama: "Bentuk Masa Depan Karirmu di SMK Bina Nusantara"
- sub-headline: "Program keahlian terpercaya, pendaftaran PPDB 2027/2028"
- CTA utama: "Mulai Pendaftaran"
- CTA kedua: "Lihat Program Keahlian"
- Background visual: Premium, minimal — bukan stock photo generic

### 3. Profil Sekolah
- Visi: "Membentukgenerasi kultur profesional melalui pendidikan kekehuan"
- Misi: "3-3 pernyataan misi utama"
- Sejarah: "Tahun berdiri, pencapaian, pemasaran"
- Visual: Timeline atau cards dengan ikon

### 4. Keunggulan Sekolah
- 3-5 titik keunggulan utama
- Setiap keunggulan: ikon + headline + deskripsi singkat
- Contoh: "Laboratorium Komputer Terlengkap", "Pengalaman Industri", "Sertifikasi Keahlian"

### 5. Program Keahlian
- Daftar 5-8 program keahlian SMK
- Setiap program: nama, deskripsi singkat, gambar/ikon
- Visual: Grid cards dengan hover state

### 6. Informasi PPDB 2027/2028
- Tahap pendaftaran: Buka/Tutup tanggal
- Tanggal seleksi: Berlaku
- Biaya pendaftaran: Rp ---
- Info: "Pendaftaran dimulai [bulan] [tahun], seleksi [bulan] [tahun]"

### 7. Jalur Pendaftaran
- Jalur 1: "Pendaftaran Online" — detail
- Jalur 2: "Pendaftaran Offline" — detail
- Jalur 3: "Bimbingan Konseling" — jika ada

### 8. Persyaratan Pendaftaran
- Daftar berkas yang wajib (ktp, raport, foto, dll.)
- Syarat minimal (nilai, umur, dll.)
- Catatan khusus per program keahlian

### 9. Alur Pendaftaran
- 6-8 tahap visual dari "Mengisi Form" hingga "Diterima"
- Setiap tahap: nomor + deskripsi + ikon
- Bisa berupa ilustrasi flowchart

### 10. FAQ
- 6-10 pertanyaan umum
- Format: Pertanyaan + Jawaban collapse/accordion
- Contoh: "Bisa ganti jalur pendaftaran?", "Berapa biaya pendaftaran?"

### 11. Kontak & Lokasi
- Alamat lengkap: "Jl. [Nama], Kecamatan [Kab/Kota]"
- Telepon: "xxx-xxxx"
- Email: "ppdb@binanusantara.smk"
- Peta interaktif (link ke Google Maps)
- Jam operasional

### 12. Footer
- Link cepat: Beranda, Profil, Program, PPDB, Kontak
- Link legal: Hak cipta, Kebijakan Privasi, Syarat dan Ketentuan
- Media sosial: Icons linking ke akun resmi
- "© [Tahun] SMK Bina Nusantara. All rights reserved."

## Accessibility Considerations (WCAG 2.2)

### Perceivable
- **Semantik HTML**: Gunakan `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Alt text**: Semua gambar memiliki deskripsi alt yang bermakna
- **Color contrast**: Minimal 4.5:1 untuk teks normal, 3:1 untuk UI components
- **Focus visible**: `:focus-visible` states dengan kontras ≥3:1

### Operable
- **Keyboard navigation**: Semua interaktif fokus via Tab, aktifvia Enter/Space
- **Skip links**: Link "Lompat ke konten utama" di navbar
- **Target size**: Tombol minimal 24×24px, rekomendasi 44×44px untuk touch
- **Reduced motion**: Respect `prefers-reduced-motion`

### Understandable
- **Page language**: `<html lang="id">` (bahasa Indonesia)
- **Konsistensi navigasi**: Struktur menu sama di seluruh section
- **Form labels**: Setiap input memiliki label programmatically-associated
- **Error handling**: Pesan error terpercakap screen reader

### Robust
- **ARIA**: Prefer native elements, gunakan ARIA hanya ketika perlu
- **Live regions**: Untuk dynamic content changes (form submission status)
- **HTML valid**: Validasi HTML5, error minimum

## Design Principles (Priority Order)

1. **Professional & Trustworthy** — Parents need confidence sending children here
2. **Clear & Informative** — Users must understand programs & requirements instantly
3. **Elegant & Premium** — Reflects quality of education offered
4. **Responsive First** — Works beautifully on mobile (primary device for calon siswa/ortu)
5. **Accessible by Default** — No exceptions for disability inclusion

## Planning Notes & Decisions

- **No duplicate project** — All work in `C:\Users\Lenovo\OneDrive\Dokumen\Program\hermes\app1\ppdb-frontend\`
- **FigCraft designs** — Created in design tool, then translated to React/Tailwind
- **Design risk**: Avoid generic "Saas-card kit" default (identical rounded cards, same shadow on everything). Each section has unique visual treatment.
- **Motion**: Single orchestrated page-load moment, not scattered effects. Fade-and-slide-up entrances deliberately.
- **Typography**: Avoid accenting single words in headlines; avoid ALL CAPS for labels; avoid spaced em-dash patterns (`WORD — fragment`).
- **Color**: Avoid warm cream + terracotta defaults. This brief demands cool professional palette.
- **Content first**: Placeholder copy written before final design — words are design content, not decoration.

## Next Steps (Post-Planning)
When moving to implementation phase:
1. Create FigCraft mockups per section
2. Translate designs to React components with Tailwind CSS
3. Build out component library (navbar, hero, cards, accordion, footer)
4. Implement responsive breakpoints (mobile-first)
5. Add accessibility markup (semantic HTML, alt text, aria labels, focus states)
6. Verifikasi dengan lint dan syntax check

---
*Planning document created for Landing Page PPDB SMK Bina Nusantara — Project Planning & Design Brief phase only.*