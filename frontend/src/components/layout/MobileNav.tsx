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
  Compass,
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

export function MobileNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { familyName } = useFamilyStore();

  useEffect(() => {
    setMounted(true);
  }, []);


  // Close drawer when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // All sidebar sections for mobile drawer
  const sidebarSections = [
    {
      heading: 'Menu Utama',
      items: [
        {
          title: 'Dashboard',
          href: '/dashboard',
          icon: LayoutDashboard,
          desc: 'Ringkasan finansial & kekayaan bersih',
        },
        {
          title: 'Onboarding Wizard',
          href: '/onboarding',
          icon: Compass,
          badge: 'Setup',
          badgeColor: 'bg-emerald-100 text-emerald-800',
          desc: 'Panduan setup data awal keluarga',
        },
        {
          title: 'Cek Kesehatan Keuangan',
          href: '/kalkulator/health-check',
          icon: HeartPulse,
          badge: 'Audit',
          badgeColor: 'bg-teal-100 text-teal-800',
          desc: 'Audit 5 rasio finansial syariah',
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
          desc: 'Zakat mal, profesi, fitrah & saham',
        },
        {
          title: 'Dana Pensiun Syariah',
          href: '/kalkulator/dana-pensiun',
          icon: Hourglass,
          desc: 'Simulasi hari tua mandiri & bebas riba',
        },
        {
          title: 'Investasi & Profil Risiko',
          href: '/kalkulator/investasi',
          icon: TrendingUp,
          desc: 'Compound return & tes toleransi risiko',
        },
        {
          title: 'Cicilan Murabahah',
          href: '/kalkulator/cicilan-syariah',
          icon: Scale,
          desc: 'Jual beli syariah & amortisasi angsuran',
        },
        {
          title: 'Waris Islam (Faraid)',
          href: '/kalkulator/waris-faraid',
          icon: Sparkles,
          desc: 'Pembagian porsi waris hukum Al-Quran',
        },
        {
          title: 'Haji & Umrah',
          href: '/kalkulator/haji-umrah',
          icon: Plane,
          desc: 'Tabungan berkala porsi haji & umrah',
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
          desc: 'Pemasukan, pengeluaran & aturan 50/30/20',
        },
        {
          title: 'Kekayaan Bersih',
          href: '/kalkulator/kekayaan',
          icon: Building2,
          desc: 'Total aset dikurangi liabilitas syariah',
        },
        {
          title: 'Dana Darurat',
          href: '/kalkulator/dana-darurat',
          icon: ShieldCheck,
          desc: 'Cadangan 3-15 bulan pengeluaran',
        },
        {
          title: 'Dana Pendidikan Anak',
          href: '/kalkulator/dana-pendidikan',
          icon: GraduationCap,
          desc: 'Biaya jenjang TK hingga sarjana (S1)',
        },
        {
          title: 'Kenaikan Inflasi',
          href: '/kalkulator/inflasi',
          icon: Percent,
          desc: 'Pengaruh inflasi terhadap nilai uang',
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
          desc: 'Dokumen bulanan siap print / PDF',
        },
        {
          title: 'Riwayat Kalkulasi',
          href: '/riwayat',
          icon: History,
          desc: 'Catatan histori kalkulasi tersimpan',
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
          desc: 'Identitas keluarga & anggota tanggungan',
        },
        {
          title: 'Pengaturan Akun',
          href: '/pengaturan?tab=akun',
          icon: Settings,
          desc: 'Keamanan, PIN, notifikasi & cadangan data',
        },
      ],
    },
  ];

  return (
    <>
      {/* ========================================================================= */}
      {/* MOBILE BOTTOM NAVIGATION BAR (5 MENU UTAMA) */}
      {/* ========================================================================= */}
      <nav className="fixed bottom-0 left-0 z-40 flex h-16 w-full items-center justify-around border-t border-slate-200 bg-white/95 px-2 backdrop-blur md:hidden safe-area-bottom shadow-lg shadow-slate-900/10">
        
        {/* 1. Beranda */}
        <Link
          href="/dashboard"
          className={`flex min-h-[44px] min-w-[54px] flex-col items-center justify-center rounded-xl px-1.5 py-1 text-[10px] font-semibold transition-colors ${
            pathname === '/dashboard' || pathname === '/'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-transform ${
              pathname === '/dashboard' || pathname === '/'
                ? 'bg-emerald-100 text-emerald-700 scale-110'
                : ''
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
          </div>
          <span className="mt-0.5">Beranda</span>
        </Link>

        {/* 2. Keuangan (Cek Kesehatan Keuangan) */}
        <Link
          href="/kalkulator/health-check"
          className={`flex min-h-[44px] min-w-[54px] flex-col items-center justify-center rounded-xl px-1.5 py-1 text-[10px] font-semibold transition-colors ${
            pathname === '/kalkulator/health-check'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-transform ${
              pathname === '/kalkulator/health-check'
                ? 'bg-emerald-100 text-emerald-700 scale-110'
                : ''
            }`}
          >
            <HeartPulse className="h-4 w-4" />
          </div>
          <span className="mt-0.5">Keuangan</span>
        </Link>

        {/* 3. Menu (Pusat Menu Sidebar) */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          className={`flex min-h-[44px] min-w-[54px] flex-col items-center justify-center rounded-xl px-1.5 py-1 text-[10px] font-semibold transition-colors ${
            isMenuOpen
              ? 'text-emerald-700 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-all ${
              isMenuOpen
                ? 'bg-emerald-600 text-white scale-110 shadow-sm'
                : 'bg-emerald-50 text-emerald-800'
            }`}
          >
            <Menu className="h-4 w-4" />
          </div>
          <span className="mt-0.5">Menu</span>
        </button>

        {/* 4. Zakat */}
        <Link
          href="/kalkulator/zakat"
          className={`flex min-h-[44px] min-w-[54px] flex-col items-center justify-center rounded-xl px-1.5 py-1 text-[10px] font-semibold transition-colors ${
            pathname === '/kalkulator/zakat'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-transform ${
              pathname === '/kalkulator/zakat'
                ? 'bg-emerald-100 text-emerald-700 scale-110'
                : ''
            }`}
          >
            <Coins className="h-4 w-4" />
          </div>
          <span className="mt-0.5">Zakat</span>
        </Link>

        {/* 5. Profile */}
        <Link
          href="/pengaturan?tab=profil"
          className={`flex min-h-[44px] min-w-[54px] flex-col items-center justify-center rounded-xl px-1.5 py-1 text-[10px] font-semibold transition-colors ${
            pathname === '/pengaturan' || pathname === '/profil'
              ? 'text-emerald-700 font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-transform ${
              pathname === '/pengaturan' || pathname === '/profil'
                ? 'bg-emerald-100 text-emerald-700 scale-110'
                : ''
            }`}
          >
            <Users className="h-4 w-4" />
          </div>
          <span className="mt-0.5">Profile</span>
        </Link>

      </nav>

      {/* ========================================================================= */}
      {/* MOBILE DRAWER MODAL (MENU LENGKAP DARI SIDEBAR) */}
      {/* ========================================================================= */}
      {mounted && isMenuOpen && createPortal(
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-slate-950/60 backdrop-blur-sm md:hidden animate-in fade-in duration-200">
          
          {/* Backdrop Click */}
          <div className="flex-1" onClick={() => setIsMenuOpen(false)} />

          {/* Drawer Content */}
          <div className="flex max-h-[85vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl animate-in slide-in-from-bottom duration-250">
            
            {/* Drawer Drag handle & Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-700/20">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Pusat Menu SaumaFin</h3>
                  <p className="text-[11px] text-slate-500">{familyName || 'Keluarga Sakinah'}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition"
                aria-label="Tutup Menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Menu Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
              {sidebarSections.map((section, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    {section.heading}
                  </h4>
                  <div className="grid grid-cols-1 gap-1.5">
                    {section.items.map((item) => {
                      const isActive = pathname === item.href;
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className={`flex items-center justify-between rounded-xl p-2.5 text-xs transition ${
                            isActive
                              ? 'bg-emerald-600 text-white shadow-sm'
                              : 'bg-slate-50/70 text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${
                                isActive
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-white text-slate-600 shadow-xs'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="text-left">
                              <p className="font-bold leading-tight flex items-center gap-1.5">
                                {item.title}
                                {item.badge && (
                                  <span
                                    className={`rounded px-1.5 py-0.2 text-[9px] font-extrabold ${
                                      isActive
                                        ? 'bg-emerald-800 text-emerald-100'
                                        : item.badgeColor
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </p>
                              {item.desc && (
                                <p
                                  className={`text-[10px] mt-0.5 ${
                                    isActive ? 'text-emerald-100' : 'text-slate-500'
                                  }`}
                                >
                                  {item.desc}
                                </p>
                              )}
                            </div>
                          </div>

                          <ChevronRight
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-emerald-200' : 'text-slate-400'
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Safe Note */}
            <div className="border-t border-slate-100 bg-slate-50 p-4 text-center">
              <p className="text-[11px] font-semibold text-emerald-800 flex items-center justify-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                SaumaFin Syariah • Bebas Riba, Gharar & Maysir
              </p>
            </div>

          </div>
        </div>,
        document.body
      )}

    </>
  );
}
