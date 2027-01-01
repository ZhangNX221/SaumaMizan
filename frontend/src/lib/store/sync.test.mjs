import test, { beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { SAMPLE_FAMILY } from '@saumamizan/backend/sampleData';
import { loadFamily, watchAndSave } from './sync.ts';
import { useFamilyStore } from './useFamilyStore.ts';

const ADMIN = { id: 'usr-admin', name: 'Admin', email: '', phone: '', role: 'ADMIN', notifications: {} };
const tunggu = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const LEWAT_JEDA = 700;

let server;
let berhenti;

beforeEach(async () => {
  server = { doc: SAMPLE_FAMILY, version: 1, puts: [], saatPut: null };
  globalThis.fetch = async (url, options) => {
    if (url === '/api/saya') return Response.json({ user: ADMIN });
    if (options?.method !== 'PUT') return Response.json({ doc: server.doc, version: server.version });

    const body = JSON.parse(options.body);
    server.puts.push(body);
    await server.saatPut?.();
    if (body.version !== server.version) {
      return Response.json({ error: { code: 'DATA_SUDAH_BERUBAH', message: 'basi' } }, { status: 409 });
    }
    server.doc = body.doc;
    return Response.json({ version: ++server.version });
  };
  // Urutannya sama dengan FamilyDataGate: pengamat dipasang selagi data masih dimuat.
  const memuat = loadFamily();
  berhenti = watchAndSave();
  await memuat;
});
afterEach(() => berhenti());

test('memuat data tidak memicu penyimpanan, tapi perubahan setelahnya tersimpan sekali', async () => {
  await tunggu(LEWAT_JEDA);
  assert.equal(server.puts.length, 0);

  useFamilyStore.getState().updateFamilyProfile('Keluarga Budi', 'Bogor', 'Jawa Barat');
  await tunggu(LEWAT_JEDA);
  assert.equal(server.puts.length, 1);
  assert.equal(server.doc.familyName, 'Keluarga Budi');
  assert.equal(useFamilyStore.getState().version, 2);
});

test('konflik versi memuat data terbaru dan tetap menjelaskan bahwa perubahan tidak tersimpan', async () => {
  server.doc = { ...SAMPLE_FAMILY, familyName: 'Dari perangkat lain' };
  server.version = 5;
  // Edit susulan selagi permintaan berjalan tidak boleh memicu simpanan ulang setelah data diganti.
  server.saatPut = async () => {
    useFamilyStore.getState().updateFamilyProfile('Edit susulan', 'X', 'Y');
    await tunggu(LEWAT_JEDA);
    useFamilyStore.getState().updateFamilyProfile('Edit susulan kedua', 'X', 'Y');
  };

  useFamilyStore.getState().updateFamilyProfile('Edit basi', 'X', 'Y');
  await tunggu(LEWAT_JEDA * 3);

  const state = useFamilyStore.getState();
  assert.equal(state.status, 'siap');
  assert.equal(state.familyName, 'Dari perangkat lain');
  assert.equal(state.version, 5);
  assert.match(state.message ?? '', /tidak tersimpan/);
  assert.equal(server.puts.length, 1);

  server.saatPut = null;
  state.updateFamilyProfile('Dicoba lagi', 'X', 'Y');
  await tunggu(LEWAT_JEDA);
  assert.equal(server.doc.familyName, 'Dicoba lagi');
  assert.equal(useFamilyStore.getState().message, null);
});

test('admin yang wajib ganti sandi tidak memuat dokumen keluarga dan tidak memicu simpan otomatis', async () => {
  let keluargaDipanggil = 0;
  globalThis.fetch = async (url) => {
    if (url === '/api/saya') {
      return Response.json({ user: { ...ADMIN, mustChangePassword: true } });
    }
    keluargaDipanggil++;
    return Response.json({ error: { code: 'WAJIB_GANTI_SANDI', message: 'ganti dulu' } }, { status: 403 });
  };

  await loadFamily();
  await tunggu(LEWAT_JEDA);

  const state = useFamilyStore.getState();
  assert.equal(state.status, 'wajib-ganti-sandi');
  assert.equal(state.user?.mustChangePassword, true);
  assert.deepEqual(state.assets, []);
  assert.equal(keluargaDipanggil, 0);
  assert.equal(server.puts.length, 0);
});
