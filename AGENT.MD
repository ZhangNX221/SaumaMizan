# AGENT.MD: Aturan Kerja Agent SaumaMizan

Acuan kerja untuk AI agent di repo ini, sesuai kode v0.2.2. Detail teknis ada di [CONTEXT.md](CONTEXT.md), desain di [DESIGN.md](DESIGN.md), deployment di [DEPLOYMENT.md](DEPLOYMENT.md).

## Arsitektur inti

- Monorepo npm workspaces dengan **satu proses**: Next.js melayani halaman dan `/api`, lapisan data ada di paket `@saumamizan/backend`.
- Arah ketergantungan satu arah: `frontend` → `backend`. Backend tidak boleh mengimpor Next.js, React, atau apa pun dari frontend.
- Database SQLite lewat `node:sqlite` bawaan Node, tanpa ORM.
- Satu instalasi = satu keluarga (`family.id` selalu 1). Peran: `ADMIN` mengubah, `ANGGOTA` hanya melihat.
- Data keluarga berupa **satu dokumen** (`FamilyDocument`). Klien memuatnya utuh, menyimpannya utuh, dan `version` mencegah penimpaan.

```
halaman → useFamilyStore (Zustand) → sync.ts (jeda 500 ms) → PUT /api/keluarga
        → parseFamily (validasi) → writeFamily (transaksi + cek versi + log)
```

## Letak kode

| Kebutuhan | Tempat |
|---|---|
| Model data bersama | `backend/src/types.ts` (`frontend/src/lib/types.ts` hanya meneruskan) |
| Skema dan migrasi SQLite | `backend/src/migrations.ts` (`schema_migrations`, `runMigrations`) |
| Koneksi, seed, dan transaksi | `backend/src/db.ts` (hash sandi di `backend/src/password.ts`) |
| Validasi dan simpan dokumen | `backend/src/family.ts` |
| Route API | `frontend/src/app/api/**/route.ts` |
| Cookie sesi | `frontend/src/lib/sesi.ts`, satu-satunya jembatan cookie |
| Rumus kalkulator | `frontend/src/lib/engines/`, fungsi murni tanpa React dan database |
| State dan simpan otomatis | `frontend/src/lib/store/` |
| Menu | `frontend/src/components/layout/navigation.ts`, satu-satunya definisi menu |
| Komponen dasar | `frontend/src/components/ui/` |
| Token warna dan mode gelap | `frontend/src/app/globals.css` |

## Konvensi kode

- TypeScript `strict`. Alias `@/*` menunjuk ke `frontend/src/*`; modul backend diimpor sebagai `@saumamizan/backend/<modul>`.
- Teks UI, pesan galat, dan komentar memakai Bahasa Indonesia. Komentar menjelaskan alasan.
- Route handler dibungkus `handle()` dan memeriksa akses lewat `requireUser()` atau `requireAdmin()`.
- Galat dilempar sebagai `HttpError(status, KODE, pesan)` atau `badRequest()`. Bentuk respons: `{ error: { code, message } }`.
- Kolom database `snake_case`, properti TypeScript `camelCase`.
- Nominal diformat lewat `lib/utils/formatters.ts`.
- Hindari sintaks TypeScript yang perlu transformasi (enum, *parameter properties*). Tes berjalan dengan *type stripping* Node.
- Nilai yang dipakai server dan klien harus tinggal di modul netral, jangan diekspor dari berkas `'use client'`.

## Batasan penting

1. **Jangan commit atau push tanpa perintah eksplisit** ([aturan Git](.agents/rules/git-workflow.md)).
2. **Jangan menghapus atau memindahkan `frontend/data/`.** Isinya data pengguna. Untuk uji coba, arahkan `SAUMAMIZAN_DB` ke berkas sementara atau `:memory:`.
3. Next.js di repo ini versi 16. Baca panduan di `node_modules/next/dist/docs/` sebelum memakai API-nya ([frontend/AGENTS.md](frontend/AGENTS.md)).
4. Menyembunyikan tombol bukan pengamanan. Hak akses wajib diperiksa di route.
5. Semua data dari browser masuk lewat `parseFamily()`. Field baru harus ditambahkan di sana.
6. Jangan melonggarkan daftar izin `restoreSql()`, yang hanya menerima `INSERT` dan `DELETE` pada tabel data.
7. Tabel `sessions` tidak boleh ikut cadangan. Token asli tidak boleh disimpan atau dicatat.
8. Rumus zakat dan faraid menyangkut hukum agama. Perubahannya perlu dasar yang jelas dan tes.
9. `PRD_SaumaMizan.md` dan `docs/01`–`03` memuat rancangan awal; `docs/Web-DESIGN.md`, `docs/04_technical_architecture.md`, dan `docs/05_data_schema.md` telah diselaraskan dengan implementasi. Jika tetap ada perbedaan, **kode yang berlaku**.

### Menambah field pada dokumen keluarga

Ubah semuanya sekaligus: `types.ts` → migrasi baru di `migrations.ts` dan seed di `db.ts` → `parseFamily`, `readFamily`, `writeFamily` di `family.ts` → `sampleData.ts` → `BACKUP_SHAPE` di `useFamilyStore.ts` jika wajib ada di cadangan JSON. Field tingkat atas juga perlu masuk ke `DOCUMENT_KEYS`.

Perubahan struktur tabel SQLite wajib ditambahkan sebagai entri baru bernomor urut menaik di `MIGRATIONS` (`backend/src/migrations.ts`), bukan dengan mengubah migrasi lama yang sudah terpasang. Tabel `schema_migrations` tidak masuk `DATA_TABLES` agar tidak tertimpa saat pemulihan cadangan SQL.

## Alur eksekusi

1. Baca [TASK.md](TASK.md), [PROGRESS.md](PROGRESS.md), dan kode terkait. Periksa `git status`.
2. Buat perubahan sekecil mungkin yang menyelesaikan tugas, ikuti pola di sekitarnya.
3. Tambahkan tes untuk logika backend, rumus, atau perbaikan bug.
4. Jalankan verifikasi di bawah.
5. Perbarui `PROGRESS.md` dan `TASK.md`, lalu laporkan hasil tanpa commit.

## Verifikasi

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

Catatan lingkungan: `git push` dapat gagal di sandbox jaringan sesi agent dengan `HTTP 408` lalu `curl 56`, walaupun `git fetch` berhasil. Penyebabnya pembatasan arah unggah, bukan kredensial atau `http.postBuffer`.

Untuk perubahan tampilan, periksa di browser: mode terang dan gelap, lebar ponsel dan desktop (batas `lg` 1024px), serta peran admin dan anggota. Laporkan apa adanya jika ada pemeriksaan yang gagal atau dilewati.
