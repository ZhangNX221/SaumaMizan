'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  LayoutDashboard,
  HeartPulse,
  Coins,
  Hourglass,
  TrendingUp,
  Wallet,
  Building2,
  ShieldCheck,
  GraduationCap,
  Scale,
  Percent,
  Plane,
  FileSpreadsheet,
  History,
  Sparkles,
  Settings,
  Users,
} from 'lucide-react';


interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

interface NavSection {
  heading: string;
  items: NavItem[];
}

export function Sidebar() {
  const pathname = usePathname();

  const sections: NavSection[] = [
    {
      heading: 'Menu Utama',
      items: [
        { title: 'Beranda', href: '/dashboard', icon: LayoutDashboard },
        { title: 'Cek Keuangan', href: '/kalkulator/health-check', icon: HeartPulse },
      ],
    },
    {
      heading: 'Kalkulator Syariah',
      items: [
        { title: 'Hitung Zakat', href: '/kalkulator/zakat', icon: Coins, badge: 'Wajib' },
        { title: 'Dana Pensiun', href: '/kalkulator/dana-pensiun', icon: Hourglass },
        { title: 'Simulasi Investasi', href: '/kalkulator/investasi', icon: TrendingUp },
        { title: 'Cicilan Syariah', href: '/kalkulator/cicilan-syariah', icon: Scale },
        { title: 'Bagi Waris', href: '/kalkulator/waris-faraid', icon: Sparkles },
        { title: 'Tabungan Haji', href: '/kalkulator/haji-umrah', icon: Plane },
      ],
    },
    {
      heading: 'Finansial Keluarga',
      items: [
        { title: 'Arus Kas', href: '/kalkulator/arus-kas', icon: Wallet },
        { title: 'Total Harta', href: '/kalkulator/kekayaan', icon: Building2 },
        { title: 'Dana Darurat', href: '/kalkulator/dana-darurat', icon: ShieldCheck },
        { title: 'Dana Pendidikan', href: '/kalkulator/dana-pendidikan', icon: GraduationCap },
        { title: 'Hitung Inflasi', href: '/kalkulator/inflasi', icon: Percent },
      ],
    },
    {
      heading: 'Laporan',
      items: [
        { title: 'Laporan Keuangan', href: '/laporan', icon: FileSpreadsheet },
        { title: 'Riwayat Hitungan', href: '/riwayat', icon: History },
      ],
    },
    {
      heading: 'Pengaturan',
      items: [
        { title: 'Profil Keluarga', href: '/pengaturan?tab=profil', icon: Users },
        { title: 'Atur Akun', href: '/pengaturan?tab=akun', icon: Settings },
      ],
    },
  ];

  const searchParams = useSearchParams();
  const currentTab = searchParams.get('tab') || 'profil';

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 border-r border-gray-200 bg-white md:block">
      <div className="flex h-full flex-col overflow-y-auto py-5 px-3 space-y-6">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-0.5">
            <h4 className="px-3 pb-1 text-[11px] font-semibold tracking-wider uppercase text-gray-400">
              {section.heading}
            </h4>
            <nav className="space-y-px">
              {section.items.map((item) => {
                let isActive = false;
                if (item.href.startsWith('/pengaturan')) {
                  const isSettingsPath = pathname === '/pengaturan' || pathname === '/profil';
                  if (item.href.includes('tab=akun')) {
                    isActive = isSettingsPath && currentTab === 'akun';
                  } else {
                    isActive = isSettingsPath && currentTab === 'profil';
                  }
                } else {
                  isActive = pathname === item.href;
                }
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-active={isActive ? 'true' : undefined}
                    className={`group flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-900 font-semibold dark:bg-emerald-500/10 dark:text-emerald-400'
                        : 'bg-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-gray-400 group-hover:text-gray-600 dark:text-slate-400 dark:group-hover:text-slate-200'
                        }`}
                      />
                      <span>{item.title}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          isActive
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-gray-100 text-gray-500 dark:bg-slate-800/80 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  );
}
