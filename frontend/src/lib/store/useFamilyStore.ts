import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  FamilyMember,
  CashFlowItem,
  AssetItem,
  LiabilityItem,
  FinancialGoal,
  CalculationRecord,
  AppSettings,
  AccountInfo,
  AccountNotificationSettings,
} from '../types';

interface FamilyStoreState {
  familyName: string;
  city: string;
  province: string;
  members: FamilyMember[];
  incomes: CashFlowItem[];
  expenses: CashFlowItem[];
  assets: AssetItem[];
  liabilities: LiabilityItem[];
  goals: FinancialGoal[];
  history: CalculationRecord[];
  settings: AppSettings;
  account: AccountInfo;
  hasCompletedOnboarding: boolean;

  // Actions
  updateFamilyProfile: (name: string, city: string, province: string) => void;
  addMember: (member: Omit<FamilyMember, 'id'>) => void;
  removeMember: (id: string) => void;
  addIncome: (item: Omit<CashFlowItem, 'id' | 'type'>) => void;
  removeIncome: (id: string) => void;
  addExpense: (item: Omit<CashFlowItem, 'id' | 'type'>) => void;
  removeExpense: (id: string) => void;
  addAsset: (asset: Omit<AssetItem, 'id'>) => void;
  removeAsset: (id: string) => void;
  addLiability: (liability: Omit<LiabilityItem, 'id'>) => void;
  removeLiability: (id: string) => void;
  addGoal: (goal: Omit<FinancialGoal, 'id'>) => void;
  updateGoalProgress: (id: string, currentAmount: number) => void;
  removeGoal: (id: string) => void;
  saveCalculation: (record: Omit<CalculationRecord, 'id' | 'createdAt'>) => void;
  deleteCalculation: (id: string) => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  updateAccount: (account: Partial<AccountInfo>) => void;
  updateNotificationSettings: (notifications: Partial<AccountNotificationSettings>) => void;
  completeOnboarding: () => void;
  resetToSampleData: () => void;
  clearAllData: () => void;
  importAllData: (jsonData: string) => boolean;


  // Computed Selectors
  getTotalMonthlyIncome: () => number;
  getTotalMonthlyExpense: () => number;
  getMonthlySurplus: () => number;
  getTotalAssets: () => number;
  getTotalLiabilities: () => number;
  getNetWorth: () => number;
  getEmergencyFundTotal: () => number;
  getZakatableAssetsTotal: () => number;
}

const DEFAULT_SAMPLE_DATA = {
  familyName: 'Keluarga Ahmad & Fatimah',
  city: 'Jakarta Selatan',
  province: 'DKI Jakarta',
  hasCompletedOnboarding: true,
  settings: {
    goldPricePerGram: 1_450_000,
    inflationAssumption: 0.045,
    currency: 'IDR',
    theme: 'light' as const,
  },
  account: {
    name: 'Ahmad Fauzi',
    email: 'ahmad.fauzi@saumafin.id',
    phone: '+62 812-3456-7890',
    role: 'Kepala Finansial Keluarga',
    twoFactorEnabled: true,
    notifications: {
      zakatHaul: true,
      deficitWarning: true,
      dailyHadith: true,
      hajjReminder: true,
    },
  },
  members: [
    {
      id: 'mem-1',
      name: 'Ahmad Fauzi',
      relationship: 'HEAD' as const,
      birthDate: '1996-05-14',
      occupation: 'Software Engineer',
      monthlyIncome: 18_000_000,
    },
    {
      id: 'mem-2',
      name: 'Fatimah Az-Zahra',
      relationship: 'SPOUSE' as const,
      birthDate: '1998-09-22',
      occupation: 'Freelance Designer',
      monthlyIncome: 6_000_000,
    },
    {
      id: 'mem-3',
      name: 'Ibrahim (Anak Pertama)',
      relationship: 'CHILD' as const,
      birthDate: '2021-03-10',
      monthlyIncome: 0,
    },
    {
      id: 'mem-4',
      name: 'Aisyah (Anak Kedua)',
      relationship: 'CHILD' as const,
      birthDate: '2024-01-18',
      monthlyIncome: 0,
    },
  ],
  incomes: [
    {
      id: 'inc-1',
      title: 'Gaji Pokok Ahmad',
      type: 'INCOME' as const,
      category: 'GAJI' as const,
      amount: 18_000_000,
      isRecurring: true,
    },
    {
      id: 'inc-2',
      title: 'Pemasukan Desain Fatimah',
      type: 'INCOME' as const,
      category: 'USAHA' as const,
      amount: 6_000_000,
      isRecurring: true,
    },
    {
      id: 'inc-3',
      title: 'Bagi Hasil Sukuk Ritel',
      type: 'INCOME' as const,
      category: 'INVESTASI' as const,
      amount: 1_000_000,
      isRecurring: true,
    },
  ],
  expenses: [
    {
      id: 'exp-1',
      title: 'Belanja Dapur & Makanan Pokok',
      type: 'EXPENSE' as const,
      category: 'MAKANAN' as const,
      amount: 5_000_000,
      isRecurring: true,
    },
    {
      id: 'exp-2',
      title: 'Cicilan KPR Rumah Syariah (Murabahah)',
      type: 'EXPENSE' as const,
      category: 'CICILAN_SYARIAH' as const,
      amount: 4_500_000,
      isRecurring: true,
    },
    {
      id: 'exp-3',
      title: 'Pendidikan & Daycare Ibrahim',
      type: 'EXPENSE' as const,
      category: 'PENDIDIKAN' as const,
      amount: 2_000_000,
      isRecurring: true,
    },
    {
      id: 'exp-4',
      title: 'Operasional Listrik, Air & Internet',
      type: 'EXPENSE' as const,
      category: 'TEMPAT_TINGGAL' as const,
      amount: 1_800_000,
      isRecurring: true,
    },
    {
      id: 'exp-5',
      title: 'Zakat, Infaq & Sedekah Rutin',
      type: 'EXPENSE' as const,
      category: 'ZAKAT_INFAQ' as const,
      amount: 1_000_000,
      isRecurring: true,
    },
    {
      id: 'exp-6',
      title: 'Transportasi & Bensin',
      type: 'EXPENSE' as const,
      category: 'TRANSPORT' as const,
      amount: 1_200_000,
      isRecurring: true,
    },
    {
      id: 'exp-7',
      title: 'Tabungan & Investasi Rutin',
      type: 'EXPENSE' as const,
      category: 'TABUNGAN_INVESTASI' as const,
      amount: 5_500_000,
      isRecurring: true,
    },
  ],
  assets: [
    {
      id: 'ast-1',
      name: 'Tabungan Rekening Syariah (BSI)',
      category: 'TABUNGAN' as const,
      value: 45_000_000,
      isZakatable: true,
    },
    {
      id: 'ast-2',
      name: 'Deposito Syariah Mudharabah (Dana Darurat)',
      category: 'DEPOSITO_SYARIAH' as const,
      value: 65_000_000,
      isZakatable: true,
    },
    {
      id: 'ast-3',
      name: 'Logam Mulia Emas Antam (60 gram)',
      category: 'EMAS' as const,
      value: 87_000_000,
      isZakatable: true,
    },
    {
      id: 'ast-4',
      name: 'Sukuk Ritel SR019',
      category: 'SUKUK' as const,
      value: 120_000_000,
      isZakatable: true,
    },
    {
      id: 'ast-5',
      name: 'Reksadana Saham Syariah (JII)',
      category: 'REKSADANA_SYARIAH' as const,
      value: 55_000_000,
      isZakatable: true,
    },
    {
      id: 'ast-6',
      name: 'Rumah Tinggal Keluarga',
      category: 'PROPERTI' as const,
      value: 850_000_000,
      isZakatable: false,
    },
    {
      id: 'ast-7',
      name: 'Mobil Keluarga (MPV)',
      category: 'KENDARAAN' as const,
      value: 180_000_000,
      isZakatable: false,
    },
  ],
  liabilities: [
    {
      id: 'lia-1',
      name: 'Pembiayaan Rumah Murabahah BSI',
      type: 'MURABAHAH' as const,
      creditor: 'Bank Syariah Indonesia',
      remainingAmount: 380_000_000,
      monthlyInstallment: 4_500_000,
      remainingMonths: 110,
    },
  ],
  goals: [
    {
      id: 'goal-1',
      name: 'Porsi Haji Plus Ahmad & Fatimah',
      type: 'HAJJ' as const,
      targetAmount: 360_000_000,
      currentAmount: 120_000_000,
      targetDate: '2031-12-31',
      priority: 'HIGH' as const,
      monthlyAllocation: 2_500_000,
    },
    {
      id: 'goal-2',
      name: 'Dana Pendidikan Kuliah Ibrahim',
      type: 'EDUCATION' as const,
      targetAmount: 180_000_000,
      currentAmount: 40_000_000,
      targetDate: '2039-06-01',
      priority: 'HIGH' as const,
      monthlyAllocation: 1_500_000,
    },
    {
      id: 'goal-3',
      name: 'Dana Pensiun Mandiri Syariah',
      type: 'RETIREMENT' as const,
      targetAmount: 3_500_000_000,
      currentAmount: 175_000_000,
      targetDate: '2051-05-14',
      priority: 'MEDIUM' as const,
      monthlyAllocation: 2_000_000,
    },
  ],
  history: [],
};

export const useFamilyStore = create<FamilyStoreState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_SAMPLE_DATA,

      updateFamilyProfile: (familyName, city, province) =>
        set({ familyName, city, province }),

      addMember: (member) =>
        set((state) => ({
          members: [...state.members, { ...member, id: `mem-${Date.now()}` }],
        })),

      removeMember: (id) =>
        set((state) => ({
          members: state.members.filter((m) => m.id !== id),
        })),

      addIncome: (item) =>
        set((state) => ({
          incomes: [
            ...state.incomes,
            { ...item, id: `inc-${Date.now()}`, type: 'INCOME' },
          ],
        })),

      removeIncome: (id) =>
        set((state) => ({
          incomes: state.incomes.filter((i) => i.id !== id),
        })),

      addExpense: (item) =>
        set((state) => ({
          expenses: [
            ...state.expenses,
            { ...item, id: `exp-${Date.now()}`, type: 'EXPENSE' },
          ],
        })),

      removeExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),

      addAsset: (asset) =>
        set((state) => ({
          assets: [...state.assets, { ...asset, id: `ast-${Date.now()}` }],
        })),

      removeAsset: (id) =>
        set((state) => ({
          assets: state.assets.filter((a) => a.id !== id),
        })),

      addLiability: (liability) =>
        set((state) => ({
          liabilities: [
            ...state.liabilities,
            { ...liability, id: `lia-${Date.now()}` },
          ],
        })),

      removeLiability: (id) =>
        set((state) => ({
          liabilities: state.liabilities.filter((l) => l.id !== id),
        })),

      addGoal: (goal) =>
        set((state) => ({
          goals: [...state.goals, { ...goal, id: `goal-${Date.now()}` }],
        })),

      updateGoalProgress: (id, currentAmount) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, currentAmount } : g
          ),
        })),

      removeGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),

      saveCalculation: (record) =>
        set((state) => ({
          history: [
            {
              ...record,
              id: `calc-${Date.now()}`,
              createdAt: new Date().toISOString(),
            },
            ...state.history,
          ],
        })),

      deleteCalculation: (id) =>
        set((state) => ({
          history: state.history.filter((h) => h.id !== id),
        })),

      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      updateAccount: (accountData) =>
        set((state) => ({
          account: { ...state.account, ...accountData },
        })),

      updateNotificationSettings: (notifs) =>
        set((state) => ({
          account: {
            ...state.account,
            notifications: { ...state.account.notifications, ...notifs },
          },
        })),

      completeOnboarding: () => set({ hasCompletedOnboarding: true }),

      resetToSampleData: () => set({ ...DEFAULT_SAMPLE_DATA }),

      clearAllData: () =>
        set({
          familyName: 'Keluarga Baru',
          city: 'Jakarta',
          province: 'DKI Jakarta',
          members: [],
          incomes: [],
          expenses: [],
          assets: [],
          liabilities: [],
          goals: [],
          history: [],
          hasCompletedOnboarding: false,
        }),

      importAllData: (jsonData: string) => {
        try {
          const parsed = JSON.parse(jsonData);
          if (parsed && typeof parsed === 'object') {
            set((state) => ({
              ...state,
              ...parsed,
            }));
            return true;
          }
          return false;
        } catch {
          return false;
        }
      },


      getTotalMonthlyIncome: () => {
        return get().incomes.reduce((acc, i) => acc + (i.amount || 0), 0);
      },

      getTotalMonthlyExpense: () => {
        return get().expenses.reduce((acc, e) => acc + (e.amount || 0), 0);
      },

      getMonthlySurplus: () => {
        return get().getTotalMonthlyIncome() - get().getTotalMonthlyExpense();
      },

      getTotalAssets: () => {
        return get().assets.reduce((acc, a) => acc + (a.value || 0), 0);
      },

      getTotalLiabilities: () => {
        return get().liabilities.reduce(
          (acc, l) => acc + (l.remainingAmount || 0),
          0
        );
      },

      getNetWorth: () => {
        return get().getTotalAssets() - get().getTotalLiabilities();
      },

      getEmergencyFundTotal: () => {
        return get()
          .assets.filter(
            (a) =>
              a.category === 'KAS' ||
              a.category === 'TABUNGAN' ||
              a.category === 'DEPOSITO_SYARIAH'
          )
          .reduce((acc, a) => acc + a.value, 0);
      },

      getZakatableAssetsTotal: () => {
        return get()
          .assets.filter((a) => a.isZakatable)
          .reduce((acc, a) => acc + a.value, 0);
      },
    }),
    {
      name: 'saumafin_family_storage_v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
