'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  HeartPulse,
  Menu,
  X,
  Coins,
  Users,
  Hourglass,
  TrendingUp,
  Scale,
  Sparkles,
  Plane,
  Wallet,
  Building2,
  ShieldCheck,
  GraduationCap,
  Percent,
  FileSpreadsheet,
  History,
  Settings,
  ChevronRight,
} from 'lucide-react';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const emptySubscribe = () => () => {};

export function MobileNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { familyName } = useFamilyStore();

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const sidebarSections = [
    {
      heading: 'Menu Utama',
      items: [
        { title: 'Beranda', href: '/dashboard', icon: LayoutDashboard, desc: 'Ringkasan finansial keluarga' },
        { title: 'Cek Keuangan', href: '/kalkulator/health-check', icon: HeartPulse, desc: 'Audit 5 rasio finansial' },
      ],
    },
    {
      heading: 'Kalkulator Syariah',
      items: [
        { title: 'Hitung Zakat', href: '/kalkulator/zakat', icon: Coins, badge: 'Wajib', desc: 'Zakat mal, profesi & fitrah' },
        { title: 'Dana Pensiun', href: '/kalkulator/dana-pensiun', icon: Hourglass, desc: 'Simulasi hari tua syariah' },
        { title: 'Simulasi Investasi', href: '/kalkulator/investasi', icon: TrendingUp, desc: 'Compound return & risiko' },
        { title: 'Cicilan Syariah', href: '/kalkulator/cicilan-syariah', icon: Scale, desc: 'Simulasi jual-beli syariah' },
        { title: 'Bagi Waris', href: '/kalkulator/waris-faraid', icon: Sparkles, desc: 'Pembagian porsi waris' },
        { title: 'Tabungan Haji', href: '/kalkulator/haji-umrah', icon: Plane, desc: 'Rencana haji & umrah' },
      ],
    },
    {
      heading: 'Finansial Keluarga',
      items: [
        { title: 'Arus Kas', href: '/kalkulator/arus-kas', icon: Wallet, desc: 'Pemasukan & pengeluaran' },
        { title: 'Total Harta', href: '/kalkulator/kekayaan', icon: Building2, desc: 'Aset dikurangi utang' },
        { title: 'Dana Darurat', href: '/kalkulator/dana-darurat', icon: ShieldCheck, desc: 'Cadangan 3–15 bulan' },
        { title: 'Dana Pendidikan', href: '/kalkulator/dana-pendidikan', icon: GraduationCap, desc: 'Biaya sekolah & kuliah' },
        { title: 'Hitung Inflasi', href: '/kalkulator/inflasi', icon: Percent, desc: 'Dampak nilai uang masa depan' },
      ],
    },
    {
      heading: 'Laporan & Pengaturan',
      items: [
        { title: 'Laporan Keuangan', href: '/laporan', icon: FileSpreadsheet, desc: 'Dokumen bulanan / PDF' },
        { title: 'Riwayat Hitungan', href: '/riwayat', icon: History, desc: 'Histori kalkulasi tersimpan' },
        { title: 'Profil Keluarga', href: '/pengaturan?tab=profil', icon: Users, desc: 'Identitas keluarga' },
        { title: 'Atur Akun', href: '/pengaturan?tab=akun', icon: Settings, desc: 'Keamanan & cadangan data' },
      ],
    },
  ];

  const bottomNavItems = [
    { label: 'Beranda', icon: LayoutDashboard, href: '/dashboard', match: ['/dashboard', '/'] },
    { label: 'Keuangan', icon: HeartPulse, href: '/kalkulator/health-check', match: ['/kalkulator/health-check'] },
    { label: 'Menu', icon: Menu, href: '#menu', match: [] },
    { label: 'Zakat', icon: Coins, href: '/kalkulator/zakat', match: ['/kalkulator/zakat'] },
    { label: 'Profil', icon: Users, href: '/pengaturan?tab=profil', match: ['/pengaturan', '/profil'] },
  ];

  return (
    <>
      {/* ── Bottom Navigation Bar ── */}
      <nav className="fixed bottom-0 left-0 z-40 flex h-16 w-full items-center justify-around border-t border-gray-200 bg-white/95 backdrop-blur-sm px-1 md:hidden safe-area-bottom">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          const isMenu = item.href === '#menu';
          const isActive = isMenu ? isMenuOpen : item.match.some(m => pathname === m);

          if (isMenu) {
            return (
              <button
                key="menu"
                type="button"
                onClick={() => setIsMenuOpen(true)}
                className="flex min-h-[44px] min-w-[52px] flex-col items-center justify-center px-1 py-1"
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isMenuOpen ? 'bg-emerald-700 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span className={`mt-0.5 text-[10px] font-medium ${isMenuOpen ? 'text-emerald-700' : 'text-gray-500'}`}>
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-[44px] min-w-[52px] flex-col items-center justify-center px-1 py-1"
            >
              <div className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                isActive ? 'text-emerald-700' : 'text-gray-400'
              }`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
              <span className={`mt-0.5 text-[10px] ${isActive ? 'font-semibold text-emerald-700' : 'font-medium text-gray-500'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* ── Mobile Drawer ── */}
      {mounted && isMenuOpen && createPortal(
        <div className="fixed inset-0 z-50 flex flex-col justify-end md:hidden">
          {/* Backdrop */}
          <div
            className="flex-1 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div
            className="flex max-h-[82vh] w-full flex-col rounded-t-2xl bg-white shadow-2xl"
            style={{ animation: 'slideUp 200ms var(--ease-out-expo)' }}
          >
            {/* Handle & Header */}
            <div className="flex items-center justify-between px-5 pt-3 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Menu SaumaFin</h3>
                  <p className="text-[11px] text-gray-400">{familyName || 'Keluarga Sakinah'}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                aria-label="Tutup Menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
              {sidebarSections.map((section, idx) => (
                <div key={idx} className="space-y-1">
                  <h4 className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    {section.heading}
                  </h4>
                  <div className="space-y-px">
                    {section.items.map((item) => {
                      const isActive = pathname === item.href;
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          data-active={isActive ? 'true' : undefined}
                          className={`flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors ${
                            isActive
                              ? 'bg-emerald-50 text-emerald-900 font-semibold dark:bg-emerald-500/10 dark:text-emerald-400'
                              : 'bg-transparent text-gray-700 hover:bg-gray-50 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-emerald-700' : 'text-gray-400'
                            }`} />
                            <div className="text-left">
                              <p className="text-[13px] font-medium leading-tight flex items-center gap-1.5">
                                {item.title}
                                {item.badge && (
                                  <span className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${
                                    isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                                  }`}>
                                    {item.badge}
                                  </span>
                                )}
                              </p>
                              {item.desc && (
                                <p className={`text-[11px] mt-0.5 ${isActive ? 'text-emerald-600' : 'text-gray-400'}`}>
                                  {item.desc}
                                </p>
                              )}
                            </div>
                          </div>

                          <ChevronRight className={`h-3.5 w-3.5 shrink-0 ${
                            isActive ? 'text-emerald-400' : 'text-gray-300'
                          }`} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Theme switcher */}
            <div className="border-t border-gray-100 px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-500">Mode Tampilan</span>
              </div>
              <ThemeToggle variant="segmented" />
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 px-5 py-3 text-center">
              <p className="text-[11px] font-medium text-gray-400">
                SaumaFin • 100% Prinsip Syariah
              </p>
            </div>
          </div>

          <style jsx>{`
            @keyframes slideUp {
              from { transform: translateY(100%); }
              to { transform: translateY(0); }
            }
          `}</style>
        </div>,
        document.body
      )}
    </>
  );
}
