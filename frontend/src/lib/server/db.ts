import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { SAMPLE_FAMILY } from '../sampleData';

const SCHEMA = `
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

/** Tabel yang ikut dalam cadangan SQL, berurutan supaya pemulihan aman. */
export const DATA_TABLES = [
  'family',
  'users',
  'members',
  'cash_flow',
  'assets',
  'liabilities',
  'goals',
  'calculations',
  'settings',
  'reports',
  'activity',
] as const;

export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  return `scrypt:${salt.toString('hex')}:${scryptSync(password, salt, 64).toString('hex')}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltHex, keyHex] = stored.split(':');
  if (scheme !== 'scrypt' || !saltHex || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = scryptSync(password, Buffer.from(saltHex, 'hex'), expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function seed(db: DatabaseSync) {
  if (db.prepare('SELECT 1 FROM family WHERE id = 1').get()) return;

  const f = SAMPLE_FAMILY;
  db.prepare('INSERT INTO family (id, name, city, province, has_completed_onboarding, version) VALUES (1, ?, ?, ?, 1, 1)')
    .run(f.familyName, f.city, f.province);

  f.members.forEach((m, i) =>
    db.prepare('INSERT INTO members (id, pos, name, relationship, birth_date, occupation, monthly_income) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(m.id, i, m.name, m.relationship, m.birthDate ?? null, m.occupation ?? null, m.monthlyIncome));

  [...f.incomes, ...f.expenses].forEach((c, i) =>
    db.prepare('INSERT INTO cash_flow (id, pos, kind, title, category, amount, is_recurring) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(c.id, i, c.type, c.title, c.category, c.amount, c.isRecurring ? 1 : 0));

  f.assets.forEach((a, i) =>
    db.prepare('INSERT INTO assets (id, pos, name, category, value, is_zakatable, notes) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(a.id, i, a.name, a.category, a.value, a.isZakatable ? 1 : 0, a.notes ?? null));

  f.liabilities.forEach((l, i) =>
    db.prepare('INSERT INTO liabilities (id, pos, name, type, creditor, remaining_amount, monthly_installment, remaining_months) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
      .run(l.id, i, l.name, l.type, l.creditor, l.remainingAmount, l.monthlyInstallment, l.remainingMonths));

  f.goals.forEach((g, i) =>
    db.prepare('INSERT INTO goals (id, pos, name, type, target_amount, current_amount, target_date, priority, monthly_allocation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(g.id, i, g.name, g.type, g.targetAmount, g.currentAmount, g.targetDate, g.priority, g.monthlyAllocation));

  for (const [key, value] of Object.entries(f.settings)) {
    db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)').run(key, String(value));
  }

  // Password awal boleh diatur lewat SAUMAMIZAN_ADMIN_PASSWORD saat pertama kali database dibuat.
  const password = process.env.SAUMAMIZAN_ADMIN_PASSWORD;
  if (!password) {
    console.warn(
      '[saumamizan] Akun admin dibuat dengan kata sandi bawaan "mizan2026". Ganti lewat Pengaturan > Keamanan sebelum dipakai bersama.'
    );
  }
  db.prepare(
    `INSERT INTO users (id, username, name, email, phone, role, password_hash, notifications, created_at)
     VALUES (?, 'admin', 'Admin Keluarga', '', '', 'ADMIN', ?, ?, ?)`
  ).run(
    'usr-admin',
    hashPassword(password || 'mizan2026'),
    JSON.stringify({ zakatHaul: true, deficitWarning: true, dailyHadith: true, hajjReminder: true }),
    new Date().toISOString()
  );
}

function open(): DatabaseSync {
  const file = process.env.SAUMAMIZAN_DB ?? join(process.cwd(), 'data', 'saumamizan.db');
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL');
  db.exec('PRAGMA foreign_keys = ON');
  db.exec(SCHEMA);
  seed(db);
  return db;
}

// next dev memuat ulang modul ini tiap perubahan berkas; tanpa cache global koneksinya menumpuk.
const cache = globalThis as unknown as { __saumamizanDb?: DatabaseSync };

export function getDb(): DatabaseSync {
  cache.__saumamizanDb ??= open();
  return cache.__saumamizanDb;
}

/** Menjalankan fn dalam satu transaksi; kalau fn melempar, tidak ada yang tersimpan. */
export function transaction<T>(fn: (db: DatabaseSync) => T): T {
  const db = getDb();
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = fn(db);
    db.exec('COMMIT');
    return result;
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
