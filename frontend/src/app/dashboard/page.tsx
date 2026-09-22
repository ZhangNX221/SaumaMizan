'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  Coins,
  TrendingUp,
  Building2,
  Hourglass,
  Scale,
  ShieldCheck,
  GraduationCap,
  Percent,
  Plane,
  Award,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkles,
  Target,
  ArrowUpRight,
  TrendingDown,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateHealthScore } from '@/lib/engines/healthEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function DashboardPage() {
  const {
    familyName,
    members,
    goals,
    settings,
    getTotalMonthlyIncome,
    getTotalMonthlyExpense,
    getMonthlySurplus,
    getTotalAssets,
    getTotalLiabilities,
    getNetWorth,
    getEmergencyFundTotal,
    getZakatableAssetsTotal,
  } = useFamilyStore();

  const totalIncome = getTotalMonthlyIncome();
  const totalExpense = getTotalMonthlyExpense();
  const surplus = getMonthlySurplus();
  const totalAssets = getTotalAssets();
  const totalLiabilities = getTotalLiabilities();
  const netWorth = getNetWorth();
  const emergencyFund = getEmergencyFundTotal();
  const zakatableAssets = getZakatableAssetsTotal();

  // Hitung Skor Kesehatan Keuangan Real-Time dari Data Store
  const healthResult = useMemo(() => {
    return calculateHealthScore({
      monthlyIncome: totalIncome,
      monthlyExpense: totalExpense,
      emergencyFund,
      totalMonthlyDebtPayment: 4_500_000,
      monthlySavingsAndInvestments: Math.max(0, surplus),
      totalInvestments: totalAssets - emergencyFund,
      totalZakatableAssets: zakatableAssets,
      hasPaidZakat: true,
      goldPricePerGram: settings.goldPricePerGram,
    });
  }, [totalIncome, totalExpense, emergencyFund, totalAssets, surplus, zakatableAssets, settings.goldPricePerGram]);

  const quickCalculators = [
    { title: 'Kalkulator Zakat', icon: Coins, href: '/kalkulator/zakat', color: 'text-amber-600 bg-amber-50 border-amber-200' },
    { title: 'Dana Pensiun', icon: Hourglass, href: '/kalkulator/dana-pensiun', color: 'text-teal-600 bg-teal-50 border-teal-200' },
    { title: 'Cicilan Murabahah', icon: Scale, href: '/kalkulator/cicilan-syariah', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { title: 'Haji & Umrah', icon: Plane, href: '/kalkulator/haji-umrah', color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { title: 'Dana Darurat', icon: ShieldCheck, href: '/kalkulator/dana-darurat', color: 'text-blue-600 bg-blue-50 border-blue-200' },
    { title: 'Pendidikan Anak', icon: GraduationCap, href: '/kalkulator/dana-pendidikan', color: 'text-rose-600 bg-rose-50 border-rose-200' },
    { title: 'Waris (Faraid)', icon: Award, href: '/kalkulator/waris-faraid', color: 'text-purple-600 bg-purple-50 border-purple-200' },
    { title: 'Kenaikan Inflasi', icon: Percent, href: '/kalkulator/inflasi', color: 'text-cyan-600 bg-cyan-50 border-cyan-200' },
  ];

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              Ikhtiar Keuangan Keluarga Syariah
            </span>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Assalamu&apos;alaikum, {familyName}
            </h1>
            <p className="mt-1 text-xs text-slate-500 flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              <span>Hari ini, {new Intl.DateTimeFormat('id-ID', { dateStyle: 'full' }).format(new Date())}</span>
              <span>•</span>
              <span className="text-emerald-700 font-medium">{members.length} Anggota Keluarga Terdaftar</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/kalkulator/health-check"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-700/20 hover:from-emerald-700 hover:to-teal-800 transition"
            >
              <HeartPulse className="h-4 w-4" />
              <span>Audit Kesehatan Finansial</span>
            </Link>
          </div>
        </div>

        {/* Top 2 Primary Metric Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          
          {/* Health Score Card */}
          <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-6 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Skor Kesehatan Finansial
                </p>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-5xl font-black tracking-tight text-slate-900">
                    {healthResult.totalScore}
                  </span>
                  <span className="text-sm font-semibold text-slate-400">/ 100</span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      healthResult.totalScore >= 61
                        ? 'bg-emerald-100 text-emerald-800'
                        : healthResult.totalScore >= 41
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    ● {healthResult.categoryLabel}
                  </span>
                </div>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <HeartPulse className="h-6 w-6" />
              </div>
            </div>

            {/* Breakdown Sub-scores */}
            <div className="mt-6 grid grid-cols-5 gap-2 border-t border-slate-100 pt-4 text-center">
              <div>
                <p className="text-[10px] text-slate-500">Darurat</p>
                <p className="mt-0.5 text-xs font-bold text-slate-800">{healthResult.emergencyScore}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500">Hutang</p>
                <p className="mt-0.5 text-xs font-bold text-slate-800">{healthResult.debtScore}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500">Tabungan</p>
                <p className="mt-0.5 text-xs font-bold text-slate-800">{healthResult.savingsScore}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500">Investasi</p>
                <p className="mt-0.5 text-xs font-bold text-slate-800">{healthResult.investmentScore}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500">Zakat</p>
                <p className="mt-0.5 text-xs font-bold text-emerald-700">{healthResult.zakatScore}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-500">Berdasarkan 5 kriteria standar syariah</span>
              <Link
                href="/kalkulator/health-check"
                className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
              >
                Lihat Rekomendasi Lengkap <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Net Worth Card */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Kekayaan Bersih Keluarga (Net Worth)
                </p>
                <h3 className="mt-2 text-3xl font-black tracking-tight text-emerald-950 sm:text-4xl">
                  {formatRupiah(netWorth)}
                </h3>
                <p className="mt-1 text-xs font-medium text-emerald-700 flex items-center gap-1">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  <span>Aset Riil & Likuid melampaui Liabilitas</span>
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Building2 className="h-6 w-6" />
              </div>
            </div>

            {/* Asset vs Liability Bar */}
            <div className="mt-6 space-y-2 border-t border-slate-100 pt-4">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-emerald-700">Total Aset: {formatCompactRupiah(totalAssets)}</span>
                <span className="text-rose-600">Total Liabilitas: {formatCompactRupiah(totalLiabilities)}</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 flex">
                <div
                  className="bg-emerald-600 transition-all duration-500"
                  style={{ width: `${Math.min(100, (netWorth / (totalAssets || 1)) * 100)}%` }}
                  title="Net Worth"
                />
                <div
                  className="bg-rose-400 transition-all duration-500"
                  style={{ width: `${Math.min(100, (totalLiabilities / (totalAssets || 1)) * 100)}%` }}
                  title="Liabilitas Murabahah"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-2">
              <span className="text-[11px] text-slate-500">Bebas riba & tercatat transparan</span>
              <Link
                href="/kalkulator/kekayaan"
                className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
              >
                Rincian Aset Keluarga <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Row 2: Cash Flow & Goals Progress */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          
          {/* Arus Kas Bulan Ini */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Arus Kas Bulan Berjalan</h3>
                <p className="text-xs text-slate-500">Pemasukan vs Pengeluaran Rutin</p>
              </div>
              <Link
                href="/kalkulator/arus-kas"
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                Kelola Arus Kas →
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-emerald-50/70 p-3.5 border border-emerald-100">
                <p className="text-[11px] font-semibold text-emerald-800">Total Pemasukan</p>
                <p className="mt-1 text-sm font-bold text-emerald-950 truncate">
                  {formatCompactRupiah(totalIncome)}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-200">
                <p className="text-[11px] font-semibold text-slate-600">Pengeluaran</p>
                <p className="mt-1 text-sm font-bold text-slate-900 truncate">
                  {formatCompactRupiah(totalExpense)}
                </p>
              </div>

              <div className="rounded-2xl bg-teal-50/70 p-3.5 border border-teal-100">
                <p className="text-[11px] font-semibold text-teal-800">Surplus Bersih</p>
                <p className="mt-1 text-sm font-bold text-teal-950 truncate">
                  {formatCompactRupiah(surplus)}
                </p>
              </div>
            </div>

            {/* Islamic 50/30/20 Budgeting quick guide */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 text-xs space-y-2">
              <div className="flex justify-between text-slate-700 font-medium">
                <span>Rasio Pengeluaran Pokok:</span>
                <span className="font-bold">{formatPercent(totalExpense / (totalIncome || 1))}</span>
              </div>
              <div className="flex justify-between text-slate-700 font-medium">
                <span>Alokasi Investasi & Sedekah:</span>
                <span className="font-bold text-emerald-700">{formatPercent(surplus / (totalIncome || 1))}</span>
              </div>
            </div>
          </div>

          {/* Goals Progress */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Target & Impian Finansial</h3>
                <p className="text-xs text-slate-500">Progres pencapaian tujuan keluarga</p>
              </div>
              <span className="text-xs font-bold text-emerald-700">{goals.length} Target Aktif</span>
            </div>

            <div className="space-y-4">
              {goals.map((g) => {
                const percent = Math.min(100, Math.round((g.currentAmount / (g.targetAmount || 1)) * 100));
                return (
                  <div key={g.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-800">{g.name}</span>
                      <span className="font-semibold text-emerald-700">{percent}% ({formatCompactRupiah(g.currentAmount)} / {formatCompactRupiah(g.targetAmount)})</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Quick Access Grid to 8 Key Calculators */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Kalkulator Cepat (Quick Access)</h2>
              <p className="text-xs text-slate-500">Akses langsung ke seluruh tools kalkulator syariah</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
            {quickCalculators.map((c, i) => {
              const Icon = c.icon;
              return (
                <Link
                  key={i}
                  href={c.href}
                  className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center transition-all hover:border-emerald-300 hover:shadow-md card-hover"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${c.color} group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="mt-3 text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">
                    {c.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Daily Islamic Financial Wisdom / Hadits */}
        <div className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50/80 via-yellow-50/50 to-emerald-50/60 p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900">
                Tuntunan Finansial Islami Hari Ini
              </span>
              <blockquote className="mt-1 text-sm font-medium italic text-slate-800 leading-relaxed">
                &ldquo;Tangan yang di atas (memberi) lebih baik daripada tangan yang di bawah (meminta-minta). Dan mulailah dari orang yang menjadi tanggunganmu.&rdquo;
              </blockquote>
              <p className="mt-1.5 text-xs text-slate-500 font-semibold">
                — Hadits Riwayat Al-Bukhari no. 1429 & Muslim no. 1036
              </p>
            </div>
          </div>
        </div>

      </div>
    </AppShell>
  );
}
