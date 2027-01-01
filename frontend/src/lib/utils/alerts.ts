import type { AccountNotificationSettings, FamilyDocument } from '../types';
import { hasPaidZakatMal } from '../engines/healthInput';
import { formatRupiah } from './formatters';

export interface DashboardAlert {
  id: 'deficit' | 'zakat-haul' | 'hajj-reminder';
  tone: 'danger' | 'warning' | 'info';
  title: string;
  description: string;
  href: string;
  actionLabel: string;
}

const sum = <T>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);

/**
 * Membangun daftar pengingat aktif di Beranda berdasarkan data keluarga dan
 * preferensi notifikasi akun yang bersangkutan.
 */
export function deriveDashboardAlerts(
  doc: FamilyDocument,
  notifications: AccountNotificationSettings,
  now: Date = new Date()
): DashboardAlert[] {
  const alerts: DashboardAlert[] = [];

  if (notifications.deficitWarning) {
    const income = sum(doc.incomes, (i) => i.amount || 0);
    const expense = sum(doc.expenses, (e) => e.amount || 0);
    if (expense > income) {
      alerts.push({
        id: 'deficit',
        tone: 'danger',
        title: 'Arus kas bulan ini mengalami defisit',
        description: `Pengeluaran (${formatRupiah(expense)}) melampaui pemasukan (${formatRupiah(income)}) sebesar ${formatRupiah(expense - income)}.`,
        href: '/kalkulator/arus-kas',
        actionLabel: 'Evaluasi Arus Kas',
      });
    }
  }

  if (notifications.zakatHaul) {
    const nisab = 85 * doc.settings.goldPricePerGram;
    const zakatable = sum(doc.assets.filter((a) => a.isZakatable), (a) => a.value || 0);
    if (zakatable >= nisab && !hasPaidZakatMal(doc.zakatPayments, now)) {
      const estimatedZakat = Math.round(zakatable * 0.025);
      alerts.push({
        id: 'zakat-haul',
        tone: 'warning',
        title: 'Pengingat haul zakat mal',
        description: `Aset wajib zakat (${formatRupiah(zakatable)}) telah melampaui nisab 85g emas dan belum ada catatan pembayaran zakat mal setahun terakhir (estimasi 2,5%: ${formatRupiah(estimatedZakat)}).`,
        href: '/kalkulator/zakat',
        actionLabel: 'Hitung & Catat Zakat',
      });
    }
  }

  if (notifications.hajjReminder) {
    const hajjGoal = doc.goals.find((g) => (g.type === 'HAJJ' || g.type === 'UMRAH') && g.currentAmount < g.targetAmount);
    if (hajjGoal) {
      const remaining = Math.max(0, hajjGoal.targetAmount - hajjGoal.currentAmount);
      const allocationText =
        hajjGoal.monthlyAllocation > 0
          ? `Setoran bulanan terencana: ${formatRupiah(hajjGoal.monthlyAllocation)}/bulan.`
          : 'Belum ada alokasi bulanan tercatat.';
      alerts.push({
        id: 'hajj-reminder',
        tone: 'info',
        title: `Pengingat tabungan: ${hajjGoal.name}`,
        description: `Terkumpul ${formatRupiah(hajjGoal.currentAmount)} dari ${formatRupiah(hajjGoal.targetAmount)} (sisa ${formatRupiah(remaining)}). ${allocationText}`,
        href: '/kalkulator/haji-umrah',
        actionLabel: 'Buka Rencana Haji',
      });
    }
  }

  return alerts;
}
