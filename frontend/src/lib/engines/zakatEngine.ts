export interface ZakatMalInput {
  goldGrams: number;
  cashAndSavings: number;
  deposits: number;
  stocksAndMutualFunds: number;
  receivables: number;
  otherAssets: number;
  dueDebts: number;
  basicNeedsDeduction: number;
  goldPricePerGram: number;
}

export interface ZakatMalResult {
  goldPricePerGram: number;
  nisabAmount: number;
  grossZakatableAssets: number;
  totalDeductions: number;
  netZakatableAssets: number;
  isAboveNisab: boolean;
  zakatPercentage: number;
  zakatAmount: number;
  assetBreakdown: {
    goldValue: number;
    cashAndSavings: number;
    deposits: number;
    investments: number;
    receivables: number;
    other: number;
  };
}

export function calculateZakatMal(input: ZakatMalInput): ZakatMalResult {
  const {
    goldGrams,
    cashAndSavings,
    deposits,
    stocksAndMutualFunds,
    receivables,
    otherAssets,
    dueDebts,
    basicNeedsDeduction,
    goldPricePerGram,
  } = input;

  const goldValue = Math.max(0, goldGrams) * goldPricePerGram;
  const grossZakatableAssets =
    goldValue +
    Math.max(0, cashAndSavings) +
    Math.max(0, deposits) +
    Math.max(0, stocksAndMutualFunds) +
    Math.max(0, receivables) +
    Math.max(0, otherAssets);

  const totalDeductions = Math.max(0, dueDebts) + Math.max(0, basicNeedsDeduction);
  const netZakatableAssets = Math.max(0, grossZakatableAssets - totalDeductions);

  const nisabAmount = 85 * goldPricePerGram;
  const isAboveNisab = netZakatableAssets >= nisabAmount;

  const zakatPercentage = 0.025; // 2.5%
  const zakatAmount = isAboveNisab ? Math.round(netZakatableAssets * zakatPercentage) : 0;

  return {
    goldPricePerGram,
    nisabAmount,
    grossZakatableAssets,
    totalDeductions,
    netZakatableAssets,
    isAboveNisab,
    zakatPercentage,
    zakatAmount,
    assetBreakdown: {
      goldValue,
      cashAndSavings,
      deposits,
      investments: stocksAndMutualFunds,
      receivables,
      other: otherAssets,
    },
  };
}

export interface ZakatProfesiInput {
  monthlyIncome: number;
  otherMonthlyIncome: number;
  monthlyBasicNeeds: number;
  goldPricePerGram: number;
  approach: 'GROSS' | 'NETT'; // Bruto vs Neto
}

export interface ZakatProfesiResult {
  monthlyGross: number;
  monthlyNett: number;
  monthlyNisab: number;
  isAboveNisab: boolean;
  zakatAmount: number;
  annualizedZakat: number;
}

export function calculateZakatProfesi(input: ZakatProfesiInput): ZakatProfesiResult {
  const { monthlyIncome, otherMonthlyIncome, monthlyBasicNeeds, goldPricePerGram, approach } = input;

  const monthlyGross = Math.max(0, monthlyIncome) + Math.max(0, otherMonthlyIncome);
  const monthlyNett = Math.max(0, monthlyGross - Math.max(0, monthlyBasicNeeds));

  // Nisab profesi disetarakan dengan 85 gram emas per tahun, atau 85/12 per bulan
  const annualNisab = 85 * goldPricePerGram;
  const monthlyNisab = Math.round(annualNisab / 12);

  const basisForZakat = approach === 'GROSS' ? monthlyGross : monthlyNett;
  const isAboveNisab = basisForZakat >= monthlyNisab;

  const zakatAmount = isAboveNisab ? Math.round(basisForZakat * 0.025) : 0;

  return {
    monthlyGross,
    monthlyNett,
    monthlyNisab,
    isAboveNisab,
    zakatAmount,
    annualizedZakat: zakatAmount * 12,
  };
}

export interface ZakatFitrahInput {
  familyMemberCount: number;
  pricePerKgRice: number;
  riceKgPerPerson?: number; // Standard 2.5 kg or 3.5 liter
}

export interface ZakatFitrahResult {
  totalPersons: number;
  totalKgRice: number;
  totalCashEquivalent: number;
}

export function calculateZakatFitrah(input: ZakatFitrahInput): ZakatFitrahResult {
  const { familyMemberCount, pricePerKgRice, riceKgPerPerson = 2.5 } = input;
  const totalPersons = Math.max(1, familyMemberCount);
  const totalKgRice = totalPersons * riceKgPerPerson;
  const totalCashEquivalent = totalKgRice * Math.max(0, pricePerKgRice);

  return {
    totalPersons,
    totalKgRice,
    totalCashEquivalent,
  };
}
