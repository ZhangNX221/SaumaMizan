# 📋 Product Requirements Document (PRD)
# SaumaMizan — Kalkulator Keuangan Keluarga Islam

> **Version**: 1.0.0  
> **Author**: SaumaTech Team  
> **Created**: 6 September 2026  
> **Last Updated**: 6 September 2026  
> **Status**: Draft — Menunggu Review

---

## Daftar Isi

1. [Overview](#1-overview)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Objectives](#3-goals--objectives)
4. [Target Users](#4-target-users)
5. [Requirements](#5-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Core Features](#7-core-features)
8. [User Flow](#8-user-flow)
9. [Task Flow](#9-task-flow)
10. [Wireframe & UI Layout](#10-wireframe--ui-layout)
11. [Architecture](#11-architecture)
12. [Database Schema](#12-database-schema)
13. [API Design](#13-api-design)
14. [Tech Stack](#14-tech-stack)
15. [Security & Compliance](#15-security--compliance)
16. [Testing Strategy](#16-testing-strategy)
17. [Deployment Strategy](#17-deployment-strategy)
18. [Roadmap & Milestones](#18-roadmap--milestones)
19. [Glossary](#19-glossary)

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

1. **Kurangnya tools keuangan syariah**: Sebagian besar kalkulator keuangan di internet menggunakan sistem bunga (riba) yang tidak sesuai syariah
2. **Literasi keuangan syariah rendah**: Banyak keluarga Muslim belum memahami cara mengelola keuangan sesuai prinsip Islam
3. **Fragmentasi tools**: Pengguna harus menggunakan banyak tools terpisah (kalkulator zakat, kalkulator investasi, budgeting) tanpa integrasi
4. **Tidak ada financial health check syariah**: Belum ada tools yang mengecek kesehatan keuangan berdasarkan standar syariah
5. **Perencanaan pensiun tanpa riba**: Sulitnya menghitung dana pensiun tanpa melibatkan instrumen berbasis bunga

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

- Dapat merencanakan keuangan keluarga sesuai syariah dalam hitungan menit
- Memahami kondisi kesehatan keuangan keluarga saat ini
- Mendapatkan rekomendasi investasi halal yang sesuai profil risiko
- Menghitung zakat secara akurat dan otomatis
- Merencanakan dana pensiun, pendidikan anak, dan dana darurat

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

#### Persona 3: Ustad Hasan — Konsultan Keuangan Syariah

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

## 5. Requirements

### 5.1 Functional Requirements

#### FR-01: Autentikasi & Profil Pengguna

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-01.1 | Registrasi dengan email/password | P0 (Must Have) | To Do |
| FR-01.2 | Login dengan Google OAuth | P0 (Must Have) | To Do |
| FR-01.3 | Profil keluarga (anggota, pendapatan, tanggungan) | P0 (Must Have) | To Do |
| FR-01.4 | Multi-profil keluarga dalam satu akun | P1 (Should Have) | To Do |
| FR-01.5 | Reset password via email | P0 (Must Have) | To Do |
| FR-01.6 | Login dengan Apple ID | P2 (Nice to Have) | To Do |

#### FR-02: Dashboard Utama

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-02.1 | Ringkasan kesehatan keuangan (skor 0-100) | P0 | To Do |
| FR-02.2 | Widget arus kas bulan berjalan | P0 | To Do |
| FR-02.3 | Quick access ke semua kalkulator | P0 | To Do |
| FR-02.4 | Notifikasi zakat (pengingat nisab) | P1 | To Do |
| FR-02.5 | Chart ringkasan kekayaan bersih | P0 | To Do |
| FR-02.6 | Widget tips keuangan islami harian | P2 | To Do |
| FR-02.7 | Shortcut fitur yang sering digunakan | P1 | To Do |

#### FR-03: Rencana Keuangan (Financial Planning)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-03.1 | Input profil keuangan (pendapatan, pengeluaran, aset, liabilitas) | P0 | To Do |
| FR-03.2 | Goal-based planning (rumah, haji, pendidikan anak, dll) | P0 | To Do |
| FR-03.3 | Timeline planning dengan milestone | P0 | To Do |
| FR-03.4 | Simulasi skenario (optimis, moderat, pesimis) | P1 | To Do |
| FR-03.5 | Rekomendasi alokasi keuangan islami | P0 | To Do |
| FR-03.6 | Export rencana ke PDF | P1 | To Do |
| FR-03.7 | Tracking progress terhadap goal | P0 | To Do |

#### FR-04: Rencana Investasi (Investment Planning)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-04.1 | Risk profiling questionnaire | P0 | To Do |
| FR-04.2 | Rekomendasi portfolio investasi syariah | P0 | To Do |
| FR-04.3 | Simulasi investasi dengan bagi hasil (bukan bunga) | P0 | To Do |
| FR-04.4 | Perbandingan instrumen investasi syariah | P1 | To Do |
| FR-04.5 | Kalkulator DCA (Dollar Cost Averaging) syariah | P1 | To Do |
| FR-04.6 | Proyeksi nilai investasi masa depan | P0 | To Do |
| FR-04.7 | Filter instrumen: Sukuk, Reksadana Syariah, Saham JII/ISSI | P0 | To Do |

#### FR-05: Analisis Keuangan (Financial Analysis)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-05.1 | Rasio keuangan keluarga (debt ratio, saving ratio, dll) | P0 | To Do |
| FR-05.2 | Trend analysis pemasukan vs pengeluaran | P0 | To Do |
| FR-05.3 | Kategori pengeluaran (kebutuhan, keinginan, tabungan, sedekah) | P0 | To Do |
| FR-05.4 | Benchmark terhadap standar keuangan syariah | P1 | To Do |
| FR-05.5 | Rekomendasi improvement berdasarkan analisis | P0 | To Do |
| FR-05.6 | Visualisasi chart interaktif (pie, bar, line) | P0 | To Do |

#### FR-06: Cek Kesehatan Keuangan (Financial Health Check)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-06.1 | Skor kesehatan keuangan (0-100) dengan 5 kategori | P0 | To Do |
| FR-06.2 | Assessment dana darurat (minimal 3-6 bulan pengeluaran) | P0 | To Do |
| FR-06.3 | Assessment rasio hutang terhadap pendapatan | P0 | To Do |
| FR-06.4 | Assessment kecukupan proteksi (asuransi syariah) | P1 | To Do |
| FR-06.5 | Assessment kecukupan investasi | P0 | To Do |
| FR-06.6 | Assessment kepatuhan zakat | P0 | To Do |
| FR-06.7 | Laporan kesehatan keuangan dengan rekomendasi detail | P0 | To Do |
| FR-06.8 | History skor kesehatan keuangan (tracking bulanan) | P1 | To Do |

#### FR-07: Kekayaan Keluarga (Family Wealth)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-07.1 | Pencatatan aset (properti, kendaraan, emas, tabungan, investasi) | P0 | To Do |
| FR-07.2 | Pencatatan liabilitas (hutang, cicilan syariah) | P0 | To Do |
| FR-07.3 | Perhitungan net worth (kekayaan bersih) | P0 | To Do |
| FR-07.4 | Tracking pertumbuhan kekayaan per bulan/tahun | P0 | To Do |
| FR-07.5 | Distribusi aset per kategori (visualisasi) | P1 | To Do |
| FR-07.6 | Proyeksi kekayaan masa depan | P1 | To Do |
| FR-07.7 | Kalkulator waris islami (faraid) | P1 | To Do |

#### FR-08: Arus Kas Keluarga (Family Cash Flow)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-08.1 | Input pemasukan (gaji, usaha, investasi, dll) | P0 | To Do |
| FR-08.2 | Input pengeluaran per kategori | P0 | To Do |
| FR-08.3 | Budgeting berdasarkan prinsip Islam (kebutuhan, tabungan, sedekah) | P0 | To Do |
| FR-08.4 | Cash flow statement bulanan & tahunan | P0 | To Do |
| FR-08.5 | Alert ketika pengeluaran melebihi budget | P1 | To Do |
| FR-08.6 | Recurring transaction management | P1 | To Do |
| FR-08.7 | Proyeksi arus kas 12 bulan ke depan | P1 | To Do |

#### FR-09: Kenaikan Inflasi (Inflation Calculator)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-09.1 | Kalkulator dampak inflasi terhadap daya beli | P0 | To Do |
| FR-09.2 | Proyeksi nilai uang di masa depan | P0 | To Do |
| FR-09.3 | Perhitungan inflation-adjusted return investasi | P0 | To Do |
| FR-09.4 | Data inflasi historis Indonesia (BPS) | P1 | To Do |
| FR-09.5 | Simulasi dampak inflasi terhadap goal keuangan | P1 | To Do |
| FR-09.6 | Perbandingan inflasi vs return investasi syariah | P1 | To Do |

#### FR-10: Kebutuhan Investasi (Investment Needs)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-10.1 | Kalkulator berapa yang harus diinvestasikan per bulan | P0 | To Do |
| FR-10.2 | Goal-based investment calculator (haji, rumah, pendidikan) | P0 | To Do |
| FR-10.3 | Rekomendasi instrumen berdasarkan jangka waktu & profil risiko | P0 | To Do |
| FR-10.4 | Simulasi lump sum vs DCA | P1 | To Do |
| FR-10.5 | Gap analysis (kebutuhan vs kemampuan investasi) | P0 | To Do |

#### FR-11: Dana Pensiun (Retirement Fund)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-11.1 | Kalkulator kebutuhan dana pensiun | P0 | To Do |
| FR-11.2 | Input gaya hidup pensiun yang diinginkan | P0 | To Do |
| FR-11.3 | Perhitungan dengan faktor inflasi | P0 | To Do |
| FR-11.4 | Simulasi sumber pendapatan pensiun (DPLK syariah, investasi) | P0 | To Do |
| FR-11.5 | Gap analysis dana pensiun | P0 | To Do |
| FR-11.6 | Rekomendasi strategi mengejar ketertinggalan | P1 | To Do |
| FR-11.7 | Withdrawal rate calculator (sustainable spending rate) | P1 | To Do |

#### FR-12: Hasil Investasi (Investment Returns)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-12.1 | Kalkulator compound return (bagi hasil) | P0 | To Do |
| FR-12.2 | Perbandingan return antar instrumen syariah | P0 | To Do |
| FR-12.3 | Portfolio return calculator | P0 | To Do |
| FR-12.4 | Real return (setelah inflasi) | P0 | To Do |
| FR-12.5 | Benchmark terhadap indeks syariah (JII, ISSI) | P1 | To Do |
| FR-12.6 | Visualisasi pertumbuhan investasi (line chart interaktif) | P0 | To Do |

#### FR-13: Kalkulator Zakat (Fitur Tambahan)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-13.1 | Zakat Mal (harta) — emas, perak, uang tunai, tabungan | P0 | To Do |
| FR-13.2 | Zakat Penghasilan (profesi) | P0 | To Do |
| FR-13.3 | Zakat Perdagangan | P1 | To Do |
| FR-13.4 | Zakat Pertanian | P2 | To Do |
| FR-13.5 | Zakat Saham & Reksadana | P0 | To Do |
| FR-13.6 | Nisab tracker (notifikasi ketika harta mencapai nisab) | P1 | To Do |
| FR-13.7 | Riwayat pembayaran zakat | P1 | To Do |
| FR-13.8 | Zakat Fitrah calculator | P0 | To Do |

#### FR-14: Dana Darurat (Emergency Fund — Fitur Tambahan)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-14.1 | Kalkulator kebutuhan dana darurat (3-12 bulan pengeluaran) | P0 | To Do |
| FR-14.2 | Assessment kecukupan dana darurat saat ini | P0 | To Do |
| FR-14.3 | Rekomendasi penempatan dana darurat (deposito syariah, emas) | P1 | To Do |
| FR-14.4 | Target & progress tracking dana darurat | P0 | To Do |

#### FR-15: Dana Pendidikan Anak (Education Fund — Fitur Tambahan)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-15.1 | Kalkulator biaya pendidikan per jenjang (TK-S2) | P0 | To Do |
| FR-15.2 | Faktor inflasi pendidikan (biasanya > inflasi umum) | P0 | To Do |
| FR-15.3 | Multi-anak planning | P0 | To Do |
| FR-15.4 | Rekomendasi instrumen untuk dana pendidikan | P1 | To Do |
| FR-15.5 | Timeline visual pendidikan per anak | P1 | To Do |

#### FR-16: Kalkulator Cicilan Syariah (Fitur Tambahan)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-16.1 | Kalkulator Murabahah (jual beli) | P0 | To Do |
| FR-16.2 | Kalkulator Musyarakah Mutanaqisah (kepemilikan bersama menurun) | P1 | To Do |
| FR-16.3 | Perbandingan skema pembiayaan syariah | P1 | To Do |
| FR-16.4 | Simulasi cicilan dengan berbagai tenor | P0 | To Do |
| FR-16.5 | Total cost analysis (perbandingan total biaya antar skema) | P1 | To Do |

#### FR-17: Kalkulator Waris Islam / Faraid (Fitur Tambahan)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-17.1 | Input ahli waris (suami/istri, anak, orang tua, saudara) | P0 | To Do |
| FR-17.2 | Perhitungan bagian waris sesuai Al-Quran & Hadits | P0 | To Do |
| FR-17.3 | Visualisasi distribusi waris | P1 | To Do |
| FR-17.4 | Simulasi dengan berbagai skenario ahli waris | P1 | To Do |

#### FR-18: Kalkulator Haji & Umrah (Fitur Tambahan)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-18.1 | Estimasi biaya haji/umrah terkini | P0 | To Do |
| FR-18.2 | Perencanaan tabungan haji dengan inflasi | P0 | To Do |
| FR-18.3 | Simulasi waktu tercapai berdasarkan kemampuan menabung | P0 | To Do |
| FR-18.4 | Perbandingan program tabungan haji bank syariah | P2 | To Do |

#### FR-19: Laporan & Export

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-19.1 | Laporan keuangan keluarga bulanan (PDF) | P0 | To Do |
| FR-19.2 | Export data ke Excel/CSV | P1 | To Do |
| FR-19.3 | Print-friendly report | P1 | To Do |
| FR-19.4 | Share report via WhatsApp/email | P2 | To Do |
| FR-19.5 | Laporan tahunan comprehensive | P1 | To Do |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-01 | Page load time (First Contentful Paint) | < 1.5 detik | P0 |
| NFR-02 | Time to Interactive (TTI) | < 3 detik | P0 |
| NFR-03 | Kalkulasi real-time response | < 200ms | P0 |
| NFR-04 | API response time (p95) | < 500ms | P0 |
| NFR-05 | Lighthouse Performance Score | > 90 | P1 |
| NFR-06 | Bundle size (gzipped) | < 300KB initial | P1 |

### 6.2 Scalability

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-07 | Concurrent users | 10,000 | P0 |
| NFR-08 | Database read throughput | 5,000 queries/sec | P1 |
| NFR-09 | Horizontal scaling capability | Auto-scale pods | P1 |

### 6.3 Availability & Reliability

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-10 | Uptime SLA | 99.9% | P0 |
| NFR-11 | Disaster recovery (RPO) | < 1 jam | P1 |
| NFR-12 | Disaster recovery (RTO) | < 4 jam | P1 |
| NFR-13 | Data backup frequency | Daily automated | P0 |

### 6.4 Security

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-14 | HTTPS/TLS 1.3 | Mandatory | P0 |
| NFR-15 | Data encryption at rest | AES-256 | P0 |
| NFR-16 | Authentication | JWT + refresh token | P0 |
| NFR-17 | OWASP Top 10 compliance | Full compliance | P0 |
| NFR-18 | Rate limiting | 100 req/min per user | P0 |
| NFR-19 | Input validation & sanitization | All endpoints | P0 |

### 6.5 Usability & Accessibility

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-20 | Mobile responsive | 320px - 2560px | P0 |
| NFR-21 | WCAG 2.1 Level AA | Compliance | P1 |
| NFR-22 | Bahasa Indonesia primary | Full i18n support | P0 |
| NFR-23 | Dark mode support | Toggle-able | P1 |
| NFR-24 | Offline basic calculation | Service Worker | P2 |
| NFR-25 | Lighthouse Accessibility Score | > 90 | P1 |

### 6.6 Maintainability

| ID | Requirement | Target | Priority |
|----|------------|--------|----------|
| NFR-26 | Code coverage (unit tests) | > 80% | P1 |
| NFR-27 | API documentation | OpenAPI 3.0 Swagger | P0 |
| NFR-28 | Component documentation | Storybook | P2 |
| NFR-29 | CI/CD pipeline | Automated | P0 |

---

## 7. Core Features

### 7.1 Feature Map

```mermaid
mindmap
  root((SaumaMizan))
    Dashboard
      Ringkasan Skor
      Widget Arus Kas
      Quick Access
      Goals Progress
    Kalkulator Utama
      Rencana Keuangan
      Rencana Investasi
      Analisis Keuangan
      Cek Kesehatan Keuangan
      Kekayaan Keluarga
      Arus Kas Keluarga
    Kalkulator Lanjutan
      Kenaikan Inflasi
      Kebutuhan Investasi
      Dana Pensiun
      Hasil Investasi
    Kalkulator Syariah
      Kalkulator Zakat
      Cicilan Syariah
      Waris Islam Faraid
      Haji dan Umrah
    Kalkulator Keluarga
      Dana Darurat
      Dana Pendidikan
    Laporan
      PDF Bulanan
      Export Excel
      Share WhatsApp
```

### 7.2 Feature Priority Matrix

| Quadrant | Impact | Effort | Features |
|----------|--------|--------|----------|
| **P0 - Do First** | High | High | Dashboard, Zakat, Health Check, Cash Flow, Investment, Pension |
| **P1 - Schedule** | High | Low | Inflasi, Dana Darurat, DCA, Education Fund |
| **P2 - Nice to Have** | Low | Low | Tips, Share, i18n, Offline |
| **P3 - Reconsider** | Low | High | Apple Login, Mobile App, AI |

### 7.3 Detail Formula Kalkulator

#### 7.3.1 Formula Kesehatan Keuangan

```
SKOR_TOTAL = (W1 x S_darurat) + (W2 x S_hutang) + (W3 x S_tabungan) 
           + (W4 x S_investasi) + (W5 x S_zakat)

Dimana:
- W1 = 0.25 (bobot dana darurat)
- W2 = 0.25 (bobot rasio hutang)
- W3 = 0.20 (bobot rasio tabungan)
- W4 = 0.20 (bobot kecukupan investasi)
- W5 = 0.10 (bobot kepatuhan zakat)

Kategori Skor:
- 0-20   : Kritis (Merah)
- 21-40  : Kurang Sehat (Oranye)
- 41-60  : Cukup (Kuning)
- 61-80  : Sehat (Hijau Muda)
- 81-100 : Sangat Sehat (Hijau)
```

**Detail Sub-Skor:**

| Sub-Skor | Kondisi | Nilai |
|----------|---------|-------|
| S_darurat | dana_darurat >= 6x pengeluaran_bulanan | 100 |
| S_darurat | dana_darurat >= 3x pengeluaran_bulanan | 60 |
| S_darurat | dana_darurat >= 1x pengeluaran_bulanan | 30 |
| S_darurat | dana_darurat < 1x pengeluaran_bulanan | 0 |
| S_hutang | rasio_hutang = 0 | 100 |
| S_hutang | rasio_hutang <= 0.30 | 80 |
| S_hutang | rasio_hutang <= 0.50 | 40 |
| S_hutang | rasio_hutang > 0.50 | 0 |
| S_tabungan | rasio_tabungan >= 0.30 | 100 |
| S_tabungan | rasio_tabungan >= 0.20 | 80 |
| S_tabungan | rasio_tabungan >= 0.10 | 50 |
| S_tabungan | rasio_tabungan < 0.10 | 20 |
| S_investasi | coverage >= 1.0 | 100 |
| S_investasi | coverage >= 0.7 | 70 |
| S_investasi | coverage >= 0.4 | 40 |
| S_investasi | coverage < 0.4 | 10 |
| S_zakat | harta >= nisab && sudah_bayar | 100 |
| S_zakat | harta >= nisab && belum_bayar | 0 |
| S_zakat | harta < nisab | 100 (tidak wajib) |

#### 7.3.2 Formula Investasi Syariah (Bagi Hasil)

```
Compound Return (Bagi Hasil):
FV = PV x (1 + nisbah)^n + PMT x [((1 + nisbah)^n - 1) / nisbah]

Dimana:
- FV     = Future Value (Nilai masa depan)
- PV     = Present Value (Modal awal)
- nisbah = Expected return (bagi hasil per periode)
- n      = Jumlah periode
- PMT    = Setoran berkala (investasi bulanan)

Catatan: Nisbah BUKAN bunga. Nisbah adalah rasio bagi hasil 
yang bersifat indikatif dan bisa berubah sesuai kinerja aktual.
```

#### 7.3.3 Formula Dana Pensiun

```
1. Pengeluaran pensiun bulanan = pengeluaran saat ini x replacement ratio (70-80%)

2. Pengeluaran disesuaikan inflasi = 
   pengeluaran pensiun x (1 + inflasi)^tahun_menuju_pensiun

3. Total dana pensiun = 
   pengeluaran disesuaikan x 12 x masa pensiun
   (masa pensiun = harapan hidup - usia pensiun)

4. Setoran bulanan dibutuhkan = 
   (Total dana - Dana terkumpul) x nisbah
   / ((1 + nisbah)^bulan_tersisa - 1)
```

#### 7.3.4 Formula Zakat

**Zakat Mal:**
```
Nisab = 85 gram emas x harga emas per gram

Jika total_harta >= nisab:
  Zakat = total_harta x 2.5%

Harta yang dihitung:
- Emas & Perak
- Uang tunai & tabungan
- Piutang yang bisa ditagih
- Investasi (saham syariah, reksadana syariah, sukuk)
- Barang dagangan (harga jual)

Dikurangi:
- Hutang yang jatuh tempo
- Kebutuhan pokok
```

**Zakat Penghasilan:**
```
Pendekatan 1 (per bulan):
  Zakat = pendapatan_bulanan x 2.5%
  (jika pendapatan_tahunan >= nisab)

Pendekatan 2 (per tahun):
  Zakat = (total_pendapatan_setahun - kebutuhan_pokok) x 2.5%
```

#### 7.3.5 Formula Waris (Faraid)

```
Urutan penyelesaian:
1. Biaya pengurusan jenazah
2. Pelunasan hutang
3. Pelaksanaan wasiat (max 1/3 harta)
4. Pembagian waris

Bagian Ahli Waris (Dzawil Furudh):
- Suami    : 1/4 (ada anak) atau 1/2 (tidak ada anak)
- Istri    : 1/8 (ada anak) atau 1/4 (tidak ada anak)
- Anak lk  : Ashabah (sisa setelah dzawil furudh)
- Anak pr  : 1/2 (sendiri), 2/3 (>=2 anak pr)
- Ayah     : 1/6 (ada anak) atau ashabah
- Ibu      : 1/6 (ada anak) atau 1/3 (tidak ada anak)

Catatan: Implementasi penuh memerlukan validasi oleh ahli fiqih mawaris
```

#### 7.3.6 Formula Inflasi

```
Future Value dengan Inflasi:  FV = PV x (1 + i)^n
Purchasing Power:             PP = PV / (1 + i)^n
Real Return:                  real_return = ((1 + nominal) / (1 + inflation)) - 1
```

#### 7.3.7 Formula Cicilan Murabahah

```
Harga jual    = Harga beli + Margin
Margin        = Harga beli x margin_rate x tenor_tahun
Cicilan/bulan = Harga jual / (tenor_tahun x 12)

Contoh:
Harga rumah     : Rp 500.000.000
DP (20%)        : Rp 100.000.000
Pembiayaan      : Rp 400.000.000
Margin rate     : 10% per tahun
Tenor           : 15 tahun
Total margin    : Rp 400jt x 10% x 15 = Rp 600jt
Harga jual      : Rp 400jt + Rp 600jt = Rp 1.000.000.000
Cicilan/bulan   : Rp 1.000.000.000 / 180 = Rp 5.555.556
```

---

## 8. User Flow

### 8.1 Main User Flow

```mermaid
flowchart TD
    A[Landing Page] --> B{Sudah punya akun?}
    B -->|Belum| C[Register]
    B -->|Sudah| D[Login]
    C --> E[Verifikasi Email]
    E --> F[Onboarding Wizard]
    D --> G[Dashboard]
    F --> G
    G --> H{Pilih Aksi}
    H --> I[Lihat Ringkasan Keuangan]
    H --> J[Buka Kalkulator]
    H --> K[Lihat/Buat Goal]
    H --> L[Generate Laporan]
    J --> M[Input Data]
    M --> N[Proses Kalkulasi]
    N --> O[Lihat Hasil & Insight]
    O --> P{Aksi Lanjutan}
    P --> Q[Simpan Hasil]
    P --> R[Export PDF]
    P --> S[Share]
    P --> T[Kembali ke Dashboard]
    T --> G
```

### 8.2 Onboarding Flow (First Time User)

```mermaid
flowchart LR
    A["Step 1<br/>Profil Keluarga<br/>(Nama, Pekerjaan)"] --> B["Step 2<br/>Anggota Keluarga<br/>(Pasangan, Anak)"]
    B --> C["Step 3<br/>Kondisi Keuangan<br/>(Income, Expense)"]
    C --> D["Step 4<br/>Target & Goals<br/>(Rumah, Haji, dll)"]
    D --> E["Step 5<br/>Review &<br/>Konfirmasi"]
    E --> F["Dashboard<br/>+ Initial<br/>Health Score"]
```

### 8.3 Financial Health Check Flow

```mermaid
flowchart TD
    A[Mulai Health Check] --> B[Step 1: Pendapatan & Sumber]
    B --> C[Step 2: Pengeluaran Bulanan]
    C --> D[Step 3: Aset & Tabungan]
    D --> E[Step 4: Hutang & Cicilan]
    E --> F[Step 5: Proteksi / Asuransi Syariah]
    F --> G[Step 6: Status Zakat & Infaq]
    G --> H[Analisis Sekarang]
    H --> I["HASIL HEALTH CHECK<br/>━━━━━━━━━━━━━━━━<br/>Skor: 67/100 SEHAT 🟢<br/>━━━━━━━━━━━━━━━━<br/>Dana Darurat: 60 🟡<br/>Rasio Hutang: 80 🟢<br/>Rasio Tabungan: 50 🟡<br/>Investasi: 70 🟢<br/>Zakat: 100 💚"]
    I --> J{Aksi}
    J --> K[Lihat Rekomendasi Detail]
    J --> L[Download PDF]
    J --> M[Share Hasil]
    J --> N[Kembali ke Dashboard]
```

### 8.4 Investment Planning Flow

```mermaid
flowchart TD
    A[Mulai Rencana Investasi] --> B["Risk Profiling<br/>(5 pertanyaan)"]
    B --> C[Pilih Tujuan Investasi]
    C --> D{Jangka Waktu?}
    D -->|"Short Term (< 3 thn)"| E["Deposito Syariah<br/>Reksadana Pasar Uang Syariah"]
    D -->|"Long Term (> 3 thn)"| F["Reksadana Saham Syariah<br/>Sukuk, Saham JII/ISSI"]
    E --> G["Simulasi & Rekomendasi<br/>- Alokasi portfolio<br/>- Proyeksi return<br/>- Setoran bulanan"]
    F --> G
    G --> H["Hasil & Visualisasi<br/>[Chart] [Tabel]<br/>[Save] [Export]"]
```

### 8.5 Zakat Calculator Flow

```mermaid
flowchart TD
    A[Buka Kalkulator Zakat] --> B{Pilih Jenis Zakat}
    B --> C[Zakat Mal]
    B --> D[Zakat Profesi]
    B --> E[Zakat Fitrah]
    B --> F[Zakat Saham]
    C --> G["Input Harta:<br/>Emas, Uang, Tabungan,<br/>Investasi, Piutang"]
    G --> H[Input Hutang Jatuh Tempo]
    H --> I[Hitung Zakat]
    I --> J["HASIL:<br/>Nisab: Rp 93.500.000<br/>Total Harta: Rp 150.000.000<br/>Status: WAJIB ZAKAT ✅<br/>Zakat: Rp 3.750.000"]
    J --> K[Simpan Riwayat]
    J --> L[Download PDF]
```

---

## 9. Task Flow

### 9.1 Task Flow: Registrasi & Onboarding

> **Actor**: User (Kepala Keluarga)  
> **Precondition**: User belum memiliki akun SaumaMizan

| No | Task User | System Response |
|----|-----------|----------------|
| 1 | Buka halaman SaumaMizan | Tampilkan landing page |
| 2 | Klik "Mulai Sekarang" | Redirect ke halaman registrasi |
| 3 | Pilih metode: Email atau Google | Tampilkan form registrasi |
| 4 | Isi form (nama, email, password) | Validasi real-time (email format, password strength) |
| 5 | Klik "Daftar" | Kirim email verifikasi |
| 6 | Buka email, klik link verifikasi | Verifikasi akun, redirect ke onboarding |
| 7 | Isi Profil Keluarga: nama KK, pekerjaan, lokasi | Progress bar (Step 1/5) |
| 8 | Tambah Anggota: pasangan, anak, tanggungan | Progress bar (Step 2/5) |
| 9 | Input Keuangan: pendapatan, pengeluaran, tabungan, hutang | Progress bar (Step 3/5) |
| 10 | Pilih Target/Goals: checklist & prioritas | Progress bar (Step 4/5) |
| 11 | Review & Konfirmasi semua data | Progress bar (Step 5/5) |
| 12 | — | Generate initial health check score, redirect ke dashboard |

> **Postcondition**: User masuk ke dashboard dengan profil keluarga dan skor kesehatan keuangan awal

### 9.2 Task Flow: Cek Kesehatan Keuangan

> **Actor**: User (sudah login, profil terisi)  
> **Precondition**: User memiliki data keuangan dasar

| No | Task User | System Response |
|----|-----------|----------------|
| 1 | Klik menu "Cek Kesehatan Keuangan" | Tampilkan halaman health check |
| 2 | Review/update data yang sudah ada | Pre-fill dari data profil |
| 3 | Konfirmasi/update data pendapatan | Validasi angka (tidak boleh negatif) |
| 4 | Konfirmasi/update pengeluaran per kategori | Kategorisasi otomatis |
| 5 | Input dana darurat saat ini | Perbandingan otomatis vs ideal (6x expense) |
| 6 | Input hutang & cicilan | Hitung rasio hutang terhadap pendapatan |
| 7 | Input status proteksi (asuransi syariah) | Assessment kecukupan proteksi |
| 8 | Input status zakat | Cek apakah harta sudah mencapai nisab |
| 9 | Klik "Analisis Sekarang" | Loading animation + hitung skor |
| 10 | — | Tampilkan: Skor total (0-100), Breakdown 5 area, Gauge chart, Rekomendasi |
| 11 | (Opsional) Klik rekomendasi | Navigate ke fitur terkait |
| 12 | (Opsional) Download/Share | Generate PDF laporan |

> **Postcondition**: User mendapatkan skor kesehatan keuangan dan rekomendasi perbaikan actionable

### 9.3 Task Flow: Menghitung Zakat

> **Actor**: User (sudah login)  
> **Precondition**: User mengetahui detail harta yang dimiliki

| No | Task User | System Response |
|----|-----------|----------------|
| 1 | Buka "Kalkulator Zakat" dari menu | Tampilkan pilihan jenis zakat |
| 2 | Pilih "Zakat Mal" | Tampilkan form input harta |
| 3 | Input harta: Emas 50gr, Uang Rp 20jt, Tabungan Rp 80jt, Investasi Rp 50jt | Auto-sum per kategori |
| 4 | Input hutang jatuh tempo: Rp 10jt | Auto-deduct dari total harta |
| 5 | Klik "Hitung Zakat" | Fetch harga emas terkini, hitung nisab & zakat |
| 6 | — | Tampilkan: Nisab Rp 85jt, Total Rp 190jt, Status WAJIB, Zakat Rp 4.750.000 |
| 7 | (Opsional) Simpan riwayat zakat | Tersimpan di history |
| 8 | (Opsional) Download bukti perhitungan | Generate PDF |

### 9.4 Task Flow: Perencanaan Dana Pensiun

> **Actor**: User (sudah login, usia 30 tahun)  
> **Precondition**: User memiliki data pendapatan dan pengeluaran

| No | Task User | System Response |
|----|-----------|----------------|
| 1 | Buka "Dana Pensiun" dari menu | Tampilkan form perencanaan pensiun |
| 2 | Input: Usia 30, Target pensiun 55, Harapan hidup 75 | Auto-calculate: 25 tahun menuju pensiun, 20 tahun masa pensiun |
| 3 | Input: Pengeluaran Rp 8jt/bln, Replacement 70%, Dana Rp 50jt | Hitung replacement rate otomatis |
| 4 | Input asumsi: Inflasi 5%/thn, Expected return 8%/thn | Validasi range realistis |
| 5 | Klik "Hitung Dana Pensiun" | Proses kalkulasi |
| 6 | — | Dana dibutuhkan: Rp 4.578M, Gap: Rp 4.528M, Setoran: Rp 4.750.000/bln |
| 7 | (Opsional) Ubah skenario (optimis/pesimis) | Re-calculate & update visual |
| 8 | (Opsional) Lihat rekomendasi instrumen | Tampilkan daftar instrumen syariah |
| 9 | Simpan rencana | Tersimpan & tracking aktif |

---

## 10. Wireframe & UI Layout

### 10.1 Landing Page Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  NAVBAR                                                              │
│  ┌──────┐ ┌────────────────────────────────┐ ┌────────┐ ┌────────┐ │
│  │ Logo │ │ Fitur  Tentang  Harga  Kontak  │ │ Masuk  │ │ Daftar │ │
│  └──────┘ └────────────────────────────────┘ └────────┘ └────────┘ │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  HERO SECTION                                                        │
│  ┌────────────────────────────────┬──────────────────────────────┐   │
│  │                                │                              │   │
│  │  Kelola Keuangan Keluarga     │     [Ilustrasi Keluarga      │   │
│  │  Sesuai Syariah Islam         │      Muslim dengan           │   │
│  │                                │      Dashboard Keuangan]    │   │
│  │  Kalkulator keuangan keluarga │                              │   │
│  │  terlengkap berbasis prinsip  │                              │   │
│  │  syariah. Tanpa riba,        │                              │   │
│  │  transparan, dan mudah.       │                              │   │
│  │                                │                              │   │
│  │  [Mulai Gratis]  [Lihat Demo] │                              │   │
│  │                                │                              │   │
│  └────────────────────────────────┴──────────────────────────────┘   │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│  FITUR UNGGULAN (Grid 4x2)                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐               │
│  │ Rencana  │ │ Analisis │ │ Zakat    │ │ Investasi│               │
│  │ Keuangan │ │ Keuangan │ │ Kalkulator│ │ Syariah │               │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘               │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐               │
│  │ Cek      │ │ Kekayaan │ │ Dana     │ │ Haji &   │               │
│  │ Kesehatan│ │ Keluarga │ │ Pensiun  │ │ Umrah    │               │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘               │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│  KENAPA SAUMAMIZAN? (3 kolom)                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  Syariah     │  │  Aman &      │  │  Mudah       │              │
│  │  Compliant   │  │  Privasi     │  │  Digunakan   │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│  FOOTER                                                              │
│  SaumaMizan (c) 2026 | Tentang | Privasi | Syarat | Kontak           │
└──────────────────────────────────────────────────────────────────────┘
```

### 10.2 Dashboard Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  TOP BAR                                                             │
│  ┌──────┐  ┌───────────────────────────────┐  ┌───┐  ┌──────────┐  │
│  │ Menu │  │ Cari fitur...                 │  │ Bell│ │ Ahmad    │  │
│  └──────┘  └───────────────────────────────┘  └───┘  └──────────┘  │
├──────────┬───────────────────────────────────────────────────────────┤
│          │                                                           │
│ SIDEBAR  │  Assalamu'alaikum, Ahmad                                 │
│          │  Sabtu, 6 September 2026                                 │
│ Dashboard│                                                           │
│ Rencana  │  ┌─────────────────────────┬─────────────────────────┐   │
│ Investasi│  │  SKOR KESEHATAN         │  KEKAYAAN BERSIH        │   │
│ Analisis │  │  KEUANGAN               │                         │   │
│ Health   │  │      67/100             │  Rp 450.000.000        │   │
│ Kekayaan │  │      SEHAT              │  +5.2% dari bulan lalu │   │
│ Arus Kas │  │  [Cek Ulang]            │  [Detail]               │   │
│ Inflasi  │  └─────────────────────────┴─────────────────────────┘   │
│ Target   │                                                           │
│ Pensiun  │  ┌─────────────────────────┬─────────────────────────┐   │
│ Hasil Inv│  │  ARUS KAS BULAN INI     │  GOALS PROGRESS         │   │
│ Zakat    │  │                         │                         │   │
│ Darurat  │  │  Pemasukan: Rp 15jt     │  Rumah: 76% ████████░░ │   │
│ Pendidik.│  │  Pengeluaran: Rp 10.5jt │  Haji:  55% ██████░░░░ │   │
│ Cicilan  │  │  Surplus: Rp 4.5jt      │  Didik: 30% ███░░░░░░░ │   │
│ Waris    │  │  [Detail Arus Kas]      │                         │   │
│ Haji     │  └─────────────────────────┴─────────────────────────┘   │
│ Laporan  │                                                           │
│ Settings │  KALKULATOR CEPAT (Quick Access Grid)                    │
│          │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐           │
│          │  │ Zakat  │ │ Haji   │ │ Pensiun│ │ Cicilan│           │
│          │  └────────┘ └────────┘ └────────┘ └────────┘           │
│          │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐           │
│          │  │ Didik  │ │ Darurat│ │ Inflasi│ │ Waris  │           │
│          │  └────────┘ └────────┘ └────────┘ └────────┘           │
│          │                                                           │
│          │  ┌───────────────────────────────────────────────────┐   │
│          │  │  TIPS KEUANGAN ISLAMI HARI INI                    │   │
│          │  │  "Tangan di atas lebih baik daripada tangan di    │   │
│          │  │   bawah." - HR. Bukhari & Muslim                  │   │
│          │  └───────────────────────────────────────────────────┘   │
└──────────┴───────────────────────────────────────────────────────────┘
```

### 10.3 Kalkulator Page Layout (Contoh: Dana Pensiun)

```
┌──────────────────────────────────────────────────────────────────────┐
│  [< Kembali]   Kalkulator Dana Pensiun                    [?] Help │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  INFORMASI PRIBADI                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ Usia: 30 thn │  │ Pensiun: 55  │  │ Hidup: 75    │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                      │
│  KONDISI KEUANGAN                                                    │
│  ┌──────────────────────┐  ┌──────────────────────┐                 │
│  │ Pengeluaran/bln:     │  │ Replacement: 70%     │                 │
│  │ Rp 8.000.000         │  │ [====slider======]   │                 │
│  └──────────────────────┘  └──────────────────────┘                 │
│  ┌──────────────────────┐                                            │
│  │ Dana terkumpul:      │                                            │
│  │ Rp 50.000.000        │                                            │
│  └──────────────────────┘                                            │
│                                                                      │
│  ASUMSI                                                              │
│  ┌──────────────────┐  ┌──────────────────┐                         │
│  │ Inflasi: 5%      │  │ Return: 8%       │                         │
│  │ [===slider====]  │  │ [===slider====]  │                         │
│  └──────────────────┘  └──────────────────┘                         │
│                                                                      │
│          ┌─────────────────────────────┐                             │
│          │   HITUNG DANA PENSIUN       │                             │
│          └─────────────────────────────┘                             │
│                                                                      │
│  HASIL PERHITUNGAN                                                   │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐           │
│  │ Dana Dibutuhkan│ │ Dana Terkumpul │ │ Gap            │           │
│  │ Rp 4.578M      │ │ Rp 50jt        │ │ Rp 4.528M      │           │
│  └────────────────┘ └────────────────┘ └────────────────┘           │
│                                                                      │
│  ┌──────────────────────────────────────────────────────┐           │
│  │  Setoran Bulanan yang Dibutuhkan:                    │           │
│  │  Rp 4.750.000 / bulan                               │           │
│  │  Mulai dari sekarang selama 25 tahun (300 bulan)     │           │
│  └──────────────────────────────────────────────────────┘           │
│                                                                      │
│  [CHART: Proyeksi Pertumbuhan Dana Pensiun - Line Chart]           │
│                                                                      │
│  SKENARIO PERBANDINGAN                                               │
│  ┌──────────┬───────────┬───────────┬───────────┐                   │
│  │ Skenario │ Return    │ Setoran   │ Total     │                   │
│  ├──────────┼───────────┼───────────┼───────────┤                   │
│  │ Pesimis  │ 6%        │ Rp 5.8jt  │ Rp 4.58M │                   │
│  │ Moderat  │ 8%        │ Rp 4.75jt │ Rp 4.58M │                   │
│  │ Optimis  │ 10%       │ Rp 3.9jt  │ Rp 4.58M │                   │
│  └──────────┴───────────┴───────────┴───────────┘                   │
│                                                                      │
│  REKOMENDASI INSTRUMEN                                               │
│  40% - Reksadana Saham Syariah (high risk, high return)             │
│  30% - Sukuk Negara (medium risk, stable)                           │
│  20% - Reksadana Pendapatan Tetap Syariah                           │
│  10% - Deposito Syariah (low risk, liquid)                          │
│                                                                      │
│  [Simpan]  [Download PDF]  [Share]                                  │
└──────────────────────────────────────────────────────────────────────┘
```

### 10.4 Kalkulator Zakat Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  [< Kembali]   Kalkulator Zakat                           [?] Help │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  PILIH JENIS ZAKAT                                                   │
│  [x] Zakat Mal  [ ] Profesi  [ ] Saham  [ ] Fitrah  [ ] Dagang    │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  INFO NISAB HARI INI                                         │   │
│  │  Harga Emas: Rp 1.100.000/gram                              │   │
│  │  Nisab (85 gram): Rp 93.500.000                             │   │
│  │  Update: 6 Sep 2026 14:00 WIB                               │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  HARTA YANG DIMILIKI                                                 │
│  ┌─────────────────────────┬───────────────────────────┐            │
│  │ Kategori                │ Jumlah (Rp)               │            │
│  ├─────────────────────────┼───────────────────────────┤            │
│  │ Emas & Perak            │ [_________________] gram  │            │
│  │ Uang Tunai              │ [_________________]       │            │
│  │ Tabungan Bank Syariah   │ [_________________]       │            │
│  │ Deposito Syariah        │ [_________________]       │            │
│  │ Reksadana Syariah       │ [_________________]       │            │
│  │ Saham Syariah           │ [_________________]       │            │
│  │ Sukuk                   │ [_________________]       │            │
│  │ Piutang (dapat ditagih) │ [_________________]       │            │
│  ├─────────────────────────┼───────────────────────────┤            │
│  │ TOTAL HARTA             │ Rp 150.000.000            │            │
│  └─────────────────────────┴───────────────────────────┘            │
│                                                                      │
│  PENGURANG (HUTANG)                                                  │
│  ┌─────────────────────────┬───────────────────────────┐            │
│  │ Hutang jatuh tempo      │ [_________________]       │            │
│  │ Kebutuhan pokok         │ [_________________]       │            │
│  ├─────────────────────────┼───────────────────────────┤            │
│  │ TOTAL PENGURANG         │ Rp 10.000.000             │            │
│  └─────────────────────────┴───────────────────────────┘            │
│                                                                      │
│          ┌─────────────────────────────┐                             │
│          │   HITUNG ZAKAT              │                             │
│          └─────────────────────────────┘                             │
│                                                                      │
│  HASIL PERHITUNGAN ZAKAT                                             │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │  Total Harta         : Rp 150.000.000                       │   │
│  │  Pengurang           : Rp  10.000.000                       │   │
│  │  Harta Wajib Zakat   : Rp 140.000.000                       │   │
│  │  Nisab               : Rp  93.500.000                       │   │
│  │  Status              : WAJIB ZAKAT                          │   │
│  │                                                              │   │
│  │  ╔══════════════════════════════════════════════╗            │   │
│  │  ║  ZAKAT YANG HARUS DIBAYAR:                  ║            │   │
│  │  ║  Rp 3.500.000  (2.5% x Rp 140.000.000)     ║            │   │
│  │  ╚══════════════════════════════════════════════╝            │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  [Simpan]  [Download PDF]  [Share]                                  │
└──────────────────────────────────────────────────────────────────────┘
```

### 10.5 Mobile Responsive Layout

```
MOBILE (< 768px)
┌──────────────────────┐
│  ┌────┐SaumaMizan┌─┐ │
│  │ =  │          │@│ │
│  └────┘          └─┘ │
├──────────────────────┤
│                      │
│  Assalamu'alaikum,   │
│  Ahmad               │
│                      │
│  ┌──────────────────┐│
│  │ SKOR KESEHATAN   ││
│  │     67/100       ││
│  │     SEHAT        ││
│  │ [Cek Ulang]      ││
│  └──────────────────┘│
│                      │
│  ┌──────────────────┐│
│  │ KEKAYAAN BERSIH  ││
│  │ Rp 450.000.000   ││
│  │ +5.2%            ││
│  └──────────────────┘│
│                      │
│  KALKULATOR CEPAT    │
│  ┌────┐ ┌────┐ ┌────┐│
│  │Zakt│ │Haji│ │Pens││
│  └────┘ └────┘ └────┘│
│  ┌────┐ ┌────┐ ┌────┐│
│  │Cicl│ │Ddik│ │Drrt││
│  └────┘ └────┘ └────┘│
│                      │
├──────────────────────┤
│ BOTTOM NAVIGATION    │
│ ┌────┐┌────┐┌────┐┌──┐│
│ │Home││Calc││Goal││Set││
│ └────┘└────┘└────┘└──┘│
└──────────────────────┘
```

---

## 11. Architecture

### 11.1 High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        WEB["Web App<br/>(Next.js 14+)"]
        PWA["PWA<br/>(Service Worker)"]
    end

    subgraph "API Gateway"
        GW["Nginx / Cloudflare<br/>Rate Limiting, SSL, Load Balancing"]
    end

    subgraph "Application Layer"
        API["Backend API (NestJS)"]
        AUTH["Auth Module"]
        USER["User Module"]
        CALC["Calculator Module"]
        RPT["Report Module"]
        EXT["External API Integration"]
    end

    subgraph "Data Layer"
        PG["PostgreSQL 15+"]
        REDIS["Redis 7.x"]
        S3["Supabase Storage"]
    end

    WEB --> GW
    PWA --> GW
    GW --> API
    API --> AUTH
    API --> USER
    API --> CALC
    API --> RPT
    API --> EXT
    AUTH --> PG
    USER --> PG
    CALC --> PG
    RPT --> S3
    API --> REDIS
    EXT -->|"Gold Price, Inflation"| REDIS
```

### 11.2 Calculator Engine Architecture

```mermaid
graph TB
    subgraph "Calculator Engine"
        CORE["CalculatorService (Core)"]
        
        CORE --> ZE["ZakatEngine<br/>zakatMal, zakatProfesi, zakatFitrah, nisab"]
        CORE --> IE["InvestEngine<br/>compound, dca, portfolio, risk"]
        CORE --> PE["PensionEngine<br/>needed, gap, monthly, scenario"]
        CORE --> HE["HealthEngine<br/>score, analysis, recommend"]
        CORE --> INF["InflasiEngine<br/>futureVal, realReturn, purchasePower"]
        CORE --> WE["WarisEngine<br/>calculate, simulate, validate"]
        CORE --> CE["CashflowEngine<br/>budget, forecast, categorize"]
        CORE --> WLE["WealthEngine<br/>netWorth, growth, project"]
        CORE --> CIE["CicilanEngine<br/>murabahah, mmq, compare"]
    end

    subgraph "Shared Library"
        FL["FormulaLibrary<br/>compoundGrowth, presentValue, futureValue,<br/>realReturn, loanPayment"]
    end

    ZE --> FL
    IE --> FL
    PE --> FL
    HE --> FL
    INF --> FL
    CIE --> FL
```

### 11.3 Frontend Component Architecture

```
App
├── Layout
│   ├── Navbar
│   ├── Sidebar
│   ├── MainContent
│   └── Footer
│
├── Pages
│   ├── LandingPage
│   ├── AuthPage (Login/Register)
│   ├── OnboardingPage (Step Wizard)
│   ├── DashboardPage
│   │   ├── HealthScoreWidget
│   │   ├── NetWorthWidget
│   │   ├── CashFlowWidget
│   │   ├── GoalsProgressWidget
│   │   └── QuickAccessGrid
│   │
│   ├── CalculatorPages
│   │   ├── FinancialPlanningPage
│   │   ├── InvestmentPlanningPage
│   │   ├── FinancialAnalysisPage
│   │   ├── HealthCheckPage
│   │   ├── FamilyWealthPage
│   │   ├── CashFlowPage
│   │   ├── InflationCalcPage
│   │   ├── InvestmentNeedsPage
│   │   ├── RetirementFundPage
│   │   ├── InvestmentReturnsPage
│   │   ├── ZakatCalcPage
│   │   ├── EmergencyFundPage
│   │   ├── EducationFundPage
│   │   ├── ShariaInstallmentPage
│   │   ├── InheritancePage (Faraid)
│   │   └── HajjUmrahPage
│   │
│   ├── ReportsPage
│   ├── SettingsPage
│   └── ProfilePage
│
└── Shared Components
    ├── UI (Button, Card, Input, Select, Slider, Modal, Toast, Badge)
    ├── Charts (LineChart, BarChart, PieChart, DonutChart, GaugeChart)
    ├── Calculator (CalculatorLayout, InputSection, ResultSection, ScenarioComparison)
    └── Forms (StepWizard, FormField, ValidationMessage)
```

---

## 12. Database Schema

### 12.1 Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ family_profiles : has
    family_profiles ||--o{ family_members : has
    family_profiles ||--o{ incomes : has
    family_profiles ||--o{ expenses : has
    family_profiles ||--o{ assets : has
    family_profiles ||--o{ liabilities : has
    family_profiles ||--o{ financial_goals : has
    family_profiles ||--o{ health_check_results : has
    family_profiles ||--o| investment_profiles : has
    family_profiles ||--o{ zakat_records : has
    family_profiles ||--o{ calculation_history : has
    family_profiles ||--o{ retirement_plans : has
    family_profiles ||--o{ education_plans : has
    family_members ||--o{ education_plans : referenced_by
    users ||--|| app_settings : has

    users {
        uuid id PK
        varchar email UK
        varchar password_hash
        varchar full_name
        varchar provider
        boolean email_verified
        timestamptz created_at
    }

    family_profiles {
        uuid id PK
        uuid user_id FK
        varchar family_name
        varchar city
        varchar province
        boolean is_primary
    }

    family_members {
        uuid id PK
        uuid family_profile_id FK
        varchar name
        enum relationship
        date birth_date
        varchar occupation
        decimal monthly_income
    }

    incomes {
        uuid id PK
        uuid family_profile_id FK
        enum source
        decimal amount
        boolean is_recurring
        enum frequency
    }

    expenses {
        uuid id PK
        uuid family_profile_id FK
        enum category
        decimal amount
        boolean is_recurring
        date date
    }

    assets {
        uuid id PK
        uuid family_profile_id FK
        enum category
        varchar name
        decimal current_value
        boolean is_zakatable
    }

    liabilities {
        uuid id PK
        uuid family_profile_id FK
        enum type
        decimal remaining_amount
        decimal monthly_installment
        decimal margin_rate
    }

    financial_goals {
        uuid id PK
        uuid family_profile_id FK
        enum type
        decimal target_amount
        decimal current_amount
        date target_date
        enum priority
        enum status
    }

    health_check_results {
        uuid id PK
        uuid family_profile_id FK
        decimal total_score
        enum category
        jsonb recommendations
    }

    zakat_records {
        uuid id PK
        uuid family_profile_id FK
        enum zakat_type
        decimal zakat_amount
        boolean is_paid
        jsonb calculation_detail
    }
```

### 12.2 SQL Schema Definition (PostgreSQL 15+)

```sql
-- ============================================
-- SAUMAMIZAN DATABASE SCHEMA
-- PostgreSQL 15+
-- ============================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. USERS
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    full_name VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    provider VARCHAR(50) DEFAULT 'email',
    provider_id VARCHAR(255),
    email_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    last_login TIMESTAMPTZ
);
CREATE INDEX idx_users_email ON users(email);

-- 2. FAMILY PROFILES
CREATE TABLE family_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    family_name VARCHAR(255) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    province VARCHAR(100),
    is_primary BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_family_profiles_user ON family_profiles(user_id);

-- 3. FAMILY MEMBERS
CREATE TYPE relationship_type AS ENUM ('HEAD', 'SPOUSE', 'CHILD', 'DEPENDENT');
CREATE TYPE education_level AS ENUM ('NONE','TK','SD','SMP','SMA','D3','S1','S2','S3');

CREATE TABLE family_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    relationship relationship_type NOT NULL,
    birth_date DATE,
    occupation VARCHAR(255),
    education_level education_level,
    monthly_income DECIMAL(15, 2) DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. INCOMES
CREATE TYPE income_source AS ENUM ('SALARY','BUSINESS','INVESTMENT','RENTAL','FREELANCE','OTHER');
CREATE TYPE frequency_type AS ENUM ('MONTHLY','QUARTERLY','SEMI_ANNUALLY','YEARLY','ONE_TIME');

CREATE TABLE incomes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    source income_source NOT NULL,
    description VARCHAR(500),
    amount DECIMAL(15, 2) NOT NULL,
    is_recurring BOOLEAN DEFAULT TRUE,
    frequency frequency_type DEFAULT 'MONTHLY',
    effective_date DATE,
    end_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. EXPENSES
CREATE TYPE expense_category AS ENUM (
    'NECESSITY','HOUSING','FOOD','TRANSPORTATION',
    'EDUCATION','HEALTHCARE','INSURANCE_SYARIAH',
    'WANTS','ENTERTAINMENT','LIFESTYLE',
    'SAVINGS','INVESTMENT_CONTRIBUTION',
    'CHARITY','ZAKAT','INFAQ','SEDEKAH','WAKAF',
    'DEBT_PAYMENT','OTHER'
);

CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    category expense_category NOT NULL,
    description VARCHAR(500),
    amount DECIMAL(15, 2) NOT NULL,
    is_recurring BOOLEAN DEFAULT TRUE,
    frequency frequency_type DEFAULT 'MONTHLY',
    date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ASSETS
CREATE TYPE asset_category AS ENUM (
    'CASH','SAVINGS_ACCOUNT','DEPOSIT_SYARIAH',
    'GOLD','SILVER',
    'MUTUAL_FUND_SYARIAH','STOCK_SYARIAH','SUKUK',
    'PROPERTY','VEHICLE','BUSINESS_ASSET','RECEIVABLE','OTHER'
);

CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    category asset_category NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    purchase_value DECIMAL(15, 2),
    current_value DECIMAL(15, 2) NOT NULL,
    purchase_date DATE,
    quantity DECIMAL(10, 4) DEFAULT 1,
    is_zakatable BOOLEAN DEFAULT FALSE,
    is_liquid BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. LIABILITIES
CREATE TYPE liability_type AS ENUM ('MURABAHAH','MMQ','IJARAH','QARDH_HASAN','OTHER');

CREATE TABLE liabilities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    type liability_type NOT NULL,
    creditor VARCHAR(255),
    description TEXT,
    principal_amount DECIMAL(15, 2) NOT NULL,
    remaining_amount DECIMAL(15, 2) NOT NULL,
    monthly_installment DECIMAL(15, 2),
    margin_rate DECIMAL(5, 4),
    tenor_months INTEGER,
    remaining_months INTEGER,
    start_date DATE,
    maturity_date DATE,
    is_current BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. FINANCIAL GOALS
CREATE TYPE goal_type AS ENUM (
    'HOUSE','HAJJ','UMRAH','EDUCATION',
    'RETIREMENT','EMERGENCY_FUND','VEHICLE',
    'WEDDING','BUSINESS','OTHER'
);
CREATE TYPE goal_status AS ENUM ('ACTIVE','ACHIEVED','CANCELLED','PAUSED');
CREATE TYPE goal_priority AS ENUM ('HIGH','MEDIUM','LOW');

CREATE TABLE financial_goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type goal_type NOT NULL,
    target_amount DECIMAL(15, 2) NOT NULL,
    current_amount DECIMAL(15, 2) DEFAULT 0,
    target_date DATE,
    priority goal_priority DEFAULT 'MEDIUM',
    status goal_status DEFAULT 'ACTIVE',
    monthly_allocation DECIMAL(15, 2) DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. HEALTH CHECK RESULTS
CREATE TYPE health_category AS ENUM ('CRITICAL','UNHEALTHY','FAIR','HEALTHY','VERY_HEALTHY');

CREATE TABLE health_check_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    total_score DECIMAL(5, 2) NOT NULL,
    emergency_score DECIMAL(5, 2),
    debt_score DECIMAL(5, 2),
    savings_score DECIMAL(5, 2),
    investment_score DECIMAL(5, 2),
    zakat_score DECIMAL(5, 2),
    category health_category NOT NULL,
    recommendations JSONB,
    input_snapshot JSONB,
    check_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. INVESTMENT PROFILES
CREATE TYPE risk_profile AS ENUM ('CONSERVATIVE','MODERATE','AGGRESSIVE');

CREATE TABLE investment_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    risk_profile risk_profile NOT NULL,
    risk_score INTEGER CHECK (risk_score >= 1 AND risk_score <= 10),
    investment_experience VARCHAR(50),
    preferred_instruments JSONB,
    monthly_investment_capacity DECIMAL(15, 2),
    questionnaire_answers JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(family_profile_id)
);

-- 11. ZAKAT RECORDS
CREATE TYPE zakat_type AS ENUM ('MAL','PROFESSION','STOCK','FITRAH','TRADE','AGRICULTURE');

CREATE TABLE zakat_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    zakat_type zakat_type NOT NULL,
    calculation_year INTEGER NOT NULL,
    calculation_month INTEGER,
    total_assets DECIMAL(15, 2),
    deductions DECIMAL(15, 2) DEFAULT 0,
    zakatable_amount DECIMAL(15, 2) NOT NULL,
    nisab_amount DECIMAL(15, 2) NOT NULL,
    zakat_amount DECIMAL(15, 2) NOT NULL,
    gold_price_per_gram DECIMAL(15, 2),
    is_above_nisab BOOLEAN NOT NULL,
    is_paid BOOLEAN DEFAULT FALSE,
    paid_date DATE,
    paid_to VARCHAR(500),
    calculation_detail JSONB,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. CALCULATION HISTORY
CREATE TYPE calculator_type AS ENUM (
    'FINANCIAL_PLAN','INVESTMENT_PLAN','FINANCIAL_ANALYSIS',
    'HEALTH_CHECK','FAMILY_WEALTH','CASH_FLOW',
    'INFLATION','INVESTMENT_NEEDS','RETIREMENT_FUND',
    'INVESTMENT_RETURNS','ZAKAT','EMERGENCY_FUND',
    'EDUCATION_FUND','SHARIA_INSTALLMENT','INHERITANCE','HAJJ_UMRAH'
);

CREATE TABLE calculation_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    calculator_type calculator_type NOT NULL,
    title VARCHAR(255),
    input_data JSONB NOT NULL,
    result_data JSONB NOT NULL,
    notes TEXT,
    is_saved BOOLEAN DEFAULT FALSE,
    is_favorite BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. RETIREMENT PLANS
CREATE TABLE retirement_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    current_age INTEGER NOT NULL,
    retirement_age INTEGER NOT NULL,
    life_expectancy INTEGER NOT NULL,
    monthly_expense DECIMAL(15, 2) NOT NULL,
    replacement_ratio DECIMAL(5, 4) NOT NULL,
    current_savings DECIMAL(15, 2) DEFAULT 0,
    inflation_rate DECIMAL(5, 4) NOT NULL,
    expected_return DECIMAL(5, 4) NOT NULL,
    total_needed DECIMAL(15, 2),
    monthly_saving_needed DECIMAL(15, 2),
    gap_amount DECIMAL(15, 2),
    scenario VARCHAR(20) DEFAULT 'MODERATE',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. EDUCATION PLANS
CREATE TABLE education_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_profile_id UUID NOT NULL REFERENCES family_profiles(id) ON DELETE CASCADE,
    family_member_id UUID REFERENCES family_members(id) ON DELETE SET NULL,
    child_name VARCHAR(255) NOT NULL,
    child_current_age INTEGER NOT NULL,
    education_level education_level NOT NULL,
    target_year INTEGER NOT NULL,
    estimated_cost_today DECIMAL(15, 2) NOT NULL,
    estimated_cost_future DECIMAL(15, 2),
    inflation_rate_education DECIMAL(5, 4) DEFAULT 0.10,
    current_savings DECIMAL(15, 2) DEFAULT 0,
    monthly_saving_needed DECIMAL(15, 2),
    gap_amount DECIMAL(15, 2),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. GOLD PRICES (CACHE)
CREATE TABLE gold_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    price_per_gram DECIMAL(15, 2) NOT NULL,
    source VARCHAR(100) DEFAULT 'manual',
    currency VARCHAR(3) DEFAULT 'IDR',
    fetched_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. APP SETTINGS
CREATE TABLE app_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    theme VARCHAR(20) DEFAULT 'light',
    language VARCHAR(5) DEFAULT 'id',
    currency VARCHAR(3) DEFAULT 'IDR',
    notification_zakat BOOLEAN DEFAULT TRUE,
    notification_goals BOOLEAN DEFAULT TRUE,
    notification_tips BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id)
);

-- AUTO-UPDATE TRIGGER
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_family_profiles_updated_at BEFORE UPDATE ON family_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_family_members_updated_at BEFORE UPDATE ON family_members
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_incomes_updated_at BEFORE UPDATE ON incomes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_expenses_updated_at BEFORE UPDATE ON expenses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_liabilities_updated_at BEFORE UPDATE ON liabilities
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_goals_updated_at BEFORE UPDATE ON financial_goals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_investment_profiles_updated_at BEFORE UPDATE ON investment_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_retirement_updated_at BEFORE UPDATE ON retirement_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_education_updated_at BEFORE UPDATE ON education_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON app_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

## 13. API Design

### 13.1 API Endpoints

#### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/auth/register` | Registrasi user baru | No |
| POST | `/api/v1/auth/login` | Login user | No |
| POST | `/api/v1/auth/google` | Login via Google OAuth | No |
| POST | `/api/v1/auth/refresh` | Refresh JWT token | Yes |
| POST | `/api/v1/auth/logout` | Logout & invalidate token | Yes |
| POST | `/api/v1/auth/forgot-password` | Kirim email reset password | No |
| POST | `/api/v1/auth/reset-password` | Reset password | No |
| GET | `/api/v1/auth/verify-email/:token` | Verifikasi email | No |

#### User & Profile

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/users/me` | Get current user profile | Yes |
| PUT | `/api/v1/users/me` | Update user profile | Yes |
| PUT | `/api/v1/users/me/avatar` | Upload avatar | Yes |
| PUT | `/api/v1/users/me/password` | Change password | Yes |

#### Family Profile & Members

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families` | List family profiles | Yes |
| POST | `/api/v1/families` | Create family profile | Yes |
| GET | `/api/v1/families/:id` | Get family profile detail | Yes |
| PUT | `/api/v1/families/:id` | Update family profile | Yes |
| DELETE | `/api/v1/families/:id` | Delete family profile | Yes |
| GET | `/api/v1/families/:familyId/members` | List members | Yes |
| POST | `/api/v1/families/:familyId/members` | Add member | Yes |
| PUT | `/api/v1/families/:familyId/members/:id` | Update member | Yes |
| DELETE | `/api/v1/families/:familyId/members/:id` | Remove member | Yes |

#### Financial Data (Incomes, Expenses, Assets, Liabilities)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families/:familyId/incomes` | List incomes | Yes |
| POST | `/api/v1/families/:familyId/incomes` | Add income | Yes |
| PUT | `/api/v1/families/:familyId/incomes/:id` | Update income | Yes |
| DELETE | `/api/v1/families/:familyId/incomes/:id` | Remove income | Yes |
| GET | `/api/v1/families/:familyId/incomes/summary` | Income summary | Yes |
| GET | `/api/v1/families/:familyId/expenses` | List expenses | Yes |
| POST | `/api/v1/families/:familyId/expenses` | Add expense | Yes |
| PUT | `/api/v1/families/:familyId/expenses/:id` | Update expense | Yes |
| DELETE | `/api/v1/families/:familyId/expenses/:id` | Remove expense | Yes |
| GET | `/api/v1/families/:familyId/expenses/summary` | Expense summary | Yes |
| GET | `/api/v1/families/:familyId/assets` | List assets | Yes |
| POST | `/api/v1/families/:familyId/assets` | Add asset | Yes |
| PUT | `/api/v1/families/:familyId/assets/:id` | Update asset | Yes |
| DELETE | `/api/v1/families/:familyId/assets/:id` | Remove asset | Yes |
| GET | `/api/v1/families/:familyId/liabilities` | List liabilities | Yes |
| POST | `/api/v1/families/:familyId/liabilities` | Add liability | Yes |
| PUT | `/api/v1/families/:familyId/liabilities/:id` | Update liability | Yes |
| DELETE | `/api/v1/families/:familyId/liabilities/:id` | Remove liability | Yes |
| GET | `/api/v1/families/:familyId/net-worth` | Calculate net worth | Yes |

#### Financial Goals

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families/:familyId/goals` | List goals | Yes |
| POST | `/api/v1/families/:familyId/goals` | Create goal | Yes |
| PUT | `/api/v1/families/:familyId/goals/:id` | Update goal | Yes |
| DELETE | `/api/v1/families/:familyId/goals/:id` | Delete goal | Yes |
| PUT | `/api/v1/families/:familyId/goals/:id/progress` | Update progress | Yes |

#### Calculators

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/calculators/health-check` | Financial health check | Yes |
| POST | `/api/v1/calculators/zakat` | Calculate zakat | Yes |
| POST | `/api/v1/calculators/retirement` | Retirement planning | Yes |
| POST | `/api/v1/calculators/investment-return` | Investment return calc | Yes |
| POST | `/api/v1/calculators/investment-needs` | Investment needs calc | Yes |
| POST | `/api/v1/calculators/inflation` | Inflation impact calc | Yes |
| POST | `/api/v1/calculators/education` | Education fund calc | Yes |
| POST | `/api/v1/calculators/emergency-fund` | Emergency fund calc | Yes |
| POST | `/api/v1/calculators/installment` | Sharia installment calc | Yes |
| POST | `/api/v1/calculators/inheritance` | Inheritance (faraid) calc | Yes |
| POST | `/api/v1/calculators/hajj` | Hajj/umrah planning | Yes |
| POST | `/api/v1/calculators/cash-flow` | Cash flow analysis | Yes |
| POST | `/api/v1/calculators/financial-analysis` | Financial analysis | Yes |

#### History & Reports

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/families/:familyId/calculations` | List calc history | Yes |
| GET | `/api/v1/families/:familyId/calculations/:id` | Get calc detail | Yes |
| DELETE | `/api/v1/families/:familyId/calculations/:id` | Delete calc | Yes |
| GET | `/api/v1/families/:familyId/health-history` | Health check history | Yes |
| GET | `/api/v1/families/:familyId/zakat-history` | Zakat records | Yes |
| POST | `/api/v1/reports/monthly` | Generate monthly report | Yes |
| POST | `/api/v1/reports/yearly` | Generate yearly report | Yes |
| GET | `/api/v1/reports/:id/download` | Download report (PDF) | Yes |

#### External Data

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/v1/data/gold-price` | Current gold price | Yes |
| GET | `/api/v1/data/inflation-rate` | Current inflation rate | Yes |
| GET | `/api/v1/data/hajj-cost` | Current hajj cost estimate | Yes |

### 13.2 API Request/Response Examples

#### POST `/api/v1/calculators/zakat`

**Request:**
```json
{
  "familyProfileId": "uuid-xxx",
  "zakatType": "MAL",
  "assets": {
    "gold_grams": 50,
    "cash": 20000000,
    "savings": 80000000,
    "deposits": 0,
    "mutual_funds": 30000000,
    "stocks": 20000000,
    "sukuk": 0,
    "receivables": 0,
    "others": 0
  },
  "deductions": {
    "due_debts": 10000000,
    "basic_needs": 0
  },
  "saveRecord": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-result",
    "zakatType": "MAL",
    "goldPricePerGram": 1100000,
    "nisabAmount": 93500000,
    "totalAssets": 205000000,
    "totalDeductions": 10000000,
    "zakatableAmount": 195000000,
    "isAboveNisab": true,
    "zakatAmount": 4875000,
    "zakatPercentage": 2.5,
    "breakdown": {
      "gold": { "value": 55000000, "zakat": 1375000 },
      "cash": { "value": 20000000, "zakat": 500000 },
      "savings": { "value": 80000000, "zakat": 2000000 },
      "mutual_funds": { "value": 30000000, "zakat": 750000 },
      "stocks": { "value": 20000000, "zakat": 500000 }
    },
    "calculatedAt": "2026-09-06T14:00:00Z"
  }
}
```

#### POST `/api/v1/calculators/retirement`

**Request:**
```json
{
  "familyProfileId": "uuid-xxx",
  "currentAge": 30,
  "retirementAge": 55,
  "lifeExpectancy": 75,
  "monthlyExpense": 8000000,
  "replacementRatio": 0.70,
  "currentSavings": 50000000,
  "inflationRate": 0.05,
  "expectedReturn": 0.08,
  "saveRecord": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid-result",
    "yearsToRetirement": 25,
    "retirementPeriod": 20,
    "monthlyExpenseAtRetirement": 18950814,
    "totalFundNeeded": 4548195425,
    "currentSavings": 50000000,
    "futureValueCurrentSavings": 342424260,
    "gapAmount": 4205771165,
    "monthlySavingNeeded": 4752340,
    "scenarios": {
      "pessimistic": { "expectedReturn": 0.06, "monthlySavingNeeded": 5823450 },
      "moderate": { "expectedReturn": 0.08, "monthlySavingNeeded": 4752340 },
      "optimistic": { "expectedReturn": 0.10, "monthlySavingNeeded": 3891200 }
    },
    "recommendedPortfolio": [
      { "instrument": "Reksadana Saham Syariah", "allocation": 40, "expectedReturn": 12 },
      { "instrument": "Sukuk Negara", "allocation": 30, "expectedReturn": 7 },
      { "instrument": "Reksadana Pendapatan Tetap Syariah", "allocation": 20, "expectedReturn": 6 },
      { "instrument": "Deposito Syariah", "allocation": 10, "expectedReturn": 4 }
    ],
    "calculatedAt": "2026-09-06T14:00:00Z"
  }
}
```

---

## 14. Tech Stack

### 14.1 Frontend

| Layer | Technology | Version | Justification |
|-------|-----------|---------|---------------|
| **Framework** | Next.js | 14+ (App Router) | SSR/SSG, great DX, SEO-friendly |
| **Language** | TypeScript | 5.x | Type safety, better DX |
| **Styling** | Tailwind CSS | 3.x | Utility-first, rapid development |
| **Component Library** | shadcn/ui | Latest | Beautiful, accessible, customizable |
| **State Management** | Zustand | 4.x | Lightweight, simple API |
| **Form Handling** | React Hook Form + Zod | Latest | Performant forms with schema validation |
| **Charts** | Recharts | 2.x | React-native chart library |
| **Icons** | Lucide React | Latest | Consistent icon set |
| **Animation** | Framer Motion | Latest | Smooth animations & transitions |
| **HTTP Client** | TanStack Query + Axios | Latest | Data fetching & caching |
| **Date Library** | date-fns | 3.x | Lightweight date manipulation |
| **Number Format** | react-number-format | Latest | Currency & number formatting |
| **PDF Generation** | @react-pdf/renderer | Latest | Client-side PDF generation |

### 14.2 Backend

| Layer | Technology | Version | Justification |
|-------|-----------|---------|---------------|
| **Framework** | NestJS | 10.x | Enterprise-grade, modular, TypeScript |
| **Language** | TypeScript | 5.x | Type safety across stack |
| **ORM** | Prisma | 5.x | Type-safe database access, migrations |
| **Validation** | class-validator | Latest | DTO validation |
| **Authentication** | Passport.js + JWT | Latest | Flexible auth strategies |
| **API Documentation** | Swagger/OpenAPI | 3.0 | Auto-generated API docs |
| **Email** | Nodemailer + Resend | Latest | Transactional emails |
| **Scheduling** | @nestjs/schedule | Latest | Cron jobs (gold price update) |
| **Logging** | Winston / Pino | Latest | Structured logging |
| **Testing** | Jest | 29.x | Unit & integration tests |

### 14.3 Database & Infrastructure

| Layer | Technology | Justification |
|-------|-----------|---------------|
| **Primary Database** | PostgreSQL 15+ | ACID, JSONB support, reliability |
| **Caching** | Redis 7.x | Session cache, rate limiting |
| **File Storage** | Supabase Storage / AWS S3 | PDF reports, user uploads |
| **Hosting (FE)** | Vercel | Easy deployment, auto-scaling |
| **Hosting (BE)** | Railway / Render | Easy deployment |
| **CDN** | Cloudflare | Performance, security |
| **Monitoring** | Sentry | Error tracking |
| **Analytics** | PostHog / Plausible | Privacy-friendly analytics |
| **CI/CD** | GitHub Actions | Automated testing & deployment |

### 14.4 Tech Stack Diagram

```mermaid
graph TB
    subgraph "Frontend"
        NJ["Next.js 14 + TypeScript"]
        UI["shadcn/ui + Tailwind CSS"]
        RC["Recharts + Framer Motion"]
        ZS["Zustand + TanStack Query"]
    end

    subgraph "Backend"
        NEST["NestJS 10 + TypeScript"]
        PRISMA["Prisma ORM"]
        PASS["Passport.js + JWT"]
        SWAG["Swagger OpenAPI"]
    end

    subgraph "Data"
        PG["PostgreSQL 15+"]
        RED["Redis 7.x"]
        S3["Supabase Storage"]
    end

    subgraph "Infrastructure"
        VER["Vercel (FE)"]
        RAIL["Railway (BE)"]
        CF["Cloudflare (CDN)"]
        GHA["GitHub Actions (CI/CD)"]
        SEN["Sentry (Monitoring)"]
    end

    NJ --> NEST
    NEST --> PG
    NEST --> RED
    NEST --> S3
    NJ --> VER
    NEST --> RAIL
    VER --> CF
    GHA --> VER
    GHA --> RAIL
```

---

## 15. Security & Compliance

### 15.1 Authentication Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    participant DB as Database

    C->>S: POST /auth/login (email, password)
    S->>DB: Validate credentials
    DB-->>S: User found
    S->>S: Generate JWT Access Token (15min)
    S->>S: Generate Refresh Token (7 days)
    S-->>C: { accessToken, refreshToken }
    
    C->>S: GET /api/... + Bearer Token
    S->>S: Validate JWT
    S-->>C: Protected resource
    
    C->>S: POST /auth/refresh + refreshToken
    S->>S: Validate refresh token
    S-->>C: New { accessToken, refreshToken }
```

### 15.2 Security Measures

| Area | Implementation |
|------|---------------|
| **Password Hashing** | bcrypt (10 salt rounds) |
| **Data at Rest** | AES-256 encryption |
| **Data in Transit** | TLS 1.3 |
| **PII Protection** | Encrypted financial data fields |
| **SQL Injection** | Prisma parameterized queries |
| **XSS Prevention** | React auto-escaping + CSP headers |
| **CSRF Protection** | SameSite cookies |
| **Rate Limiting** | Auth: 5/min, Calculator: 30/min, General: 100/min |
| **Data Portability** | User can export all data |
| **Right to Delete** | User can delete account + all data |

---

## 16. Testing Strategy

### 16.1 Testing Pyramid

| Level | Coverage Target | Tools | Focus |
|-------|----------------|-------|-------|
| **Unit Tests** | 60% of tests, > 80% coverage | Jest | Calculator engines, utility functions |
| **Integration Tests** | 30% of tests, > 85% coverage | Jest + Supertest | API endpoints, database operations |
| **E2E Tests** | 10% of tests, 100% critical paths | Playwright | User flows, cross-browser |

### 16.2 Critical Test Scenarios

**Calculator Accuracy Tests:**
- Zakat Mal calculation (various asset combinations)
- Zakat Profesi (monthly & yearly approaches)
- Retirement fund (with inflation & return variations)
- Investment compound return (lump sum & DCA)
- Inflation impact on purchasing power
- Inheritance distribution (various heir combinations)
- Murabahah installment calculation
- Health check scoring (boundary conditions)
- Education fund (with education-specific inflation)

**E2E Critical Paths:**
- User registration → Onboarding → Dashboard
- Full health check flow → View results → Download PDF
- Zakat calculation → Save record → View history
- Retirement planning → Save → Track progress
- Goal creation → Monthly update → Achievement
- Report generation → Download → Share

---

## 17. Deployment Strategy

### 17.1 CI/CD Pipeline

```mermaid
flowchart LR
    A[Git Push] --> B[Lint & Type Check]
    B --> C[Unit Tests]
    C --> D[Integration Tests]
    D --> E[Build]
    E --> F{Branch?}
    F -->|develop| G[Deploy to Staging]
    F -->|main| H[Deploy to Production]
    G --> I[E2E Tests]
    I --> J[Health Check]
    H --> K[Health Check]
    J --> L[Notify Team]
    K --> L
```

### 17.2 Environment Setup

| Environment | Purpose | Deploy Trigger |
|-------------|---------|---------------|
| **Development** | Local development, Docker | Manual |
| **Staging** | Preview, auto-deploy, PR preview | Push to `develop` |
| **QA** | Manual testing, UAT | Manual |
| **Production** | Live, blue/green, auto-scale | Push to `main` |

### 17.3 Estimated Monthly Costs

| Service | Tier | Est. Cost/Month |
|---------|------|----------------|
| Vercel (Frontend) | Pro | $20 |
| Railway (Backend) | Pro | $20 |
| PostgreSQL (Supabase) | Pro | $25 |
| Redis (Upstash) | Pay-as-you-go | $5-10 |
| Cloudflare | Free/Pro | $0-20 |
| Sentry | Developer | $0-26 |
| Domain & SSL | Annual | ~$15/year |
| **Total** | | **$70-120/month** |

---

## 18. Roadmap & Milestones

### 18.1 Phase Timeline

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

### 18.2 Phase Details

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

## 19. Glossary

### 19.1 Istilah Keuangan Syariah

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

### 19.2 Istilah Teknis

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

---

## 20. Appendix

### 20.1 Design Tokens

**Color Palette:**

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| Primary | `#047857` (Emerald 700) | `#10B981` | Brand color |
| Primary Dark | `#065F46` (Emerald 800) | `#047857` | Hover states |
| Secondary | `#0D9488` (Teal 600) | `#14B8A6` | Secondary actions |
| Accent | `#D97706` (Amber 600) | `#F59E0B` | Gold accent, highlights |
| Background | `#FAFAFA` | `#111827` | Page background |
| Surface | `#FFFFFF` | `#1F2937` | Card background |
| Text Primary | `#111827` | `#F9FAFB` | Main text |
| Text Secondary | `#6B7280` | `#9CA3AF` | Labels, captions |
| Success | `#059669` | `#10B981` | Positive states |
| Warning | `#D97706` | `#F59E0B` | Warning states |
| Danger | `#DC2626` | `#EF4444` | Error states |
| Info | `#2563EB` | `#3B82F6` | Informational |

**Typography:**

| Element | Font | Size | Weight |
|---------|------|------|--------|
| H1 | Plus Jakarta Sans | 36px (2.25rem) | Bold |
| H2 | Plus Jakarta Sans | 30px (1.875rem) | Semibold |
| H3 | Plus Jakarta Sans | 24px (1.5rem) | Semibold |
| H4 | Plus Jakarta Sans | 20px (1.25rem) | Medium |
| Body | Inter | 16px (1rem) | Regular |
| Small | Inter | 14px (0.875rem) | Regular |
| Numbers | JetBrains Mono | 16px (1rem) | Medium |
| Arabic | Amiri | 18px (1.125rem) | Regular |

**Spacing System (8px base):**

| Token | Value |
|-------|-------|
| xs | 4px |
| sm | 8px |
| md | 16px |
| lg | 24px |
| xl | 32px |
| 2xl | 40px |
| 3xl | 48px |
| 4xl | 64px |

---

> [!NOTE]
> Dokumen PRD ini adalah *living document* yang akan terus diperbarui seiring perkembangan proyek. Setiap perubahan signifikan harus melalui review dan approval dari stakeholder terkait.

> [!IMPORTANT]
> **Referensi Syariah**: Seluruh formula dan perhitungan zakat, waris, dan produk keuangan syariah dalam aplikasi ini merujuk pada fatwa DSN-MUI (Dewan Syariah Nasional - Majelis Ulama Indonesia) dan pendapat mayoritas ulama (jumhur ulama).

---

*Dokumen ini dibuat pada 6 September 2026 — SaumaTech Team*
