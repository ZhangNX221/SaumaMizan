process.env.SAUMAMIZAN_DB = ':memory:';
delete process.env.SAUMAMIZAN_ADMIN_PASSWORD;

import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { closeDb, DEFAULT_ADMIN_PASSWORD, getDb } from '@saumamizan/backend/db';
import { COOKIE_NAME, createSession } from '@saumamizan/backend/sessions';
import { clearRateLimit } from '@saumamizan/backend/rateLimit';
import { __testCookies } from '../../../test/next-headers-mock.mjs';

import * as masukRoute from './masuk/route.ts';
import * as sayaRoute from './saya/route.ts';
import * as sandiRoute from './saya/sandi/route.ts';
import * as keluargaRoute from './keluarga/route.ts';
import * as penggunaRoute from './pengguna/route.ts';
import * as penggunaIdRoute from './pengguna/[id]/route.ts';
import * as aktivitasRoute from './aktivitas/route.ts';
import * as cadanganRoute from './cadangan/route.ts';
import * as laporanRoute from './laporan/route.ts';
import * as laporanIdRoute from './laporan/[id]/route.ts';
import * as healthRoute from './health/route.ts';

const jsonReq = (url, method, body, headers = {}) =>
  new Request(`http://localhost${url}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });

const textReq = (url, method, body) =>
  new Request(`http://localhost${url}`, {
    method,
    headers: { 'Content-Type': 'application/sql', 'Content-Length': String(Buffer.byteLength(body)) },
    body,
  });

const params = (id) => ({ params: Promise.resolve({ id }) });

async function readJson(response) {
  return response.json();
}

async function loginAs(username, password, ip = '10.0.0.1') {
  __testCookies.clear();
  clearRateLimit(`masuk:ip:${ip}`);
  clearRateLimit(`masuk:ip-user:${ip}:${username}`);
  const res = await masukRoute.POST(
    jsonReq('/api/masuk', 'POST', { username, password }, { 'x-forwarded-for': ip })
  );
  return { res, body: await readJson(res) };
}

beforeEach(() => {
  __testCookies.clear();
  closeDb();
  delete process.env.SAUMAMIZAN_ADMIN_PASSWORD;
  clearRateLimit('masuk:ip:10.0.0.1');
  clearRateLimit('masuk:ip-user:10.0.0.1:admin');
  clearRateLimit('masuk:ip-user:10.0.0.1:fatimah');
  clearRateLimit('sandi:usr-admin');
  getDb();
});

test('tamu tanpa sesi ditolak 401 di seluruh route terlindungi dan mendapat user null di /api/saya', async () => {
  const saya = await sayaRoute.GET();
  assert.equal(saya.status, 200);
  assert.deepEqual(await readJson(saya), { user: null });

  const keluar = await masukRoute.DELETE();
  assert.equal(keluar.status, 200);

  const gagalMasuk = await loginAs('admin', 'sandi-salah');
  assert.equal(gagalMasuk.res.status, 401);
  assert.equal(gagalMasuk.body.error.code, 'MASUK_GAGAL');
  assert.equal(__testCookies.get(COOKIE_NAME), undefined);

  const checks = [
    ['PATCH /api/saya', () => sayaRoute.PATCH(jsonReq('/api/saya', 'PATCH', { name: 'Tamu' }))],
    ['POST /api/saya/sandi', () => sandiRoute.POST(jsonReq('/api/saya/sandi', 'POST', { currentPassword: 'x', newPassword: 'sandi-baru' }))],
    ['GET /api/keluarga', () => keluargaRoute.GET()],
    ['PUT /api/keluarga', () => keluargaRoute.PUT(jsonReq('/api/keluarga', 'PUT', { version: 1, doc: {} }))],
    ['GET /api/pengguna', () => penggunaRoute.GET()],
    ['POST /api/pengguna', () => penggunaRoute.POST(jsonReq('/api/pengguna', 'POST', { username: 'baru', name: 'Baru', password: 'sandi-panjang' }))],
    ['PATCH /api/pengguna/[id]', () => penggunaIdRoute.PATCH(jsonReq('/api/pengguna/usr-admin', 'PATCH', { name: 'Ubah' }), params('usr-admin'))],
    ['DELETE /api/pengguna/[id]', () => penggunaIdRoute.DELETE(new Request('http://localhost/api/pengguna/usr-admin', { method: 'DELETE' }), params('usr-admin'))],
    ['GET /api/aktivitas', () => aktivitasRoute.GET(new Request('http://localhost/api/aktivitas'))],
    ['GET /api/cadangan', () => cadanganRoute.GET()],
    ['POST /api/cadangan', () => cadanganRoute.POST(textReq('/api/cadangan', 'POST', '-- SaumaMizan backup v1\n'))],
    ['GET /api/laporan', () => laporanRoute.GET()],
    ['POST /api/laporan', () => laporanRoute.POST()],
    ['GET /api/laporan/[id]', () => laporanIdRoute.GET(new Request('http://localhost/api/laporan/lap-1'), params('lap-1'))],
    ['DELETE /api/laporan/[id]', () => laporanIdRoute.DELETE(new Request('http://localhost/api/laporan/lap-1', { method: 'DELETE' }), params('lap-1'))],
  ];

  for (const [label, call] of checks) {
    const res = await call();
    assert.equal(res.status, 401, `${label} harus menolak tamu dengan 401`);
    const body = await readJson(res);
    assert.equal(body.error.code, 'TIDAK_LOGIN', `${label} kode error`);
  }

  // Token palsu juga tetap ditolak 401.
  __testCookies.set(COOKIE_NAME, 'token-tidak-terdaftar');
  assert.equal((await keluargaRoute.GET()).status, 401);
});

test('admin bersandi bawaan ditolak 403 WAJIB_GANTI_SANDI sampai mengganti kata sandi', async () => {
  const { res, body } = await loginAs('admin', DEFAULT_ADMIN_PASSWORD);
  assert.equal(res.status, 200);
  assert.equal(body.user.mustChangePassword, true);
  const tokenAwal = __testCookies.get(COOKIE_NAME);
  assert.ok(tokenAwal, 'cookie sesi harus terpasang setelah masuk');
  assert.equal(__testCookies.getOptions(COOKIE_NAME)?.httpOnly, true);

  // /api/saya tetap terbuka agar UI tahu status wajib ganti sandi.
  const saya = await readJson(await sayaRoute.GET());
  assert.equal(saya.user.mustChangePassword, true);

  const blocked = [
    ['PATCH /api/saya', () => sayaRoute.PATCH(jsonReq('/api/saya', 'PATCH', { name: 'Ubah' }))],
    ['GET /api/keluarga', () => keluargaRoute.GET()],
    ['PUT /api/keluarga', () => keluargaRoute.PUT(jsonReq('/api/keluarga', 'PUT', { version: 1, doc: {} }))],
    ['GET /api/pengguna', () => penggunaRoute.GET()],
    ['POST /api/pengguna', () => penggunaRoute.POST(jsonReq('/api/pengguna', 'POST', { username: 'baru', name: 'Baru', password: 'sandi-panjang' }))],
    ['PATCH /api/pengguna/[id]', () => penggunaIdRoute.PATCH(jsonReq('/api/pengguna/usr-admin', 'PATCH', { name: 'Ubah' }), params('usr-admin'))],
    ['DELETE /api/pengguna/[id]', () => penggunaIdRoute.DELETE(new Request('http://localhost/api/pengguna/usr-admin', { method: 'DELETE' }), params('usr-admin'))],
    ['GET /api/aktivitas', () => aktivitasRoute.GET(new Request('http://localhost/api/aktivitas'))],
    ['GET /api/cadangan', () => cadanganRoute.GET()],
    ['POST /api/cadangan', () => cadanganRoute.POST(textReq('/api/cadangan', 'POST', '-- SaumaMizan backup v1\n'))],
    ['GET /api/laporan', () => laporanRoute.GET()],
    ['POST /api/laporan', () => laporanRoute.POST()],
    ['GET /api/laporan/[id]', () => laporanIdRoute.GET(new Request('http://localhost/api/laporan/lap-1'), params('lap-1'))],
    ['DELETE /api/laporan/[id]', () => laporanIdRoute.DELETE(new Request('http://localhost/api/laporan/lap-1', { method: 'DELETE' }), params('lap-1'))],
  ];

  for (const [label, call] of blocked) {
    const response = await call();
    assert.equal(response.status, 403, `${label} harus diblokir sebelum ganti sandi bawaan`);
    const payload = await readJson(response);
    assert.equal(payload.error.code, 'WAJIB_GANTI_SANDI', `${label} kode error`);
  }

  // Sandi baru sama dengan sandi bawaan ditolak 422.
  const sama = await sandiRoute.POST(
    jsonReq('/api/saya/sandi', 'POST', { currentPassword: DEFAULT_ADMIN_PASSWORD, newPassword: DEFAULT_ADMIN_PASSWORD })
  );
  assert.equal(sama.status, 422);
  assert.equal((await readJson(sama)).error.code, 'SANDI_SAMA');

  // Sandi lama salah ditolak 403.
  const salah = await sandiRoute.POST(
    jsonReq('/api/saya/sandi', 'POST', { currentPassword: 'bukan-sandi-lama', newPassword: 'sandi-baru-kuat' })
  );
  assert.equal(salah.status, 403);
  assert.equal((await readJson(salah)).error.code, 'SANDI_LAMA_SALAH');

  // Mengganti sandi bawaan membuka seluruh akses dan mencabut token lama.
  const ganti = await sandiRoute.POST(
    jsonReq('/api/saya/sandi', 'POST', { currentPassword: DEFAULT_ADMIN_PASSWORD, newPassword: 'sandi-baru-kuat' })
  );
  assert.equal(ganti.status, 200);
  const tokenBaru = __testCookies.get(COOKIE_NAME);
  assert.ok(tokenBaru && tokenBaru !== tokenAwal, 'sesi harus diperbarui');

  const sayaSesudah = await readJson(await sayaRoute.GET());
  assert.equal(sayaSesudah.user.mustChangePassword, false);
  assert.equal((await keluargaRoute.GET()).status, 200);

  // Token lama tidak lagi berlaku.
  __testCookies.set(COOKIE_NAME, tokenAwal);
  assert.equal((await keluargaRoute.GET()).status, 401);
});

test('admin bersandi bawaan tetap bisa keluar dari aplikasi', async () => {
  await loginAs('admin', DEFAULT_ADMIN_PASSWORD);
  const keluar = await masukRoute.DELETE();
  assert.equal(keluar.status, 200);
  assert.equal(__testCookies.get(COOKIE_NAME), undefined);
  assert.deepEqual(await readJson(await sayaRoute.GET()), { user: null });
});

test('hak akses anggota: boleh membaca data dan ubah profil sendiri, ditolak 403 pada semua aksi tulis keluarga dan admin', async () => {
  // Siapkan admin siap pakai, buat laporan tersimpan, lalu buat akun anggota.
  await loginAs('admin', DEFAULT_ADMIN_PASSWORD);
  await sandiRoute.POST(
    jsonReq('/api/saya/sandi', 'POST', { currentPassword: DEFAULT_ADMIN_PASSWORD, newPassword: 'sandi-admin-baru' })
  );

  const lapRes = await laporanRoute.POST();
  assert.equal(lapRes.status, 201);
  const { report } = await readJson(lapRes);

  const createMember = await penggunaRoute.POST(
    jsonReq('/api/pengguna', 'POST', { username: 'fatimah', name: 'Fatimah', password: 'sandi-fatimah', role: 'ANGGOTA' })
  );
  assert.equal(createMember.status, 201);
  const { user: fatimah } = await readJson(createMember);

  // Masuk sebagai anggota.
  const { res: loginRes, body: loginBody } = await loginAs('fatimah', 'sandi-fatimah');
  assert.equal(loginRes.status, 200);
  assert.equal(loginBody.user.role, 'ANGGOTA');
  assert.equal(loginBody.user.mustChangePassword, false);

  // Akses yang diizinkan untuk anggota.
  assert.equal((await sayaRoute.GET()).status, 200);
  const patchSaya = await sayaRoute.PATCH(jsonReq('/api/saya', 'PATCH', { name: 'Fatimah Zahra' }));
  assert.equal(patchSaya.status, 200);
  assert.equal((await readJson(patchSaya)).user.name, 'Fatimah Zahra');

  const kelRes = await keluargaRoute.GET();
  assert.equal(kelRes.status, 200);
  const familyData = await readJson(kelRes);

  assert.equal((await laporanRoute.GET()).status, 200);
  assert.equal((await laporanIdRoute.GET(new Request(`http://localhost/api/laporan/${report.id}`), params(report.id))).status, 200);

  // Akses yang harus ditolak 403 untuk anggota.
  const forbidden = [
    ['PUT /api/keluarga', () => keluargaRoute.PUT(jsonReq('/api/keluarga', 'PUT', { version: familyData.version, doc: familyData.doc })), 'HANYA_BACA'],
    ['POST /api/laporan', () => laporanRoute.POST(), 'HANYA_BACA'],
    ['DELETE /api/laporan/[id]', () => laporanIdRoute.DELETE(new Request(`http://localhost/api/laporan/${report.id}`, { method: 'DELETE' }), params(report.id)), 'HANYA_BACA'],
    ['GET /api/pengguna', () => penggunaRoute.GET(), 'BUKAN_ADMIN'],
    ['POST /api/pengguna', () => penggunaRoute.POST(jsonReq('/api/pengguna', 'POST', { username: 'ali', name: 'Ali', password: 'sandi-panjang' })), 'BUKAN_ADMIN'],
    ['PATCH /api/pengguna/[id]', () => penggunaIdRoute.PATCH(jsonReq(`/api/pengguna/${fatimah.id}`, 'PATCH', { role: 'ADMIN' }), params(fatimah.id)), 'BUKAN_ADMIN'],
    ['DELETE /api/pengguna/[id]', () => penggunaIdRoute.DELETE(new Request(`http://localhost/api/pengguna/${fatimah.id}`, { method: 'DELETE' }), params(fatimah.id)), 'BUKAN_ADMIN'],
    ['GET /api/aktivitas', () => aktivitasRoute.GET(new Request('http://localhost/api/aktivitas')), 'BUKAN_ADMIN'],
    ['GET /api/cadangan', () => cadanganRoute.GET(), 'BUKAN_ADMIN'],
    ['POST /api/cadangan', () => cadanganRoute.POST(textReq('/api/cadangan', 'POST', '-- SaumaMizan backup v1\n')), 'BUKAN_ADMIN'],
  ];

  for (const [label, call, expectedCode] of forbidden) {
    const response = await call();
    assert.equal(response.status, 403, `${label} harus menolak anggota dengan 403`);
    const payload = await readJson(response);
    assert.equal(payload.error.code, expectedCode, `${label} kode error`);
  }

  // Anggota boleh mengganti kata sandinya sendiri.
  const gantiSandi = await sandiRoute.POST(
    jsonReq('/api/saya/sandi', 'POST', { currentPassword: 'sandi-fatimah', newPassword: 'sandi-fatimah-baru' })
  );
  assert.equal(gantiSandi.status, 200);
});

test('hak akses admin penuh: seluruh endpoint keluarga, pengguna, aktivitas, laporan, dan cadangan dapat dijalankan', async () => {
  process.env.SAUMAMIZAN_ADMIN_PASSWORD = 'sandi-admin-langsung';
  closeDb();
  getDb();

  const { res: loginRes, body: loginBody } = await loginAs('admin', 'sandi-admin-langsung');
  assert.equal(loginRes.status, 200);
  assert.equal(loginBody.user.mustChangePassword, false);

  // Keluarga: baca dan ubah.
  const { doc, version } = await readJson(await keluargaRoute.GET());
  const putRes = await keluargaRoute.PUT(
    jsonReq('/api/keluarga', 'PUT', { version, doc: { ...doc, familyName: 'Keluarga Diubah Admin' } })
  );
  assert.equal(putRes.status, 200);
  assert.equal((await readJson(putRes)).version, version + 1);

  // Pengguna: daftar, tambah, ubah, hapus.
  assert.equal((await penggunaRoute.GET()).status, 200);
  const created = await penggunaRoute.POST(
    jsonReq('/api/pengguna', 'POST', { username: 'umar', name: 'Umar', password: 'sandi-umar-kuat', role: 'ANGGOTA' })
  );
  assert.equal(created.status, 201);
  const { user: umar } = await readJson(created);

  const patched = await penggunaIdRoute.PATCH(
    jsonReq(`/api/pengguna/${umar.id}`, 'PATCH', { isActive: false }),
    params(umar.id)
  );
  assert.equal(patched.status, 200);
  assert.equal((await readJson(patched)).user.isActive, false);

  // Sesi milik akun nonaktif langsung ditolak 401.
  const tokenUmar = createSession(umar.id);
  const tokenAdmin = __testCookies.get(COOKIE_NAME);
  __testCookies.set(COOKIE_NAME, tokenUmar);
  assert.equal((await keluargaRoute.GET()).status, 401);
  __testCookies.set(COOKIE_NAME, tokenAdmin);

  const deleted = await penggunaIdRoute.DELETE(
    new Request(`http://localhost/api/pengguna/${umar.id}`, { method: 'DELETE' }),
    params(umar.id)
  );
  assert.equal(deleted.status, 200);

  // Laporan: simpan, daftar, baca, hapus.
  const createdReport = await laporanRoute.POST();
  assert.equal(createdReport.status, 201);
  const { report } = await readJson(createdReport);
  assert.equal((await laporanRoute.GET()).status, 200);
  assert.equal((await laporanIdRoute.GET(new Request(`http://localhost/api/laporan/${report.id}`), params(report.id))).status, 200);
  assert.equal((await laporanIdRoute.DELETE(new Request(`http://localhost/api/laporan/${report.id}`, { method: 'DELETE' }), params(report.id))).status, 200);

  // Aktivitas.
  const actRes = await aktivitasRoute.GET(new Request('http://localhost/api/aktivitas?limit=10'));
  assert.equal(actRes.status, 200);
  assert.ok((await readJson(actRes)).entries.length > 0);

  // Cadangan SQL: unduh dan pulihkan (pemulihan mencabut semua sesi aktif).
  const sqlRes = await cadanganRoute.GET();
  assert.equal(sqlRes.status, 200);
  const sqlText = await sqlRes.text();
  assert.ok(sqlText.startsWith('-- SaumaMizan backup v1'));

  const restoreRes = await cadanganRoute.POST(textReq('/api/cadangan', 'POST', sqlText));
  assert.equal(restoreRes.status, 200);
  assert.equal((await keluargaRoute.GET()).status, 401, 'sesi lama harus dicabut setelah pulihkan SQL');
});

test('endpoint /api/health terbuka untuk publik dan melaporkan status database serta versi skema', async () => {
  const res = await healthRoute.GET();
  assert.equal(res.status, 200);
  const body = await readJson(res);
  assert.equal(body.status, 'ok');
  assert.equal(body.database, 'ok');
  assert.ok(body.schemaVersion >= 3);
});

test('batas percobaan masuk per IP menahan brute force tanpa mengunci akun dari IP lain', async () => {
  const attackerIp = '203.0.113.9';
  const familyIp = '198.51.100.4';
  clearRateLimit(`masuk:ip:${attackerIp}`);
  clearRateLimit(`masuk:ip-user:${attackerIp}:admin`);
  clearRateLimit(`masuk:ip:${familyIp}`);
  clearRateLimit(`masuk:ip-user:${familyIp}:admin`);

  // 8 percobaan gagal dari IP penyerang masih dibalas 401, percobaan ke-9 diblokir 429.
  for (let i = 0; i < 8; i++) {
    const res = await masukRoute.POST(
      jsonReq('/api/masuk', 'POST', { username: 'admin', password: 'salah-terus' }, { 'x-forwarded-for': attackerIp })
    );
    assert.equal(res.status, 401);
  }
  const blockedSameUser = await masukRoute.POST(
    jsonReq('/api/masuk', 'POST', { username: 'admin', password: 'salah-terus' }, { 'x-forwarded-for': attackerIp })
  );
  assert.equal(blockedSameUser.status, 429);

  // Anggota keluarga dari IP berbeda tetap bisa masuk ke akun admin.
  const allowedFamily = await masukRoute.POST(
    jsonReq('/api/masuk', 'POST', { username: 'admin', password: DEFAULT_ADMIN_PASSWORD }, { 'x-forwarded-for': familyIp })
  );
  assert.equal(allowedFamily.status, 200);

  // Penyerang yang mencoba menyemprot banyak nama pengguna dari satu IP akhirnya diblokir batas per-IP (20).
  const sprayIp = '203.0.113.55';
  clearRateLimit(`masuk:ip:${sprayIp}`);
  for (let i = 0; i < 20; i++) {
    const res = await masukRoute.POST(
      jsonReq('/api/masuk', 'POST', { username: `tebak${i}`, password: 'x' }, { 'x-forwarded-for': sprayIp })
    );
    assert.equal(res.status, 401);
  }
  const blockedIp = await masukRoute.POST(
    jsonReq('/api/masuk', 'POST', { username: 'tebak-terakhir', password: 'x' }, { 'x-forwarded-for': sprayIp })
  );
  assert.equal(blockedIp.status, 429);
});
