# Progres SaumaMizan

Catatan kerja 4 Desember 2026, dari aplikasi bernama SaumaFin yang menyimpan data di localStorage sampai **v0.2.2** yang menyimpan di SQLite dengan backend di foldernya sendiri. Semua sudah di-commit, di-push, dan diberi tag di `ZhangNX221/SaumaMizan`.

## Ringkasan status

| Bagian | Status |
|---|---|
| Ganti nama SaumaFin → SaumaMizan (aplikasi, repo, folder lokal) | Selesai |
| Data pindah dari localStorage ke SQLite, login wajib | Selesai, teruji di browser |
| Manajemen user, log aktivitas, cadangan SQL | Selesai, teruji di browser |
| Peran admin dan anggota | Selesai, teruji sampai lapisan API |
| Halaman masuk dua panel + motif Islami | Selesai |
| Backend dipisah ke workspace `backend/` | Selesai |
| Rilis v0.2.1 dan v0.2.2 ke GitHub | Selesai, bertag |

Hasil cek terakhir: `npm run typecheck` bersih, `npm run lint` bersih, `npm test` 21/21 (11 backend + 10 frontend), `npm run build` berhasil.

## 1. Ganti nama dan pembersihan kode

- Seluruh kode, dokumen, dan PRD diganti dari SaumaFin ke **SaumaMizan**.
- Pemindaian keamanan dan tinjauan kode dijalankan atas seluruh berkas, hasilnya ada di bagian [Bug yang ditemukan](#bug-yang-ditemukan-dan-diperbaiki).

## 2. Logo dan penghalusan tampilan

- Logo neraca dalam bingkai lengkung dipasang sebagai SVG (`components/ui/Logo.tsx` dan `logoPaths.ts`), dengan animasi `mizan-settle`: neraca berayun lalu diam saat halaman dibuka atau logo disorot.
- Sisa desain generik dibersihkan tanpa mengubah tata letak, sesuai permintaan.
- Animasi dibuat seperlunya dan semuanya menghormati `prefers-reduced-motion`.

## 3. Data pindah ke SQLite (v0.2.1)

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

## 4. Halaman masuk dan penataan menu

- **Halaman masuk dua panel**, mengikuti contoh dari SaumaCare tetapi dengan warna SaumaMizan.
- **Hiasan latar** diganti dari lingkaran polos menjadi motif yang punya alasan:
  - Jalinan bintang delapan (khatim), geometri Islam yang bersambung tanpa putus, 7% putih, dipudarkan di sisi teks dengan mask agar huruf tetap bersih.
  - Lengkung mihrab berpusat dua titik, bentuk yang sama dengan bingkai pada logo, dengan garis rambut emas `#c5a157`.
  - Gradien radial menggantikan hijau datar: terang di sudut logo, menua ke hijau hampir hitam di sudut berlawanan.
- **Tombol lihat kata sandi** ditambahkan. Kotak centang "Ingat saya" dari contoh **tidak** disalin karena sesi aplikasi ini tetap 14 hari; menaruh kotak centang yang tidak menyambung ke apa pun hanya akan jadi kontrol mati.
- **Penataan menu** atas permintaan: Log Aktivitas pindah ke Menu Utama, Manajemen User pindah ke Pengaturan, Manajemen Data berganti nama jadi **Cadangkan Data**. Kelompok "Administrasi" dihapus, dan penyaringan admin berubah dari per kelompok menjadi per butir supaya menu admin bisa menyatu di kelompok biasa.

## 5. Rilis ke GitHub

- Repo `ZhangNX221/SaumaFin` diganti nama jadi **SaumaMizan**; tautan lama masih diteruskan GitHub.
- README ditulis ulang mengikuti gaya SaumaRank dan SaumaVentory, menggantikan gaya lama yang penuh emoji dan deretan badge.
- `docs/logo-bulat.png` dibuat 512×512 beralfa seperti repo lain: emblem dipotong dari berkas logo, latar putih di dalam lingkaran, warna cincin disampel langsung dari garis lengkung logo (`#095E47`).
- Tag `v0.2.1` lalu `v0.2.2`.
- Folder lokal diganti dari `SaumaFin/` menjadi `SaumaMizan/`, beserta entri `saumamizan-dev` di `.claude/launch.json` milik folder induk.

## 6. Backend dipisah (v0.2.2)

Sebelum ini backend sudah ada tetapi menumpang di dalam Next.js: 1.035 baris logika di `frontend/src/lib/server/` dan 10 route handler. Pengguna memilih **folder terpisah, satu proses** daripada service Fastify sendiri seperti SaumaCBT.

- Lapisan data pindah ke `backend/` sebagai paket workspace `@saumamizan/backend`, dikompilasi Next lewat `transpilePackages`.
- **Backend dibersihkan dari Next.js dan React.** Dua hal yang menghalangi:
  - `auth.ts` mengimpor `next/headers`. Dipecah: logika sesi jadi `backend/src/sessions.ts` yang hanya mengurus data, pembacaan cookie pindah ke `frontend/src/lib/sesi.ts`.
  - `createReport` memanggil mesin hitung kesehatan, padahal mesin itu dipakai sepuluh halaman kalkulator di sisi klien. Sekarang `createReport` menerima fungsi penghitung dari pemanggil; backend hanya menyimpan.
- `frontend/src/lib/types.ts` dibiarkan ada berisi satu baris penerusan, sehingga 16 berkas yang mengimpornya tidak perlu diubah sementara sumber modelnya satu di backend.
- Arah ketergantungan jadi satu arah: frontend memanggil backend, tidak sebaliknya.

## Bug yang ditemukan dan diperbaiki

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

## Keputusan yang tidak terlihat dari kode

- **Berkas database tetap di `frontend/data/saumamizan.db`** walaupun backend sudah pindah folder, karena lokasinya mengikuti direktori kerja Next.js. Memindahkannya ke `backend/data/` akan membuat aplikasi membuat database baru yang kosong, dan itu akan terlihat seperti data hilang.
- **Tema disimpan terpisah** di localStorage (`saumamizan_tema`), bukan di server, supaya skrip anti-kedip di `layout.tsx` tetap bisa membacanya sebelum React jalan.
- **Tabel `sessions` tidak ikut dalam cadangan SQL**, jadi token sesi tidak bocor lewat berkas cadangan.
- **Akun uji `fatimah`** (peran anggota) sengaja dibiarkan di database atas permintaan pengguna, untuk melihat tampilan sisi anggota. Hapus lewat ikon tong sampah di Manajemen User bila tidak diperlukan lagi.

## Cara menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
```

Database dan data contoh dibuat sendiri saat pertama kali dijalankan. Akun pertama `admin` dengan sandi `mizan2026`; **ganti lewat Pengaturan → Keamanan sebelum dipakai bersama.**

```bash
npm test         # kedua workspace
npm run typecheck
npm run lint
npm run build && npm start
```

Catatan untuk sesi agen: `git push` gagal di dalam sandbox jaringan dengan `HTTP 408` lalu `curl 56: Can't assign requested address`, padahal `git fetch` dan `gh repo view` tetap jalan. Hanya arah unggah yang diblokir. Jalankan push di luar sandbox dan di latar belakang; menaikkan `http.postBuffer` tidak menolong karena ini bukan masalah ukuran.

## Belum dikerjakan atau belum diuji

- Backend masih dijalankan Next.js, belum berdiri sebagai service HTTP sendiri seperti SaumaCBT. Kalau nanti diperlukan, yang perlu ditulis ulang tinggal lapisan route-nya.
- Satu instalasi melayani satu keluarga; tidak ada multi-tenant.
- Anggota tidak bisa mereset sandinya sendiri, harus lewat admin.
- Laporan dicetak lewat dialog cetak peramban; belum ada ekspor PDF tersendiri.
- `node:sqlite` masih ditandai eksperimental oleh Node, jadi `ExperimentalWarning` akan muncul di log.
- Belum diuji di Safari dan iOS. Pemindaian desain penuh juga belum pernah jalan karena mesin ini tidak punya Chrome; pemeriksaan tampilan dilakukan dengan mata lewat panel browser.
