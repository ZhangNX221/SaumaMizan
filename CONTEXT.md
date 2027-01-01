# CONTEXT: Konteks Teknis SaumaMizan

Kondisi v0.2.2+, diperiksa 30 Desember 2026.

## Tech stack

| Bagian | Teknologi | Versi terpasang |
|---|---|---|
| Runtime | Node.js | 22.23.1 di mesin pengembangan |
| Framework | Next.js (App Router) | 16.4.6 |
| UI | React | 19.2.8 |
| Bahasa | TypeScript | 5.9.3 |
| Styling | Tailwind CSS | 4.3.3 |
| State | Zustand | 5.0.15 |
| Grafik | Recharts | 3.10.1 |
| Ikon | lucide-react | 1.47.0 |
| Database | SQLite lewat `node:sqlite` | Bawaan Node |
| Lint | ESLint | 9.39.5 |
| Tes | `node:test` | Bawaan Node |

Tidak ada dependensi tidak terpakai yang tersisa di `frontend/package.json`.

Versi Node dikunci melalui `engines` (`>=22.18.0 <23`) dan `.nvmrc` (`22`): `node:sqlite` tersedia tanpa flag sejak 22.13, dan tes memakai *type stripping* yang aktif bawaan sejak 22.18.

## Struktur direktori

```
SaumaMizan/
├── package.json              workspaces dan perintah root
├── backend/                  @saumamizan/backend
│   ├── src/
│   │   ├── db.ts             koneksi, seed, transaksi
│   │   ├── migrations.ts     migrasi skema SQLite (schema_migrations)
│   │   ├── password.ts       hash/verifikasi scrypt & sandi bawaan
│   │   ├── types.ts          model data bersama
│   │   ├── family.ts         validasi, baca, simpan, dan selisih dokumen
│   │   ├── users.ts          akun dan peran
│   │   ├── sessions.ts       token dan masa berlaku sesi
│   │   ├── reports.ts        laporan tersimpan
│   │   ├── activity.ts       log aktivitas
│   │   ├── backup.ts         ekspor dan pemulihan SQL
│   │   ├── rateLimit.ts      pembatas percobaan di memori
│   │   ├── errors.ts         HttpError dan handle()
│   │   └── sampleData.ts     data contoh dan data kosong
│   └── test/                 19 tes (lapisan data, migrasi, sesi, pembayaran zakat)
├── frontend/
│   ├── data/                 database lokal, tidak masuk Git
│   ├── test/                 pemuat TypeScript & stub next/headers untuk node:test
│   └── src/
│       ├── app/              halaman, route API (/api/health, dll.), dan tes hak akses (7 tes)
│       ├── components/       layout, UI bersama (PageShell, CalculatorShell), target, log zakat
│       └── lib/
│           ├── engines/      9 mesin hitung + healthInput (12 tes: zakat + 5 mesin lain)
│           ├── store/        Zustand, sinkronisasi (3 tes), dan tema
│           ├── utils/        format rupiah, angka, tanggal lokal, pengingat, nilai awal kalkulator
│           ├── sesi.ts       jembatan cookie dan sesi
│           └── lib.test.mjs  14 tes
├── docs/                     rancangan awal dan gambar
└── .agents/rules/            aturan alur Git
```

## Pola arsitektur

- **Kompilasi backend:** paket backend berisi TypeScript mentah dan dikompilasi Next.js lewat `transpilePackages`.
- **Gerbang data:** `FamilyDataGate` memuat `/api/saya` dan `/api/keluarga` sebelum menampilkan halaman. Hanya `/` dan `/masuk` yang publik; akun dengan `mustChangePassword` ditahan di `/ganti-sandi` (dan ditolak 403 `WAJIB_GANTI_SANDI` di route API) sampai sandi bawaan diganti.
- **Perlindungan akses:** pengalihan halaman terjadi di klien; perlindungan datanya ada di route API dan Server Component. Tidak ada middleware.
- **Simpan otomatis:** `sync.ts` mengirim seluruh dokumen 500 ms setelah perubahan terakhir. Versi yang tidak cocok dibalas 409, lalu klien memuat ulang data.
- **Penulisan:** `writeFamily` menghapus dan mengisi ulang baris data dalam satu transaksi `BEGIN IMMEDIATE`.
- **Log aktivitas:** perubahan dokumen dicatat dari selisih data lama dan baru, maksimal 20 rincian per simpanan.
- **Pembacaan langsung:** `/aktivitas`, `/laporan`, dan `/pengguna` membaca database lewat Server Component.
- **Laporan:** route menghitung skor lewat mesin di frontend, lalu backend menyimpan salinan dokumen dan skornya.

## Database

SQLite memakai mode WAL dan foreign key aktif. Skema dikelola lewat migrasi berversi di `backend/src/migrations.ts` (tercatat di tabel `schema_migrations`) dan dijalankan otomatis saat koneksi pertama dibuka. Database baru diisi satu akun `admin` (ditandai `must_change_password = 1` jika memakai sandi bawaan) dan data contoh.

Tabel anak tidak punya `family_id` karena database hanya memuat satu keluarga. Tabel `schema_migrations` dan `sessions` tidak termasuk dalam cadangan SQL.

## Integrasi eksternal

Tidak ada API pihak ketiga saat aplikasi berjalan. Harga emas dan inflasi diisi manual. `next/font/google` mengambil Plus Jakarta Sans **saat build**, lalu font disajikan dari server sendiri.

## Environment variable

| Variabel | Wajib | Fungsi |
|---|---|---|
| `SAUMAMIZAN_DB` | Tidak | Lokasi berkas SQLite. Default `data/saumamizan.db` dari direktori kerja, yaitu `frontend/data/` saat memakai skrip npm |
| `SAUMAMIZAN_ADMIN_PASSWORD` | Disarankan | Sandi admin pertama. Hanya dibaca saat database baru dibuat |
| `NODE_ENV` | Otomatis | Diatur Next.js. Nilai `production` mengaktifkan cookie `secure` |
| `PORT` | Tidak | Port `next start`, default 3000 |

Templat variabel lingkungan tersedia di `.env.example`. Jangan menulis nilai rahasia di dokumen atau repo.

Tema tersimpan di localStorage dengan kunci `saumamizan_tema`. Nama cookie sesi adalah `saumamizan_sesi`.

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm test` | Tes kedua workspace |
| `npm run typecheck` | Pemeriksaan TypeScript |
| `npm run lint` | ESLint untuk frontend |
| `npm run build` | Build produksi |
| `npm start` | Menjalankan hasil build |
