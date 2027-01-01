<p align="center">
  <img src="docs/logo-bulat.png" alt="Logo SaumaMizan" width="140">
</p>

<h1 align="center">SaumaMizan</h1>

<p align="center">Harta, arus kas, zakat, dan waris satu keluarga Muslim dalam satu aplikasi.<br>Dipasang di server sendiri, dan hanya bisa dibuka oleh akun keluarga Anda.</p>

<p align="center"><b>v0.2.2</b> · Next.js 16 · React 19 · SQLite · <a href="LICENSE">Lisensi MIT</a> · satu instalasi per keluarga</p>

<p align="center">
  <img src="docs/tampilan-beranda.webp" alt="Beranda SaumaMizan: skor kesehatan finansial, kekayaan bersih, arus kas bulan berjalan, dan target keluarga" width="860">
</p>

<p align="center">
  <a href="#fitur">Fitur</a> · <a href="#coba-di-komputer-sendiri">Coba</a> · <a href="#memasang-di-server">Pasang di server</a> · <a href="#keamanan-dan-privasi">Keamanan</a> · <a href="#batasan">Batasan</a> · <a href="#lisensi">Lisensi</a>
</p>

## Fitur

**Kalkulator**

- **Cek Keuangan.** Skor 0–100 dari dana darurat, cicilan, tabungan, investasi, dan zakat, beserta rekomendasinya.
- **Zakat** mal, profesi, dan fitrah. Nisab mal dihitung dari harga emas yang Anda isi.
- **Waris faraid** untuk pasangan, anak, ayah, dan ibu, dengan rujukan ayat di tiap bagian. Biaya jenazah, utang, dan wasiat dikurangkan dulu.
- **Cicilan murabahah** dengan margin tetap.
- **Rencana masa depan**: dana pensiun, pendidikan, darurat, haji dan umrah, investasi bagi hasil, serta inflasi.

**Catatan keluarga**

- **Arus Kas dan Total Harta** mencatat pemasukan, pengeluaran, aset, dan utang.
- **Admin mengubah, anggota melihat.** Semua akun membuka data keluarga yang sama.
- **Simpan otomatis.** Bila perangkat lain menyimpan lebih dulu, data terbaru dimuat ulang supaya tidak tertimpa.
- **Laporan** menyimpan salinan angka saat dibuat, jadi isinya tetap walau data berubah. Bisa dicetak atau disimpan sebagai PDF dari browser.

**Pengelolaan**

- **Log aktivitas** mencatat siapa mengubah apa.
- **Cadangan SQL dan JSON** diunduh dan dipulihkan dari menu **Cadangkan Data**.
- **Tema terang dan gelap**, dengan navigasi bawah di ponsel.

| Cek Keuangan | Bagi Waris | Di ponsel |
|---|---|---|
| ![Cek Keuangan: skor 94 dari 100 dan nilai lima bagiannya](docs/tampilan-cek-keuangan.webp) | ![Kalkulator waris: harta bersih dan bagian tiap ahli waris dengan rujukan ayat](docs/tampilan-waris.webp) | <img src="docs/tampilan-ponsel.webp" alt="Beranda SaumaMizan di layar ponsel" width="180"> |

Semua nama dan angka di gambar adalah data contoh.

## Coba di komputer sendiri

Butuh [Node.js](https://nodejs.org) 22, minimal 22.18. Database tidak perlu dipasang terpisah.

```bash
git clone https://github.com/ZhangNX221/SaumaMizan.git
cd SaumaMizan
npm ci
npm run dev
```

Buka http://localhost:3000, lalu masuk sebagai `admin` dengan kata sandi `mizan2026`. Database berisi data contoh satu keluarga dibuat otomatis di `frontend/data/saumamizan.db`.

Pada saat pertama kali masuk dengan kata sandi bawaan, aplikasi akan meminta Anda mengganti kata sandi terlebih dahulu sebelum membuka data keluarga. Setelah itu, data contoh bisa dikosongkan di **Pengaturan → Cadangkan Data**.

## Memasang di server

Tentukan kata sandi admin dan letak database **sebelum** aplikasi pertama kali dijalankan:

| Variabel | Guna |
|---|---|
| `SAUMAMIZAN_ADMIN_PASSWORD` | Kata sandi admin pertama. Hanya dibaca saat database dibuat; bila kosong, dipakai `mizan2026` |
| `SAUMAMIZAN_DB` | Letak database (bawaan `frontend/data/saumamizan.db`). Isi path lengkap di luar folder kode |
| `PORT` | Port aplikasi (bawaan `3000`) |

```bash
npm ci
npm run build
npm start
```

Yang perlu disiapkan:

- **HTTPS** lewat Caddy atau Nginx. Tanpa HTTPS, login di server akan kembali ke halaman masuk.
- **Disk permanen dan satu proses saja** per keluarga. Hosting serverless tidak cocok.
- **Salinan cadangan** di luar server. Jangan hanya menyalin `saumamizan.db` saat aplikasi berjalan, karena data terbaru bisa masih ada di berkas `-wal`. Pakai unduhan SQL dari aplikasi atau `sqlite3 .backup`.

Contoh systemd dan Nginx, cara memperbarui, pemulihan, dan pemecahan masalah ada di [DEPLOYMENT.md](DEPLOYMENT.md).

## Keamanan dan privasi

- Data keuangan disimpan di server Anda, tidak di layanan pihak ketiga.
- Kata sandi di-hash dengan scrypt. Token sesi disimpan sebagai hash SHA-256 dan berlaku 14 hari.
- Percobaan masuk dibatasi per IP (20 kali per 5 menit) dan per pasangan IP + nama pengguna (8 kali per 5 menit).
- Sesi kedaluwarsa dibersihkan secara berkala dari database.
- Hak akses dan isian diperiksa ulang di server. Anggota tidak bisa mengubah data keluarga.
- Mengganti kata sandi atau menonaktifkan akun mencabut sesi akun itu di semua perangkat.
- Pemulihan SQL hanya menerima berkas cadangan SaumaMizan, dan semua orang perlu masuk ulang sesudahnya.
- Cadangan SQL **tidak dienkripsi** dan berisi data keuangan serta hash kata sandi. Simpan di tempat yang aman.

## Perintah

| Perintah | Guna |
|---|---|
| `npm run dev` | Mode pengembangan di port 3000 |
| `npm test` | 55 tes: lapisan data & migrasi, hak akses & rate limit API, semua mesin hitung, dan simpan otomatis |
| `npm run typecheck` | Periksa tipe TypeScript di backend dan frontend |
| `npm run lint` | Periksa kode frontend dengan ESLint |
| `npm run build` lalu `npm start` | Mode produksi |

## Susunan kode

Dua workspace npm yang berjalan sebagai satu proses. Frontend memanggil backend, tidak sebaliknya.

| Folder | Isi |
|---|---|
| [`backend/src/`](backend/src) | Database, akun, sesi, validasi, log, laporan, dan cadangan. Tidak memakai Next.js atau React |
| [`backend/test/`](backend/test) | Tes lapisan data |
| [`frontend/src/app/`](frontend/src/app) | Halaman dan `api/` |
| [`frontend/src/components/`](frontend/src/components) | Tata letak, menu, dan komponen bersama |
| [`frontend/src/lib/engines/`](frontend/src/lib/engines) | Mesin hitung: zakat, waris, murabahah, skor kesehatan, dan lainnya |
| [`frontend/src/lib/store/`](frontend/src/lib/store) | Data di browser dan simpan otomatis |

## Dokumentasi

[PRD.md](PRD.md) (spesifikasi) · [DESIGN.md](DESIGN.md) (sistem desain) · [CONTEXT.md](CONTEXT.md) (konteks teknis) · [DEPLOYMENT.md](DEPLOYMENT.md) (pemasangan) · [PROGRESS.md](PROGRESS.md) (status) · [TASK.md](TASK.md) (daftar tugas) · [AGENT.MD](AGENT.MD) (aturan untuk agent) · [PRD_SaumaMizan.md](PRD_SaumaMizan.md) (rancangan awal)

## Catatan rilis

### v0.2.2

- Lapisan data dipisah ke workspace `backend/`. Aplikasi tetap berjalan sebagai satu proses.

### v0.2.1

- Data pindah dari browser ke SQLite di server, dan login menjadi wajib.
- Peran admin dan anggota, log aktivitas, laporan tersimpan, serta cadangan SQL.
- Halaman masuk baru, dan Pengaturan dipecah menjadi beberapa menu.

### v0.1.1

- Desain baru, mode gelap, dan navigasi yang lebih rapi.

### v0.1.0

- Rilis awal: 12 kalkulator dan skor kesehatan finansial.

## Batasan

- Hasil hitungan adalah simulasi. Untuk zakat dan pembagian waris yang sebenarnya, periksa lagi dengan ahlinya.
- Waris belum mencakup saudara, kakek, nenek, cucu, istri lebih dari satu, dan radd.
- Harga emas dan laju inflasi diisi manual.
- Contoh systemd dan Nginx belum diuji di server sungguhan, dan tampilan/cetak belum diuji di Safari dan iOS.
- Node.js menampilkan `ExperimentalWarning` untuk SQLite. Aplikasi tetap berjalan.

## Lisensi

Proyek ini dirilis di bawah lisensi [MIT](LICENSE). Bebas digunakan, dipelajari, dan dikembangkan untuk penggunaan pribadi maupun komunitas.
