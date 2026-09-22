'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Coins,
  HeartPulse,
  Hourglass,
  Scale,
  GraduationCap,
  Building2,
  Wallet,
  ArrowRight,
  CheckCircle2,
  Plane,
  Award,
} from 'lucide-react';
import { formatRupiah } from '@/lib/utils/formatters';

export default function LandingPage() {
  // Quick Zakat Interactive Preview on Landing Page
  const [quickSavings, setQuickSavings] = useState(120_000_000);
  const [quickDebts, setQuickDebts] = useState(10_000_000);
  const goldPrice = 1_450_000;
  const nisab = 85 * goldPrice;
  const netAssets = Math.max(0, quickSavings - quickDebts);
  const isWajib = netAssets >= nisab;
  const zakatNominal = isWajib ? Math.round(netAssets * 0.025) : 0;

  const features = [
    {
      title: 'Cek Kesehatan Keuangan',
      desc: 'Audit 5 dimensi: dana darurat, rasio cicilan, tabungan, proteksi, dan zakat dengan skor 0-100.',
      icon: HeartPulse,
      href: '/kalkulator/health-check',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Kalkulator Zakat Terpadu',
      desc: 'Zakat Mal, Profesi, Fitrah, dan Saham dengan acuan harga emas murni 85 gram terkini.',
      icon: Coins,
      href: '/kalkulator/zakat',
      color: 'from-amber-500 to-yellow-600',
    },
    {
      title: 'Dana Pensiun Syariah',
      desc: 'Proyeksi gaya hidup pensiun bebas riba dengan 3 skenario dan rekomendasi instrumen sukuk.',
      icon: Hourglass,
      href: '/kalkulator/dana-pensiun',
      color: 'from-teal-500 to-emerald-700',
    },
    {
      title: 'Arus Kas & Budgeting Islam',
      desc: 'Kelola pemasukan dan alokasi 50/30/20 yang diadaptasi untuk sedekah, infaq, dan masa depan.',
      icon: Wallet,
      href: '/kalkulator/arus-kas',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Kekayaan Bersih (Net Worth)',
      desc: 'Lacak pertumbuhan aset riil dan likuid keluarga terhadap liabilitas syariah.',
      icon: Building2,
      href: '/kalkulator/kekayaan',
      color: 'from-cyan-500 to-teal-600',
    },
    {
      title: 'Simulasi Cicilan Murabahah',
      desc: 'Kalkulator pembiayaan jual-beli syariah dengan margin transparan tanpa bunga berbunga.',
      icon: Scale,
      href: '/kalkulator/cicilan-syariah',
      color: 'from-emerald-600 to-green-700',
    },
    {
      title: 'Kalkulator Waris (Faraid)',
      desc: 'Distribusi porsi ahli waris Dzawil Furudh dan Ashabah merujuk Al-Qur\'an surat An-Nisa.',
      icon: Award,
      href: '/kalkulator/waris-faraid',
      color: 'from-purple-500 to-emerald-600',
    },
    {
      title: 'Dana Pendidikan & Haji',
      desc: 'Perencanaan biaya sekolah multi-anak dengan inflasi pendidikan, serta estimasi porsi haji.',
      icon: GraduationCap,
      href: '/kalkulator/dana-pendidikan',
      color: 'from-rose-500 to-pink-600',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-700/20">
              <Sparkles className="h-5 w-5 text-amber-300" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-emerald-950 flex items-center gap-1">
                Sauma<span className="text-emerald-600">Fin</span>
              </span>
              <span className="hidden text-[10px] font-medium tracking-wider uppercase text-emerald-700/80 sm:block">
                Kalkulator Keuangan Keluarga Islam
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-semibold text-slate-600 md:flex">
            <a href="#fitur" className="hover:text-emerald-700 transition">Fitur Utama</a>
            <a href="#simulasi-zakat" className="hover:text-emerald-700 transition">Simulasi Zakat</a>
            <a href="#keunggulan" className="hover:text-emerald-700 transition">Prinsip Syariah</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/onboarding"
              className="rounded-xl border border-emerald-600/30 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 transition"
            >
              Mulai Setup
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-emerald-700/20 hover:from-emerald-700 hover:to-teal-800 transition"
            >
              <span>Buka Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.emerald.50),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            {/* Left Column (Copywriting) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Bebas Riba, Transparan & Sesuai Tuntunan Syariah</span>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.15]">
                Kelola Keuangan Keluarga Muslim{' '}
                <span className="bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-800 bg-clip-text text-transparent">
                  Lebih Berkah & Terarah
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Platform kalkulator keuangan keluarga Islam terlengkap. Rencanakan dana pensiun syariah, audit kesehatan finansial, hitung zakat mal secara akurat, hingga simulasi cicilan murabahah — semua dalam satu aplikasi.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/25 hover:from-emerald-700 hover:to-teal-800 hover:shadow-xl transition-all"
                >
                  <span>Mulai Sekarang (Gratis)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/kalkulator/health-check"
                  className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-sm hover:border-emerald-600 hover:text-emerald-700 transition"
                >
                  Cek Kesehatan Keuangan
                </Link>
              </div>

              {/* Key Highlights */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6">
                <div>
                  <p className="text-2xl font-bold text-emerald-900">15+</p>
                  <p className="text-xs text-slate-500 font-medium">Kalkulator Syariah</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-emerald-900">100%</p>
                  <p className="text-xs text-slate-500 font-medium">Bebas Bunga Riba</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-emerald-900">DSN-MUI</p>
                  <p className="text-xs text-slate-500 font-medium">Pedoman Fiqih</p>
                </div>
              </div>
            </div>

            {/* Right Column (Live Quick Interactive Widget) */}
            <div className="lg:col-span-5" id="simulasi-zakat">
              <div className="relative rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-900/5 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                      <Coins className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Simulasi Cepat Zakat Mal</h3>
                      <p className="text-[11px] text-slate-500">Nisab 85g Emas = {formatRupiah(nisab)}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                    Live Formula
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Total Tabungan & Investasi:</span>
                      <span className="text-emerald-700">{formatRupiah(quickSavings)}</span>
                    </div>
                    <input
                      type="range"
                      min="20000000"
                      max="300000000"
                      step="5000000"
                      value={quickSavings}
                      onChange={(e) => setQuickSavings(parseInt(e.target.value, 10))}
                      className="w-full accent-emerald-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                      <span>Hutang Jatuh Tempo:</span>
                      <span className="text-rose-600">{formatRupiah(quickDebts)}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50000000"
                      step="2500000"
                      value={quickDebts}
                      onChange={(e) => setQuickDebts(parseInt(e.target.value, 10))}
                      className="w-full accent-rose-600"
                    />
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50/50 p-4 border border-emerald-100">
                    <div className="flex justify-between items-center text-xs text-slate-600">
                      <span>Harta Bersih Wajib Zakat:</span>
                      <span className="font-bold text-slate-900">{formatRupiah(netAssets)}</span>
                    </div>
                    <div className="mt-2 flex justify-between items-center text-xs text-slate-600">
                      <span>Status Kewajiban:</span>
                      {isWajib ? (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full text-[11px]">
                          <CheckCircle2 className="h-3 w-3" /> Wajib Zakat (2,5%)
                        </span>
                      ) : (
                        <span className="font-semibold text-slate-500 bg-slate-200/80 px-2 py-0.5 rounded-full text-[11px]">
                          Belum Mencapai Nisab
                        </span>
                      )}
                    </div>

                    <div className="mt-3 pt-3 border-t border-emerald-200/60 flex justify-between items-baseline">
                      <span className="text-xs font-bold text-emerald-950">Zakat Dikeluarkan:</span>
                      <span className="text-xl font-extrabold text-emerald-700">
                        {formatRupiah(zakatNominal)}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/kalkulator/zakat"
                    className="block w-full text-center rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                  >
                    Buka Kalkulator Zakat Lengkap →
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white border-y border-slate-200/80" id="fitur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              Solusi Finansial Terpadu
            </h2>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              15+ Kalkulator & Modul Terstruktur untuk Keluarga Muslim
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Setiap kalkulator dibangun dengan formula matematis presisi dan kepatuhan hukum fiqih muamalah kontemporer.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item, i) => {
              const Icon = item.icon;
              return (
                <Link
                  key={i}
                  href={item.href}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:bg-white hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/5 card-hover"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-sm group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                  <div className="mt-4 flex items-center text-xs font-bold text-emerald-700 gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Mulai Hitung</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Pillars / Keunggulan */}
      <section className="py-16 bg-slate-50" id="keunggulan">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              Prinsip Pokok
            </h2>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Mengapa Memilih SaumaFin?
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 mb-4 font-bold">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900">Anti-Riba & Halal Investment</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Semua perhitungan simulasi investasi dan cicilan mengacu pada akad syariah murni: Murabahah (margin jual beli), Mudharabah / Musyarakah (bagi hasil indikatif nisbah), serta instrumen Sukuk dan Saham Syariah (JII).
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-800 mb-4 font-bold">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900">Privasi Keluarga Terjaga</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Data finansial keluarga Anda tersimpan secara privat di perangkat Anda via local storage terenkripsi. Tidak ada data finansial yang dijual atau dibagikan ke pihak ketiga.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800 mb-4 font-bold">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900">Terintegrasi & Actionable</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Bukan sekadar rumus kalkulator statis. SaumaFin menghubungkan hasil hitungan dengan skor kesehatan keuangan keluarga dan memberikan rekomendasi langkah nyata untuk dieksekusi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950 py-16 text-white text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800/60 px-3 py-1 text-xs font-semibold text-amber-300 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Kemandirian Finansial Sesuai Syariat</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Mulai Perjalanan Keuangan Keluarga yang Lebih Berkah
          </h2>
          <p className="mt-3 text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto">
            Gunakan SaumaFin secara gratis sekarang. Rencanakan masa depan keluarga, persiapkan dana haji, dan penuhi hak sesama dengan zakat yang benar.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/dashboard"
              className="rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-emerald-950 shadow-lg hover:bg-emerald-50 transition"
            >
              Buka Dashboard Utama
            </Link>
            <Link
              href="/onboarding"
              className="rounded-xl border border-emerald-500/50 bg-emerald-800/40 px-6 py-3.5 text-sm font-bold text-white hover:bg-emerald-800/70 transition"
            >
              Panduan Setup Onboarding
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-semibold text-slate-700">
            SaumaFin &copy; 2026 — SaumaTech Team. All rights reserved.
          </p>
          <p className="mt-1">
            Seluruh formula dan perhitungan zakat, waris, dan investasi syariah merujuk pada fatwa DSN-MUI dan konsensus jumhur ulama.
          </p>
        </div>
      </footer>
    </div>
  );
}
