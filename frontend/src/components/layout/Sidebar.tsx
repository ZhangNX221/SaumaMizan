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
  badgeColor?: string;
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
        {
          title: 'Dashboard',
          href: '/dashboard',
          icon: LayoutDashboard,
        },
        {
          title: 'Onboarding Wizard',
          href: '/onboarding',
          icon: Compass,
          badge: 'Setup',
          badgeColor: 'bg-emerald-100 text-emerald-800',
        },
        {
          title: 'Cek Kesehatan Keuangan',
          href: '/kalkulator/health-check',
          icon: HeartPulse,
          badge: 'Audit',
          badgeColor: 'bg-teal-100 text-teal-800',
        },
      ],
    },
    {
      heading: 'Kalkulator Syariah',
      items: [
        {
          title: 'Kalkulator Zakat',
          href: '/kalkulator/zakat',
          icon: Coins,
          badge: 'Wajib',
          badgeColor: 'bg-amber-100 text-amber-800',
        },
        {
          title: 'Dana Pensiun Syariah',
          href: '/kalkulator/dana-pensiun',
          icon: Hourglass,
        },
        {
          title: 'Investasi & Profil Risiko',
          href: '/kalkulator/investasi',
          icon: TrendingUp,
        },
        {
          title: 'Cicilan Murabahah',
          href: '/kalkulator/cicilan-syariah',
          icon: Scale,
        },
        {
          title: 'Waris Islam (Faraid)',
          href: '/kalkulator/waris-faraid',
          icon: Sparkles,
        },
        {
          title: 'Haji & Umrah',
          href: '/kalkulator/haji-umrah',
          icon: Plane,
        },
      ],
    },
    {
      heading: 'Finansial Keluarga',
      items: [
        {
          title: 'Arus Kas & Budgeting',
          href: '/kalkulator/arus-kas',
          icon: Wallet,
        },
        {
          title: 'Kekayaan Bersih',
          href: '/kalkulator/kekayaan',
          icon: Building2,
        },
        {
          title: 'Dana Darurat',
          href: '/kalkulator/dana-darurat',
          icon: ShieldCheck,
        },
        {
          title: 'Dana Pendidikan Anak',
          href: '/kalkulator/dana-pendidikan',
          icon: GraduationCap,
        },
        {
          title: 'Kenaikan Inflasi',
          href: '/kalkulator/inflasi',
          icon: Percent,
        },
      ],
    },
    {
      heading: 'Laporan & Dokumen',
      items: [
        {
          title: 'Laporan Keuangan',
          href: '/laporan',
          icon: FileSpreadsheet,
        },
        {
          title: 'Riwayat Kalkulasi',
          href: '/riwayat',
          icon: History,
        },
      ],
    },
    {
      heading: 'Pengaturan',
      items: [
        {
          title: 'Pengaturan Profil',
          href: '/pengaturan?tab=profil',
          icon: Users,
        },
        {
          title: 'Pengaturan Akun',
          href: '/pengaturan?tab=akun',
          icon: Settings,
        },
      ],
    },
  ];

  const searchParams = useSearchParams();
  const currentTab = searchParams.get('tab') || 'profil';

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:block">
      <div className="flex h-full flex-col justify-between overflow-y-auto p-4">
        <div className="space-y-6">
          {sections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <h4 className="px-3 text-[11px] font-bold tracking-wider uppercase text-slate-600">
                {section.heading}
              </h4>
              <nav className="space-y-1">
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
                      className={`group flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-700/20'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >

                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive ? 'text-white' : 'text-slate-600 group-hover:text-emerald-600'
                          }`}
                        />
                        <span>{item.title}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                            isActive ? 'bg-emerald-800 text-emerald-100' : item.badgeColor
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

        {/* Sharia Compliance Badge */}
        <div className="mt-8 rounded-xl border border-emerald-100 bg-gradient-to-b from-emerald-50/60 to-emerald-50/30 p-3 text-center">
          <p className="text-[11px] font-bold text-emerald-900 flex items-center justify-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            100% Prinsip Syariah
          </p>
          <p className="mt-0.5 text-[10px] text-emerald-700">
            Bebas Riba, Gharar & Maysir. Berpedoman pada fatwa DSN-MUI.
          </p>
        </div>
      </div>
    </aside>
  );
}
