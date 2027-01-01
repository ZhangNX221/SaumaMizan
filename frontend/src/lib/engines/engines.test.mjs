import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePension } from './pensionEngine.ts';
import { calculateEducationPlan } from './educationEngine.ts';
import { calculateEmergencyFund } from './emergencyEngine.ts';
import { calculateHajjUmrah } from './hajjEngine.ts';
import { calculateCompoundGrowth, determineRiskProfile } from './investmentEngine.ts';

test('pensiun: menghitung inflasi pengeluaran, gap, tiga skenario, proyeksi tahunan, dan portofolio 100%', () => {
  const result = calculatePension({
    currentAge: 30,
    retirementAge: 55,
    lifeExpectancy: 75,
    currentMonthlyExpense: 10_000_000,
    replacementRatio: 0.7,
    currentSavings: 50_000_000,
    annualInflationRate: 0.05,
    expectedAnnualReturn: 0.08,
  });

  assert.equal(result.yearsToRetirement, 25);
  assert.equal(result.retirementPeriodYears, 20);
  const expectedMonthly = Math.round(10_000_000 * 0.7 * Math.pow(1.05, 25));
  assert.equal(result.monthlyExpenseAtRetirement, expectedMonthly);
  assert.equal(result.annualExpenseAtRetirement, expectedMonthly * 12);
  assert.equal(result.totalFundNeeded, expectedMonthly * 12 * 20);
  assert.equal(result.futureValueCurrentSavings, Math.round(50_000_000 * Math.pow(1.08, 25)));
  assert.equal(result.gapAmount, result.totalFundNeeded - result.futureValueCurrentSavings);
  assert.ok(result.monthlySavingNeeded > 0);

  // Return lebih tinggi menuntut setoran bulanan lebih kecil.
  assert.ok(result.scenarios.pessimistic.monthlySavingNeeded >= result.scenarios.moderate.monthlySavingNeeded);
  assert.ok(result.scenarios.moderate.monthlySavingNeeded >= result.scenarios.optimistic.monthlySavingNeeded);

  assert.equal(result.yearlyProjections.length, 26);
  assert.equal(result.yearlyProjections[0].age, 30);
  assert.equal(result.yearlyProjections.at(-1).age, 55);

  const totalAllocation = result.recommendedPortfolio.reduce((acc, p) => acc + p.allocationPercent, 0);
  assert.equal(totalAllocation, 100);
});

test('pensiun: tabungan cukup menghasilkan gap 0 dan return 0% membagi rata tanpa NaN', () => {
  const cukup = calculatePension({
    currentAge: 50,
    retirementAge: 55,
    lifeExpectancy: 65,
    currentMonthlyExpense: 5_000_000,
    replacementRatio: 0.7,
    currentSavings: 2_000_000_000,
    annualInflationRate: 0.04,
    expectedAnnualReturn: 0.08,
  });
  assert.equal(cukup.gapAmount, 0);
  assert.equal(cukup.monthlySavingNeeded, 0);

  const nolReturn = calculatePension({
    currentAge: 54,
    retirementAge: 54, // dijaga minimal 1 tahun
    lifeExpectancy: 54, // dijaga minimal 1 tahun
    currentMonthlyExpense: 10_000_000,
    replacementRatio: 1,
    currentSavings: 0,
    annualInflationRate: 0,
    expectedAnnualReturn: 0,
  });
  assert.equal(nolReturn.yearsToRetirement, 1);
  assert.equal(nolReturn.retirementPeriodYears, 1);
  assert.equal(nolReturn.monthlySavingNeeded, 10_000_000);
});

test('pendidikan: menggabungkan beberapa anak, inflasi biaya, tabungan cukup, dan return 0%', () => {
  const result = calculateEducationPlan(
    [
      { id: '1', childName: 'Ibrahim', currentAge: 5, targetLevel: 'SD', targetAge: 7, costToday: 20_000_000, currentSavings: 5_000_000 },
      { id: '2', childName: 'Aisyah', currentAge: 2, targetLevel: 'S1', targetAge: 18, costToday: 100_000_000, currentSavings: 0 },
    ],
    0.1,
    0.08
  );

  assert.equal(result.items.length, 2);
  assert.equal(result.items[0].yearsRemaining, 2);
  assert.equal(result.items[0].futureCost, Math.round(20_000_000 * Math.pow(1.1, 2)));
  assert.equal(result.totalFutureCostAllChildren, result.items[0].futureCost + result.items[1].futureCost);
  assert.equal(result.totalMonthlySavingNeeded, result.items[0].monthlySavingNeeded + result.items[1].monthlySavingNeeded);

  const nolReturn = calculateEducationPlan(
    [{ id: '3', childName: 'Umar', currentAge: 6, targetLevel: 'SD', targetAge: 7, costToday: 12_000_000, currentSavings: 0 }],
    0,
    0
  );
  assert.equal(nolReturn.items[0].monthlySavingNeeded, 1_000_000);

  const sudahCukup = calculateEducationPlan(
    [{ id: '4', childName: 'Maryam', currentAge: 5, targetLevel: 'SD', targetAge: 7, costToday: 10_000_000, currentSavings: 20_000_000 }],
    0.1,
    0.08
  );
  assert.equal(sudahCukup.items[0].gapAmount, 0);
  assert.equal(sudahCukup.items[0].monthlySavingNeeded, 0);
});

test('dana darurat: menghitung jumlah bulan ideal sesuai tanggungan dan stabilitas penghasilan', () => {
  const single = calculateEmergencyFund({
    monthlyExpense: 5_000_000,
    maritalStatus: 'SINGLE',
    childrenCount: 0,
    currentEmergencyFund: 20_000_000,
    incomeStability: 'STABLE',
  });
  assert.equal(single.recommendedMonths, 4);
  assert.equal(single.idealFundNeeded, 20_000_000);
  assert.equal(single.gapAmount, 0);
  assert.equal(single.fundedPercentage, 100);
  assert.equal(single.statusLabel, 'Sangat Aman & Ideal');

  const menikahAnak = calculateEmergencyFund({
    monthlyExpense: 10_000_000,
    maritalStatus: 'MARRIED',
    childrenCount: 2,
    currentEmergencyFund: 60_000_000,
    incomeStability: 'STABLE',
  });
  assert.equal(menikahAnak.recommendedMonths, 9);
  assert.equal(menikahAnak.fundedPercentage, 67);
  assert.equal(menikahAnak.statusLabel, 'Cukup Sehat');

  const wiraswastaBanyakAnak = calculateEmergencyFund({
    monthlyExpense: 10_000_000,
    maritalStatus: 'MARRIED',
    childrenCount: 3,
    currentEmergencyFund: 45_000_000,
    incomeStability: 'FREELANCE_BUSINESS',
  });
  assert.equal(wiraswastaBanyakAnak.recommendedMonths, 15);
  assert.equal(wiraswastaBanyakAnak.fundedPercentage, 30);
  assert.equal(wiraswastaBanyakAnak.statusLabel, 'Perlu Ditingkatkan');

  const negatif = calculateEmergencyFund({
    monthlyExpense: 10_000_000,
    maritalStatus: 'MARRIED',
    childrenCount: 0,
    currentEmergencyFund: -5_000_000,
    incomeStability: 'STABLE',
  });
  assert.equal(negatif.recommendedMonths, 6);
  assert.equal(negatif.currentFund, 0);
  assert.equal(negatif.statusLabel, 'Belum Memadai');

  const totalPct = single.recommendedAllocations.reduce((acc, a) => acc + a.percentage, 0);
  assert.equal(totalPct, 100);
});

test('haji dan umrah: membedakan paket, biaya kustom, jumlah jamaah, dan return 0%', () => {
  const reguler = calculateHajjUmrah({
    type: 'HAJJ_REGULAR',
    pilgrimCount: 2,
    targetYears: 5,
    currentSavings: 20_000_000,
    expectedAnnualReturn: 0.06,
  });
  assert.equal(reguler.costPerPersonToday, 56_000_000);
  assert.equal(reguler.totalCostToday, 112_000_000);
  assert.equal(reguler.estimatedWaitingQueueYears, 25);
  assert.equal(reguler.futureTotalCost, Math.round(112_000_000 * Math.pow(1.05, 5)));
  assert.ok(reguler.monthlySavingNeeded > 0);

  const plus = calculateHajjUmrah({
    type: 'HAJJ_PLUS',
    pilgrimCount: 1,
    targetYears: 3,
    currentSavings: 0,
    expectedAnnualReturn: 0.07,
  });
  assert.equal(plus.costPerPersonToday, 180_000_000);
  assert.equal(plus.estimatedWaitingQueueYears, 5);

  const umrahKustom = calculateHajjUmrah({
    type: 'UMRAH',
    pilgrimCount: 0, // dijaga minimal 1 jamaah
    targetYears: 2,
    currentSavings: 0,
    expectedAnnualReturn: 0,
    customCostPerPerson: 36_000_000,
  });
  assert.equal(umrahKustom.costPerPersonToday, 36_000_000);
  assert.equal(umrahKustom.totalCostToday, 36_000_000);
  assert.equal(umrahKustom.estimatedWaitingQueueYears, 0);
  assert.equal(umrahKustom.monthlySavingNeeded, Math.round(umrahKustom.futureTotalCost / 24));
});

test('investasi: pertumbuhan majemuk dan klasifikasi profil risiko di semua batas skor', () => {
  const tanpaReturn = calculateCompoundGrowth({
    initialLumpSum: 10_000_000,
    monthlyDeposit: 1_000_000,
    expectedAnnualReturn: 0,
    tenorYears: 3,
  });
  assert.equal(tanpaReturn.totalInvestedCapital, 46_000_000);
  assert.equal(tanpaReturn.futureValue, 46_000_000);
  assert.equal(tanpaReturn.totalEarnings, 0);
  assert.equal(tanpaReturn.yearlyMilestones.length, 3);

  const majemuk = calculateCompoundGrowth({
    initialLumpSum: 20_000_000,
    monthlyDeposit: 2_000_000,
    expectedAnnualReturn: 0.09,
    tenorYears: 5,
  });
  assert.equal(majemuk.totalInvestedCapital, 140_000_000);
  assert.ok(majemuk.futureValue > majemuk.totalInvestedCapital);
  assert.equal(majemuk.totalEarnings, majemuk.futureValue - majemuk.totalInvestedCapital);
  assert.equal(majemuk.yearlyMilestones.length, 5);
  assert.ok(majemuk.yearlyMilestones[4].totalBalance > majemuk.yearlyMilestones[0].totalBalance);

  assert.equal(determineRiskProfile(5).profile, 'CONSERVATIVE');
  assert.equal(determineRiskProfile(8).profile, 'CONSERVATIVE');
  assert.equal(determineRiskProfile(9).profile, 'MODERATE');
  assert.equal(determineRiskProfile(14).profile, 'MODERATE');
  assert.equal(determineRiskProfile(15).profile, 'AGGRESSIVE');
  assert.ok(determineRiskProfile(12).recommendedInstruments.length > 0);
});
