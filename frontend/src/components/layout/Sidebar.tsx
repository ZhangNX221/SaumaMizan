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
  Compass,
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
        { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { title: 'Onboarding Wizard', href: '/onboarding', icon: Compass, badge: 'Setup' },
        { title: 'Cek Kesehatan Keuangan', href: '/kalkulator/health-check', icon: HeartPulse },
      ],
    },
    {
      heading: 'Kalkulator Syariah',
      items: [
        { title: 'Kalkulator Zakat', href: '/kalkulator/zakat', icon: Coins, badge: 'Wajib' },
        { title: 'Dana Pensiun Syariah', href: '/kalkulator/dana-pensiun', icon: Hourglass },
        { title: 'Investasi & Profil Risiko', href: '/kalkulator/investasi', icon: TrendingUp },
        { title: 'Cicilan Murabahah', href: '/kalkulator/cicilan-syariah', icon: Scale },
        { title: 'Waris Islam (Faraid)', href: '/kalkulator/waris-faraid', icon: Sparkles },
        { title: 'Haji & Umrah', href: '/kalkulator/haji-umrah', icon: Plane },
      ],
    },
    {
      heading: 'Finansial Keluarga',
      items: [
        { title: 'Arus Kas & Budgeting', href: '/kalkulator/arus-kas', icon: Wallet },
        { title: 'Kekayaan Bersih', href: '/kalkulator/kekayaan', icon: Building2 },
        { title: 'Dana Darurat', href: '/kalkulator/dana-darurat', icon: ShieldCheck },
        { title: 'Dana Pendidikan Anak', href: '/kalkulator/dana-pendidikan', icon: GraduationCap },
        { title: 'Kenaikan Inflasi', href: '/kalkulator/inflasi', icon: Percent },
      ],
    },
    {
      heading: 'Laporan',
      items: [
        { title: 'Laporan Keuangan', href: '/laporan', icon: FileSpreadsheet },
        { title: 'Riwayat Kalkulasi', href: '/riwayat', icon: History },
      ],
    },
    {
      heading: 'Pengaturan',
      items: [
        { title: 'Pengaturan Profil', href: '/pengaturan?tab=profil', icon: Users },
        { title: 'Pengaturan Akun', href: '/pengaturan?tab=akun', icon: Settings },
      ],
    },
  ];

  const searchParams = useSearchParams();
  const currentTab = searchParams.get('tab') || 'profil';

  return (
    <aside className="hidden w-60 shrink-0 border-r border-gray-200 bg-white md:block">
      <div className="flex h-full flex-col justify-between overflow-y-auto py-5 px-3">
        <div className="space-y-6">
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
                      className={`group flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-900 font-semibold'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-emerald-700' : 'text-gray-400 group-hover:text-gray-600'
                          }`}
                        />
                        <span>{item.title}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            isActive
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-gray-100 text-gray-500'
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

        {/* Compliance footer */}
        <div className="mt-6 px-3 py-3 text-center">
          <p className="text-[11px] font-medium text-gray-400">
            100% Prinsip Syariah
          </p>
          <p className="mt-0.5 text-[10px] text-gray-300">
            Bebas Riba, Gharar & Maysir
          </p>
        </div>
      </div>
    </aside>
  );
}
