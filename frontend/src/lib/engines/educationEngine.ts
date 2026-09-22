export interface ChildEducationPlan {
  id: string;
  childName: string;
  currentAge: number;
  targetLevel: 'TK' | 'SD' | 'SMP' | 'SMA' | 'S1';
  targetAge: number;
  costToday: number; // Biaya saat ini
  currentSavings: number;
}

export interface EducationResultItem {
  id: string;
  childName: string;
  targetLevel: string;
  yearsRemaining: number;
  costToday: number;
  futureCost: number;
  currentSavingsFV: number;
  gapAmount: number;
  monthlySavingNeeded: number;
}

export interface EducationPlanResult {
  educationInflationRate: number;
  expectedAnnualReturn: number;
  totalFutureCostAllChildren: number;
  totalMonthlySavingNeeded: number;
  items: EducationResultItem[];
}

export function calculateEducationPlan(
  plans: ChildEducationPlan[],
  educationInflationRate: number = 0.10, // 10% inflasi pendidikan
  expectedAnnualReturn: number = 0.08 // 8% bagi hasil investasi
): EducationPlanResult {
  let totalFutureCost = 0;
  let totalMonthlyNeeded = 0;

  const items: EducationResultItem[] = plans.map((plan) => {
    const yearsRemaining = Math.max(1, plan.targetAge - plan.currentAge);
    const monthsRemaining = yearsRemaining * 12;

    // FV Biaya Pendidikan = Biaya Hari ini x (1 + inflasi)^tahun
    const futureCost = Math.round(
      plan.costToday * Math.pow(1 + educationInflationRate, yearsRemaining)
    );

    // FV Tabungan Saat Ini
    const currentSavingsFV = Math.round(
      plan.currentSavings * Math.pow(1 + expectedAnnualReturn, yearsRemaining)
    );

    const gapAmount = Math.max(0, futureCost - currentSavingsFV);

    // Setoran bulanan dengan formula PMT
    let monthlySavingNeeded = 0;
    const monthlyRate = expectedAnnualReturn / 12;
    if (gapAmount > 0) {
      if (monthlyRate > 0) {
        const factor = Math.pow(1 + monthlyRate, monthsRemaining) - 1;
        monthlySavingNeeded = Math.round((gapAmount * monthlyRate) / factor);
      } else {
        monthlySavingNeeded = Math.round(gapAmount / monthsRemaining);
      }
    }


    totalFutureCost += futureCost;
    totalMonthlyNeeded += monthlySavingNeeded;

    return {
      id: plan.id,
      childName: plan.childName,
      targetLevel: plan.targetLevel,
      yearsRemaining,
      costToday: plan.costToday,
      futureCost,
      currentSavingsFV,
      gapAmount,
      monthlySavingNeeded,
    };
  });

  return {
    educationInflationRate,
    expectedAnnualReturn,
    totalFutureCostAllChildren: totalFutureCost,
    totalMonthlySavingNeeded: totalMonthlyNeeded,
    items,
  };
}
