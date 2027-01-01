'use client';

import { create, type StateCreator } from 'zustand';
import type {
  AccountInfo,
  AppSettings,
  AppUser,
  AssetItem,
  CalculationRecord,
  CashFlowItem,
  FamilyDocument,
  FamilyMember,
  FinancialGoal,
  LiabilityItem,
  ZakatPaymentRecord,
} from '../types';
import type { HealthCheckInput } from '../engines/healthEngine';
import { deriveHealthInput } from '../engines/healthInput';
import { EMPTY_FAMILY, SAMPLE_FAMILY } from '@saumamizan/backend/sampleData';

export type LoadStatus = 'memuat' | 'siap' | 'wajib-ganti-sandi' | 'belum-masuk' | 'gagal';

interface FamilyStoreState extends FamilyDocument {
  account: AccountInfo;
  user: AppUser | null;
  version: number;
  status: LoadStatus;
  saving: boolean;
  message: string | null;

  updateFamilyProfile: (name: string, city: string, province: string) => void;
  addMember: (member: Omit<FamilyMember, 'id'>) => void;
  updateMember: (id: string, member: Omit<FamilyMember, 'id'>) => void;
  removeMember: (id: string) => void;
  addIncome: (item: Omit<CashFlowItem, 'id' | 'type'>) => void;
  updateIncome: (id: string, item: Omit<CashFlowItem, 'id' | 'type'>) => void;
  removeIncome: (id: string) => void;
  addExpense: (item: Omit<CashFlowItem, 'id' | 'type'>) => void;
  updateExpense: (id: string, item: Omit<CashFlowItem, 'id' | 'type'>) => void;
  removeExpense: (id: string) => void;
  addAsset: (asset: Omit<AssetItem, 'id'>) => void;
  updateAsset: (id: string, asset: Omit<AssetItem, 'id'>) => void;
  removeAsset: (id: string) => void;
  addLiability: (liability: Omit<LiabilityItem, 'id'>) => void;
  updateLiability: (id: string, liability: Omit<LiabilityItem, 'id'>) => void;
  removeLiability: (id: string) => void;
  addGoal: (goal: Omit<FinancialGoal, 'id'>) => void;
  updateGoal: (id: string, goal: Omit<FinancialGoal, 'id'>) => void;
  updateGoalProgress: (id: string, currentAmount: number) => void;
  removeGoal: (id: string) => void;
  addZakatPayment: (payment: Omit<ZakatPaymentRecord, 'id'>) => void;
  updateZakatPayment: (id: string, payment: Omit<ZakatPaymentRecord, 'id'>) => void;
  removeZakatPayment: (id: string) => void;
  saveCalculation: (record: Omit<CalculationRecord, 'id' | 'createdAt'>) => void;
  deleteCalculation: (id: string) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  updateAccount: (account: Partial<AccountInfo>) => void;
  updateNotificationSettings: (notifications: Partial<AccountInfo['notifications']>) => void;
  clearMessage: () => void;
  completeOnboarding: () => void;
  signOut: () => void;
  resetToSampleData: () => void;
  clearAllData: () => void;
  importAllData: (json: string) => boolean;

  getTotalMonthlyIncome: () => number;
  getTotalMonthlyExpense: () => number;
  getMonthlySurplus: () => number;
  getTotalAssets: () => number;
  getTotalLiabilities: () => number;
  getNetWorth: () => number;
  getEmergencyFundTotal: () => number;
  getZakatableAssetsTotal: () => number;
  getHealthCheckInput: () => HealthCheckInput;
}

export const DOCUMENT_KEYS = [
  'familyName', 'city', 'province', 'hasCompletedOnboarding', 'settings',
  'members', 'incomes', 'expenses', 'assets', 'liabilities', 'goals', 'zakatPayments', 'history',
] as const;

/** Bagian state yang dimiliki server. Dipakai sync untuk tahu kapan perlu menyimpan. */
export function toDocument(state: FamilyDocument): FamilyDocument {
  return Object.fromEntries(DOCUMENT_KEYS.map((key) => [key, state[key]])) as unknown as FamilyDocument;
}

const BLANK_ACCOUNT: AccountInfo = {
  name: '',
  email: '',
  phone: '',
  role: 'ANGGOTA',
  notifications: { zakatHaul: false, deficitWarning: false, dailyHadith: true, hajjReminder: false },
};

// Kontrak berkas cadangan JSON: field wajib beserta tipenya. Array berisi contoh satu item.
const BACKUP_SHAPE = {
  familyName: '',
  city: '',
  province: '',
  hasCompletedOnboarding: false,
  settings: { goldPricePerGram: 0, inflationAssumption: 0 },
  members: [{ id: '', name: '', relationship: '', monthlyIncome: 0 }],
  incomes: [{ id: '', title: '', category: '', amount: 0 }],
  expenses: [{ id: '', title: '', category: '', amount: 0 }],
  assets: [{ id: '', name: '', category: '', value: 0 }],
  liabilities: [{ id: '', name: '', type: '', remainingAmount: 0, monthlyInstallment: 0 }],
  goals: [{ id: '', name: '', targetAmount: 0, currentAmount: 0 }],
  history: [{ id: '', calculatorType: '', title: '', summary: '', createdAt: '' }],
};

const ZAKAT_PAYMENT_SHAPE = [{ id: '', type: '', amount: 0, paidAt: '' }];

function matchesShape(value: unknown, shape: unknown): boolean {
  if (Array.isArray(shape)) {
    return Array.isArray(value) && value.every((item) => matchesShape(item, shape[0]));
  }
  if (typeof shape === 'object' && shape !== null) {
    return (
      typeof value === 'object' &&
      value !== null &&
      Object.entries(shape).every(([key, field]) => matchesShape((value as Record<string, unknown>)[key], field))
    );
  }
  return typeof value === typeof shape;
}

const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const sum = <T>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);

export const canEdit = (user: AppUser | null) => user?.role === 'ADMIN' && !user.mustChangePassword;

/**
 * Anggota keluarga hanya boleh melihat. Satu lapis di depan aksi store menutup semua pengubah
 * dokumen sekaligus, termasuk "simpan ke riwayat" di kalkulator, supaya tidak ada perubahan
 * yang tampil di layar tapi tidak pernah sampai ke server. Perubahan yang membawa `status`
 * adalah perpindahan sesi (masuk, keluar, muat ulang), jadi tidak ikut dijaga.
 */
const hanyaBacaUntukAnggota =
  (creator: StateCreator<FamilyStoreState>): StateCreator<FamilyStoreState> =>
  (rawSet, get, api) =>
    creator(
      (partial, replace) => {
        const patch = typeof partial === 'function' ? partial(get()) : partial;
        const ubahDokumen =
          typeof patch === 'object' &&
          patch !== null &&
          !('status' in patch) &&
          DOCUMENT_KEYS.some((key) => key in patch);

        if (ubahDokumen && !canEdit(get().user)) {
          rawSet({ message: 'Akun anggota hanya bisa melihat. Minta admin keluarga untuk mengubahnya.' });
          return;
        }
        rawSet(patch as never, replace as never);
      },
      get,
      api
    );

export const useFamilyStore = create<FamilyStoreState>()(hanyaBacaUntukAnggota((set, get) => ({
  ...EMPTY_FAMILY,
  account: BLANK_ACCOUNT,
  user: null,
  version: 0,
  status: 'memuat',
  saving: false,
  message: null,

  updateFamilyProfile: (familyName, city, province) => set({ familyName, city, province }),

  addMember: (member) => set((s) => ({ members: [...s.members, { ...member, id: uid('mem') }] })),
  updateMember: (id, member) =>
    set((s) => ({ members: s.members.map((m) => (m.id === id ? { ...member, id } : m)) })),
  removeMember: (id) => set((s) => ({ members: s.members.filter((m) => m.id !== id) })),

  addIncome: (item) => set((s) => ({ incomes: [...s.incomes, { ...item, id: uid('inc'), type: 'INCOME' }] })),
  updateIncome: (id, item) =>
    set((s) => ({ incomes: s.incomes.map((i) => (i.id === id ? { ...item, id, type: 'INCOME' } : i)) })),
  removeIncome: (id) => set((s) => ({ incomes: s.incomes.filter((i) => i.id !== id) })),

  addExpense: (item) => set((s) => ({ expenses: [...s.expenses, { ...item, id: uid('exp'), type: 'EXPENSE' }] })),
  updateExpense: (id, item) =>
    set((s) => ({ expenses: s.expenses.map((e) => (e.id === id ? { ...item, id, type: 'EXPENSE' } : e)) })),
  removeExpense: (id) => set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),

  addAsset: (asset) => set((s) => ({ assets: [...s.assets, { ...asset, id: uid('ast') }] })),
  updateAsset: (id, asset) =>
    set((s) => ({ assets: s.assets.map((a) => (a.id === id ? { ...asset, id } : a)) })),
  removeAsset: (id) => set((s) => ({ assets: s.assets.filter((a) => a.id !== id) })),

  addLiability: (liability) => set((s) => ({ liabilities: [...s.liabilities, { ...liability, id: uid('lia') }] })),
  updateLiability: (id, liability) =>
    set((s) => ({ liabilities: s.liabilities.map((l) => (l.id === id ? { ...liability, id } : l)) })),
  removeLiability: (id) => set((s) => ({ liabilities: s.liabilities.filter((l) => l.id !== id) })),

  addGoal: (goal) => set((s) => ({ goals: [...s.goals, { ...goal, id: uid('goal') }] })),
  updateGoal: (id, goal) =>
    set((s) => ({ goals: s.goals.map((g) => (g.id === id ? { ...goal, id } : g)) })),
  updateGoalProgress: (id, currentAmount) =>
    set((s) => ({ goals: s.goals.map((g) => (g.id === id ? { ...g, currentAmount } : g)) })),
  removeGoal: (id) => set((s) => ({ goals: s.goals.filter((g) => g.id !== id) })),

  addZakatPayment: (payment) =>
    set((s) => ({ zakatPayments: [{ ...payment, id: uid('zkt') }, ...s.zakatPayments] })),
  updateZakatPayment: (id, payment) =>
    set((s) => ({ zakatPayments: s.zakatPayments.map((z) => (z.id === id ? { ...payment, id } : z)) })),
  removeZakatPayment: (id) =>
    set((s) => ({ zakatPayments: s.zakatPayments.filter((z) => z.id !== id) })),

  saveCalculation: (record) =>
    set((s) => ({
      history: [{ ...record, id: uid('calc'), createdAt: new Date().toISOString() }, ...s.history].slice(0, 500),
    })),
  deleteCalculation: (id) => set((s) => ({ history: s.history.filter((h) => h.id !== id) })),

  updateSettings: (settings) => set((s) => ({ settings: { ...s.settings, ...settings } })),
  updateAccount: (account) => set((s) => ({ account: { ...s.account, ...account } })),
  updateNotificationSettings: (notifications) =>
    set((s) => ({ account: { ...s.account, notifications: { ...s.account.notifications, ...notifications } } })),
  clearMessage: () => set({ message: null }),

  completeOnboarding: () => set({ hasCompletedOnboarding: true }),

  // Membuang data keluarga dari memori browser begitu sesi berakhir.
  signOut: () =>
    set({ ...EMPTY_FAMILY, account: BLANK_ACCOUNT, user: null, version: 0, status: 'belum-masuk', saving: false, message: null }),

  resetToSampleData: () => set({ ...SAMPLE_FAMILY }),
  clearAllData: () => set({ ...EMPTY_FAMILY }),

  importAllData: (json) => {
    if (!canEdit(get().user)) return false;
    try {
      const parsed = JSON.parse(json);
      if (!matchesShape(parsed, BACKUP_SHAPE) || parsed.settings.goldPricePerGram <= 0) return false;
      if (parsed.zakatPayments !== undefined && !matchesShape(parsed.zakatPayments, ZAKAT_PAYMENT_SHAPE)) return false;
      // Hanya kunci data yang disalin, supaya berkas tidak bisa menimpa fungsi store.
      const next = Object.fromEntries(Object.keys(BACKUP_SHAPE).map((key) => [key, parsed[key]]));
      set({ ...next, zakatPayments: parsed.zakatPayments ?? [] });
      return true;
    } catch {
      return false;
    }
  },

  getTotalMonthlyIncome: () => sum(get().incomes, (i) => i.amount || 0),
  getTotalMonthlyExpense: () => sum(get().expenses, (e) => e.amount || 0),
  getMonthlySurplus: () => get().getTotalMonthlyIncome() - get().getTotalMonthlyExpense(),
  getTotalAssets: () => sum(get().assets, (a) => a.value || 0),
  getTotalLiabilities: () => sum(get().liabilities, (l) => l.remainingAmount || 0),
  getNetWorth: () => get().getTotalAssets() - get().getTotalLiabilities(),
  getEmergencyFundTotal: () =>
    sum(get().assets.filter((a) => ['KAS', 'TABUNGAN', 'DEPOSITO_SYARIAH'].includes(a.category)), (a) => a.value),
  getZakatableAssetsTotal: () => sum(get().assets.filter((a) => a.isZakatable), (a) => a.value),
  getHealthCheckInput: () => deriveHealthInput(toDocument(get())),
})));
