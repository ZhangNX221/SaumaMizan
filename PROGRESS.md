# PROGRESS: Status Pengembangan SaumaMizan

Diperbarui 30 Desember 2026. Versi saat ini: **v0.2.2**. Tugas berikutnya ada di [TASK.md](TASK.md).

## Status

| Pemeriksaan (30 Desember 2026) | Hasil |
|---|---|
| `npm test` | 55/55 lulus (19 backend, 36 frontend) |
| `npm run typecheck` | Bersih |
| `npm run lint` | Bersih |
| `npm run build` | Berhasil (41/41 route, termasuk `/api/health` dan `/ganti-sandi`) |
| `npm start` + browser dengan database sementara | `/api/health` 200 (skema v3); wajib ganti sandi admin bawaan di `/ganti-sandi`; pengingat Beranda aktif; CRUD target, ubah arus kas/aset/liabilitas/anggota, catatan zakat, simpan inflasi ke `/laporan`, onboarding langkah 1–5; mode terang & gelap, desktop (1280×800) & ponsel (390×844), peran admin & anggota terverifikasi dengan 0 galat konsol |

## Fitur selesai

- 12 halaman kalkulator dan pencatatan; seluruh 10 kalkulator (termasuk Inflasi) dapat menyimpan hasil ke riwayat, dengan nilai awal zakat, pensiun, pendidikan, dan haji terhubung ke data keluarga.
- Skor kesehatan finansial beserta rekomendasi dan pencatatan pembayaran zakat eksplisit (`zakat_payments`).
- Tambah, ubah, dan hapus untuk target finansial, anggota keluarga, arus kas, aset, liabilitas, dan catatan pembayaran zakat; panduan awal (onboarding) 5 langkah interaktif.
- Pengingat aktif di Beranda untuk haul zakat, defisit arus kas, tabungan haji, serta hadits harian sesuai preferensi tiap akun.
- Login, peran admin dan anggota, wajib ganti sandi bawaan saat admin pertama masuk (`/ganti-sandi`), manajemen user, ganti & reset sandi, pembatas login per IP dan per IP+username, serta pembersihan sesi kedaluwarsa berkala.
- Penyimpanan SQLite dengan migrasi skema berversi (`schema_migrations` v1–v3), simpan otomatis, penjaga versi 409, pita status navbar penuh di ponsel, dan endpoint `/api/health`.
- Log aktivitas, laporan tersimpan, cetak lewat browser, cadangan SQL dan JSON bertanggal lokal.
- Tema terang, gelap, dan sistem; komponen kalkulator bersama (`CalculatorShell`); navigasi desktop dan ponsel.
- Pemisahan workspace `backend` dan `frontend`, CI GitHub Actions, `Dockerfile` bervolume `/data`, `.nvmrc`, `.env.example`, dan `LICENSE` (MIT).

## Dalam proses

Tidak ada pekerjaan kode yang tertunda.

## Bug dan isu yang diketahui

Seluruh isu kode dan dokumentasi yang dicatat pada 23 Desember 2026 telah diperbaiki (pesan status navbar penuh, tanggal lokal nama cadangan UI, nilai awal kalkulator dari data keluarga, catatan pembayaran zakat eksplisit, pembersihan sesi kedaluwarsa berkala, batas login per IP, jumlah kalkulator di onboarding, pembersihan dependensi tidak terpakai, serta perbaikan `docs/Web-DESIGN.md`, `docs/04`, `docs/05`, dan `frontend/README.md`).

## Keterbatasan

- Satu instalasi untuk satu keluarga, dijalankan sebagai satu proses.
- Anggota yang lupa sandi harus meminta reset kepada admin.
- Belum ada ekspor PDF tersendiri (menggunakan cetak/simpan PDF browser).
- `node:sqlite` masih ditandai eksperimental di Node 22.
- Tampilan dan cetak laporan belum diuji di perangkat Safari dan iOS sungguhan.

## Perubahan terakhir

| Tanggal | Perubahan |
|---|---|
| 30 Des 2026 | Seluruh tugas High, Low, dan 10/11 tugas Medium diselesaikan: migrasi skema SQLite v1–v3 (`schema_migrations`, `must_change_password`, `zakat_payments`); wajib ganti sandi bawaan admin (`/ganti-sandi`); catatan pembayaran zakat eksplisit untuk skor; UI CRUD target finansial; fitur ubah arus kas, aset, liabilitas, dan anggota; input onboarding langkah 2–4 & koreksi jumlah 12 kalkulator; nilai awal zakat/pensiun/pendidikan/haji dari data keluarga; simpan kalkulator inflasi ke riwayat; pengingat aktif haul zakat, defisit, dan tabungan haji di Beranda; pita status navbar penuh; tanggal lokal cadangan UI; pembersihan sesi kedaluwarsa berkala; batas login per IP; `/api/health`; CI GitHub Actions; `Dockerfile` + `.dockerignore`; `.nvmrc`, `engines`, `.env.example`, `LICENSE`; komponen bersama `CalculatorShell`; penghapusan 5 dependensi tak terpakai; perbaikan `docs/` & `frontend/README.md`; total 55 tes lulus (19 backend, 36 frontend) |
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
