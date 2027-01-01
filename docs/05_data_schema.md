# 05. Skema Database SQLite & Model Data — SaumaMizan

> Diperbarui menyesuaikan implementasi aktual di [migrations.ts](../backend/src/migrations.ts), [db.ts](../backend/src/db.ts), dan [types.ts](../backend/src/types.ts) (menggantikan rancangan awal PostgreSQL).

## 1. Prinsip Penyimpanan

- Mesin database: **SQLite** lewat modul bawaan `node:sqlite` (mode `WAL`, `PRAGMA foreign_keys = ON`).
- Satu instalasi melayani satu keluarga (`family.id = 1`).
- Perubahan struktur tabel dikelola melalui migrasi berversi transaksional di `backend/src/migrations.ts` dan dicatat pada tabel `schema_migrations`.

## 2. Daftar Tabel

### Tabel Operasional & Migrasi (tidak masuk cadangan SQL)

| Tabel | Kolom Utama | Keterangan |
|---|---|---|
| `schema_migrations` | `version` (PK), `name`, `applied_at` | Riwayat migrasi skema yang telah diterapkan (saat ini sampai versi 3) |
| `sessions` | `token_hash` (PK), `user_id` (FK → `users`), `created_at`, `expires_at` | Sidik jari SHA-256 token sesi; dibersihkan berkala bila kedaluwarsa |

### Tabel Data (`DATA_TABLES`, ikut cadangan & pemulihan SQL)

| Tabel | Kolom Utama | Keterangan |
|---|---|---|
| `family` | `id` (`= 1`), `name`, `city`, `province`, `has_completed_onboarding`, `version` | Identitas keluarga dan nomor versi untuk pencegahan konflik simpan (409) |
| `users` | `id`, `username` (UNIQUE NOCASE), `name`, `email`, `phone`, `role` (`ADMIN`/`ANGGOTA`), `password_hash`, `is_active`, `must_change_password`, `notifications`, `created_at`, `last_seen_at` | Akun keluarga, peran, dan status wajib ganti sandi bawaan |
| `members` | `id`, `pos`, `name`, `relationship`, `birth_date`, `occupation`, `monthly_income` | Susunan anggota keluarga |
| `cash_flow` | `id`, `pos`, `kind` (`INCOME`/`EXPENSE`), `title`, `category`, `amount`, `is_recurring` | Pemasukan dan pengeluaran bulanan |
| `assets` | `id`, `pos`, `name`, `category`, `value`, `is_zakatable`, `notes` | Aset likuid, investasi, dan aset riil |
| `liabilities` | `id`, `pos`, `name`, `type`, `creditor`, `remaining_amount`, `monthly_installment`, `remaining_months` | Pembiayaan dan cicilan syariah |
| `goals` | `id`, `pos`, `name`, `type`, `target_amount`, `current_amount`, `target_date`, `priority`, `monthly_allocation` | Target finansial keluarga |
| `zakat_payments` | `id`, `pos`, `type` (`MAL`/`PROFESI`/`FITRAH`), `amount`, `paid_at`, `recipient`, `notes` | Catatan pembayaran zakat eksplisit untuk skor kepatuhan zakat |
| `calculations` | `id`, `pos`, `calculator_type`, `title`, `summary`, `input_data`, `result_data`, `created_at` | Riwayat hasil kalkulator tersimpan (maksimal 500 entri) |
| `settings` | `key` (PK), `value` | Parameter syariah (`goldPricePerGram`, `inflationAssumption`, `currency`) |
| `reports` | `id`, `title`, `period`, `payload`, `created_by`, `created_at` | Salinan laporan keuangan yang dibekukan beserta skor kesehatan |
| `activity` | `id` (AUTOINCREMENT), `user_id`, `user_name`, `action`, `detail`, `created_at` | Jejak audit perubahan data dan akses |

## 3. Riwayat Migrasi

1. **v1 (`skema_awal`)**: Membuat 12 tabel dasar dan indeks (`activity_created`, `sessions_user`, `reports_created`).
2. **v2 (`wajib_ganti_sandi_admin_bawaan`)**: Menambah kolom `users.must_change_password` (`DEFAULT 0`) dan menandai admin database lama yang masih memakai sandi bawaan.
3. **v3 (`catatan_pembayaran_zakat`)**: Menambah tabel `zakat_payments` untuk pencatatan pembayaran zakat eksplisit.
