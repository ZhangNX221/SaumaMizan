process.env.SAUMAMIZAN_DB = ':memory:';
process.env.SAUMAMIZAN_ADMIN_PASSWORD = 'kata-sandi-uji';

import test from 'node:test';
import assert from 'node:assert/strict';
import { getDb, hashPassword, verifyPassword } from '../src/db.ts';
import { createSession, maybePruneExpiredSessions, PRUNE_INTERVAL_MS, pruneExpiredSessions } from '../src/sessions.ts';
import { parseFamily, readFamily, writeFamily } from '../src/family.ts';
import { dumpSql, restoreSql } from '../src/backup.ts';
import { createUser, deleteUser, listUsers, updateUser } from '../src/users.ts';
import { readActivity } from '../src/activity.ts';
import { SAMPLE_FAMILY } from '../src/sampleData.ts';

const ADMIN = { id: 'usr-admin', name: 'Admin Keluarga', role: 'ADMIN' };
const valid = () => structuredClone(SAMPLE_FAMILY);
const rejects = (input, hint) =>
  assert.throws(() => parseFamily(input), (error) => error.status === 422, hint);

test('database disemai dengan data contoh dan satu admin', () => {
  const { doc, version } = readFamily();
  assert.equal(doc.familyName, SAMPLE_FAMILY.familyName);
  assert.equal(doc.assets.length, SAMPLE_FAMILY.assets.length);
  assert.equal(version, 1);

  const users = listUsers();
  assert.equal(users.length, 1);
  assert.equal(users[0].role, 'ADMIN');
});

test('kata sandi disimpan sebagai hash scrypt bergaram, bukan teks biasa', () => {
  const stored = hashPassword('rahasia-sekali');
  assert.ok(stored.startsWith('scrypt:'));
  assert.ok(!stored.includes('rahasia-sekali'));
  assert.equal(verifyPassword('rahasia-sekali', stored), true);
  assert.equal(verifyPassword('rahasia-salah', stored), false);
  // Garam acak membuat dua hash dari sandi sama tetap berbeda.
  assert.notEqual(stored, hashPassword('rahasia-sekali'));
});

test('validasi menolak data yang tidak masuk akal sebelum menyentuh database', () => {
  rejects({ ...valid(), familyName: 42 }, 'nama bukan teks');
  rejects({ ...valid(), assets: [{ ...valid().assets[0], value: -1 }] }, 'nilai negatif');
  rejects({ ...valid(), assets: [{ ...valid().assets[0], value: Number.POSITIVE_INFINITY }] }, 'nilai tak hingga');
  rejects({ ...valid(), assets: [{ ...valid().assets[0], category: 'KRIPTO' }] }, 'kategori di luar daftar');
  rejects({ ...valid(), settings: { ...valid().settings, goldPricePerGram: 0 } }, 'harga emas nol');
  rejects({ ...valid(), settings: { ...valid().settings, inflationAssumption: 9 } }, 'inflasi 900%');
  rejects({ ...valid(), members: [valid().members[0], valid().members[0]] }, 'id ganda');
  rejects({ ...valid(), goals: Array.from({ length: 200 }, (_, i) => ({ ...valid().goals[0], id: `g${i}` })) }, 'daftar terlalu panjang');
  rejects({ ...valid(), familyName: 'x'.repeat(500) }, 'teks terlalu panjang');

  assert.doesNotThrow(() => parseFamily(valid()));
});

test('menyimpan dengan versi basi ditolak, jadi perubahan orang lain tidak tertimpa', () => {
  const { version } = readFamily();
  const doc = parseFamily(valid());

  const saved = writeFamily(doc, version, ADMIN);
  assert.equal(saved.version, version + 1);

  assert.throws(
    () => writeFamily(doc, version, ADMIN),
    (error) => error.status === 409
  );
});

test('setiap perubahan tercatat di log aktivitas dengan isi yang bisa dibaca', () => {
  const { doc, version } = readFamily();
  const next = structuredClone(doc);
  next.assets.push({ id: 'ast-baru', name: 'Sukuk Ritel SR021', category: 'SUKUK', value: 25_000_000, isZakatable: true });
  next.assets = next.assets.filter((a) => a.id !== 'ast-7');
  next.settings.goldPricePerGram = 2_000_000;

  writeFamily(parseFamily(next), version, ADMIN);

  const details = readActivity(50).entries.map((entry) => entry.detail);
  assert.ok(details.some((d) => d.includes('Menambah aset: Sukuk Ritel SR021')), details.join(' | '));
  assert.ok(details.some((d) => d.includes('Menghapus aset: Mobil Keluarga (MPV)')), details.join(' | '));
  assert.ok(details.some((d) => d.includes('harga emas')), details.join(' | '));
});

test('cadangan SQL bisa dipulihkan dan mengembalikan isi yang sama', () => {
  const before = readFamily();
  const sql = dumpSql();

  getDb().prepare('DELETE FROM assets').run();
  assert.equal(readFamily().doc.assets.length, 0);

  restoreSql(sql);
  assert.deepEqual(readFamily().doc.assets, before.doc.assets);
});

test('pemulihan menolak berkas yang memuat perintah di luar daftar izin', () => {
  const sql = dumpSql();
  const header = sql.slice(0, sql.indexOf('BEGIN TRANSACTION;'));

  for (const jahat of [
    'DROP TABLE users;',
    'ATTACH DATABASE \'/tmp/bocor.db\' AS bocor;',
    'PRAGMA writable_schema = ON;',
    'UPDATE users SET role = \'ADMIN\';',
    'INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (\'a\', \'usr-admin\', \'x\', \'9999\');',
    'DELETE FROM "schema_migrations";',
    'INSERT INTO "schema_migrations" ("version", "name", "applied_at") VALUES (99, \'palsu\', \'2026\');',
  ]) {
    assert.throws(
      () => restoreSql(`${header}BEGIN TRANSACTION;\n${jahat}\nCOMMIT;\n`),
      (error) => error.status === 422,
      jahat
    );
  }

  assert.ok(!sql.includes('schema_migrations'), 'schema_migrations tidak boleh ikut diekspor');
  assert.throws(() => restoreSql('DROP TABLE users;'), (error) => error.code === 'BUKAN_CADANGAN');
  // Tabel masih utuh setelah semua percobaan di atas.
  assert.equal(listUsers().length >= 1, true);
});

test('cadangan SQL lama tanpa kolom must_change_password tetap bisa dipulihkan', () => {
  const sql = dumpSql();
  const header = sql.slice(0, sql.indexOf('BEGIN TRANSACTION;'));
  const adminHash = hashPassword('sandi-cadangan-lama');
  const legacySql = [
    header + 'BEGIN TRANSACTION;',
    'DELETE FROM "users";',
    `INSERT INTO "users" ("id", "username", "name", "email", "phone", "role", "password_hash", "is_active", "notifications", "created_at", "last_seen_at") VALUES ('usr-admin', 'admin', 'Admin Lama', '', '', 'ADMIN', '${adminHash}', 1, '{}', '2026-12-01T00:00:00.000Z', NULL);`,
    'COMMIT;',
  ].join('\n');

  assert.doesNotThrow(() => restoreSql(legacySql));
  const users = listUsers();
  assert.equal(users.length, 1);
  assert.equal(users[0].mustChangePassword, false);
});

test('cadangan SQL tetap utuh walau data memuat tanda kutip dan baris baru', () => {
  const { doc, version } = readFamily();
  const nakal = structuredClone(doc);
  nakal.familyName = "Keluarga O'Brien; DROP TABLE users; --";
  nakal.assets = [
    { id: 'ast-nakal', name: 'Aset uji', category: 'KAS', value: 1000, isZakatable: true, notes: "baris satu\nbaris dua '; DELETE FROM users; --" },
  ];
  writeFamily(parseFamily(nakal), version, ADMIN);

  const sql = dumpSql();
  getDb().prepare('DELETE FROM assets').run();
  restoreSql(sql);

  const dipulihkan = readFamily().doc;
  assert.equal(dipulihkan.familyName, nakal.familyName);
  assert.equal(dipulihkan.assets[0].notes, nakal.assets[0].notes);
  assert.ok(listUsers().length >= 1, 'tabel users harus selamat');
});

test('admin aktif terakhir tidak bisa menurunkan atau menghapus dirinya sendiri', () => {
  assert.throws(() => updateUser('usr-admin', { role: 'ANGGOTA' }, ADMIN), (error) => error.code === 'ADMIN_TERAKHIR');
  assert.throws(() => updateUser('usr-admin', { isActive: false }, ADMIN), (error) => error.code === 'ADMIN_TERAKHIR');
  assert.throws(() => deleteUser('usr-admin', ADMIN), (error) => error.code === 'HAPUS_DIRI_SENDIRI');

  // Setelah ada admin kedua, penurunan peran diizinkan.
  const kedua = createUser({ username: 'fatimah', name: 'Fatimah', password: 'sandi-panjang', role: 'ADMIN' }, ADMIN);
  assert.doesNotThrow(() => updateUser('usr-admin', { role: 'ANGGOTA' }, ADMIN));
  updateUser('usr-admin', { role: 'ADMIN' }, ADMIN);
  deleteUser(kedua.id, ADMIN);
});

test('pembuatan pengguna menolak nama tidak valid, sandi pendek, dan nama ganda', () => {
  assert.throws(() => createUser({ username: 'A B', name: 'x', password: 'sandi-panjang' }, ADMIN), (e) => e.status === 422);
  assert.throws(() => createUser({ username: 'maryam', name: 'x', password: 'pendek' }, ADMIN), (e) => e.code === 'SANDI_TERLALU_PENDEK');
  assert.throws(() => createUser({ username: 'admin', name: 'x', password: 'sandi-panjang' }, ADMIN), (e) => e.code === 'USERNAME_DIPAKAI');
  assert.throws(() => createUser({ username: 'ADMIN', name: 'x', password: 'sandi-panjang' }, ADMIN), (e) => e.code === 'USERNAME_DIPAKAI');
});

test('reset sandi dan penonaktifan mencabut sesi yang sedang berjalan', () => {
  const db = getDb();
  const user = createUser({ username: 'ibrahim', name: 'Ibrahim', password: 'sandi-panjang' }, ADMIN);
  const insertSession = (token) =>
    db.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
      .run(token, user.id, 'now', '9999-01-01');
  const sessionCount = () =>
    db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get(user.id).n;

  insertSession('token-1');
  assert.equal(sessionCount(), 1);
  updateUser(user.id, { password: 'sandi-baru-panjang' }, ADMIN);
  assert.equal(sessionCount(), 0, 'reset sandi harus mencabut sesi');

  insertSession('token-2');
  updateUser(user.id, { isActive: false }, ADMIN);
  assert.equal(sessionCount(), 0, 'penonaktifan harus mencabut sesi');

  deleteUser(user.id, ADMIN);
});

test('sesi kedaluwarsa dibersihkan secara berkala tanpa menghapus sesi yang masih aktif', () => {
  const db = getDb();
  const aktifToken = createSession('usr-admin');
  assert.ok(aktifToken);

  const lama = new Date(Date.now() - 60_000).toISOString();
  db.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run('kedaluwarsa-1', 'usr-admin', lama, lama);
  db.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run('kedaluwarsa-2', 'usr-admin', lama, lama);

  const dihapus = pruneExpiredSessions();
  assert.equal(dihapus, 2);

  // Dalam jendela interval, pembersihan berkala tidak berulang terus-menerus.
  db.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run('kedaluwarsa-3', 'usr-admin', lama, lama);
  assert.equal(maybePruneExpiredSessions(Date.now()), 0);
  assert.equal(maybePruneExpiredSessions(Date.now() + PRUNE_INTERVAL_MS + 1000), 1);

  const sisaAktif = db.prepare('SELECT COUNT(*) AS n FROM sessions WHERE user_id = ?').get('usr-admin').n;
  assert.ok(sisaAktif >= 1, 'sesi aktif harus tetap bertahan');
});

test('catatan pembayaran zakat tersimpan, tervalidasi, dan tercatat di log aktivitas', () => {
  const { doc, version } = readFamily();
  const next = structuredClone(doc);
  next.zakatPayments.push({
    id: 'zkt-uji',
    type: 'PROFESI',
    amount: 500_000,
    paidAt: '2026-12-28',
    recipient: 'Dompet Dhuafa',
  });

  writeFamily(parseFamily(next), version, ADMIN);
  const reloaded = readFamily().doc;
  assert.ok(reloaded.zakatPayments.some((z) => z.id === 'zkt-uji' && z.recipient === 'Dompet Dhuafa'));

  const details = readActivity(20).entries.map((e) => e.detail);
  assert.ok(details.some((d) => d.includes('Menambah pembayaran zakat: Zakat PROFESI (2026-12-28)')));

  // Jenis zakat tidak valid ditolak 422.
  rejects({ ...valid(), zakatPayments: [{ id: 'z-1', type: 'ASAL', amount: 100, paidAt: '2026-12-01' }] }, 'jenis zakat tidak dikenal');
});
