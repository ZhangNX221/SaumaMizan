import { RiskProfileType } from '../types';

export interface InvestmentGrowthInput {
  initialLumpSum: number;
  monthlyDeposit: number;
  expectedAnnualReturn: number; // e.g. 0.09 (9%)
  tenorYears: number;
}

export interface InvestmentGrowthResult {
  totalInvestedCapital: number;
  futureValue: number;
  totalEarnings: number;
  yearlyMilestones: Array<{
    year: number;
    investedPrincipal: number;
    totalBalance: number;
    earnings: number;
  }>;
}

export function calculateCompoundGrowth(input: InvestmentGrowthInput): InvestmentGrowthResult {
  const { initialLumpSum, monthlyDeposit, expectedAnnualReturn, tenorYears } = input;
  const monthlyRate = expectedAnnualReturn / 12;
  const totalMonths = tenorYears * 12;

  // Formula Compound Return dengan setoran bulanan berkala:
  // FV = PV * (1 + r)^n + PMT * [((1 + r)^n - 1) / r]
  let currentBalance = initialLumpSum;
  let totalPrincipal = initialLumpSum;
  const yearlyMilestones: InvestmentGrowthResult['yearlyMilestones'] = [];

  for (let y = 1; y <= tenorYears; y++) {
    for (let m = 1; m <= 12; m++) {
      currentBalance = (currentBalance + monthlyDeposit) * (1 + monthlyRate);
      totalPrincipal += monthlyDeposit;
    }
    yearlyMilestones.push({
      year: y,
      investedPrincipal: Math.round(totalPrincipal),
      totalBalance: Math.round(currentBalance),
      earnings: Math.round(Math.max(0, currentBalance - totalPrincipal)),
    });
  }

  const futureValue = Math.round(currentBalance);
  const totalEarnings = Math.max(0, futureValue - totalPrincipal);

  return {
    totalInvestedCapital: totalPrincipal,
    futureValue,
    totalEarnings,
    yearlyMilestones,
  };
}

export interface RiskQuestionnaireAnswer {
  questionId: number;
  selectedOptionIndex: number;
  score: number;
}

export function determineRiskProfile(score: number): {
  profile: RiskProfileType;
  title: string;
  description: string;
  recommendedInstruments: string[];
} {
  if (score <= 8) {
    return {
      profile: 'CONSERVATIVE',
      title: 'Konservatif (Menjaga Modal)',
      description: 'Anda mengutamakan keamanan dana pokok dan sangat menghindari fluktuasi nilai aset. Cocok untuk jangka pendek (< 2 tahun).',
      recommendedInstruments: [
        'Deposito Syariah (Akad Mudharabah)',
        'Reksadana Pasar Uang Syariah',
        'Sukuk Tabungan Negara',
        'Emas Batangan',
      ],
    };
  } else if (score <= 14) {
    return {
      profile: 'MODERATE',
      title: 'Moderat (Pertumbuhan Seimbang)',
      description: 'Anda bersedia menerima fluktuasi jangka menengah demi mendapatkan potensi bagi hasil yang lebih tinggi melampaui inflasi.',
      recommendedInstruments: [
        'Sukuk Ritel / Sukuk Korporasi',
        'Reksadana Pendapatan Tetap Syariah',
        'Reksadana Campuran Syariah',
        'Emas Logam Mulia',
      ],
    };
  } else {
    return {
      profile: 'AGGRESSIVE',
      title: 'Agresif (Pertumbuhan Maksimal)',
      description: 'Anda memiliki horizon investasi jangka panjang (> 5 tahun) dan siap menghadapi volatilitas pasar demi pertumbuhan kapital optimal.',
      recommendedInstruments: [
        'Saham Syariah (Indeks JII / ISSI)',
        'Reksadana Saham Syariah',
        'Sukuk Korporasi Berimbal Hasil Tinggi',
        'Penyertaan Modal Bisnis Riil Syariah',
      ],
    };
  }
}
