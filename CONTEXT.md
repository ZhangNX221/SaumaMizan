# CONTEXT: Konteks Teknis SaumaMizan

Kondisi v0.2.2, diperiksa 23 Desember 2026.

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

`canvas-confetti`, `clsx`, `framer-motion`, dan `tailwind-merge` terdaftar sebagai dependensi, tetapi tidak diimpor di kode mana pun.

Versi Node belum dikunci lewat `engines` atau `.nvmrc`. Gunakan Node 22.18 atau lebih baru di jalur 22: `node:sqlite` tersedia tanpa flag sejak 22.13, dan tes memakai *type stripping* yang aktif bawaan sejak 22.18.

## Struktur direktori

```
SaumaMizan/
├── package.json              workspaces dan perintah root
├── backend/                  @saumamizan/backend
│   ├── src/
│   │   ├── db.ts             koneksi, skema, seed, hash sandi, transaksi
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
│   └── test/                 11 tes
├── frontend/
│   ├── data/                 database lokal, tidak masuk Git
│   ├── test/                 pemuat TypeScript untuk node:test
│   └── src/
│       ├── app/              halaman dan route API
│       ├── components/       layout, UI, dan dokumen laporan
│       └── lib/
│           ├── engines/      9 mesin hitung + healthInput
│           ├── store/        Zustand, sinkronisasi (2 tes), dan tema
│           ├── utils/        format rupiah, angka, dan tanggal
│           ├── sesi.ts       jembatan cookie dan sesi
│           └── lib.test.mjs  10 tes
├── docs/                     rancangan awal dan gambar
└── .agents/rules/            aturan alur Git
```

## Pola arsitektur

- **Kompilasi backend:** paket backend berisi TypeScript mentah dan dikompilasi Next.js lewat `transpilePackages`.
- **Gerbang data:** `FamilyDataGate` memuat `/api/saya` dan `/api/keluarga` sebelum menampilkan halaman. Hanya `/` dan `/masuk` yang publik.
- **Perlindungan akses:** pengalihan halaman terjadi di klien; perlindungan datanya ada di route API dan Server Component. Tidak ada middleware.
- **Simpan otomatis:** `sync.ts` mengirim seluruh dokumen 500 ms setelah perubahan terakhir. Versi yang tidak cocok dibalas 409, lalu klien memuat ulang data.
- **Penulisan:** `writeFamily` menghapus dan mengisi ulang baris data dalam satu transaksi `BEGIN IMMEDIATE`.
- **Log aktivitas:** perubahan dokumen dicatat dari selisih data lama dan baru, maksimal 20 rincian per simpanan.
- **Pembacaan langsung:** `/aktivitas`, `/laporan`, dan `/pengguna` membaca database lewat Server Component.
- **Laporan:** route menghitung skor lewat mesin di frontend, lalu backend menyimpan salinan dokumen dan skornya.

## Database

SQLite memakai mode WAL dan foreign key aktif. Skema 12 tabel dibuat otomatis saat koneksi pertama. Database baru diisi satu akun `admin` dan data contoh.

Belum ada tabel versi skema atau migrasi. Tabel anak tidak punya `family_id` karena database hanya memuat satu keluarga.

## Integrasi eksternal

Tidak ada API pihak ketiga saat aplikasi berjalan. Harga emas dan inflasi diisi manual. `next/font/google` mengambil Plus Jakarta Sans **saat build**, lalu font disajikan dari server sendiri.

## Environment variable

| Variabel | Wajib | Fungsi |
|---|---|---|
| `SAUMAMIZAN_DB` | Tidak | Lokasi berkas SQLite. Default `data/saumamizan.db` dari direktori kerja, yaitu `frontend/data/` saat memakai skrip npm |
| `SAUMAMIZAN_ADMIN_PASSWORD` | Disarankan | Sandi admin pertama. Hanya dibaca saat database baru dibuat |
| `NODE_ENV` | Otomatis | Diatur Next.js. Nilai `production` mengaktifkan cookie `secure` |
| `PORT` | Tidak | Port `next start`, default 3000 |

Belum ada `.env.example`. Jangan menulis nilai rahasia di dokumen atau repo.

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
