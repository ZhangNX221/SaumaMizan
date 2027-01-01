import type { DatabaseSync } from 'node:sqlite';
import { DEFAULT_ADMIN_PASSWORD, verifyPassword } from './password';

export interface Migration {
  readonly version: number;
  readonly name: string;
  readonly up: (db: DatabaseSync) => void;
}

const INITIAL_SCHEMA = `
CREATE TABLE IF NOT EXISTS family (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  province TEXT NOT NULL,
  has_completed_onboarding INTEGER NOT NULL DEFAULT 0,
  version INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'ANGGOTA' CHECK (role IN ('ADMIN', 'ANGGOTA')),
  password_hash TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  notifications TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  last_seen_at TEXT
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY, pos INTEGER NOT NULL, name TEXT NOT NULL,
  relationship TEXT NOT NULL, birth_date TEXT, occupation TEXT,
  monthly_income REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS cash_flow (
  id TEXT PRIMARY KEY, pos INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('INCOME', 'EXPENSE')),
  title TEXT NOT NULL, category TEXT NOT NULL,
  amount REAL NOT NULL DEFAULT 0, is_recurring INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS assets (
  id TEXT PRIMARY KEY, pos INTEGER NOT NULL, name TEXT NOT NULL, category TEXT NOT NULL,
  value REAL NOT NULL DEFAULT 0, is_zakatable INTEGER NOT NULL DEFAULT 0, notes TEXT
);
CREATE TABLE IF NOT EXISTS liabilities (
  id TEXT PRIMARY KEY, pos INTEGER NOT NULL, name TEXT NOT NULL, type TEXT NOT NULL,
  creditor TEXT NOT NULL DEFAULT '', remaining_amount REAL NOT NULL DEFAULT 0,
  monthly_installment REAL NOT NULL DEFAULT 0, remaining_months INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS goals (
  id TEXT PRIMARY KEY, pos INTEGER NOT NULL, name TEXT NOT NULL, type TEXT NOT NULL,
  target_amount REAL NOT NULL DEFAULT 0, current_amount REAL NOT NULL DEFAULT 0,
  target_date TEXT NOT NULL DEFAULT '', priority TEXT NOT NULL DEFAULT 'MEDIUM',
  monthly_allocation REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS calculations (
  id TEXT PRIMARY KEY, pos INTEGER NOT NULL, calculator_type TEXT NOT NULL,
  title TEXT NOT NULL, summary TEXT NOT NULL,
  input_data TEXT NOT NULL, result_data TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, period TEXT NOT NULL,
  payload TEXT NOT NULL, created_by TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS activity (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT, user_name TEXT NOT NULL,
  action TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS activity_created ON activity(created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS reports_created ON reports(created_at DESC);
`;

export const MIGRATIONS: readonly Migration[] = [
  {
    version: 1,
    name: 'skema_awal',
    up(db) {
      db.exec(INITIAL_SCHEMA);
    },
  },
  {
    version: 2,
    name: 'wajib_ganti_sandi_admin_bawaan',
    up(db) {
      const columns = db.prepare('PRAGMA table_info(users)').all() as Array<{ name: string }>;
      if (!columns.some((c) => c.name === 'must_change_password')) {
        db.exec('ALTER TABLE users ADD COLUMN must_change_password INTEGER NOT NULL DEFAULT 0');
      }
      // Database lama (v0.2.2) yang adminnya masih memakai sandi bawaan ikut diwajibkan ganti sandi.
      const admins = db
        .prepare("SELECT id, password_hash FROM users WHERE role = 'ADMIN'")
        .all() as Array<{ id: string; password_hash: string }>;
      const mark = db.prepare('UPDATE users SET must_change_password = 1 WHERE id = ?');
      for (const admin of admins) {
        if (verifyPassword(DEFAULT_ADMIN_PASSWORD, admin.password_hash)) {
          mark.run(admin.id);
        }
      }
    },
  },
  {
    version: 3,
    name: 'catatan_pembayaran_zakat',
    up(db) {
      db.exec(`
        CREATE TABLE IF NOT EXISTS zakat_payments (
          id TEXT PRIMARY KEY,
          pos INTEGER NOT NULL,
          type TEXT NOT NULL CHECK (type IN ('MAL', 'PROFESI', 'FITRAH')),
          amount REAL NOT NULL DEFAULT 0,
          paid_at TEXT NOT NULL,
          recipient TEXT NOT NULL DEFAULT '',
          notes TEXT
        );
      `);
    },
  },
];

const MIGRATIONS_TABLE = `
CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  applied_at TEXT NOT NULL
);
`;

/** Mengembalikan versi migrasi tertinggi yang sudah diterapkan, atau 0 bila belum ada. */
export function getSchemaVersion(db: DatabaseSync): number {
  const exists = db
    .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'schema_migrations'")
    .get();
  if (!exists) return 0;
  const row = db.prepare('SELECT COALESCE(MAX(version), 0) AS version FROM schema_migrations').get() as {
    version: number;
  };
  return row.version;
}

/**
 * Menerapkan migrasi yang belum tercatat secara berurutan. Setiap migrasi berjalan
 * dalam satu transaksi agar kegagalan di tengah jalan tidak menyisakan skema separuh.
 */
export function runMigrations(db: DatabaseSync, migrations: readonly Migration[] = MIGRATIONS): number[] {
  let previousVersion = 0;
  for (const migration of migrations) {
    if (!Number.isInteger(migration.version) || migration.version <= previousVersion) {
      throw new Error(`Versi migrasi harus bilangan bulat menaik: ${migration.version} (${migration.name}).`);
    }
    previousVersion = migration.version;
  }

  db.exec(MIGRATIONS_TABLE);
  const applied = new Set(
    (db.prepare('SELECT version FROM schema_migrations').all() as Array<{ version: number }>).map((r) => r.version)
  );

  const ran: number[] = [];
  for (const migration of migrations) {
    if (applied.has(migration.version)) continue;

    db.exec('BEGIN IMMEDIATE');
    try {
      migration.up(db);
      db.prepare('INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)').run(
        migration.version,
        migration.name,
        new Date().toISOString()
      );
      db.exec('COMMIT');
      ran.push(migration.version);
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }

  return ran;
}
