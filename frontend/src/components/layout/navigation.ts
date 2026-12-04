import {
  Building2,
  Coins,
  DatabaseBackup,
  FileSpreadsheet,
  GraduationCap,
  HeartPulse,
  History,
  Hourglass,
  KeyRound,
  LayoutDashboard,
  Network,
  Percent,
  Plane,
  Scale,
  Settings,
  ShieldCheck,
  Sliders,
  TrendingUp,
  Users,
  UsersRound,
  Wallet,
} from 'lucide-react';
import type { UserRole } from '@/lib/types';

export interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  desc: string;
  /** Hanya tampil untuk admin keluarga; halamannya sendiri tetap menolak anggota. */
  adminOnly?: boolean;
}

export interface NavSection {
  heading: string;
  items: NavItem[];
}

/** Satu-satunya definisi menu. Sidebar desktop dan lembar menu mobile membacanya. */
export const NAV_SECTIONS: NavSection[] = [
  {
    heading: 'Menu Utama',
    items: [
      { title: 'Beranda', href: '/dashboard', icon: LayoutDashboard, desc: 'Ringkasan finansial keluarga' },
      { title: 'Cek Keuangan', href: '/kalkulator/health-check', icon: HeartPulse, desc: 'Audit 5 rasio finansial' },
      { title: 'Log Aktivitas', href: '/aktivitas', icon: History, desc: 'Siapa mengubah apa', adminOnly: true },
    ],
  },
  {
    heading: 'Kalkulator Syariah',
    items: [
      { title: 'Hitung Zakat', href: '/kalkulator/zakat', icon: Coins, desc: 'Zakat mal, profesi & fitrah' },
      { title: 'Dana Pensiun', href: '/kalkulator/dana-pensiun', icon: Hourglass, desc: 'Simulasi hari tua syariah' },
      { title: 'Simulasi Investasi', href: '/kalkulator/investasi', icon: TrendingUp, desc: 'Pertumbuhan bagi hasil & risiko' },
      { title: 'Cicilan Syariah', href: '/kalkulator/cicilan-syariah', icon: Scale, desc: 'Simulasi jual-beli syariah' },
      { title: 'Bagi Waris', href: '/kalkulator/waris-faraid', icon: Network, desc: 'Pembagian porsi waris' },
      { title: 'Tabungan Haji', href: '/kalkulator/haji-umrah', icon: Plane, desc: 'Rencana haji & umrah' },
    ],
  },
  {
    heading: 'Finansial Keluarga',
    items: [
      { title: 'Arus Kas', href: '/kalkulator/arus-kas', icon: Wallet, desc: 'Pemasukan & pengeluaran' },
      { title: 'Total Harta', href: '/kalkulator/kekayaan', icon: Building2, desc: 'Aset dikurangi utang' },
      { title: 'Dana Darurat', href: '/kalkulator/dana-darurat', icon: ShieldCheck, desc: 'Cadangan 3 sampai 15 bulan' },
      { title: 'Dana Pendidikan', href: '/kalkulator/dana-pendidikan', icon: GraduationCap, desc: 'Biaya sekolah & kuliah' },
      { title: 'Hitung Inflasi', href: '/kalkulator/inflasi', icon: Percent, desc: 'Dampak nilai uang masa depan' },
      { title: 'Laporan', href: '/laporan', icon: FileSpreadsheet, desc: 'Laporan tersimpan & riwayat hitungan' },
    ],
  },
  {
    heading: 'Pengaturan',
    items: [
      { title: 'Profil Keluarga', href: '/pengaturan', icon: Users, desc: 'Identitas & anggota keluarga' },
      { title: 'Akun Saya', href: '/pengaturan/akun', icon: Settings, desc: 'Kontak & notifikasi' },
      { title: 'Keamanan', href: '/pengaturan/keamanan', icon: KeyRound, desc: 'Kata sandi & sesi' },
      { title: 'Manajemen User', href: '/pengguna', icon: UsersRound, desc: 'Akun dan peran keluarga', adminOnly: true },
      { title: 'Parameter Syariah', href: '/pengaturan/parameter', icon: Sliders, desc: 'Harga emas & asumsi inflasi' },
      { title: 'Cadangkan Data', href: '/pengaturan/data', icon: DatabaseBackup, desc: 'Unduh, pulihkan & reset data' },
    ],
  },
];

/** Menyaring per butir, bukan per kelompok, supaya menu admin bisa menyatu di kelompok biasa. */
export const visibleSections = (role: UserRole | undefined): NavSection[] =>
  NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => !item.adminOnly || role === 'ADMIN'),
  })).filter((section) => section.items.length > 0);

export const isCurrent = (pathname: string, href: string) => pathname === href;
