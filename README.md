<p align="center">
  <img src="docs/logo-bulat.png" alt="Logo SaumaMizan" width="160">
</p>

<h1 align="center">SaumaMizan</h1>

<p align="center">Satu neraca untuk seluruh keuangan keluarga Muslim.<br>Zakat, waris, dana pendidikan, sampai laporan bulanan tercatat di satu tempat, dan hanya terbuka untuk akun keluarga Anda.</p>

<p align="center"><b>v0.2.2</b> · Next.js 16 · SQLite · satu instalasi per keluarga</p>

<p align="center"><img src="docs/beranda.png" alt="Beranda SaumaMizan: skor kesehatan finansial, kekayaan bersih, arus kas bulan berjalan, dan target keluarga" width="860"></p>

## Fitur

- **Skor kesehatan finansial 0–100.** Lima dimensi diaudit sekaligus: dana darurat, beban cicilan, rasio tabungan, kecukupan investasi, dan kepatuhan zakat, lengkap dengan rekomendasi yang menunjuk angka keluarga Anda sendiri.
- **Dua belas kalkulator syariah.** Zakat mal, profesi dan fitrah; waris faraid; murabahah; dana pensiun, darurat, pendidikan dan haji; simulasi investasi bagi hasil; inflasi; arus kas; serta kekayaan bersih.
- **Waris faraid bersumber ayat.** Pembagian mengikuti An-Nisa 11, 12 dan 176, dengan urutan tajhiz, pelunasan hutang, wasiat maksimal sepertiga, lalu dzawil furudh dan ashabah.
- **Data keluarga tersimpan di server Anda sendiri.** Satu berkas SQLite, bukan layanan pihak ketiga, dan bukan pula localStorage yang hilang begitu peramban dibersihkan.
- **Admin mengubah, anggota melihat.** Satu data keluarga dipakai bersama. Akun anggota tidak bisa menyimpan perubahan, dan tombol pengubah data disembunyikan dari mereka, bukan dibiarkan jadi tombol mati.
- **Simpan otomatis dengan penjaga versi.** Setiap perubahan tersimpan sendiri dalam setengah detik; kalau perangkat lain menyimpan lebih dulu, layar diambil ulang supaya tidak ada angka yang tertimpa diam-diam.
- **Log aktivitas dari selisih dokumen.** Server membandingkan data lama dan baru, lalu mencatat kalimat yang bisa dibaca: siapa menambah aset apa, siapa mengubah harga emas, siapa memulihkan cadangan.
- **Laporan yang dibekukan.** Setiap laporan menyimpan salinan angka saat dibuat, jadi isinya tetap sama walau data keluarga berubah. Siap dicetak atau disimpan sebagai PDF lewat dialog cetak peramban.
- **Cadangan SQL dan JSON.** Unduh seluruh isi database sebagai berkas SQL dan pulihkan kapan saja. Berkas yang bukan hasil unduhan aplikasi ditolak, dan pemulihan mencabut semua sesi yang sedang berjalan.
- **Nyaman di ponsel, terang maupun gelap.** Navigasi bawah untuk tujuan utama, lembar menu untuk sisanya, dan tema yang mengikuti sistem atau pilihan Anda.

## Halaman

| Kelompok | Isi |
|---|---|
| Menu Utama | Beranda, Cek Keuangan, Log Aktivitas *(admin)* |
| Kalkulator Syariah | Hitung Zakat, Dana Pensiun, Simulasi Investasi, Cicilan Syariah, Bagi Waris, Tabungan Haji |
| Finansial Keluarga | Arus Kas, Total Harta, Dana Darurat, Dana Pendidikan, Hitung Inflasi, Laporan |
| Pengaturan | Profil Keluarga, Akun Saya, Keamanan, Manajemen User *(admin)*, Parameter Syariah, Cadangkan Data |

## Menjalankan

Butuh Node.js 22 atau lebih baru, karena database memakai modul bawaan `node:sqlite`.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Database dan data contoh satu keluarga dibuat sendiri saat pertama kali dijalankan, di `frontend/data/saumamizan.db`.

Akun pertama: nama pengguna `admin`, kata sandi `mizan2026`. **Ganti lewat Pengaturan → Keamanan sebelum dipakai bersama.** Untuk menentukan sandi awal sendiri, hapus dulu folder `frontend/data/`, lalu jalankan dengan `SAUMAMIZAN_ADMIN_PASSWORD` terisi.

## Perintah

```bash
npm test            # kedua workspace: mesin hitung di frontend, lapisan data di backend
npm run typecheck   # tsc --noEmit untuk backend dan frontend
npm run lint
npm run build && npm start
```

## Konfigurasi

| Variabel | Fungsi |
|---|---|
| `SAUMAMIZAN_DB` | Lokasi berkas SQLite (default `frontend/data/saumamizan.db`) |
| `SAUMAMIZAN_ADMIN_PASSWORD` | Sandi admin pertama. Hanya dibaca saat database dibuat |

## Keamanan

- Kata sandi disimpan sebagai hash **scrypt** bergaram acak, tidak pernah sebagai teks biasa.
- Sesi memakai cookie `httpOnly`, `sameSite=lax`, dan `secure` di produksi, berumur 14 hari. Yang tersimpan di database hanya sidik jari SHA-256 token, bukan tokennya.
- Halaman masuk dibatasi 8 percobaan per 5 menit per nama pengguna, dan membalas dengan pesan serta lama proses yang sama untuk nama pengguna salah, sandi salah, maupun akun nonaktif.
- Setiap data yang masuk divalidasi ulang di server: daftar nilai yang diizinkan, batas nominal, panjang teks, dan id ganda.
- Pemulihan cadangan hanya menerima pernyataan `INSERT` dan `DELETE` pada tabel data. `ATTACH`, `PRAGMA`, `DROP` dan kerabatnya ditolak sebelum dijalankan.
- Mengganti sandi atau menonaktifkan akun langsung mencabut sesi akun itu di semua perangkat.
- Berkas cadangan tidak memuat tabel sesi, jadi token tidak ikut keluar.

## Memasang di server

Satu proses `npm start` per keluarga. Pasang HTTPS di depannya (Nginx atau Caddy) supaya cookie `secure` bekerja. Cadangkan `frontend/data/saumamizan.db`; database berjalan dalam mode WAL, jadi gunakan `sqlite3 .backup` atau salin juga berkas `-wal` dan `-shm`. Menu **Cadangkan Data** juga menyediakan unduhan SQL yang bisa dijadwalkan sendiri.

## Susunan kode

Dua workspace npm dalam satu repositori, dijalankan sebagai satu proses: Next.js yang melayani halaman sekaligus `/api`, dengan lapisan data berdiri di foldernya sendiri.

```
backend/              paket @saumamizan/backend — tanpa Next.js, tanpa React
  src/
    types.ts          model data, dipakai bersama frontend
    db.ts             koneksi SQLite, skema, hash sandi, transaksi
    sessions.ts       sesi sebagai data; cookie bukan urusannya
    family.ts         validasi dokumen keluarga + penjaga versi
    users.ts          akun, peran, reset sandi
    activity.ts       log aktivitas
    reports.ts        laporan yang dibekukan
    backup.ts         dump dan pulih SQL
    errors.ts         HttpError dan pembungkus respons
  test/               uji lapisan server (node --test)

frontend/src/
  app/                halaman dan route handler (/api/...)
  components/         tata letak, kartu, komponen bersama
  lib/
    sesi.ts           satu-satunya jembatan cookie Next.js ke backend
    engines/          mesin hitung murni: faraid, kesehatan, murabahah
    store/            zustand + penyelaras simpan otomatis
```

Arah ketergantungannya satu arah: frontend memanggil backend, tidak sebaliknya. Backend tidak mengimpor apa pun dari Next.js maupun React, jadi kalau nanti ia perlu berdiri sebagai service sendiri, yang berubah hanya lapisan route-nya.

Mesin hitung tidak menyentuh database dan tidak menyentuh React, jadi bisa diuji sendiri. Karena itu skor kesehatan pada laporan dihitung pemanggil lalu diserahkan ke backend untuk disimpan, bukan dihitung di dalam backend. Semua halaman kalkulator membaca satu store yang sama, dan store itu punya satu lapis penjaga yang menolak perubahan dari akun anggota.

## Dokumentasi

[PRD_SaumaMizan.md](PRD_SaumaMizan.md) · [docs/01_product_brief.md](docs/01_product_brief.md) · [docs/04_technical_architecture.md](docs/04_technical_architecture.md) · [docs/05_data_schema.md](docs/05_data_schema.md) · [docs/Web-DESIGN.md](docs/Web-DESIGN.md) · [docs/Mobile-DESIGN.md](docs/Mobile-DESIGN.md)

## Catatan Rilis

### v0.2.2

- Lapisan data dipindah ke workspace `backend/` sebagai paket `@saumamizan/backend`, terpisah dari aplikasi Next.js namun tetap satu proses saat dijalankan.
- Backend tidak lagi menyentuh Next.js: pembacaan cookie sesi pindah ke `frontend/src/lib/sesi.ts`, dan perhitungan skor kesehatan untuk laporan diserahkan ke pemanggil.
- Uji dipecah mengikuti batas yang sama: 11 uji lapisan data di `backend/test/`, 10 uji mesin hitung dan store di `frontend/`.

### v0.2.1

- Data keluarga pindah dari localStorage ke SQLite; login menjadi wajib dan klaim "data tidak dikirim ke server" di halaman depan diganti dengan yang sebenarnya.
- Manajemen user dengan peran admin dan anggota, log aktivitas, daftar laporan tersimpan, serta cadangan SQL yang bisa diunduh dan dipulihkan.
- Kartu di Pengaturan dipecah jadi menu sendiri: Keamanan, Parameter Syariah, dan Cadangkan Data.
- Halaman masuk dua panel dengan jalinan bintang delapan dan lengkung mihrab yang mengikuti bentuk logo.
- Perbaikan: halaman Log Aktivitas gagal dimuat karena konstanta diekspor lintas batas komponen klien; perubahan akun anggota tampil lalu hilang tanpa pemberitahuan; override tema gelap ikut mengenai kelas bervarian sehingga gaya `hover:` menjadi permanen dan seluruh halaman tersiram hijau; garis pembatas pertama pada setiap daftar tidak ikut digelapkan.

### v0.1.0

Dua belas kalkulator syariah, audit kesehatan finansial lima dimensi, mode gelap, dan penyimpanan di localStorage peramban.

## Batasan v0.2.2

Backend masih dijalankan oleh Next.js, belum berdiri sebagai service HTTP sendiri. Satu instalasi melayani satu keluarga; tidak ada multi-tenant. Anggota tidak bisa mereset sandinya sendiri, harus lewat admin. Laporan dicetak lewat dialog cetak peramban, belum ada ekspor PDF tersendiri. Modul `node:sqlite` masih ditandai eksperimental oleh Node, jadi akan muncul `ExperimentalWarning` di log. Belum diuji di Safari dan iOS.
