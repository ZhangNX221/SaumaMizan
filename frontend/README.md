# SaumaMizan — Workspace Frontend

Antarmuka web dan route API Next.js 16 (App Router) untuk **SaumaMizan**. Paket ini berjalan sebagai satu proses bersama paket data `@saumamizan/backend` (lihat [README utama](../README.md) dan [CONTEXT.md](../CONTEXT.md)).

## Perintah

Jalankan dari root monorepo (disarankan) atau langsung dari folder ini:

```bash
npm run dev        # Server pengembangan di http://localhost:3000
npm test           # Tes unit mesin hitung, store, sinkronisasi, dan hak akses route API
npm run typecheck  # Pemeriksaan TypeScript (tsc --noEmit)
npm run lint       # ESLint
npm run build      # Build produksi
npm start          # Menjalankan hasil build produksi
```

## Struktur utama

- `src/app/` — Halaman aplikasi (Beranda, 12 kalkulator & pencatatan, Laporan, Log Aktivitas, Pengaturan, Masuk, Ganti Sandi, Panduan Awal) dan route API (`/api/*`).
- `src/components/` — AppShell, navigasi, komponen bersama (`PageShell`, `CalculatorShell`, `Modal`, `Logo`), serta manajemen target & catatan pembayaran zakat.
- `src/lib/engines/` — Fungsi murni mesin hitung syariah (zakat, faraid, murabahah, kesehatan finansial, pensiun, pendidikan, darurat, haji/umrah, investasi).
- `src/lib/store/` — State keluarga (Zustand), sinkronisasi otomatis ke `/api/keluarga`, dan pengelola tema.
- `src/lib/sesi.ts` — Jembatan cookie sesi Next.js dengan `@saumamizan/backend/sessions`.
- `data/` — Lokasi bawaan berkas SQLite lokal (`saumamizan.db`, tidak masuk Git). Gunakan `SAUMAMIZAN_DB` untuk mengarahkan ke path lain atau `:memory:` saat uji coba.
