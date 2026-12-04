# 03. UX Flows, Task Sequences & Wireframes — SaumaMizan

## 1. User Flows

### 1.1 Main User Flow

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

### 1.2 Onboarding Flow (First Time User)

```mermaid
flowchart LR
    A["Step 1<br/>Profil Keluarga<br/>(Nama, Pekerjaan)"] --> B["Step 2<br/>Anggota Keluarga<br/>(Pasangan, Anak)"]
    B --> C["Step 3<br/>Kondisi Keuangan<br/>(Income, Expense)"]
    C --> D["Step 4<br/>Target & Goals<br/>(Rumah, Haji, dll)"]
    D --> E["Step 5<br/>Review &<br/>Konfirmasi"]
    E --> F["Dashboard<br/>+ Initial<br/>Health Score"]
```

### 1.3 Financial Health Check Flow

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

### 1.4 Investment Planning Flow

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

### 1.5 Zakat Calculator Flow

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

## 2. Task Flows

### 2.1 Task Flow: Registrasi & Onboarding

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

### 2.2 Task Flow: Cek Kesehatan Keuangan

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

### 2.3 Task Flow: Menghitung Zakat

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

### 2.4 Task Flow: Perencanaan Dana Pensiun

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

## 3. Wireframe & UI Layout

### 3.1 Landing Page Layout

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

### 3.2 Dashboard Layout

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

### 3.3 Kalkulator Page Layout (Contoh: Dana Pensiun)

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

### 3.4 Kalkulator Zakat Layout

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

### 3.5 Mobile Responsive Layout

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
