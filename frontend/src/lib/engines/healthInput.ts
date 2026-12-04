import type { FamilyDocument } from '../types';
import type { HealthCheckInput } from './healthEngine';

const LIQUID = ['KAS', 'TABUNGAN', 'DEPOSITO_SYARIAH'];
const INVESTED = ['EMAS', 'REKSADANA_SYARIAH', 'SAHAM_SYARIAH', 'SUKUK', 'USAHA'];

const sum = <T>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);

/** Menerjemahkan data keluarga menjadi angka yang dibaca mesin skor. Dipakai store dan server. */
export function deriveHealthInput(doc: FamilyDocument): HealthCheckInput {
  const monthlyIncome = sum(doc.incomes, (i) => i.amount || 0);
  const monthlyExpense = sum(doc.expenses, (e) => e.amount || 0);
  const allocatedSavings = sum(
    doc.expenses.filter((e) => e.category === 'TABUNGAN_INVESTASI'),
    (e) => e.amount
  );

  return {
    monthlyIncome,
    monthlyExpense,
    emergencyFund: sum(doc.assets.filter((a) => LIQUID.includes(a.category)), (a) => a.value),
    totalMonthlyDebtPayment: sum(doc.liabilities, (l) => l.monthlyInstallment),
    monthlySavingsAndInvestments: Math.max(0, allocatedSavings + (monthlyIncome - monthlyExpense)),
    totalInvestments: sum(doc.assets.filter((a) => INVESTED.includes(a.category)), (a) => a.value),
    totalZakatableAssets: sum(doc.assets.filter((a) => a.isZakatable), (a) => a.value),
    // shortcut: adanya pos zakat/infaq dianggap bukti bayar zakat, ganti saat ada catatan pembayaran zakat.
    hasPaidZakat: doc.expenses.some((e) => e.category === 'ZAKAT_INFAQ'),
    goldPricePerGram: doc.settings.goldPricePerGram,
  };
}
