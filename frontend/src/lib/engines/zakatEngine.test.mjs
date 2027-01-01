import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateZakatFitrah, calculateZakatMal, calculateZakatProfesi } from './zakatEngine.ts';

const MAL_KOSONG = {
  goldGrams: 0,
  cashAndSavings: 0,
  deposits: 0,
  stocksAndMutualFunds: 0,
  receivables: 0,
  otherAssets: 0,
  dueDebts: 0,
  basicNeedsDeduction: 0,
  goldPricePerGram: 1_500_000,
};

test('zakat mal: menjumlahkan seluruh aset zakat, mengurangi potongan, dan menghitung 2,5%', () => {
  const result = calculateZakatMal({
    goldGrams: 20, // 30.000.000
    cashAndSavings: 50_000_000,
    deposits: 40_000_000,
    stocksAndMutualFunds: 30_000_000,
    receivables: 10_000_000,
    otherAssets: 5_000_000,
    dueDebts: 12_000_000,
    basicNeedsDeduction: 3_000_000,
    goldPricePerGram: 1_500_000,
  });

  assert.equal(result.nisabAmount, 127_500_000);
  assert.equal(result.grossZakatableAssets, 165_000_000);
  assert.equal(result.totalDeductions, 15_000_000);
  assert.equal(result.netZakatableAssets, 150_000_000);
  assert.equal(result.isAboveNisab, true);
  assert.equal(result.zakatPercentage, 0.025);
  assert.equal(result.zakatAmount, 3_750_000);
  assert.deepEqual(result.assetBreakdown, {
    goldValue: 30_000_000,
    cashAndSavings: 50_000_000,
    deposits: 40_000_000,
    investments: 30_000_000,
    receivables: 10_000_000,
    other: 5_000_000,
  });
});

test('zakat mal: tepat di batas nisab 85 gram emas wajib zakat, kurang Rp 1 tidak wajib', () => {
  const nisab = 85 * MAL_KOSONG.goldPricePerGram; // 127.500.000

  const diBawah = calculateZakatMal({ ...MAL_KOSONG, cashAndSavings: nisab - 1 });
  assert.equal(diBawah.isAboveNisab, false);
  assert.equal(diBawah.zakatAmount, 0);

  const tepat = calculateZakatMal({ ...MAL_KOSONG, cashAndSavings: nisab });
  assert.equal(tepat.isAboveNisab, true);
  assert.equal(tepat.zakatAmount, Math.round(nisab * 0.025));

  const tepatEmas = calculateZakatMal({ ...MAL_KOSONG, goldGrams: 85 });
  assert.equal(tepatEmas.netZakatableAssets, nisab);
  assert.equal(tepatEmas.isAboveNisab, true);
  assert.equal(tepatEmas.zakatAmount, 3_187_500);
});

test('zakat mal: utang yang menurunkan harta di bawah nisab membebaskan zakat dan nilai negatif ditahan di 0', () => {
  const turunNisab = calculateZakatMal({
    ...MAL_KOSONG,
    cashAndSavings: 140_000_000,
    dueDebts: 20_000_000,
  });
  assert.equal(turunNisab.netZakatableAssets, 120_000_000);
  assert.equal(turunNisab.isAboveNisab, false);
  assert.equal(turunNisab.zakatAmount, 0);

  const utangLebihBesar = calculateZakatMal({
    ...MAL_KOSONG,
    cashAndSavings: 10_000_000,
    dueDebts: 25_000_000,
  });
  assert.equal(utangLebihBesar.netZakatableAssets, 0);
  assert.equal(utangLebihBesar.zakatAmount, 0);

  const negatif = calculateZakatMal({
    ...MAL_KOSONG,
    goldGrams: -10,
    cashAndSavings: -5_000_000,
    dueDebts: -1_000_000,
  });
  assert.equal(negatif.grossZakatableAssets, 0);
  assert.equal(negatif.totalDeductions, 0);
  assert.equal(negatif.netZakatableAssets, 0);
  assert.equal(negatif.isAboveNisab, false);
});

test('zakat profesi: membedakan perhitungan GROSS dan NETT terhadap nisab bulanan', () => {
  const base = {
    monthlyIncome: 10_000_000,
    otherMonthlyIncome: 3_000_000,
    monthlyBasicNeeds: 5_000_000,
    goldPricePerGram: 1_450_000,
  };
  const expectedMonthlyNisab = Math.round((85 * 1_450_000) / 12); // 10.270.833

  const gross = calculateZakatProfesi({ ...base, approach: 'GROSS' });
  assert.equal(gross.monthlyGross, 13_000_000);
  assert.equal(gross.monthlyNett, 8_000_000);
  assert.equal(gross.monthlyNisab, expectedMonthlyNisab);
  assert.equal(gross.isAboveNisab, true);
  assert.equal(gross.zakatAmount, 325_000);
  assert.equal(gross.annualizedZakat, 3_900_000);

  // Penghasilan bersih Rp 8 jt berada di bawah nisab bulanan, jadi tidak wajib zakat di skema NETT.
  const nettDiBawah = calculateZakatProfesi({ ...base, approach: 'NETT' });
  assert.equal(nettDiBawah.isAboveNisab, false);
  assert.equal(nettDiBawah.zakatAmount, 0);
  assert.equal(nettDiBawah.annualizedZakat, 0);

  const nettDiAtas = calculateZakatProfesi({
    ...base,
    monthlyIncome: 17_000_000,
    otherMonthlyIncome: 3_000_000,
    monthlyBasicNeeds: 8_000_000,
    approach: 'NETT',
  });
  assert.equal(nettDiAtas.monthlyNett, 12_000_000);
  assert.equal(nettDiAtas.isAboveNisab, true);
  assert.equal(nettDiAtas.zakatAmount, 300_000);
  assert.equal(nettDiAtas.annualizedZakat, 3_600_000);
});

test('zakat profesi: tepat di batas nisab bulanan dan penjagaan angka negatif', () => {
  const goldPricePerGram = 1_440_000;
  const monthlyNisab = Math.round((85 * goldPricePerGram) / 12); // 10.200.000

  const kurangSatu = calculateZakatProfesi({
    monthlyIncome: monthlyNisab - 1,
    otherMonthlyIncome: 0,
    monthlyBasicNeeds: 0,
    goldPricePerGram,
    approach: 'GROSS',
  });
  assert.equal(kurangSatu.isAboveNisab, false);
  assert.equal(kurangSatu.zakatAmount, 0);

  const tepat = calculateZakatProfesi({
    monthlyIncome: monthlyNisab,
    otherMonthlyIncome: 0,
    monthlyBasicNeeds: 0,
    goldPricePerGram,
    approach: 'GROSS',
  });
  assert.equal(tepat.isAboveNisab, true);
  assert.equal(tepat.zakatAmount, Math.round(monthlyNisab * 0.025));

  const kebutuhanBerlebih = calculateZakatProfesi({
    monthlyIncome: -1_000_000,
    otherMonthlyIncome: 2_000_000,
    monthlyBasicNeeds: 5_000_000,
    goldPricePerGram,
    approach: 'NETT',
  });
  assert.equal(kebutuhanBerlebih.monthlyGross, 2_000_000);
  assert.equal(kebutuhanBerlebih.monthlyNett, 0);
  assert.equal(kebutuhanBerlebih.zakatAmount, 0);
});

test('zakat fitrah: menghitung takaran bawaan 2,5 kg, takaran kustom, dan batas minimum', () => {
  const standar = calculateZakatFitrah({ familyMemberCount: 4, pricePerKgRice: 18_000 });
  assert.deepEqual(standar, {
    totalPersons: 4,
    totalKgRice: 10,
    totalCashEquivalent: 180_000,
  });

  const kustom = calculateZakatFitrah({ familyMemberCount: 3, pricePerKgRice: 16_000, riceKgPerPerson: 3.5 });
  assert.deepEqual(kustom, {
    totalPersons: 3,
    totalKgRice: 10.5,
    totalCashEquivalent: 168_000,
  });

  const batasMinimum = calculateZakatFitrah({ familyMemberCount: 0, pricePerKgRice: -5_000 });
  assert.deepEqual(batasMinimum, {
    totalPersons: 1,
    totalKgRice: 2.5,
    totalCashEquivalent: 0,
  });
});
