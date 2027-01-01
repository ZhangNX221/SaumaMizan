# TASK: Daftar Tugas SaumaMizan

Disusun dari kondisi kode v0.2.2 dan diperbarui per 30 Desember 2026. Rincian perubahan dan verifikasi ada di [PROGRESS.md](PROGRESS.md).

## High

Tidak ada tugas terbuka pada prioritas ini.

## Medium

- [ ] Uji tampilan dan cetak laporan di Safari dan iOS *(membutuhkan perangkat/browser Safari & iOS sungguhan)*.

## Low

Tidak ada tugas terbuka pada prioritas ini.

## Selesai

- [x] Bangun 12 halaman kalkulator dan pencatatan.
- [x] Terapkan sistem desain, mode gelap, dan navigasi responsif.
- [x] Pindahkan data dari localStorage ke SQLite.
- [x] Terapkan login, sesi, serta peran admin dan anggota.
- [x] Buat manajemen user dan log aktivitas.
- [x] Buat laporan tersimpan serta cadangan SQL dan JSON.
- [x] Pisahkan lapisan data ke workspace `backend`.
- [x] Rilis v0.2.1 dan v0.2.2.
- [x] Cegah simpan otomatis saat data baru dimuat, dengan tes untuk `sync.ts`.
- [x] Pertahankan pesan konflik 409 setelah data dimuat ulang.
- [x] Lengkapi dokumentasi proyek dan `logo.svg`.
- [x] Buat mekanisme migrasi skema SQLite (`schema_migrations`, runner transaksional di `backend/src/migrations.ts`).
- [x] Tambahkan tes mesin zakat: mal, profesi, fitrah, dan batas nisab.
- [x] Tambahkan tes hak akses route API untuk tamu, anggota, admin, dan status wajib ganti sandi.
- [x] Wajibkan penggantian sandi bawaan saat admin pertama kali masuk (`/ganti-sandi` + penjaga server `WAJIB_GANTI_SANDI`).
- [x] Buat UI tambah, ubah, dan hapus target finansial (`GoalsSection` di Beranda).
- [x] Lengkapi input pada langkah 2–4 onboarding (`onboarding/page.tsx`).
- [x] Isi nilai awal zakat, pensiun, pendidikan, dan haji dari data keluarga dengan penanda sumber data (`calculatorDefaults.ts` & `DataSourceNotice`).
- [x] Catat pembayaran zakat secara eksplisit untuk perhitungan skor (migrasi v3 `zakat_payments`, `ZakatPaymentLog`, `healthInput.ts`).
- [x] Tambahkan fitur ubah untuk arus kas, aset, liabilitas, dan anggota.
- [x] Tambahkan tes mesin pensiun, pendidikan, darurat, haji, dan investasi (`engines.test.mjs`).
- [x] Hapus sesi kedaluwarsa secara berkala (`pruneExpiredSessions` & `maybePruneExpiredSessions`).
- [x] Tambahkan batas percobaan masuk per IP dan per IP+username (`api/masuk/route.ts`).
- [x] Siapkan CI untuk tes, typecheck, lint, dan build (`.github/workflows/ci.yml`).
- [x] Siapkan Dockerfile dengan volume data `/data` dan healthcheck (`Dockerfile` & `.dockerignore`).
- [x] Tampilkan pesan status navbar secara utuh di desktop dan ponsel (`StatusBanner` di `Navbar.tsx`).
- [x] Pakai tanggal lokal untuk nama berkas cadangan di UI (`localDateStamp`).
- [x] Simpan hasil kalkulator inflasi ke riwayat (`INFLATION`).
- [x] Hapus dependensi yang tidak dipakai (`canvas-confetti`, `clsx`, `framer-motion`, `tailwind-merge`, `@types/canvas-confetti`).
- [x] Ganti teks "15+ kalkulator" di onboarding dengan jumlah sebenarnya (12).
- [x] Kunci versi Node lewat `engines` dan `.nvmrc`, serta tambahkan `.env.example`.
- [x] Tambahkan endpoint *health check* (`/api/health`).
- [x] Seragamkan tombol, input, dan kartu kalkulator dengan komponen bersama (`CalculatorShell.tsx`).
- [x] Perbaiki `docs/Web-DESIGN.md`, `docs/04_technical_architecture.md`, dan `docs/05_data_schema.md`.
- [x] Ganti `frontend/README.md` dari templat bawaan Next.js.
- [x] Tambahkan berkas `LICENSE` (MIT).
- [x] Implementasikan notifikasi haul zakat, defisit, dan tabungan haji di Beranda (`alerts.ts` & `pengaturan/akun`).
