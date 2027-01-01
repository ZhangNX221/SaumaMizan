import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { DEFAULT_ADMIN_PASSWORD, hashPassword, openDatabase, verifyPassword } from '../src/db.ts';
import { getSchemaVersion, MIGRATIONS, runMigrations } from '../src/migrations.ts';

test('migrasi menerapkan seluruh versi berurutan dan idempoten saat dijalankan ulang', () => {
  const db = new DatabaseSync(':memory:');
  assert.equal(getSchemaVersion(db), 0);

  const pertama = runMigrations(db);
  assert.deepEqual(pertama, MIGRATIONS.map((m) => m.version));
  assert.equal(getSchemaVersion(db), MIGRATIONS.at(-1).version);

  const catatanSebelum = db.prepare('SELECT version, name, applied_at FROM schema_migrations ORDER BY version').all();
  const kedua = runMigrations(db);
  assert.deepEqual(kedua, []);
  const catatanSesudah = db.prepare('SELECT version, name, applied_at FROM schema_migrations ORDER BY version').all();
  assert.deepEqual(catatanSesudah, catatanSebelum);
  db.close();
});

test('database lama (v0.2.2) naik ke skema baru tanpa hilang data dan menandai admin bersandi bawaan', () => {
  const db = new DatabaseSync(':memory:');
  // Simulasikan database v0.2.2: sudah punya tabel skema awal, belum punya schema_migrations dan must_change_password.
  MIGRATIONS[0].up(db);
  db.prepare("INSERT INTO family (id, name, city, province, has_completed_onboarding, version) VALUES (1, 'Keluarga Lama', 'Bandung', 'Jawa Barat', 1, 7)").run();
  db.prepare("INSERT INTO assets (id, pos, name, category, value, is_zakatable) VALUES ('ast-1', 0, 'Tabungan Lama', 'TABUNGAN', 50000000, 1)").run();

  const insertUser = db.prepare(
    "INSERT INTO users (id, username, name, role, password_hash, created_at) VALUES (?, ?, ?, ?, ?, '2026-12-01T00:00:00.000Z')"
  );
  insertUser.run('usr-admin', 'admin', 'Admin Lama', 'ADMIN', hashPassword(DEFAULT_ADMIN_PASSWORD));
  insertUser.run('usr-admin-2', 'bapak', 'Bapak', 'ADMIN', hashPassword('sandi-khusus-aman'));
  insertUser.run('usr-anggota', 'ibu', 'Ibu', 'ANGGOTA', hashPassword(DEFAULT_ADMIN_PASSWORD));

  assert.equal(getSchemaVersion(db), 0);
  const ran = runMigrations(db);
  assert.deepEqual(ran, [1, 2, 3]);
  assert.equal(getSchemaVersion(db), 3);

  // Data lama utuh.
  const family = db.prepare('SELECT name, version FROM family WHERE id = 1').get();
  assert.deepEqual({ ...family }, { name: 'Keluarga Lama', version: 7 });
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM assets').get().n, 1);

  // Hanya admin yang masih memakai sandi bawaan yang ditandai wajib ganti sandi.
  const flags = Object.fromEntries(
    db.prepare('SELECT id, must_change_password FROM users').all().map((r) => [r.id, r.must_change_password])
  );
  assert.deepEqual(flags, {
    'usr-admin': 1,
    'usr-admin-2': 0,
    'usr-anggota': 0,
  });
  db.close();
});

test('migrasi yang gagal di-rollback utuh tanpa mencatat versi', () => {
  const db = new DatabaseSync(':memory:');
  runMigrations(db);
  const versiAwal = getSchemaVersion(db);

  const gagal = [
    ...MIGRATIONS,
    {
      version: versiAwal + 1,
      name: 'migrasi_rusak',
      up(conn) {
        conn.exec('CREATE TABLE tabel_sementara (id INTEGER PRIMARY KEY)');
        throw new Error('simulasi gagal di tengah migrasi');
      },
    },
  ];

  assert.throws(() => runMigrations(db, gagal), /simulasi gagal/);
  assert.equal(getSchemaVersion(db), versiAwal);
  const sisaTabel = db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'tabel_sementara'").get();
  assert.equal(sisaTabel, undefined);
  db.close();
});

test('migrasi menolak daftar versi yang ganda atau tidak menaik', () => {
  const db = new DatabaseSync(':memory:');
  assert.throws(
    () =>
      runMigrations(db, [
        { version: 2, name: 'dua', up() {} },
        { version: 1, name: 'satu', up() {} },
      ]),
    /menaik/
  );
  assert.throws(
    () =>
      runMigrations(db, [
        { version: 1, name: 'satu', up() {} },
        { version: 1, name: 'duplikat', up() {} },
      ]),
    /menaik/
  );
  db.close();
});

test('database baru menandai admin wajib ganti sandi hanya saat memakai sandi bawaan', () => {
  const savedEnv = process.env.SAUMAMIZAN_ADMIN_PASSWORD;
  try {
    delete process.env.SAUMAMIZAN_ADMIN_PASSWORD;
    const dbBawaan = openDatabase(':memory:');
    const adminBawaan = dbBawaan.prepare("SELECT password_hash, must_change_password FROM users WHERE username = 'admin'").get();
    assert.equal(adminBawaan.must_change_password, 1);
    assert.equal(verifyPassword(DEFAULT_ADMIN_PASSWORD, adminBawaan.password_hash), true);
    dbBawaan.close();

    process.env.SAUMAMIZAN_ADMIN_PASSWORD = DEFAULT_ADMIN_PASSWORD;
    const dbEnvBawaan = openDatabase(':memory:');
    const adminEnvBawaan = dbEnvBawaan.prepare("SELECT must_change_password FROM users WHERE username = 'admin'").get();
    assert.equal(adminEnvBawaan.must_change_password, 1);
    dbEnvBawaan.close();

    process.env.SAUMAMIZAN_ADMIN_PASSWORD = 'sandi-keluarga-kuat';
    const dbKustom = openDatabase(':memory:');
    const adminKustom = dbKustom.prepare("SELECT password_hash, must_change_password FROM users WHERE username = 'admin'").get();
    assert.equal(adminKustom.must_change_password, 0);
    assert.equal(verifyPassword('sandi-keluarga-kuat', adminKustom.password_hash), true);
    dbKustom.close();
  } finally {
    if (savedEnv === undefined) delete process.env.SAUMAMIZAN_ADMIN_PASSWORD;
    else process.env.SAUMAMIZAN_ADMIN_PASSWORD = savedEnv;
  }
});
