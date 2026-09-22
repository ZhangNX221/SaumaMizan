export interface MurabahahInput {
  propertyPrice: number;
  downPaymentPercent: number; // e.g. 20 (20%)
  marginRatePerYear: number; // e.g. 9.5 (9.5% margin syariah flat)
  tenorYears: number; // e.g. 15 years
}

export interface MurabahahResult {
  propertyPrice: number;
  downPaymentAmount: number;
  principalFinancing: number;
  totalMarginAmount: number;
  totalSellingPrice: number;
  monthlyInstallment: number;
  totalMonths: number;
  amortizationPreview: Array<{
    year: number;
    remainingPrincipal: number;
    cumulativePayment: number;
  }>;
}

export function calculateMurabahah(input: MurabahahInput): MurabahahResult {
  const { propertyPrice, downPaymentPercent, marginRatePerYear, tenorYears } = input;

  const downPaymentAmount = Math.round((propertyPrice * downPaymentPercent) / 100);
  const principalFinancing = Math.max(0, propertyPrice - downPaymentAmount);
  const totalMonths = Math.max(1, tenorYears * 12);

  // Formula Murabahah:
  // Margin = Pokok x margin_rate x tenor_tahun
  const marginDecimal = marginRatePerYear / 100;
  const totalMarginAmount = Math.round(principalFinancing * marginDecimal * tenorYears);

  // Harga Jual Bank ke Nasabah = Pokok + Margin
  const totalSellingPrice = principalFinancing + totalMarginAmount;

  // Cicilan Bulanan Tetap (Flat)
  const monthlyInstallment = Math.round(totalSellingPrice / totalMonths);

  const amortizationPreview: MurabahahResult['amortizationPreview'] = [];
  let remaining = totalSellingPrice;
  let cumulative = 0;

  for (let y = 1; y <= tenorYears; y++) {
    const annualPaid = monthlyInstallment * 12;
    remaining = Math.max(0, remaining - annualPaid);
    cumulative += annualPaid;
    amortizationPreview.push({
      year: y,
      remainingPrincipal: remaining,
      cumulativePayment: cumulative,
    });
  }

  return {
    propertyPrice,
    downPaymentAmount,
    principalFinancing,
    totalMarginAmount,
    totalSellingPrice,
    monthlyInstallment,
    totalMonths,
    amortizationPreview,
  };
}
