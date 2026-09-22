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

export interface AccountInfo {
  name: string;
  email: string;
  phone: string;
  role: string;
  twoFactorEnabled: boolean;
  notifications: AccountNotificationSettings;
}

export interface AppSettings {
  goldPricePerGram: number; // in IDR
  inflationAssumption: number; // default e.g. 0.045 (4.5%)
  currency: string;
  theme: 'light' | 'dark' | 'system';
}

