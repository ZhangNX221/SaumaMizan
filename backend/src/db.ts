import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { runMigrations } from './migrations';
import { DEFAULT_ADMIN_PASSWORD, hashPassword, verifyPassword } from './password';
import { SAMPLE_FAMILY } from './sampleData';

export { DEFAULT_ADMIN_PASSWORD, hashPassword, verifyPassword };

/** Tabel yang ikut dalam cadangan SQL, berurutan supaya pemulihan aman. */
export const DATA_TABLES = [
  'family',
  'users',
  'members',
  'cash_flow',
  'assets',
  'liabilities',
  'goals',
  'zakat_payments',
  'calculations',
  'settings',
  'reports',
  'activity',
] as const;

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

  f.zakatPayments.forEach((z, i) =>
    db.prepare('INSERT INTO zakat_payments (id, pos, type, amount, paid_at, recipient, notes) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(z.id, i, z.type, z.amount, z.paidAt, z.recipient ?? '', z.notes ?? null));

  for (const [key, value] of Object.entries(f.settings)) {
    db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)').run(key, String(value));
  }

  // Password awal boleh diatur lewat SAUMAMIZAN_ADMIN_PASSWORD saat pertama kali database dibuat.
  const envPassword = process.env.SAUMAMIZAN_ADMIN_PASSWORD;
  const usesDefault = !envPassword || envPassword === DEFAULT_ADMIN_PASSWORD;
  const password = envPassword || DEFAULT_ADMIN_PASSWORD;
  if (usesDefault) {
    console.warn(
      '[saumamizan] Akun admin dibuat dengan kata sandi bawaan "mizan2026". Admin akan diminta menggantinya saat pertama kali masuk.'
    );
  }
  db.prepare(
    `INSERT INTO users (id, username, name, email, phone, role, password_hash, must_change_password, notifications, created_at)
     VALUES (?, 'admin', 'Admin Keluarga', '', '', 'ADMIN', ?, ?, ?, ?)`
  ).run(
    'usr-admin',
    hashPassword(password),
    usesDefault ? 1 : 0,
    JSON.stringify({ zakatHaul: true, deficitWarning: true, dailyHadith: true, hajjReminder: true }),
    new Date().toISOString()
  );
}

/** Membuka database SQLite, menerapkan migrasi yang tertunda, lalu menyemai data awal bila kosong. */
export function openDatabase(file: string): DatabaseSync {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL');
  db.exec('PRAGMA foreign_keys = ON');
  runMigrations(db);
  seed(db);
  // Bersihkan sesi kedaluwarsa setiap kali koneksi database dibuka.
  db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(new Date().toISOString());
  return db;
}

function open(): DatabaseSync {
  const file = process.env.SAUMAMIZAN_DB ?? join(process.cwd(), 'data', 'saumamizan.db');
  return openDatabase(file);
}

// next dev memuat ulang modul ini tiap perubahan berkas; tanpa cache global koneksinya menumpuk.
const cache = globalThis as unknown as { __saumamizanDb?: DatabaseSync };

export function getDb(): DatabaseSync {
  cache.__saumamizanDb ??= open();
  return cache.__saumamizanDb;
}

/** Menutup koneksi yang di-cache; dipakai tes untuk memulai database bersih. */
export function closeDb(): void {
  if (!cache.__saumamizanDb) return;
  cache.__saumamizanDb.close();
  delete cache.__saumamizanDb;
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
