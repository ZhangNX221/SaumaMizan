# PROGRESS: Status Pengembangan SaumaMizan

Diperbarui 23 Desember 2026. Versi saat ini: **v0.2.2**. Tugas berikutnya ada di [TASK.md](TASK.md).

## Status

| Pemeriksaan (23 Desember 2026) | Hasil |
|---|---|
| `npm test` | 23/23 lulus (11 backend, 12 frontend) |
| `npm run typecheck` | Bersih |
| `npm run lint` | Bersih |
| `npm run build` | Berhasil |
| `npm start` dengan database sementara | Halaman publik terbuka, login berhasil, `/api/keluarga` tanpa sesi ditolak 401 |

## Fitur selesai

- 12 halaman kalkulator dan pencatatan; 9 di antaranya dapat menyimpan hasil ke riwayat.
- Skor kesehatan finansial beserta rekomendasi.
- Login, peran admin dan anggota, manajemen user, serta ganti dan reset sandi.
- Penyimpanan SQLite, simpan otomatis, dan penjaga versi.
- Log aktivitas, laporan tersimpan, cetak lewat browser, cadangan SQL dan JSON.
- Tema terang, gelap, dan sistem; navigasi desktop dan ponsel.
- Pemisahan workspace `backend` dan `frontend`.

## Dalam proses

Tidak ada pekerjaan kode yang tertunda. Bagian yang sudah ada tetapi belum lengkap:

- **Target finansial:** data dan aksi store tersedia, tetapi belum ada UI untuk menambah, mengubah, atau menghapus.
- **Onboarding:** hanya langkah identitas yang menerima input; empat langkah lain hanya menampilkan data.
- **Notifikasi:** haul zakat, defisit, dan tabungan haji masih berupa pilihan nonaktif.
- **Kalkulator inflasi:** hasil belum bisa disimpan walaupun tipe `INFLATION` sudah ada.

## Bug dan isu yang diketahui

| Isu | Dampak | Dasar temuan |
|---|---|---|
| Pesan status di navbar dipotong pada 140px di ponsel dan 260px di layar lebih lebar | Pesan panjang, termasuk pesan konflik, tidak terbaca utuh | Pembacaan kode (`Navbar.tsx`) |
| Nama berkas cadangan yang diunduh dari UI masih memakai tanggal UTC (`pengaturan/data/page.tsx`) | Tanggal mundur sehari antara pukul 00.00 dan 07.00 WIB. Perbaikan sebelumnya hanya mengenai nama dari server | Pembacaan kode |
| Zakat, pensiun, pendidikan, dan haji berisi nilai awal contoh, bukan data keluarga | Hasil awal bisa disangka milik keluarga | Pembacaan kode |
| Skor zakat menganggap adanya pos `ZAKAT_INFAQ` sebagai bukti zakat sudah dibayar | Skor bisa terlalu tinggi | Pembacaan kode; ditandai `shortcut` di `healthInput.ts` |
| Sesi kedaluwarsa tidak pernah dihapus dari database | Tabel `sessions` terus bertambah; sesi lama tetap ditolak | Pembacaan kode |
| Pembatas login hanya berdasarkan nama pengguna | Orang lain bisa mengunci login sebuah akun selama 5 menit; tidak ada batas per IP | Pembacaan kode |
| Teks onboarding menyebut "15+ kalkulator" | Tidak sesuai dengan 12 yang tersedia | Pembacaan kode |
| `docs/Web-DESIGN.md` berisi desain SaumaWedding, dan `docs/04` serta `docs/05` memuat arsitektur yang tidak dibangun | Menyesatkan pengembang dan agent | Pembacaan dokumen |

## Keterbatasan

- Satu instalasi untuk satu keluarga, dijalankan sebagai satu proses.
- Belum ada migrasi skema, Docker, CI/CD, atau endpoint *health check*.
- Enam mesin hitung belum punya tes khusus: zakat, pensiun, pendidikan, darurat, haji, dan investasi. Route API juga belum diuji otomatis.
- Anggota yang lupa sandi harus meminta reset kepada admin.
- Belum ada ekspor PDF tersendiri.
- `node:sqlite` masih ditandai eksperimental di Node 22.
- Belum diuji di Safari dan iOS.

## Perubahan terakhir

| Tanggal | Perubahan |
|---|---|
| 23 Des 2026 | Simpan otomatis tidak lagi terpicu saat data dimuat; pesan konflik 409 tetap tampil setelah data dimuat ulang; 2 tes ditambahkan |
| 23 Des 2026 | Dokumentasi proyek disusun ulang dan `logo.svg` ditambahkan |
| 22 Des 2026 | `PROGRESS.md` ditambahkan (`52524f8`) |
| 4 Des 2026 | v0.2.2: lapisan data dipisah ke workspace backend (`ae68ebe`) |
| 4 Des 2026 | v0.2.1: SQLite, login, peran, log, laporan, dan cadangan (`f408f44`) |
| 22–23 Sep 2026 | v0.1.1: perombakan desain, mode gelap, dan perapian navigasi |

## Catatan pengerjaan 4 Desember 2026

Dipertahankan dari versi dokumen sebelumnya karena memuat alasan di balik keputusan.

### 1. Ganti nama dan pembersihan kode

- Seluruh kode, dokumen, dan PRD diganti dari SaumaFin ke **SaumaMizan**.
- Pemindaian keamanan dan tinjauan kode dijalankan atas seluruh berkas, hasilnya ada di bagian [Bug yang ditemukan](#bug-yang-ditemukan-dan-diperbaiki).

### 2. Logo dan penghalusan tampilan

- Logo neraca dalam bingkai lengkung dipasang sebagai SVG (`components/ui/Logo.tsx` dan `logoPaths.ts`), dengan animasi `mizan-settle`: neraca berayun lalu diam saat halaman dibuka atau logo disorot.
- Sisa desain generik dibersihkan tanpa mengubah tata letak, sesuai permintaan.
- Animasi dibuat seperlunya dan semuanya menghormati `prefers-reduced-motion`.

### 3. Data pindah ke SQLite (v0.2.1)

Dua keputusan diambil pengguna sebelum pekerjaan dimulai:

- **Semua data ke SQLite**, bukan sebagian di localStorage. Konsekuensinya login menjadi wajib.
- **Satu keluarga per instalasi**, dibedakan peran: admin boleh mengubah, anggota hanya melihat.

Yang dibangun:

- **Database** memakai `node:sqlite` bawaan Node 22, tanpa dependensi baru. Dua belas tabel, mode WAL, koneksi di-cache di `globalThis` supaya tidak menumpuk saat `next dev` memuat ulang modul.
- **Autentikasi** dengan hash scrypt bergaram acak. Yang disimpan di tabel sesi hanya sidik jari SHA-256 token, bukan tokennya, jadi salinan database tidak berisi sesi yang bisa dipakai.
- **Simpan otomatis** 500 ms setelah perubahan terakhir, dengan kolom `version` sebagai penjaga. Kalau perangkat lain menyimpan lebih dulu, server menolak 409 dan layar mengambil ulang data.
- **Log aktivitas dari selisih dokumen.** Server membandingkan dokumen lama dan baru lalu menulis kalimat yang bisa dibaca, jadi tidak perlu menanamkan pencatat di setiap aksi store.
- **Laporan dibekukan:** setiap laporan menyimpan salinan angka dan skor kesehatan saat dibuat.
- **Cadangan SQL** dengan pemecah pernyataan yang menghormati tanda kutip dan komentar, lalu daftar izin: hanya `INSERT` dan `DELETE` pada tabel data. `ATTACH`, `PRAGMA`, `DROP` ditolak sebelum dijalankan. Pemulihan menghapus semua sesi karena tabel `users` ikut ditulis ulang.
- **Kartu Pengaturan dipecah** jadi menu sendiri: Keamanan, Parameter Syariah, dan Manajemen Data.
- **Menu Laporan digabung** jadi satu halaman berisi daftar laporan tersimpan dan riwayat kalkulasi.

Dua belas halaman kalkulator tidak disentuh: bentuk dan daftar aksi store dipertahankan persis, dan penyelarasan dilakukan di lapisan `sync.ts`.

### 4. Halaman masuk dan penataan menu

- **Halaman masuk dua panel**, mengikuti contoh dari SaumaCare tetapi dengan warna SaumaMizan.
- **Hiasan latar** diganti dari lingkaran polos menjadi motif yang punya alasan:
  - Jalinan bintang delapan (khatim), geometri Islam yang bersambung tanpa putus, 7% putih, dipudarkan di sisi teks dengan mask agar huruf tetap bersih.
  - Lengkung mihrab berpusat dua titik, bentuk yang sama dengan bingkai pada logo, dengan garis rambut emas `#c5a157`.
  - Gradien radial menggantikan hijau datar: terang di sudut logo, menua ke hijau hampir hitam di sudut berlawanan.
- **Tombol lihat kata sandi** ditambahkan. Kotak centang "Ingat saya" dari contoh **tidak** disalin karena sesi aplikasi ini tetap 14 hari; menaruh kotak centang yang tidak menyambung ke apa pun hanya akan jadi kontrol mati.
- **Penataan menu** atas permintaan: Log Aktivitas pindah ke Menu Utama, Manajemen User pindah ke Pengaturan, Manajemen Data berganti nama jadi **Cadangkan Data**. Kelompok "Administrasi" dihapus, dan penyaringan admin berubah dari per kelompok menjadi per butir supaya menu admin bisa menyatu di kelompok biasa.

### 5. Rilis ke GitHub

- Repo `ZhangNX221/SaumaFin` diganti nama jadi **SaumaMizan**; tautan lama masih diteruskan GitHub.
- README ditulis ulang mengikuti gaya SaumaRank dan SaumaVentory, menggantikan gaya lama yang penuh emoji dan deretan badge.
- `docs/logo-bulat.png` dibuat 512×512 beralfa seperti repo lain: emblem dipotong dari berkas logo, latar putih di dalam lingkaran, warna cincin disampel langsung dari garis lengkung logo (`#095E47`).
- Tag `v0.2.1` lalu `v0.2.2`.
- Folder lokal diganti dari `SaumaFin/` menjadi `SaumaMizan/`, beserta entri `saumamizan-dev` di `.claude/launch.json` milik folder induk.

### 6. Backend dipisah (v0.2.2)

Sebelum ini backend sudah ada tetapi menumpang di dalam Next.js: 1.035 baris logika di `frontend/src/lib/server/` dan 10 route handler. Pengguna memilih **folder terpisah, satu proses** daripada service Fastify sendiri seperti SaumaCBT.

- Lapisan data pindah ke `backend/` sebagai paket workspace `@saumamizan/backend`, dikompilasi Next lewat `transpilePackages`.
- **Backend dibersihkan dari Next.js dan React.** Dua hal yang menghalangi:
  - `auth.ts` mengimpor `next/headers`. Dipecah: logika sesi jadi `backend/src/sessions.ts` yang hanya mengurus data, pembacaan cookie pindah ke `frontend/src/lib/sesi.ts`.
  - `createReport` memanggil mesin hitung kesehatan, padahal mesin itu dipakai sepuluh halaman kalkulator di sisi klien. Sekarang `createReport` menerima fungsi penghitung dari pemanggil; backend hanya menyimpan.
- `frontend/src/lib/types.ts` dibiarkan ada berisi satu baris penerusan, sehingga 16 berkas yang mengimpornya tidak perlu diubah sementara sumber modelnya satu di backend.
- Arah ketergantungan jadi satu arah: frontend memanggil backend, tidak sebaliknya.

### Bug yang ditemukan dan diperbaiki

Beberapa di antaranya tidak terlihat dari membaca kode dan baru muncul saat diuji di browser.

| Bug | Akibat |
|---|---|
| `PAGE_SIZE` diekspor dari komponen `'use client'` lalu diimpor Server Component | Next mengubahnya jadi proxy, bukan angka, sehingga SQLite menolak `LIMIT`-nya dan halaman `/aktivitas` gagal dimuat |
| Akun anggota bisa mengubah data di layar | Perubahan tampil lalu hilang saat dimuat ulang, tanpa pemberitahuan. Diperbaiki dengan satu penjaga di depan `setState` plus menyembunyikan kontrolnya |
| Override tema gelap memakai `[class*="..."]` | Ikut cocok dengan kelas bervarian seperti `selection:bg-emerald-100` di `<body>`, membuat seluruh halaman tersiram hijau transparan dan gaya `hover:` jadi permanen. 19 tabrakan di 9 berkas; kini 64 selector di `globals.css` dijaga dengan `:not([class*=":..."])` |
| Pola `divide-y` memakai `* + *` gaya Tailwind v3 | Tailwind v4 memasang garis di sisi bawah tiap anak kecuali terakhir, jadi baris pertama setiap daftar tidak ikut digelapkan |
| Daftar izin pemulihan cadangan menuntut karakter setelah tanda kutip penutup | `DELETE FROM "family"` tidak punya apa pun setelahnya, sehingga **setiap** berkas cadangan yang sah akan ditolak. Ditemukan oleh tes sendiri sebelum sampai ke pengguna |
| Hash tiruan di halaman masuk terlalu murah (`scrypt:00:00`, keylen 1 byte) | Waktu balasan membocorkan nama pengguna mana yang terdaftar. Diganti hash tiruan berbiaya sama dengan hash asli |
| Badan permintaan pemulihan dibaca sebelum ukurannya diperiksa | Berkas raksasa bisa memenuhi memori lebih dulu. Ditambah penjaga `Content-Length` (413) |
| Pesan galat di navbar memakai `hidden sm:inline` | Galat tidak pernah terlihat di ponsel |
| Nama berkas cadangan memakai tanggal UTC | Di zona WIB berkas yang diunduh malam tertulis mundur sehari |
| Seluruh kalimat aksi di-`toLowerCase` | "SQL" jadi "sql" di log aktivitas |
| `@types/node` masih `^20` | `node:sqlite` belum ada di versi itu; dinaikkan ke 22.19.1 |
| Properti parameter TypeScript di `HttpError` | Ditolak mode strip-only Node; ditulis ulang dengan deklarasi field eksplisit |

Tiga halaman yang memakai `useState` di dalam efek tidak diberi penekan lint, melainkan diubah jadi Server Component yang membaca database langsung. Itu sekaligus menghapus satu putaran HTTP dan kedipan saat memuat.

Klaim di halaman depan juga diluruskan karena sudah tidak benar: "Tanpa akun / langsung dipakai" dan "Data lokal / tidak dikirim ke server" diganti jadi "Satu data keluarga / admin & anggota" dan "Server sendiri / bukan layanan pihak ketiga".

### Keputusan yang tidak terlihat dari kode

- **Berkas database tetap di `frontend/data/saumamizan.db`** walaupun backend sudah pindah folder, karena lokasinya mengikuti direktori kerja Next.js. Memindahkannya ke `backend/data/` akan membuat aplikasi membuat database baru yang kosong, dan itu akan terlihat seperti data hilang.
- **Tema disimpan terpisah** di localStorage (`saumamizan_tema`), bukan di server, supaya skrip anti-kedip di `layout.tsx` tetap bisa membacanya sebelum React jalan.
- **Tabel `sessions` tidak ikut dalam cadangan SQL**, jadi token sesi tidak bocor lewat berkas cadangan.
- **Akun uji `fatimah`** (peran anggota) sengaja dibiarkan di database atas permintaan pengguna, untuk melihat tampilan sisi anggota. Hapus lewat ikon tong sampah di Manajemen User bila tidak diperlukan lagi.
