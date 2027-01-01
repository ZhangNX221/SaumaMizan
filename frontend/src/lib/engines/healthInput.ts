import type { FamilyDocument, ZakatPaymentRecord } from '../types';
import type { HealthCheckInput } from './healthEngine';

const LIQUID = ['KAS', 'TABUNGAN', 'DEPOSITO_SYARIAH'];
const INVESTED = ['EMAS', 'REKSADANA_SYARIAH', 'SAHAM_SYARIAH', 'SUKUK', 'USAHA'];
const HAUL_DAYS_MS = 366 * 24 * 60 * 60 * 1000;

const sum = <T>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);

/** Memeriksa apakah ada pembayaran zakat mal tercatat dalam satu periode haul (366 hari terakhir). */
export function hasPaidZakatMal(payments: ZakatPaymentRecord[] | undefined, now: Date = new Date()): boolean {
  if (!payments?.length) return false;
  const nowMs = now.getTime();
  return payments.some((payment) => {
    if (payment.type !== 'MAL' || payment.amount <= 0) return false;
    const paidMs = Date.parse(payment.paidAt);
    if (Number.isNaN(paidMs)) return false;
    return paidMs <= nowMs + 24 * 60 * 60 * 1000 && nowMs - paidMs <= HAUL_DAYS_MS;
  });
}

/** Menerjemahkan data keluarga menjadi angka yang dibaca mesin skor. Dipakai store dan server. */
export function deriveHealthInput(doc: FamilyDocument, now: Date = new Date()): HealthCheckInput {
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
    hasPaidZakat: hasPaidZakatMal(doc.zakatPayments, now),
    goldPricePerGram: doc.settings.goldPricePerGram,
  };
}
