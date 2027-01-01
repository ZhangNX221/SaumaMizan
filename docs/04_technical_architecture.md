# 04. Arsitektur Teknis & Desain API — SaumaMizan

> Diperbarui menyesuaikan implementasi aktual (menggantikan rancangan awal NestJS/PostgreSQL/Redis). Rincian operasional ada di [CONTEXT.md](../CONTEXT.md) dan [DEPLOYMENT.md](../DEPLOYMENT.md).

## 1. Topologi Sistem

SaumaMizan berjalan sebagai **satu proses Node.js 22** dalam monorepo npm workspaces (`frontend` + `backend`) dengan penyimpanan SQLite lokal (`node:sqlite`, tanpa ORM dan tanpa layanan eksternal saat berjalan):

```mermaid
graph TB
    BROWSER["Browser (Desktop & Ponsel)"] --> PROXY["Reverse Proxy HTTPS (Nginx / Caddy)"]
    PROXY --> NEXT["Next.js 16 App Router (frontend)"]
    NEXT --> PAGES["Halaman & Server Components"]
    NEXT --> API["Route Handlers (/api/*)"]
    PAGES --> SESI["sesi.ts (Cookie httpOnly)"]
    API --> SESI
    API --> BACKEND["@saumamizan/backend"]
    PAGES --> BACKEND
    BACKEND --> MIG["migrations.ts (schema_migrations)"]
    BACKEND --> DB["SQLite (node:sqlite, WAL)"]
```

- **Arah ketergantungan satu arah:** `frontend` mengimpor `@saumamizan/backend/*`; `backend` tidak mengimpor Next.js maupun React.
- **Model dokumen keluarga:** Klien memuat satu dokumen utuh (`FamilyDocument`) ke Zustand (`useFamilyStore`), lalu `sync.ts` menyimpan perubahan otomatis (jeda 500 ms) ke `PUT /api/keluarga` dengan *optimistic concurrency* (`version`, menolak `409` bila basi).
- **Mesin hitung:** 9 modul fungsi murni di `frontend/src/lib/engines/` tanpa ketergantungan React atau database.

## 2. Daftar Route API

Seluruh route API (kecuali `/api/health`) membungkus respons dengan `handle()` (`{ error: { code, message } }` untuk galat):

| Endpoint | Metode | Hak Akses | Fungsi |
|---|---|---|---|
| `/api/health` | `GET` | Publik | Pemeriksaan kesehatan aplikasi, koneksi SQLite, dan versi skema |
| `/api/masuk` | `POST` | Publik | Masuk dengan pembatas percobaan per IP (20/5 mnt) dan per IP+username (8/5 mnt) |
| `/api/masuk` | `DELETE` | Publik | Keluar dan mencabut sesi saat ini |
| `/api/saya` | `GET` | Publik | Mengembalikan `{ user: null }` atau profil user beserta `mustChangePassword` |
| `/api/saya` | `PATCH` | Login aktif | Mengubah nama, kontak, dan preferensi notifikasi akun sendiri |
| `/api/saya/sandi` | `POST` | Login (termasuk wajib ganti sandi) | Mengganti sandi sendiri, membuka blokir `mustChangePassword`, dan mencabut sesi lain |
| `/api/keluarga` | `GET` / `PUT` | Login / Admin | Membaca atau menyimpan dokumen `FamilyDocument` dengan penjaga `version` |
| `/api/laporan` | `GET` / `POST` | Login / Admin | Membaca daftar laporan atau membekukan laporan baru dengan skor kesehatan |
| `/api/laporan/[id]` | `GET` / `DELETE` | Login / Admin | Membaca atau menghapus laporan tersimpan |
| `/api/pengguna` | `GET` / `POST` | Admin | Mendaftar atau membuat pengguna baru |
| `/api/pengguna/[id]` | `PATCH` / `DELETE` | Admin | Mengubah peran/status/reset sandi atau menghapus pengguna |
| `/api/aktivitas` | `GET` | Admin | Membaca log aktivitas dengan pagination kursor (`limit`, `before`) |
| `/api/cadangan` | `GET` / `POST` | Admin | Mengunduh atau memulihkan cadangan SQL tervalidasi |

## 3. Keamanan Inti

- Hash kata sandi memakai `scrypt` bergaram acak; token sesi disimpan sebagai sidik jari `SHA-256` dengan masa berlaku 14 hari dan pembersihan sesi kedaluwarsa berkala.
- Admin dengan sandi bawaan (`mizan2026`) ditahan di `/ganti-sandi` dan ditolak `403 WAJIB_GANTI_SANDI` di seluruh route API terlindungi hingga mengganti kata sandi.
- Pemulihan SQL hanya mengizinkan pernyataan `INSERT INTO` dan `DELETE FROM` pada tabel data (`DATA_TABLES`), menolak `sessions`, `schema_migrations`, `DROP`, `ATTACH`, dan `PRAGMA`.
