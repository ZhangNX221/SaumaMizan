import type { FamilyDocument } from './types';

const SAMPLE_ZAKAT_DATE = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

// Dipakai dua kali: menyemai database baru, dan sebagai isi tombol "Reset ke data contoh".
export const SAMPLE_FAMILY: FamilyDocument = {
  familyName: 'Keluarga Ahmad & Fatimah',
  city: 'Jakarta Selatan',
  province: 'DKI Jakarta',
  hasCompletedOnboarding: true,
  settings: {
    goldPricePerGram: 1_450_000,
    inflationAssumption: 0.045,
    currency: 'IDR',
  },
  members: [
    { id: 'mem-1', name: 'Ahmad Fauzi', relationship: 'HEAD', birthDate: '1996-05-14', occupation: 'Software Engineer', monthlyIncome: 18_000_000 },
    { id: 'mem-2', name: 'Fatimah Az-Zahra', relationship: 'SPOUSE', birthDate: '1998-09-22', occupation: 'Freelance Designer', monthlyIncome: 6_000_000 },
    { id: 'mem-3', name: 'Ibrahim (Anak Pertama)', relationship: 'CHILD', birthDate: '2021-03-10', monthlyIncome: 0 },
    { id: 'mem-4', name: 'Aisyah (Anak Kedua)', relationship: 'CHILD', birthDate: '2024-01-18', monthlyIncome: 0 },
  ],
  incomes: [
    { id: 'inc-1', title: 'Gaji Pokok Ahmad', type: 'INCOME', category: 'GAJI', amount: 18_000_000, isRecurring: true },
    { id: 'inc-2', title: 'Pemasukan Desain Fatimah', type: 'INCOME', category: 'USAHA', amount: 6_000_000, isRecurring: true },
    { id: 'inc-3', title: 'Bagi Hasil Sukuk Ritel', type: 'INCOME', category: 'INVESTASI', amount: 1_000_000, isRecurring: true },
  ],
  expenses: [
    { id: 'exp-1', title: 'Belanja Dapur & Makanan Pokok', type: 'EXPENSE', category: 'MAKANAN', amount: 5_000_000, isRecurring: true },
    { id: 'exp-2', title: 'Cicilan KPR Rumah Syariah (Murabahah)', type: 'EXPENSE', category: 'CICILAN_SYARIAH', amount: 4_500_000, isRecurring: true },
    { id: 'exp-3', title: 'Pendidikan & Daycare Ibrahim', type: 'EXPENSE', category: 'PENDIDIKAN', amount: 2_000_000, isRecurring: true },
    { id: 'exp-4', title: 'Operasional Listrik, Air & Internet', type: 'EXPENSE', category: 'TEMPAT_TINGGAL', amount: 1_800_000, isRecurring: true },
    { id: 'exp-5', title: 'Zakat, Infaq & Sedekah Rutin', type: 'EXPENSE', category: 'ZAKAT_INFAQ', amount: 1_000_000, isRecurring: true },
    { id: 'exp-6', title: 'Transportasi & Bensin', type: 'EXPENSE', category: 'TRANSPORT', amount: 1_200_000, isRecurring: true },
    { id: 'exp-7', title: 'Tabungan & Investasi Rutin', type: 'EXPENSE', category: 'TABUNGAN_INVESTASI', amount: 5_500_000, isRecurring: true },
  ],
  assets: [
    { id: 'ast-1', name: 'Tabungan Rekening Syariah (BSI)', category: 'TABUNGAN', value: 45_000_000, isZakatable: true },
    { id: 'ast-2', name: 'Deposito Syariah Mudharabah (Dana Darurat)', category: 'DEPOSITO_SYARIAH', value: 65_000_000, isZakatable: true },
    { id: 'ast-3', name: 'Logam Mulia Emas Antam (60 gram)', category: 'EMAS', value: 87_000_000, isZakatable: true },
    { id: 'ast-4', name: 'Sukuk Ritel SR019', category: 'SUKUK', value: 120_000_000, isZakatable: true },
    { id: 'ast-5', name: 'Reksadana Saham Syariah (JII)', category: 'REKSADANA_SYARIAH', value: 55_000_000, isZakatable: true },
    { id: 'ast-6', name: 'Rumah Tinggal Keluarga', category: 'PROPERTI', value: 850_000_000, isZakatable: false },
    { id: 'ast-7', name: 'Mobil Keluarga (MPV)', category: 'KENDARAAN', value: 180_000_000, isZakatable: false },
  ],
  liabilities: [
    { id: 'lia-1', name: 'Pembiayaan Rumah Murabahah BSI', type: 'MURABAHAH', creditor: 'Bank Syariah Indonesia', remainingAmount: 380_000_000, monthlyInstallment: 4_500_000, remainingMonths: 110 },
  ],
  goals: [
    { id: 'goal-1', name: 'Porsi Haji Plus Ahmad & Fatimah', type: 'HAJJ', targetAmount: 360_000_000, currentAmount: 120_000_000, targetDate: '2031-12-31', priority: 'HIGH', monthlyAllocation: 2_500_000 },
    { id: 'goal-2', name: 'Dana Pendidikan Kuliah Ibrahim', type: 'EDUCATION', targetAmount: 180_000_000, currentAmount: 40_000_000, targetDate: '2039-06-01', priority: 'HIGH', monthlyAllocation: 1_500_000 },
    { id: 'goal-3', name: 'Dana Pensiun Mandiri Syariah', type: 'RETIREMENT', targetAmount: 3_500_000_000, currentAmount: 175_000_000, targetDate: '2051-05-14', priority: 'MEDIUM', monthlyAllocation: 2_000_000 },
  ],
  zakatPayments: [
    { id: 'zkt-1', type: 'MAL', amount: 9_300_000, paidAt: SAMPLE_ZAKAT_DATE, recipient: 'BAZNAS', notes: 'Zakat mal tahunan atas kas, deposito, emas, dan sukuk' },
  ],
  history: [],
};

export const EMPTY_FAMILY: FamilyDocument = {
  familyName: 'Keluarga Baru',
  city: 'Jakarta',
  province: 'DKI Jakarta',
  hasCompletedOnboarding: false,
  settings: { goldPricePerGram: 1_450_000, inflationAssumption: 0.045, currency: 'IDR' },
  members: [],
  incomes: [],
  expenses: [],
  assets: [],
  liabilities: [],
  goals: [],
  zakatPayments: [],
  history: [],
};
