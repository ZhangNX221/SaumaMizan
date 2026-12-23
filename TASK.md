# TASK: Daftar Tugas SaumaMizan

Disusun dari kondisi kode v0.2.2 per 23 Desember 2026. Tugas terbuka adalah usulan dari hasil analisis; urutannya bisa disesuaikan. Rincian isu ada di [PROGRESS.md](PROGRESS.md).

## High

- [ ] Buat mekanisme migrasi skema SQLite sebelum mengubah struktur tabel.
- [ ] Tambahkan tes mesin zakat: mal, profesi, fitrah, dan batas nisab.
- [ ] Tambahkan tes hak akses route API untuk tamu, anggota, dan admin.
- [ ] Wajibkan penggantian sandi bawaan saat admin pertama kali masuk.

## Medium

- [ ] Buat UI tambah, ubah, dan hapus target finansial.
- [ ] Lengkapi input pada langkah 2–4 onboarding.
- [ ] Isi nilai awal zakat, pensiun, pendidikan, dan haji dari data keluarga, atau beri tanda sebagai contoh.
- [ ] Catat pembayaran zakat secara eksplisit untuk perhitungan skor.
- [ ] Tambahkan fitur ubah untuk arus kas, aset, liabilitas, dan anggota; saat ini hanya tambah dan hapus.
- [ ] Tambahkan tes mesin pensiun, pendidikan, darurat, haji, dan investasi.
- [ ] Hapus sesi kedaluwarsa secara berkala.
- [ ] Tambahkan batas percobaan masuk per IP.
- [ ] Siapkan CI untuk tes, typecheck, lint, dan build.
- [ ] Siapkan Dockerfile dengan volume data jika Docker atau Coolify akan dipakai.
- [ ] Uji tampilan dan cetak laporan di Safari dan iOS.

## Low

- [ ] Tampilkan pesan status navbar secara utuh, terutama di ponsel.
- [ ] Pakai tanggal lokal untuk nama berkas cadangan di UI.
- [ ] Simpan hasil kalkulator inflasi ke riwayat.
- [ ] Hapus dependensi yang tidak dipakai: `canvas-confetti`, `clsx`, `framer-motion`, `tailwind-merge`.
- [ ] Ganti teks "15+ kalkulator" di onboarding dengan jumlah sebenarnya.
- [ ] Kunci versi Node lewat `engines` atau `.nvmrc`, dan tambahkan `.env.example`.
- [ ] Tambahkan endpoint *health check*.
- [ ] Seragamkan tombol, input, dan kartu kalkulator dengan komponen bersama.
- [ ] Arsipkan atau perbaiki `docs/Web-DESIGN.md`, `docs/04_technical_architecture.md`, dan `docs/05_data_schema.md`.
- [ ] Ganti `frontend/README.md` yang masih berisi templat bawaan Next.js.
- [ ] Tambahkan berkas `LICENSE`; `package.json` sudah mencantumkan MIT.
- [ ] Implementasikan notifikasi haul, defisit, dan tabungan haji, atau hapus pilihannya.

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
