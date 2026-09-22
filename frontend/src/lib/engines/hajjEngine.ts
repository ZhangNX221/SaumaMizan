export interface HajjUmrahInput {
  type: 'HAJJ_REGULAR' | 'HAJJ_PLUS' | 'UMRAH';
  pilgrimCount: number;
  targetYears: number; // Berapa tahun lagi ingin mendaftar / berangkat
  currentSavings: number;
  expectedAnnualReturn: number; // e.g. 0.07 (7% imbal hasil tabungan haji syariah)
  customCostPerPerson?: number;
}

export interface HajjUmrahResult {
  programName: string;
  costPerPersonToday: number;
  totalCostToday: number;
  futureTotalCost: number;
  currentSavingsFV: number;
  gapAmount: number;
  monthlySavingNeeded: number;
  estimatedWaitingQueueYears: number;
}

export function calculateHajjUmrah(input: HajjUmrahInput): HajjUmrahResult {
  const {
    type,
    pilgrimCount,
    targetYears,
    currentSavings,
    expectedAnnualReturn,
    customCostPerPerson,
  } = input;

  let baseCost = 56_000_000; // Estimasi Bipih Haji Reguler per orang
  let waitingQueue = 25; // Rata-rata antrean haji reguler Indonesia
  let programName = 'Haji Reguler Kemenag';

  if (type === 'HAJJ_PLUS') {
    baseCost = 180_000_000;
    waitingQueue = 5;
    programName = 'Haji Khusus / Plus';
  } else if (type === 'UMRAH') {
    baseCost = 32_000_000;
    waitingQueue = 0;
    programName = 'Ibadah Umrah';
  }

  const costPerPersonToday = customCostPerPerson && customCostPerPerson > 0 ? customCostPerPerson : baseCost;
  const count = Math.max(1, pilgrimCount);
  const totalCostToday = costPerPersonToday * count;

  // Inflasi biaya ibadah rata-rata 5% per tahun
  const inflationRate = 0.05;
  const futureTotalCost = Math.round(totalCostToday * Math.pow(1 + inflationRate, targetYears));

  // Akumulasi tabungan saat ini
  const currentSavingsFV = Math.round(currentSavings * Math.pow(1 + expectedAnnualReturn, targetYears));
  const gapAmount = Math.max(0, futureTotalCost - currentSavingsFV);

  const months = Math.max(1, targetYears * 12);
  const monthlyRate = expectedAnnualReturn / 12;
  let monthlySavingNeeded = 0;

  if (gapAmount > 0) {
    if (monthlyRate > 0) {
      const factor = Math.pow(1 + monthlyRate, months) - 1;
      monthlySavingNeeded = Math.round((gapAmount * monthlyRate) / factor);
    } else {
      monthlySavingNeeded = Math.round(gapAmount / months);
    }
  }

  return {
    programName,
    costPerPersonToday,
    totalCostToday,
    futureTotalCost,
    currentSavingsFV,
    gapAmount,
    monthlySavingNeeded,
    estimatedWaitingQueueYears: waitingQueue,
  };
}
