import type { HealthCheckResult, HealthCategory } from '../types';

export interface HealthCheckInput {
  monthlyIncome: number;
  monthlyExpense: number;
  emergencyFund: number;
  totalMonthlyDebtPayment: number;
  monthlySavingsAndInvestments: number;
  totalInvestments: number;
  totalZakatableAssets: number;
  hasPaidZakat: boolean;
  goldPricePerGram?: number;
}

export function calculateHealthScore(input: HealthCheckInput): HealthCheckResult {
  const {
    monthlyIncome,
    monthlyExpense,
    emergencyFund,
    totalMonthlyDebtPayment,
    monthlySavingsAndInvestments,
    totalInvestments,
    totalZakatableAssets,
    hasPaidZakat,
    goldPricePerGram = 1_450_000,
  } = input;

  // 1. S_darurat (Dana Darurat)
  // ideal >= 6x expense
  const emergencyMonths = monthlyExpense > 0 ? emergencyFund / monthlyExpense : 0;
  let emergencyScore = 0;
  if (emergencyMonths >= 6) emergencyScore = 100;
  else if (emergencyMonths >= 3) emergencyScore = 60 + ((emergencyMonths - 3) / 3) * 40;
  else if (emergencyMonths >= 1) emergencyScore = 30 + ((emergencyMonths - 1) / 2) * 30;
  else emergencyScore = Math.max(0, emergencyMonths * 30);

  // 2. S_hutang (Rasio Beban Cicilan terhadap Pendapatan)
  // ideal rasio <= 30%
  // Ada cicilan tanpa pemasukan dihitung sebagai beban 100%.
  const debtRatio =
    monthlyIncome > 0 ? totalMonthlyDebtPayment / monthlyIncome : totalMonthlyDebtPayment > 0 ? 1 : 0;
  let debtScore = 0;
  if (debtRatio === 0) debtScore = 100;
  else if (debtRatio <= 0.30) debtScore = 80 + ((0.30 - debtRatio) / 0.30) * 20;
  else if (debtRatio <= 0.50) debtScore = 40 + ((0.50 - debtRatio) / 0.20) * 40;
  else debtScore = Math.max(0, 40 - ((debtRatio - 0.50) / 0.50) * 40);

  // 3. S_tabungan (Rasio Tabungan & Investasi Bulanan)
  // ideal >= 20-30%
  const savingRatio = monthlyIncome > 0 ? monthlySavingsAndInvestments / monthlyIncome : 0;
  let savingsScore = 0;
  if (savingRatio >= 0.30) savingsScore = 100;
  else if (savingRatio >= 0.20) savingsScore = 80 + ((savingRatio - 0.20) / 0.10) * 20;
  else if (savingRatio >= 0.10) savingsScore = 50 + ((savingRatio - 0.10) / 0.10) * 30;
  else savingsScore = Math.max(10, savingRatio * 500);

  // 4. S_investasi (Kecukupan Akumulasi Investasi terhadap Pengeluaran Tahunan)
  // Coverage = Total Investasi / (12 x pengeluaran bulanan)
  const investmentCoverage = monthlyExpense > 0 ? totalInvestments / (monthlyExpense * 12) : 0;
  let investmentScore = 0;
  if (investmentCoverage >= 1.0) investmentScore = 100;
  else if (investmentCoverage >= 0.7) investmentScore = 70 + ((investmentCoverage - 0.7) / 0.3) * 30;
  else if (investmentCoverage >= 0.4) investmentScore = 40 + ((investmentCoverage - 0.4) / 0.3) * 30;
  else investmentScore = Math.max(10, investmentCoverage * 100);

  // 5. S_zakat (Kepatuhan Zakat)
  const nisab = 85 * goldPricePerGram;
  let zakatScore = 100;
  if (totalZakatableAssets >= nisab) {
    zakatScore = hasPaidZakat ? 100 : 0;
  } else {
    // Belum mencapai nisab, tidak wajib
    zakatScore = 100;
  }

  // Bobot sesuai PRD:
  // W1 = 0.25 (Darurat)
  // W2 = 0.25 (Hutang)
  // W3 = 0.20 (Tabungan)
  // W4 = 0.20 (Investasi)
  // W5 = 0.10 (Zakat)
  const totalScoreRaw =
    0.25 * emergencyScore +
    0.25 * debtScore +
    0.20 * savingsScore +
    0.20 * investmentScore +
    0.10 * zakatScore;

  const totalScore = Math.min(100, Math.max(0, Math.round(totalScoreRaw)));

  let category: HealthCategory = 'FAIR';
  let categoryLabel = 'Cukup';

  if (totalScore <= 20) {
    category = 'CRITICAL';
    categoryLabel = 'Kritis';
  } else if (totalScore <= 40) {
    category = 'UNHEALTHY';
    categoryLabel = 'Kurang Sehat';
  } else if (totalScore <= 60) {
    category = 'FAIR';
    categoryLabel = 'Cukup Sehat';
  } else if (totalScore <= 80) {
    category = 'HEALTHY';
    categoryLabel = 'Sehat';
  } else {
    category = 'VERY_HEALTHY';
    categoryLabel = 'Sangat Sehat';
  }

  // Recommendations
  const recommendations: HealthCheckResult['recommendations'] = [];

  if (emergencyMonths < 3) {
    recommendations.push({
      area: 'Dana Darurat',
      level: 'CRITICAL',
      title: 'Tingkatkan Dana Darurat ke Minimal 3x Pengeluaran',
      advice: `Saat ini dana darurat Anda baru mencukupi ${emergencyMonths.toFixed(1)} bulan. Prioritaskan akumulasi dana darurat di instrumen likuid syariah (seperti Tabungan Syariah atau Deposito Syariah) sebelum memperbesar porsi investasi berisiko.`,
      actionUrl: '/kalkulator/dana-darurat',
    });
  } else if (emergencyMonths < 6) {
    recommendations.push({
      area: 'Dana Darurat',
      level: 'WARNING',
      title: 'Targetkan Dana Darurat 6x Pengeluaran Keluarga',
      advice: `Dana darurat sudah ${emergencyMonths.toFixed(1)} bulan. Bagi keluarga dengan tanggungan, idealnya memiliki cadangan 6 bulan pengeluaran.`,
      actionUrl: '/kalkulator/dana-darurat',
    });
  } else {
    recommendations.push({
      area: 'Dana Darurat',
      level: 'EXCELLENT',
      title: 'Dana Darurat Sangat Ideal',
      advice: `Dana darurat Anda telah mencapai ${emergencyMonths.toFixed(1)} bulan pengeluaran. Pondasi ketahanan finansial keluarga sangat kuat.`,
    });
  }

  if (debtRatio > 0.30) {
    recommendations.push({
      area: 'Rasio Beban Cicilan',
      level: 'CRITICAL',
      title: 'Rasio Cicilan Melebihi Batas Aman Syariah (30%)',
      advice: `Cicilan bulanan Anda menyerap ${(debtRatio * 100).toFixed(1)}% dari total pemasukan. Hindari menambah komitmen cicilan baru dan evaluasi pelunasan lebih cepat jika memungkinkan.`,
      actionUrl: '/kalkulator/cicilan-syariah',
    });
  } else {
    recommendations.push({
      area: 'Beban Cicilan',
      level: 'GOOD',
      title: 'Rasio Beban Hutang Terkendali',
      advice: `Porsi cicilan ${(debtRatio * 100).toFixed(1)}% masih berada di bawah batas maksimal 30%. Arus kas keluarga tetap sehat.`,
    });
  }

  if (savingRatio < 0.15) {
    recommendations.push({
      area: 'Tabungan & Investasi',
      level: 'WARNING',
      title: 'Tingkatkan Alokasi Tabungan Bulanan ke Minimal 20%',
      advice: `Saat ini Anda menyisihkan ${(savingRatio * 100).toFixed(1)}% pemasukan. Cobalah terapkan sistem autodebet syariah diawal gajian sebelum membelanjakan sisa dana.`,
      actionUrl: '/kalkulator/arus-kas',
    });
  }

  if (totalZakatableAssets >= nisab && !hasPaidZakat) {
    recommendations.push({
      area: 'Kepatuhan Zakat',
      level: 'CRITICAL',
      title: 'Harta Telah Mencapai Nisab, Segera Tunaikan Zakat',
      advice: `Total harta simpanan Anda telah melampaui nisab emas 85gr. Tunaikan 2,5% zakat mal untuk membersihkan dan memberkahi harta keluarga.`,
      actionUrl: '/kalkulator/zakat',
    });
  }

  const radarData = [
    { metric: 'Dana Darurat', score: Math.round(emergencyScore), ideal: 100 },
    { metric: 'Kesehatan Hutang', score: Math.round(debtScore), ideal: 100 },
    { metric: 'Rasio Tabungan', score: Math.round(savingsScore), ideal: 100 },
    { metric: 'Investasi', score: Math.round(investmentScore), ideal: 100 },
    { metric: 'Kepatuhan Zakat', score: Math.round(zakatScore), ideal: 100 },
  ];

  return {
    totalScore,
    category,
    categoryLabel,
    emergencyScore: Math.round(emergencyScore),
    debtScore: Math.round(debtScore),
    savingsScore: Math.round(savingsScore),
    investmentScore: Math.round(investmentScore),
    zakatScore: Math.round(zakatScore),
    radarData,
    recommendations,
    calculatedAt: new Date().toISOString(),
  };
}
