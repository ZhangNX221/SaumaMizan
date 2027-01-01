export type HealthCategory = 'CRITICAL' | 'UNHEALTHY' | 'FAIR' | 'HEALTHY' | 'VERY_HEALTHY';

export type ZakatType = 'MAL' | 'PROFESI' | 'FITRAH' | 'SAHAM';

export type RiskProfileType = 'CONSERVATIVE' | 'MODERATE' | 'AGGRESSIVE';

export interface FamilyMember {
  id: string;
  name: string;
  relationship: 'HEAD' | 'SPOUSE' | 'CHILD' | 'DEPENDENT';
  birthDate?: string;
  occupation?: string;
  monthlyIncome: number;
}

export interface CashFlowItem {
  id: string;
  title: string;
  type: 'INCOME' | 'EXPENSE';
  category: 
    | 'GAJI' | 'USAHA' | 'INVESTASI' | 'LAINNYA' // Income
    | 'KEBUTUHAN_POKOK' | 'TEMPAT_TINGGAL' | 'MAKANAN' | 'TRANSPORT' 
    | 'PENDIDIKAN' | 'KESEHATAN' | 'KEINGINAN' | 'TABUNGAN_INVESTASI' 
    | 'ZAKAT_INFAQ' | 'CICILAN_SYARIAH' | 'LAINNYA_PENGELUARAN';
  amount: number;
  isRecurring: boolean;
}

export interface AssetItem {
  id: string;
  name: string;
  category: 'KAS' | 'TABUNGAN' | 'DEPOSITO_SYARIAH' | 'EMAS' | 'REKSADANA_SYARIAH' | 'SAHAM_SYARIAH' | 'SUKUK' | 'PROPERTI' | 'KENDARAAN' | 'USAHA' | 'PIUTANG';
  value: number;
  isZakatable: boolean;
  notes?: string;
}

export interface LiabilityItem {
  id: string;
  name: string;
  type: 'MURABAHAH' | 'MMQ' | 'IJARAH' | 'QARDH_HASAN' | 'LAINNYA';
  creditor: string;
  remainingAmount: number;
  monthlyInstallment: number;
  remainingMonths: number;
}

export interface FinancialGoal {
  id: string;
  name: string;
  type: 'HOUSE' | 'HAJJ' | 'UMRAH' | 'EDUCATION' | 'RETIREMENT' | 'EMERGENCY_FUND' | 'VEHICLE' | 'OTHER';
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  monthlyAllocation: number;
}

export interface HealthCheckResult {
  totalScore: number;
  category: HealthCategory;
  categoryLabel: string;
  emergencyScore: number;
  debtScore: number;
  savingsScore: number;
  investmentScore: number;
  zakatScore: number;
  radarData: Array<{ metric: string; score: number; ideal: number }>;
  recommendations: Array<{
    area: string;
    level: 'CRITICAL' | 'WARNING' | 'GOOD' | 'EXCELLENT';
    title: string;
    advice: string;
    actionUrl?: string;
  }>;
  calculatedAt: string;
}

export interface ZakatPaymentRecord {
  id: string;
  type: 'MAL' | 'PROFESI' | 'FITRAH';
  amount: number;
  paidAt: string; // YYYY-MM-DD
  recipient?: string;
  notes?: string;
}

export interface CalculationRecord {
  id: string;
  calculatorType: 
    | 'HEALTH_CHECK' 
    | 'ZAKAT' 
    | 'RETIREMENT' 
    | 'EMERGENCY' 
    | 'INVESTMENT' 
    | 'MURABAHAH' 
    | 'FARAID' 
    | 'EDUCATION' 
    | 'INFLATION' 
    | 'HAJJ_UMRAH';
  title: string;
  summary: string;
  inputData: Record<string, unknown>;
  resultData: Record<string, unknown>;
  createdAt: string;
}

export interface AccountNotificationSettings {
  zakatHaul: boolean;
  deficitWarning: boolean;
  dailyHadith: boolean;
  hajjReminder: boolean;
}

export type UserRole = 'ADMIN' | 'ANGGOTA';

export const ROLE_LABEL: Record<UserRole, string> = {
  ADMIN: 'Admin Keluarga',
  ANGGOTA: 'Anggota Keluarga',
};

export interface AccountInfo {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  notifications: AccountNotificationSettings;
}

export interface AppSettings {
  goldPricePerGram: number; // dalam rupiah
  inflationAssumption: number; // contoh: 0.045 untuk 4,5%
  currency: string;
}

/** Seluruh data satu keluarga. Bentuk ini dipakai sama persis oleh store, API, dan database. */
export interface FamilyDocument {
  familyName: string;
  city: string;
  province: string;
  hasCompletedOnboarding: boolean;
  settings: AppSettings;
  members: FamilyMember[];
  incomes: CashFlowItem[];
  expenses: CashFlowItem[];
  assets: AssetItem[];
  liabilities: LiabilityItem[];
  goals: FinancialGoal[];
  zakatPayments: ZakatPaymentRecord[];
  history: CalculationRecord[];
}

export interface AppUser {
  id: string;
  username: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  mustChangePassword: boolean;
  createdAt: string;
  lastSeenAt: string | null;
}

export interface ActivityEntry {
  id: number;
  userName: string;
  action: string;
  detail: string;
  createdAt: string;
}

/**
 * Dipakai halaman server dan komponen klien sekaligus. Harus tinggal di modul netral:
 * nilai yang diekspor komponen 'use client' berubah jadi referensi klien di sisi server.
 */
export const ACTIVITY_PAGE_SIZE = 50;

export interface ReportSummary {
  id: string;
  title: string;
  period: string;
  createdBy: string;
  createdAt: string;
}

