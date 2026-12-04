# 02. Functional Requirements & Feature Specifications — SaumaMizan

## 1. Feature Map & Prioritization Matrix

### 1.1 Global Feature Mindmap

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

### 1.2 Feature Priority Matrix

| Quadrant | Impact | Effort | Features |
|----------|--------|--------|----------|
| **P0 - Do First** | High | High | Dashboard, Zakat, Health Check, Cash Flow, Investment, Pension |
| **P1 - Schedule** | High | Low | Inflasi, Dana Darurat, DCA, Education Fund |
| **P2 - Nice to Have** | Low | Low | Tips, Share, i18n, Offline |
| **P3 - Reconsider** | Low | High | Apple Login, Mobile App, AI |

---

## 2. Functional Requirements (FR)

### FR-01: Autentikasi & Profil Pengguna

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-01.1 | Registrasi dengan email/password | P0 (Must Have) | To Do |
| FR-01.2 | Login dengan Google OAuth | P0 (Must Have) | To Do |
| FR-01.3 | Profil keluarga (anggota, pendapatan, tanggungan) | P0 (Must Have) | To Do |
| FR-01.4 | Multi-profil keluarga dalam satu akun | P1 (Should Have) | To Do |
| FR-01.5 | Reset password via email | P0 (Must Have) | To Do |
| FR-01.6 | Login dengan Apple ID | P2 (Nice to Have) | To Do |

### FR-02: Dashboard Utama

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-02.1 | Ringkasan kesehatan keuangan (skor 0-100) | P0 | To Do |
| FR-02.2 | Widget arus kas bulan berjalan | P0 | To Do |
| FR-02.3 | Quick access ke semua kalkulator | P0 | To Do |
| FR-02.4 | Notifikasi zakat (pengingat nisab) | P1 | To Do |
| FR-02.5 | Chart ringkasan kekayaan bersih | P0 | To Do |
| FR-02.6 | Widget tips keuangan islami harian | P2 | To Do |
| FR-02.7 | Shortcut fitur yang sering digunakan | P1 | To Do |

### FR-03: Rencana Keuangan (Financial Planning)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-03.1 | Input profil keuangan (pendapatan, pengeluaran, aset, liabilitas) | P0 | To Do |
| FR-03.2 | Goal-based planning (rumah, haji, pendidikan anak, dll) | P0 | To Do |
| FR-03.3 | Timeline planning dengan milestone | P0 | To Do |
| FR-03.4 | Simulasi skenario (optimis, moderat, pesimis) | P1 | To Do |
| FR-03.5 | Rekomendasi alokasi keuangan islami | P0 | To Do |
| FR-03.6 | Export rencana ke PDF | P1 | To Do |
| FR-03.7 | Tracking progress terhadap goal | P0 | To Do |

### FR-04: Rencana Investasi (Investment Planning)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-04.1 | Risk profiling questionnaire | P0 | To Do |
| FR-04.2 | Rekomendasi portfolio investasi syariah | P0 | To Do |
| FR-04.3 | Simulasi investasi dengan bagi hasil (bukan bunga) | P0 | To Do |
| FR-04.4 | Perbandingan instrumen investasi syariah | P1 | To Do |
| FR-04.5 | Kalkulator DCA (Dollar Cost Averaging) syariah | P1 | To Do |
| FR-04.6 | Proyeksi nilai investasi masa depan | P0 | To Do |
| FR-04.7 | Filter instrumen: Sukuk, Reksadana Syariah, Saham JII/ISSI | P0 | To Do |

### FR-05: Analisis Keuangan (Financial Analysis)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-05.1 | Rasio keuangan keluarga (debt ratio, saving ratio, dll) | P0 | To Do |
| FR-05.2 | Trend analysis pemasukan vs pengeluaran | P0 | To Do |
| FR-05.3 | Kategori pengeluaran (kebutuhan, keinginan, tabungan, sedekah) | P0 | To Do |
| FR-05.4 | Benchmark terhadap standar keuangan syariah | P1 | To Do |
| FR-05.5 | Rekomendasi improvement berdasarkan analisis | P0 | To Do |
| FR-05.6 | Visualisasi chart interaktif (pie, bar, line) | P0 | To Do |

### FR-06: Cek Kesehatan Keuangan (Financial Health Check)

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

### FR-07: Kekayaan Keluarga (Family Wealth)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-07.1 | Pencatatan aset (properti, kendaraan, emas, tabungan, investasi) | P0 | To Do |
| FR-07.2 | Pencatatan liabilitas (hutang, cicilan syariah) | P0 | To Do |
| FR-07.3 | Perhitungan net worth (kekayaan bersih) | P0 | To Do |
| FR-07.4 | Tracking pertumbuhan kekayaan per bulan/tahun | P0 | To Do |
| FR-07.5 | Distribusi aset per kategori (visualisasi) | P1 | To Do |
| FR-07.6 | Proyeksi kekayaan masa depan | P1 | To Do |
| FR-07.7 | Kalkulator waris islami (faraid) | P1 | To Do |

### FR-08: Arus Kas Keluarga (Family Cash Flow)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-08.1 | Input pemasukan (gaji, usaha, investasi, dll) | P0 | To Do |
| FR-08.2 | Input pengeluaran per kategori | P0 | To Do |
| FR-08.3 | Budgeting berdasarkan prinsip Islam (kebutuhan, tabungan, sedekah) | P0 | To Do |
| FR-08.4 | Cash flow statement bulanan & tahunan | P0 | To Do |
| FR-08.5 | Alert ketika pengeluaran melebihi budget | P1 | To Do |
| FR-08.6 | Recurring transaction management | P1 | To Do |
| FR-08.7 | Proyeksi arus kas 12 bulan ke depan | P1 | To Do |

### FR-09: Kenaikan Inflasi (Inflation Calculator)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-09.1 | Kalkulator dampak inflasi terhadap daya beli | P0 | To Do |
| FR-09.2 | Proyeksi nilai uang di masa depan | P0 | To Do |
| FR-09.3 | Perhitungan inflation-adjusted return investasi | P0 | To Do |
| FR-09.4 | Data inflasi historis Indonesia (BPS) | P1 | To Do |
| FR-09.5 | Simulasi dampak inflasi terhadap goal keuangan | P1 | To Do |
| FR-09.6 | Perbandingan inflasi vs return investasi syariah | P1 | To Do |

### FR-10: Kebutuhan Investasi (Investment Needs)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-10.1 | Kalkulator berapa yang harus diinvestasikan per bulan | P0 | To Do |
| FR-10.2 | Goal-based investment calculator (haji, rumah, pendidikan) | P0 | To Do |
| FR-10.3 | Rekomendasi instrumen berdasarkan jangka waktu & profil risiko | P0 | To Do |
| FR-10.4 | Simulasi lump sum vs DCA | P1 | To Do |
| FR-10.5 | Gap analysis (kebutuhan vs kemampuan investasi) | P0 | To Do |

### FR-11: Dana Pensiun (Retirement Fund)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-11.1 | Kalkulator kebutuhan dana pensiun | P0 | To Do |
| FR-11.2 | Input gaya hidup pensiun yang diinginkan | P0 | To Do |
| FR-11.3 | Perhitungan dengan faktor inflasi | P0 | To Do |
| FR-11.4 | Simulasi sumber pendapatan pensiun (DPLK syariah, investasi) | P0 | To Do |
| FR-11.5 | Gap analysis dana pensiun | P0 | To Do |
| FR-11.6 | Rekomendasi strategi mengejar ketertinggalan | P1 | To Do |
| FR-11.7 | Withdrawal rate calculator (sustainable spending rate) | P1 | To Do |

### FR-12: Hasil Investasi (Investment Returns)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-12.1 | Kalkulator compound return (bagi hasil) | P0 | To Do |
| FR-12.2 | Perbandingan return antar instrumen syariah | P0 | To Do |
| FR-12.3 | Portfolio return calculator | P0 | To Do |
| FR-12.4 | Real return (setelah inflasi) | P0 | To Do |
| FR-12.5 | Benchmark terhadap indeks syariah (JII, ISSI) | P1 | To Do |
| FR-12.6 | Visualisasi pertumbuhan investasi (line chart interaktif) | P0 | To Do |

### FR-13: Kalkulator Zakat (Fitur Tambahan)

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

### FR-14: Dana Darurat (Emergency Fund)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-14.1 | Kalkulator kebutuhan dana darurat (3-12 bulan pengeluaran) | P0 | To Do |
| FR-14.2 | Assessment kecukupan dana darurat saat ini | P0 | To Do |
| FR-14.3 | Rekomendasi penempatan dana darurat (deposito syariah, emas) | P1 | To Do |
| FR-14.4 | Target & progress tracking dana darurat | P0 | To Do |

### FR-15: Dana Pendidikan Anak (Education Fund)

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-15.1 | Kalkulator biaya pendidikan per jenjang (TK-S2) | P0 | To Do |
| FR-15.2 | Faktor inflasi pendidikan (biasanya > inflasi umum) | P0 | To Do |
| FR-15.3 | Multi-anak planning | P0 | To Do |
| FR-15.4 | Rekomendasi instrumen untuk dana pendidikan | P1 | To Do |
| FR-15.5 | Timeline visual pendidikan per anak | P1 | To Do |

### FR-16: Kalkulator Cicilan Syariah

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-16.1 | Kalkulator Murabahah (jual beli) | P0 | To Do |
| FR-16.2 | Kalkulator Musyarakah Mutanaqisah (kepemilikan bersama menurun) | P1 | To Do |
| FR-16.3 | Perbandingan skema pembiayaan syariah | P1 | To Do |
| FR-16.4 | Simulasi cicilan dengan berbagai tenor | P0 | To Do |
| FR-16.5 | Total cost analysis (perbandingan total biaya antar skema) | P1 | To Do |

### FR-17: Kalkulator Waris Islam / Faraid

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-17.1 | Input ahli waris (suami/istri, anak, orang tua, saudara) | P0 | To Do |
| FR-17.2 | Perhitungan bagian waris sesuai Al-Quran & Hadits | P0 | To Do |
| FR-17.3 | Visualisasi distribusi waris | P1 | To Do |
| FR-17.4 | Simulasi dengan berbagai skenario ahli waris | P1 | To Do |

### FR-18: Kalkulator Haji & Umrah

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-18.1 | Estimasi biaya haji/umrah terkini | P0 | To Do |
| FR-18.2 | Perencanaan tabungan haji dengan inflasi | P0 | To Do |
| FR-18.3 | Simulasi waktu tercapai berdasarkan kemampuan menabung | P0 | To Do |
| FR-18.4 | Perbandingan program tabungan haji bank syariah | P2 | To Do |

### FR-19: Laporan & Export

| ID | Requirement | Priority | Status |
|----|------------|----------|--------|
| FR-19.1 | Laporan keuangan keluarga bulanan (PDF) | P0 | To Do |
| FR-19.2 | Export data ke Excel/CSV | P1 | To Do |
| FR-19.3 | Print-friendly report | P1 | To Do |
| FR-19.4 | Share report via WhatsApp/email | P2 | To Do |
| FR-19.5 | Laporan tahunan comprehensive | P1 | To Do |

---

## 3. Detail Formula & Metodologi Kalkulator

### 3.1 Formula Kesehatan Keuangan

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

**Detail Bobot Sub-Skor:**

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

### 3.2 Formula Investasi Syariah (Bagi Hasil)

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

### 3.3 Formula Dana Pensiun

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

### 3.4 Formula Zakat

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

### 3.5 Formula Waris (Faraid)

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

### 3.6 Formula Inflasi

```
Future Value dengan Inflasi:  FV = PV x (1 + i)^n
Purchasing Power:             PP = PV / (1 + i)^n
Real Return:                  real_return = ((1 + nominal) / (1 + inflation)) - 1
```

### 3.7 Formula Cicilan Murabahah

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
