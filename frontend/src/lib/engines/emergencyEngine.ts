export interface EmergencyFundInput {
  monthlyExpense: number;
  maritalStatus: 'SINGLE' | 'MARRIED';
  childrenCount: number;
  currentEmergencyFund: number;
  incomeStability: 'STABLE' | 'FREELANCE_BUSINESS'; // Karyawan tetap vs Wiraswasta/Freelancer
}

export interface EmergencyFundResult {
  monthlyExpense: number;
  recommendedMonths: number;
  idealFundNeeded: number;
  currentFund: number;
  gapAmount: number;
  fundedPercentage: number;
  statusLabel: string;
  recommendedAllocations: Array<{
    instrument: string;
    percentage: number;
    amount: number;
    reason: string;
  }>;
}

export function calculateEmergencyFund(input: EmergencyFundInput): EmergencyFundResult {
  const {
    monthlyExpense,
    maritalStatus,
    childrenCount,
    currentEmergencyFund,
    incomeStability,
  } = input;

  // Base guideline:
  // Lajang = 3-6 bulan
  // Menikah tanpa anak = 6 bulan
  // Menikah 1-2 anak = 9 bulan
  // Menikah >= 3 anak = 12 bulan
  // Bisnis / Freelancer = +3 bulan buffer
  let baseMonths = 3;
  if (maritalStatus === 'SINGLE') {
    baseMonths = 4;
  } else {
    if (childrenCount === 0) baseMonths = 6;
    else if (childrenCount <= 2) baseMonths = 9;
    else baseMonths = 12;
  }

  if (incomeStability === 'FREELANCE_BUSINESS') {
    baseMonths += 3;
  }

  const recommendedMonths = Math.min(18, baseMonths);
  const idealFundNeeded = monthlyExpense * recommendedMonths;
  const currentFund = Math.max(0, currentEmergencyFund);
  const gapAmount = Math.max(0, idealFundNeeded - currentFund);
  const fundedPercentage = Math.min(100, Math.round((currentFund / (idealFundNeeded || 1)) * 100));

  let statusLabel = 'Belum Memadai';
  if (fundedPercentage >= 100) statusLabel = 'Sangat Aman & Ideal';
  else if (fundedPercentage >= 60) statusLabel = 'Cukup Sehat';
  else if (fundedPercentage >= 30) statusLabel = 'Perlu Ditingkatkan';

  const recommendedAllocations = [
    {
      instrument: 'Tabungan Rekening Syariah (Mudharabah/Wadiah)',
      percentage: 20,
      amount: Math.round(idealFundNeeded * 0.20),
      reason: 'Sangat likuid, penarikan instan melalui ATM untuk kebutuhan mendadak hari ini.',
    },
    {
      instrument: 'Deposito Syariah Tenor 1 Bulan / Reksadana Pasar Uang Syariah',
      percentage: 50,
      amount: Math.round(idealFundNeeded * 0.50),
      reason: 'Bebas penalti pencairan lebih fleksibel, bagi hasil lebih kompetitif dari tabungan biasa.',
    },
    {
      instrument: 'Emas Logam Mulia (Dinar / Batangan Antam)',
      percentage: 30,
      amount: Math.round(idealFundNeeded * 0.30),
      reason: 'Pelindung nilai jangka panjang, dapat digadaikan (Rahn) di Pegadaian Syariah sewaktu-waktu.',
    },
  ];

  return {
    monthlyExpense,
    recommendedMonths,
    idealFundNeeded,
    currentFund,
    gapAmount,
    fundedPercentage,
    statusLabel,
    recommendedAllocations,
  };
}
