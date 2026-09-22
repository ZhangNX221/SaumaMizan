export interface PensionInput {
  currentAge: number;
  retirementAge: number;
  lifeExpectancy: number;
  currentMonthlyExpense: number;
  replacementRatio: number; // e.g. 0.75 (75%)
  currentSavings: number;
  annualInflationRate: number; // e.g. 0.05 (5%)
  expectedAnnualReturn: number; // e.g. 0.08 (8%)
}

export interface PensionScenario {
  label: string;
  expectedReturn: number;
  monthlySavingNeeded: number;
  futureSavingsAccumulation: number;
}

export interface PensionResult {
  yearsToRetirement: number;
  retirementPeriodYears: number;
  monthlyExpenseAtRetirement: number;
  annualExpenseAtRetirement: number;
  totalFundNeeded: number;
  futureValueCurrentSavings: number;
  gapAmount: number;
  monthlySavingNeeded: number;
  scenarios: {
    pessimistic: PensionScenario;
    moderate: PensionScenario;
    optimistic: PensionScenario;
  };
  yearlyProjections: Array<{
    age: number;
    year: number;
    fundBalance: number;
    targetFund: number;
  }>;
  recommendedPortfolio: Array<{
    instrument: string;
    allocationPercent: number;
    expectedReturnRate: number;
    riskCategory: 'Rendah' | 'Sedang' | 'Tinggi';
    description: string;
  }>;
}

export function calculatePension(input: PensionInput): PensionResult {
  const {
    currentAge,
    retirementAge,
    lifeExpectancy,
    currentMonthlyExpense,
    replacementRatio,
    currentSavings,
    annualInflationRate,
    expectedAnnualReturn,
  } = input;

  const yearsToRetirement = Math.max(1, retirementAge - currentAge);
  const retirementPeriodYears = Math.max(1, lifeExpectancy - retirementAge);
  const monthsToRetirement = yearsToRetirement * 12;

  // 1. Pengeluaran bulanan yang disesuaikan replacement ratio
  const baseRetirementMonthlyExpense = currentMonthlyExpense * replacementRatio;

  // 2. Pengeluaran disesuaikan inflasi pada saat usia pensiun
  // FV_expense = PV * (1 + inflation)^yearsToRetirement
  const monthlyExpenseAtRetirement = Math.round(
    baseRetirementMonthlyExpense * Math.pow(1 + annualInflationRate, yearsToRetirement)
  );
  const annualExpenseAtRetirement = monthlyExpenseAtRetirement * 12;

  // 3. Total dana pensiun yang dibutuhkan untuk menopang retirementPeriodYears
  // Sederhana: AnnualExpense x Tahun Pensiun (dengan buffer pelindung inflasi pensiun)
  const totalFundNeeded = Math.round(annualExpenseAtRetirement * retirementPeriodYears);

  // 4. Future Value dari tabungan/investasi yang sudah dimiliki saat ini
  const futureValueCurrentSavings = Math.round(
    currentSavings * Math.pow(1 + expectedAnnualReturn, yearsToRetirement)
  );

  // 5. Gap / Kekurangan dana
  const gapAmount = Math.max(0, totalFundNeeded - futureValueCurrentSavings);

  // 6. Setoran bulanan yang dibutuhkan (PMT Formula)
  // PMT = Gap * r / ((1 + r)^n - 1)
  const monthlyRate = expectedAnnualReturn / 12;
  let monthlySavingNeeded = 0;
  if (gapAmount > 0) {
    if (monthlyRate > 0) {
      const compoundFactor = Math.pow(1 + monthlyRate, monthsToRetirement) - 1;
      monthlySavingNeeded = Math.round((gapAmount * monthlyRate) / compoundFactor);
    } else {
      monthlySavingNeeded = Math.round(gapAmount / monthsToRetirement);
    }
  }

  // Scenarios Helper
  const calcScenarioPMT = (returnRate: number): number => {
    const r = returnRate / 12;
    const fvSavings = currentSavings * Math.pow(1 + returnRate, yearsToRetirement);
    const gap = Math.max(0, totalFundNeeded - fvSavings);
    if (gap <= 0) return 0;
    if (r <= 0) return Math.round(gap / monthsToRetirement);
    const factor = Math.pow(1 + r, monthsToRetirement) - 1;
    return Math.round((gap * r) / factor);
  };


  const scenarios = {
    pessimistic: {
      label: 'Konservatif / Pesimistis',
      expectedReturn: 0.06, // 6%
      monthlySavingNeeded: calcScenarioPMT(0.06),
      futureSavingsAccumulation: Math.round(currentSavings * Math.pow(1 + 0.06, yearsToRetirement)),
    },
    moderate: {
      label: 'Moderat (Rekomendasi)',
      expectedReturn: expectedAnnualReturn,
      monthlySavingNeeded,
      futureSavingsAccumulation: futureValueCurrentSavings,
    },
    optimistic: {
      label: 'Agresif / Optimistis',
      expectedReturn: 0.10, // 10%
      monthlySavingNeeded: calcScenarioPMT(0.10),
      futureSavingsAccumulation: Math.round(currentSavings * Math.pow(1 + 0.10, yearsToRetirement)),
    },
  };

  // Yearly projections for charts
  const yearlyProjections: PensionResult['yearlyProjections'] = [];
  let balance = currentSavings;
  const currentYear = new Date().getFullYear();

  for (let y = 0; y <= yearsToRetirement; y++) {
    const age = currentAge + y;
    const year = currentYear + y;
    const targetProportion = (y / yearsToRetirement) * totalFundNeeded;

    yearlyProjections.push({
      age,
      year,
      fundBalance: Math.round(balance),
      targetFund: Math.round(targetProportion),
    });

    // Tambah tabungan tahunan + pertumbuhan
    balance = (balance + monthlySavingNeeded * 12) * (1 + expectedAnnualReturn);
  }

  // Portofolio Syariah Rekomendasi
  const recommendedPortfolio = [
    {
      instrument: 'Sukuk Ritel / Tabungan Pemerintah Syariah',
      allocationPercent: 35,
      expectedReturnRate: 6.5,
      riskCategory: 'Rendah' as const,
      description: 'Pendapatan pasif rutin, dijamin negara, 100% bebas riba.',
    },
    {
      instrument: 'Reksadana Pendapatan Tetap Syariah',
      allocationPercent: 25,
      expectedReturnRate: 7.0,
      riskCategory: 'Sedang' as const,
      description: 'Stabil dan likuid dengan underlying sukuk korporasi/negara.',
    },
    {
      instrument: 'Reksadana Saham Syariah / Indeks JII',
      allocationPercent: 30,
      expectedReturnRate: 11.0,
      riskCategory: 'Tinggi' as const,
      description: 'Untuk pertumbuhan jangka panjang mengalahkan laju inflasi.',
    },
    {
      instrument: 'Emas Batangan / Deposito Syariah',
      allocationPercent: 10,
      expectedReturnRate: 5.0,
      riskCategory: 'Rendah' as const,
      description: 'Lindung nilai (hedging) daya beli terhadap krisis ekonomi.',
    },
  ];

  return {
    yearsToRetirement,
    retirementPeriodYears,
    monthlyExpenseAtRetirement,
    annualExpenseAtRetirement,
    totalFundNeeded,
    futureValueCurrentSavings,
    gapAmount,
    monthlySavingNeeded,
    scenarios,
    yearlyProjections,
    recommendedPortfolio,
  };
}
