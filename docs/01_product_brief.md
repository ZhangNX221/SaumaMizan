# 01. Product Brief & Business Scope — SaumaMizan

# SaumaMizan — Kalkulator Keuangan Keluarga Islam

> **Version**: 1.0.0  
> **Author**: SaumaTech Team  
> **Created**: 6 September 2026  
> **Last Updated**: 6 September 2026  
> **Status**: Draft — Menunggu Review  

---

## 1. Overview

### 1.1 Ringkasan Produk

**SaumaMizan** adalah aplikasi web kalkulator keuangan keluarga berbasis prinsip **syariah Islam** yang dirancang untuk membantu keluarga Muslim merencanakan, mengelola, dan menganalisis keuangan mereka secara menyeluruh tanpa melibatkan unsur **riba** (bunga), **gharar** (ketidakpastian berlebihan), dan **maysir** (spekulasi/judi).

Aplikasi ini menyediakan berbagai kalkulator keuangan yang terintegrasi, mulai dari perencanaan keuangan, analisis kesehatan keuangan, manajemen arus kas, perencanaan investasi syariah, hingga perhitungan zakat dan dana pensiun — semua dalam satu platform yang mudah digunakan.

### 1.2 Visi Produk

> *"Menjadi platform kalkulator keuangan keluarga Islam terlengkap dan paling terpercaya yang membantu setiap keluarga Muslim mencapai kemandirian finansial sesuai prinsip syariah."*

### 1.3 Misi Produk

- Menyediakan tools keuangan yang sesuai syariah Islam
- Mempermudah keluarga Muslim dalam perencanaan keuangan
- Mengedukasi pengguna tentang pengelolaan keuangan islami
- Membantu pengguna menghindari transaksi ribawi dalam perencanaan keuangan

### 1.4 Prinsip Syariah yang Diterapkan

| Prinsip | Penerapan di SaumaMizan |
|---------|----------------------|
| **Anti-Riba** | Semua kalkulasi menggunakan skema bagi hasil (nisbah), bukan bunga tetap |
| **Halal Investment** | Filter investasi hanya instrumen syariah (sukuk, reksadana syariah, saham syariah) |
| **Zakat Compliance** | Kalkulasi zakat otomatis dari harta yang mencapai nisab |
| **Transparansi** | Semua formula dan metodologi perhitungan ditampilkan transparan |
| **Anti-Gharar** | Tidak ada perhitungan spekulatif, semua berbasis data riil |

---

## 2. Problem Statement

### 2.1 Masalah yang Dihadapi

1. **Kurangnya tools keuangan syariah**: Sebagian besar kalkulator keuangan di internet menggunakan sistem bunga (riba) yang tidak sesuai syariah.
2. **Literasi keuangan syariah rendah**: Banyak keluarga Muslim belum memahami cara mengelola keuangan sesuai prinsip Islam.
3. **Fragmentasi tools**: Pengguna harus menggunakan banyak tools terpisah (kalkulator zakat, kalkulator investasi, budgeting) tanpa integrasi.
4. **Tidak ada financial health check syariah**: Belum ada tools yang mengecek kesehatan keuangan berdasarkan standar syariah.
5. **Perencanaan pensiun tanpa riba**: Sulitnya menghitung dana pensiun tanpa melibatkan instrumen berbasis bunga.

### 2.2 Solusi

SaumaMizan hadir sebagai **one-stop solution** yang mengintegrasikan seluruh kebutuhan kalkulasi keuangan keluarga Islam dalam satu platform yang:
- User-friendly dan mudah dipahami
- Sesuai prinsip syariah Islam
- Menyediakan insight dan rekomendasi actionable
- Dapat diakses via web (responsive) dan mobile

---

## 3. Goals & Objectives

### 3.1 Business Goals

| ID | Goal | KPI | Target |
|----|------|-----|--------|
| BG-01 | User Acquisition | Monthly Active Users | 10,000 MAU dalam 6 bulan |
| BG-02 | User Retention | Retention Rate | > 40% monthly retention |
| BG-03 | User Engagement | Avg Session Duration | > 5 menit per session |
| BG-04 | Feature Adoption | Feature Usage Rate | > 60% users menggunakan 3+ fitur |

### 3.2 Product Goals

| ID | Goal | Metric |
|----|------|--------|
| PG-01 | Menyediakan 15+ kalkulator keuangan syariah terintegrasi | Feature count |
| PG-02 | Kalkulasi akurat dengan margin error < 0.01% | Accuracy rate |
| PG-03 | Load time halaman < 2 detik | Performance metric |
| PG-04 | Accessibility score > 90 | Lighthouse score |

### 3.3 User Goals

- Dapat merencanakan keuangan keluarga sesuai syariah dalam hitungan menit.
- Memahami kondisi kesehatan keuangan keluarga saat ini secara komprehensif.
- Mendapatkan rekomendasi investasi halal yang sesuai profil risiko.
- Menghitung zakat secara akurat dan otomatis berdasarkan harga emas terkini.
- Merencanakan dana pensiun, pendidikan anak, dan dana darurat secara terstruktur.

---

## 4. Target Users

### 4.1 User Personas

#### Persona 1: Ahmad — Kepala Keluarga Muda
| Atribut | Detail |
|---------|--------|
| **Usia** | 28-35 tahun |
| **Pekerjaan** | Karyawan swasta / PNS |
| **Pendapatan** | Rp 8-15 juta/bulan |
| **Tech Savviness** | Menengah |
| **Pain Points** | Bingung merencanakan keuangan tanpa riba, tidak tahu harus investasi dimana yang halal |
| **Goals** | Ingin punya rumah, menyiapkan dana pendidikan anak, menghitung zakat dengan benar |
| **Motivasi** | Ingin keuangan keluarga terkelola baik sesuai syariah |

#### Persona 2: Fatimah — Ibu Rumah Tangga
| Atribut | Detail |
|---------|--------|
| **Usia** | 25-40 tahun |
| **Pekerjaan** | Ibu rumah tangga / freelancer |
| **Pendapatan** | Rp 3-8 juta/bulan (gabungan) |
| **Tech Savviness** | Menengah-rendah |
| **Pain Points** | Sulit tracking pengeluaran harian, tidak paham istilah investasi |
| **Goals** | Mengatur budget rumah tangga, menabung untuk masa depan anak |
| **Motivasi** | Ingin berkontribusi dalam manajemen keuangan keluarga |

#### Persona 3: Ustadz Hasan — Konsultan Keuangan Syariah
| Atribut | Detail |
|---------|--------|
| **Usia** | 35-50 tahun |
| **Pekerjaan** | Konsultan keuangan syariah / da'i |
| **Pendapatan** | Rp 15-30 juta/bulan |
| **Tech Savviness** | Tinggi |
| **Pain Points** | Butuh tools untuk membantu klien/jamaah menghitung keuangan syariah |
| **Goals** | Memberikan konsultasi yang lebih akurat dan visual kepada klien |
| **Motivasi** | Membantu umat dalam keuangan syariah dengan tools profesional |

### 4.2 User Segmentation

```
┌─────────────────────────────────────────────────────┐
│                  TARGET USERS                       │
├──────────────────┬──────────────────────────────────┤
│   PRIMARY        │  Keluarga Muslim Indonesia       │
│                  │  usia produktif (25-50 tahun)     │
├──────────────────┼──────────────────────────────────┤
│   SECONDARY      │  Konsultan keuangan syariah,     │
│                  │  Ustadz/Ustadzah, Mahasiswa       │
│                  │  ekonomi syariah                  │
├──────────────────┼──────────────────────────────────┤
│   TERTIARY       │  Non-Muslim yang tertarik         │
│                  │  dengan ethical finance            │
└──────────────────┴──────────────────────────────────┘
```

---

## 5. Roadmap & Milestones

### 5.1 Phase Timeline

```mermaid
gantt
    title SaumaMizan Development Roadmap
    dateFormat  YYYY-MM-DD
    
    section Phase 1 - MVP
    Setup & Architecture          :a1, 2026-10-01, 14d
    Core Calculators Part 1       :a2, after a1, 14d
    Core Calculators Part 2       :a3, after a2, 14d
    Core Calculators Part 3       :a4, after a3, 14d
    Integration & Polish          :a5, after a4, 14d
    Testing & Launch              :a6, after a5, 14d
    
    section Phase 2 - Enhancement
    Education & Installment       :b1, after a6, 21d
    Waris & Haji                  :b2, after b1, 21d
    Advanced Reports & Dark Mode  :b3, after b2, 21d
    
    section Phase 3 - Scale
    PWA & Offline                 :c1, after b3, 30d
    AI Recommendations            :c2, after c1, 30d
    Real-time Data Integration    :c3, after c2, 30d
    Premium & Mobile App          :c4, after c3, 90d
```

### 5.2 Phase Scope Breakdown

**Phase 1 — MVP (Bulan 1-3):**
- Week 1-2: Setup & Architecture (Next.js + NestJS + DB)
- Week 3-4: Kalkulator Zakat, Dana Darurat, Arus Kas
- Week 5-6: Health Check, Net Worth, Inflasi, Hasil Investasi
- Week 7-8: Rencana Keuangan, Rencana Investasi, Dana Pensiun
- Week 9-10: Onboarding, Dashboard widgets, History, PDF Report
- Week 11-12: Testing, Performance, Security audit, Launch

**Phase 2 — Enhancement (Bulan 4-6):**
- Dana Pendidikan Anak
- Cicilan Syariah (Murabahah, MMQ)
- Waris Islam (Faraid)
- Haji & Umrah
- Dark mode, Export Excel/CSV, Share WhatsApp

**Phase 3 — Scale (Bulan 7-12):**
- PWA with offline support
- AI-powered financial recommendations
- Real-time gold price & inflation data API
- Premium tier
- Mobile app (React Native) - optional

---

## 6. Glossary

### 6.1 Istilah Keuangan Syariah

| Istilah | Definisi |
|---------|----------|
| **Riba** | Tambahan/bunga atas pinjaman. Haram dalam Islam |
| **Gharar** | Ketidakpastian berlebihan dalam transaksi. Haram |
| **Maysir** | Spekulasi/perjudian. Haram |
| **Zakat** | Kewajiban mengeluarkan harta tertentu untuk yang berhak |
| **Zakat Mal** | Zakat atas harta (emas, uang, investasi, dll) |
| **Zakat Fitrah** | Zakat jiwa yang dibayar sebelum Idul Fitri |
| **Nisab** | Batas minimum harta yang wajib dizakati (85 gram emas) |
| **Haul** | Masa kepemilikan harta minimal 1 tahun hijriah |
| **Nisbah** | Rasio bagi hasil antara pemilik dana dan pengelola |
| **Murabahah** | Akad jual beli dengan menyebutkan harga pokok + margin |
| **MMQ** | Musyarakah Mutanaqisah — kepemilikan bersama yang menurun |
| **Ijarah** | Akad sewa menyewa |
| **Sukuk** | Obligasi syariah (sertifikat investasi berbasis aset) |
| **Mudharabah** | Akad bagi hasil antara pemilik modal dan pengelola |
| **Infaq** | Pemberian harta di jalan Allah (sunnah) |
| **Sedekah** | Pemberian kepada yang membutuhkan (sunnah) |
| **Wakaf** | Pemberian harta untuk kepentingan umum secara permanen |
| **Faraid** | Hukum waris Islam yang diatur dalam Al-Quran |
| **Mustahik** | Orang yang berhak menerima zakat |
| **DPLK** | Dana Pensiun Lembaga Keuangan |

### 6.2 Istilah Teknis

| Istilah | Definisi |
|---------|----------|
| **FV** | Future Value — Nilai masa depan dari suatu investasi |
| **PV** | Present Value — Nilai saat ini |
| **PMT** | Payment — Setoran berkala (bulanan) |
| **DCA** | Dollar Cost Averaging — Investasi berkala jumlah tetap |
| **Net Worth** | Kekayaan bersih (Total Aset - Total Hutang) |
| **Replacement Ratio** | Persentase pendapatan yang dibutuhkan saat pensiun |
| **JII** | Jakarta Islamic Index (indeks saham syariah) |
| **ISSI** | Indeks Saham Syariah Indonesia |
| **BPS** | Badan Pusat Statistik |
