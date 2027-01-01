import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFaraid } from './engines/faraidEngine.ts';
import { calculateHealthScore } from './engines/healthEngine.ts';
import { calculateMurabahah } from './engines/murabahahEngine.ts';
import { deriveHealthInput } from './engines/healthInput.ts';
import { deriveDashboardAlerts } from './utils/alerts.ts';
import { deriveEducationDefaults, deriveHajjDefaults, derivePensionDefaults, deriveZakatDefaults } from './utils/calculatorDefaults.ts';
import { localDateStamp } from './utils/formatters.ts';
import { SAMPLE_FAMILY, EMPTY_FAMILY } from '@saumamizan/backend/sampleData';
import { useFamilyStore, toDocument } from './store/useFamilyStore.ts';

const NO_HEIRS = {
  totalEstateValue: 2_700_000,
  funeralCost: 0,
  debts: 0,
  wills: 0,
  deceasedGender: 'MALE',
  hasSpouse: false,
  sonsCount: 0,
  daughtersCount: 0,
  fatherAlive: false,
  motherAlive: false,
};
const shares = (heirs) => {
  const result = calculateFaraid({ ...NO_HEIRS, ...heirs });
  return { ...Object.fromEntries(result.heirs.map((h) => [h.relationship, h.totalAmount])), sisa: result.undistributedAmount };
};

test("faraid 'aul: istri, ayah, ibu, 2 anak perempuan dibagi per 27 (Minbariyah)", () => {
  assert.deepEqual(
    shares({ hasSpouse: true, fatherAlive: true, motherAlive: true, daughtersCount: 2 }),
    { Istri: 300_000, 'Ibu Kandung': 400_000, 'Ayah Kandung': 400_000, 'Anak Perempuan': 1_600_000, sisa: 0 }
  );
});

test('faraid Gharrawain: ibu mendapat 1/3 dari sisa, bukan 1/3 harta', () => {
  assert.deepEqual(
    shares({ deceasedGender: 'FEMALE', hasSpouse: true, fatherAlive: true, motherAlive: true }),
    { Suami: 1_350_000, 'Ibu Kandung': 450_000, 'Ayah Kandung (Ashabah)': 900_000, sisa: 0 }
  );
});

test('faraid: setiap kombinasi ahli waris membagi tepat 100% harta', () => {
  const flags = [false, true];
  for (const deceasedGender of ['MALE', 'FEMALE'])
    for (const hasSpouse of flags)
      for (const fatherAlive of flags)
        for (const motherAlive of flags)
          for (let sonsCount = 0; sonsCount <= 3; sonsCount++)
            for (let daughtersCount = 0; daughtersCount <= 3; daughtersCount++) {
              const input = { deceasedGender, hasSpouse, fatherAlive, motherAlive, sonsCount, daughtersCount };
              const total = Object.values(shares(input)).reduce((a, b) => a + b, 0);
              assert.ok(Math.abs(total - NO_HEIRS.totalEstateValue) <= 3, `${JSON.stringify(input)} membagi ${total}`);
            }
});

test('murabahah: tahun terakhir lunas tepat sebesar harga jual', () => {
  const result = calculateMurabahah({ propertyPrice: 100_000_000, downPaymentPercent: 20, marginRatePerYear: 9.5, tenorYears: 2 });
  assert.deepEqual(result.amortizationPreview.at(-1), {
    year: 2,
    remainingPrincipal: 0,
    cumulativePayment: result.totalSellingPrice,
  });
});

test('skor kesehatan: cicilan 32% diperingatkan, dan pemasukan 0 tidak menghasilkan angka ngawur', () => {
  const base = deriveHealthInput(SAMPLE_FAMILY);
  const input = { ...base, monthlyIncome: 10_000_000, totalMonthlyDebtPayment: 3_200_000 };
  assert.ok(calculateHealthScore(input).recommendations.some((r) => r.area === 'Rasio Beban Cicilan' && r.level === 'CRITICAL'));

  const noIncome = calculateHealthScore({ ...input, monthlyIncome: 0, monthlyExpense: 0 });
  assert.ok(noIncome.recommendations.every((r) => !/\d{4,}\.\d/.test(r.advice)));
});

test('skor kesehatan membaca cicilan dari data keluarga dan tidak menghitung rumah sebagai investasi', () => {
  const input = deriveHealthInput(SAMPLE_FAMILY);
  assert.equal(input.totalMonthlyDebtPayment, 4_500_000);
  assert.equal(input.totalInvestments, 87_000_000 + 120_000_000 + 55_000_000);
});

test('alokasi tabungan yang ditutup defisit tidak dihitung sebagai tabungan', () => {
  const defisit = { ...SAMPLE_FAMILY, incomes: [{ ...SAMPLE_FAMILY.incomes[0], amount: 9_000_000 }] };
  assert.equal(deriveHealthInput(defisit).monthlySavingsAndInvestments, 0);
});

test('skor zakat memakai catatan pembayaran zakat eksplisit, bukan sekadar pos pengeluaran ZAKAT_INFAQ', () => {
  const refDate = new Date('2026-12-30T00:00:00Z');
  const tanpaCatatan = { ...SAMPLE_FAMILY, zakatPayments: [] };
  assert.equal(deriveHealthInput(tanpaCatatan, refDate).hasPaidZakat, false);
  assert.equal(calculateHealthScore(deriveHealthInput(tanpaCatatan, refDate)).zakatScore, 0);

  const hanyaFitrah = {
    ...SAMPLE_FAMILY,
    zakatPayments: [{ id: 'z1', type: 'FITRAH', amount: 180_000, paidAt: '2026-04-01' }],
  };
  assert.equal(deriveHealthInput(hanyaFitrah, refDate).hasPaidZakat, false);

  const sudahLewatHaul = {
    ...SAMPLE_FAMILY,
    zakatPayments: [{ id: 'z2', type: 'MAL', amount: 9_000_000, paidAt: '2025-01-01' }],
  };
  assert.equal(deriveHealthInput(sudahLewatHaul, refDate).hasPaidZakat, false);

  const sudahBayar = {
    ...SAMPLE_FAMILY,
    zakatPayments: [{ id: 'z3', type: 'MAL', amount: 9_300_000, paidAt: '2026-06-15' }],
  };
  assert.equal(deriveHealthInput(sudahBayar, refDate).hasPaidZakat, true);
  assert.equal(calculateHealthScore(deriveHealthInput(sudahBayar, refDate)).zakatScore, 100);
});

test('pengingat beranda menampilkan defisit, haul zakat, dan tabungan haji sesuai preferensi akun', () => {
  const refDate = new Date('2026-12-30T00:00:00Z');
  const doc = {
    ...SAMPLE_FAMILY,
    incomes: [{ ...SAMPLE_FAMILY.incomes[0], amount: 5_000_000 }],
    zakatPayments: [],
  };

  const semuaAktif = deriveDashboardAlerts(
    doc,
    { zakatHaul: true, deficitWarning: true, dailyHadith: true, hajjReminder: true },
    refDate
  );
  assert.deepEqual(
    semuaAktif.map((a) => a.id),
    ['deficit', 'zakat-haul', 'hajj-reminder']
  );

  const semuaMati = deriveDashboardAlerts(
    doc,
    { zakatHaul: false, deficitWarning: false, dailyHadith: true, hajjReminder: false },
    refDate
  );
  assert.deepEqual(semuaMati, []);
});

test('localDateStamp menggunakan tanggal lokal YYYY-MM-DD', () => {
  const d = new Date(2026, 0, 5, 1, 30, 0); // 5 Jan 2026 01:30 waktu lokal
  assert.equal(localDateStamp(d), '2026-01-05');
});

test('nilai awal kalkulator zakat, pensiun, pendidikan, dan haji diambil dari data keluarga dan menandai contoh bila kosong', () => {
  const refDate = new Date('2026-12-30T00:00:00Z');

  const zFamily = deriveZakatDefaults(SAMPLE_FAMILY);
  assert.equal(zFamily.fromFamily, true);
  assert.equal(zFamily.cashAndSavings, 45_000_000);
  assert.equal(zFamily.deposits, 65_000_000);
  assert.equal(zFamily.fitrahPersons, 4);
  assert.equal(deriveZakatDefaults(EMPTY_FAMILY).fromFamily, false);

  const pFamily = derivePensionDefaults(SAMPLE_FAMILY, refDate);
  assert.equal(pFamily.fromFamily, true);
  assert.equal(pFamily.currentAge, 30);
  assert.equal(pFamily.currentSavings, 175_000_000);
  assert.equal(derivePensionDefaults(EMPTY_FAMILY, refDate).fromFamily, false);

  const eFamily = deriveEducationDefaults(SAMPLE_FAMILY, refDate);
  assert.equal(eFamily.fromFamily, true);
  assert.equal(eFamily.plans.length, 2);
  assert.equal(eFamily.plans[0].childName, 'Ibrahim (Anak Pertama)');
  assert.equal(deriveEducationDefaults(EMPTY_FAMILY, refDate).fromFamily, false);

  const hFamily = deriveHajjDefaults(SAMPLE_FAMILY, refDate);
  assert.equal(hFamily.fromFamily, true);
  assert.equal(hFamily.type, 'HAJJ_PLUS');
  assert.equal(hFamily.currentSavings, 120_000_000);
  assert.equal(hFamily.pilgrimCount, 2);
  assert.equal(deriveHajjDefaults(EMPTY_FAMILY, refDate).fromFamily, false);
});

const ADMIN = { id: 'usr-admin', username: 'admin', name: 'Admin Keluarga', role: 'ADMIN' };
const ANGGOTA = { id: 'usr-anggota', username: 'fatimah', name: 'Fatimah', role: 'ANGGOTA' };

test('impor cadangan menolak berkas rusak tanpa mengubah store, dan menerima hasil ekspor sendiri', () => {
  useFamilyStore.setState({ ...SAMPLE_FAMILY, user: ADMIN, status: 'siap' });
  const { importAllData } = useFamilyStore.getState();
  const backup = JSON.stringify(toDocument(useFamilyStore.getState()));
  const before = JSON.stringify(toDocument(useFamilyStore.getState()));

  for (const broken of [
    'bukan json',
    '{}',
    '[]',
    'null',
    JSON.stringify({ ...JSON.parse(backup), members: null }),
    JSON.stringify({ ...JSON.parse(backup), members: [{ id: 'x' }] }),
    JSON.stringify({ ...JSON.parse(backup), incomes: [{ id: 'x', title: 'Gaji', category: 'GAJI', amount: '5' }] }),
    JSON.stringify({ ...JSON.parse(backup), settings: { goldPricePerGram: 0, inflationAssumption: 0 } }),
  ]) {
    assert.equal(importAllData(broken), false, broken.slice(0, 60));
  }
  assert.equal(JSON.stringify(toDocument(useFamilyStore.getState())), before);

  const renamed = JSON.stringify({ ...JSON.parse(backup), familyName: 'Keluarga Budi', getNetWorth: 5 });
  assert.equal(importAllData(renamed), true);
  assert.equal(useFamilyStore.getState().familyName, 'Keluarga Budi');
  assert.equal(typeof useFamilyStore.getState().getNetWorth, 'function');
});

test('akun anggota tidak bisa mengubah dokumen keluarga, dan diberi tahu alasannya', () => {
  useFamilyStore.setState({ ...SAMPLE_FAMILY, user: ANGGOTA, status: 'siap', message: null });
  const store = useFamilyStore.getState();
  const sebelum = JSON.stringify(toDocument(useFamilyStore.getState()));

  store.addAsset({ name: 'Aset selundupan', category: 'KAS', value: 1_000_000, isZakatable: true });
  store.removeAsset(SAMPLE_FAMILY.assets[0].id);
  store.updateSettings({ goldPricePerGram: 1 });
  // Riwayat kalkulator ikut dijaga: sembilan halaman kalkulator menulis lewat jalur ini.
  store.saveCalculation({ calculatorType: 'ZAKAT', title: 'Uji', summary: 'Uji', inputData: {}, resultData: {} });
  assert.equal(store.importAllData(JSON.stringify(toDocument(useFamilyStore.getState()))), false);

  assert.equal(JSON.stringify(toDocument(useFamilyStore.getState())), sebelum, 'dokumen harus utuh');
  assert.match(useFamilyStore.getState().message ?? '', /hanya bisa melihat/);

  // Admin tetap bisa, jadi penjaganya bukan sekadar mematikan semua aksi.
  useFamilyStore.setState({ user: ADMIN });
  useFamilyStore.getState().addAsset({ name: 'Aset admin', category: 'KAS', value: 1_000_000, isZakatable: true });
  assert.equal(useFamilyStore.getState().assets.length, SAMPLE_FAMILY.assets.length + 1);

  // Aksi ubah (member, arus kas, aset, liabilitas, target, pembayaran zakat) bekerja untuk admin.
  const s = useFamilyStore.getState();
  s.updateMember(SAMPLE_FAMILY.members[0].id, { ...SAMPLE_FAMILY.members[0], name: 'Ahmad Diubah' });
  s.updateIncome(SAMPLE_FAMILY.incomes[0].id, { title: 'Gaji Baru', category: 'GAJI', amount: 20_000_000, isRecurring: true });
  s.updateExpense(SAMPLE_FAMILY.expenses[0].id, { title: 'Makan Baru', category: 'MAKANAN', amount: 4_000_000, isRecurring: true });
  s.updateAsset(SAMPLE_FAMILY.assets[0].id, { name: 'Tabungan Baru', category: 'TABUNGAN', value: 50_000_000, isZakatable: true });
  s.updateLiability(SAMPLE_FAMILY.liabilities[0].id, { ...SAMPLE_FAMILY.liabilities[0], remainingAmount: 350_000_000 });
  s.updateGoal(SAMPLE_FAMILY.goals[0].id, { ...SAMPLE_FAMILY.goals[0], currentAmount: 150_000_000 });
  s.addZakatPayment({ type: 'MAL', amount: 5_000_000, paidAt: '2026-12-20', recipient: 'LAZ' });

  const after = useFamilyStore.getState();
  assert.equal(after.members[0].name, 'Ahmad Diubah');
  assert.equal(after.incomes[0].title, 'Gaji Baru');
  assert.equal(after.expenses[0].amount, 4_000_000);
  assert.equal(after.assets[0].value, 50_000_000);
  assert.equal(after.liabilities[0].remainingAmount, 350_000_000);
  assert.equal(after.goals[0].currentAmount, 150_000_000);
  assert.equal(after.zakatPayments.length, SAMPLE_FAMILY.zakatPayments.length + 1);
});

test('keluar akun mengosongkan data keluarga dari memori browser', () => {
  useFamilyStore.setState({ ...SAMPLE_FAMILY, status: 'siap' });
  useFamilyStore.getState().signOut();

  const state = useFamilyStore.getState();
  assert.equal(state.status, 'belum-masuk');
  assert.equal(state.user, null);
  assert.deepEqual(state.assets, []);
  assert.equal(state.familyName, EMPTY_FAMILY.familyName);
  assert.equal(state.account.name, '');
});
