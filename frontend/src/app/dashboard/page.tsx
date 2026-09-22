'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  Coins,
  Hourglass,
  Scale,
  ShieldCheck,
  GraduationCap,
  Percent,
  Plane,
  Award,
  ArrowRight,
  Calendar,
  ArrowUpRight,
  Building2,
  Sparkles,
  Compass,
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
    hasCompletedOnboarding,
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

  const healthResult = useMemo(() => {
    return calculateHealthScore({
      monthlyIncome: totalIncome,
      monthlyExpense: totalExpense,
      emergencyFund,
      totalMonthlyDebtPayment: 4_500_000,
      monthlySavingsAndInvestments: Math.max(0, surplus),
      totalInvestments: Math.max(0, totalAssets - emergencyFund),
      totalZakatableAssets: zakatableAssets,
      hasPaidZakat: true,
      goldPricePerGram: settings.goldPricePerGram,
    });
  }, [totalIncome, totalExpense, emergencyFund, totalAssets, surplus, zakatableAssets, settings.goldPricePerGram]);

  const quickCalculators = [
    { title: 'Kalkulator Zakat', href: '/kalkulator/zakat', icon: Coins },
    { title: 'Dana Pensiun', href: '/kalkulator/dana-pensiun', icon: Hourglass },
    { title: 'Cicilan Syariah', href: '/kalkulator/cicilan-syariah', icon: Scale },
    { title: 'Dana Darurat', href: '/kalkulator/dana-darurat', icon: ShieldCheck },
    { title: 'Dana Pendidikan', href: '/kalkulator/dana-pendidikan', icon: GraduationCap },
    { title: 'Simulasi Inflasi', href: '/kalkulator/inflasi', icon: Percent },
    { title: 'Tabungan Haji', href: '/kalkulator/haji-umrah', icon: Plane },
    { title: 'Financial Health', href: '/kalkulator/health-check', icon: HeartPulse },
  ];

  const getHealthColor = (score: number) => {
    if (score >= 81) return { text: 'text-emerald-800', bg: 'bg-emerald-50', bar: 'bg-emerald-600' };
    if (score >= 61) return { text: 'text-emerald-800', bg: 'bg-emerald-50', bar: 'bg-emerald-600' };
    if (score >= 41) return { text: 'text-amber-800', bg: 'bg-amber-50', bar: 'bg-amber-500' };
    return { text: 'text-rose-800', bg: 'bg-rose-50', bar: 'bg-rose-600' };
  };

  const healthColors = getHealthColor(healthResult.totalScore);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        {/* ── Welcome ── */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              Assalamu&apos;alaikum, {familyName}
            </h1>
            <p className="mt-1 text-[13px] text-gray-500 flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              <span>{new Intl.DateTimeFormat('id-ID', { dateStyle: 'full' }).format(new Date())}</span>
              <span className="text-gray-300">•</span>
              <span className="font-medium">{members.length} Anggota Keluarga</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-2xs"
            >
              <Compass className="h-4 w-4 text-emerald-600" />
              <span>Panduan Awal</span>
            </Link>

            <Link
              href="/kalkulator/health-check"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-[13px] font-semibold text-white hover:bg-emerald-800 transition-colors shadow-2xs"
            >
              <HeartPulse className="h-4 w-4" />
              <span>Audit Kesehatan Finansial</span>
            </Link>
          </div>
        </div>

        {/* ── Panduan Awal Banner Card ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-emerald-100 bg-emerald-50/40 p-4 sm:p-5 shadow-2xs">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                Panduan Awal Finansial Keluarga
                {!hasCompletedOnboarding && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                    Belum Setup
                  </span>
                )}
              </h3>
              <p className="mt-0.5 text-xs text-gray-600">
                Langkah terpandu untuk mengatur profil keluarga, pos pemasukan & pengeluaran, serta target impian finansial Anda.
              </p>
            </div>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition-colors shadow-xs"
          >
            <span>Buka Panduan Awal</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* ── Top Metrics ── */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          
          {/* Health Score */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13px] font-medium text-gray-500">Skor Kesehatan Finansial</p>
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="text-4xl font-bold tracking-tight text-gray-900 font-tabular">
                    {healthResult.totalScore}
                  </span>
                  <span className="text-sm text-gray-400 font-tabular">/ 100</span>
                </div>
                <span className={`mt-2 inline-block rounded-md px-2.5 py-1 text-[12px] font-semibold ${healthColors.bg} ${healthColors.text}`}>
                  {healthResult.categoryLabel}
                </span>
              </div>
              <HeartPulse className="h-5 w-5 text-gray-300" />
            </div>

            {/* Score bar */}
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className={`h-full rounded-full ${healthColors.bar} transition-all duration-700`}
                style={{ width: `${healthResult.totalScore}%` }}
              />
            </div>

            {/* Sub-scores */}
            <div className="mt-4 grid grid-cols-5 gap-2 pt-3 border-t border-gray-100 text-center">
              {[
                { label: 'Darurat', score: healthResult.emergencyScore },
                { label: 'Hutang', score: healthResult.debtScore },
                { label: 'Tabungan', score: healthResult.savingsScore },
                { label: 'Investasi', score: healthResult.investmentScore },
                { label: 'Zakat', score: healthResult.zakatScore },
              ].map((d) => (
                <div key={d.label}>
                  <p className="text-[10px] text-gray-400">{d.label}</p>
                  <p className="mt-0.5 text-[13px] font-bold text-gray-800 font-tabular">{d.score}</p>
                </div>
              ))}
            </div>

            <Link
              href="/kalkulator/health-check"
              className="mt-4 flex items-center justify-end gap-1 text-[13px] font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              Lihat Rekomendasi <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Net Worth */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13px] font-medium text-gray-500">Kekayaan Bersih (Net Worth)</p>
                <h3 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 font-tabular">
                  {formatRupiah(netWorth)}
                </h3>
                <p className="mt-1.5 text-[13px] text-emerald-700 flex items-center gap-1">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  Aset melampaui liabilitas
                </p>
              </div>
              <Building2 className="h-5 w-5 text-gray-300" />
            </div>

            {/* Asset vs Liability Bar */}
            <div className="mt-5 space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-500">Aset <span className="font-semibold text-gray-900 font-tabular">{formatCompactRupiah(totalAssets)}</span></span>
                <span className="text-gray-500">Liabilitas <span className="font-semibold text-rose-700 font-tabular">{formatCompactRupiah(totalLiabilities)}</span></span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 flex">
                <div
                  className="bg-emerald-600 transition-all duration-500"
                  style={{ width: `${Math.min(100, (netWorth / (totalAssets || 1)) * 100)}%` }}
                />
                <div
                  className="bg-rose-400 transition-all duration-500"
                  style={{ width: `${Math.min(100, (totalLiabilities / (totalAssets || 1)) * 100)}%` }}
                />
              </div>
            </div>

            <Link
              href="/kalkulator/kekayaan"
              className="mt-5 flex items-center justify-end gap-1 text-[13px] font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              Rincian Aset <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* ── Row 2: Cash Flow & Goals ── */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          
          {/* Cash Flow */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[15px] font-bold text-gray-900">Arus Kas Bulan Berjalan</h3>
                <p className="text-[13px] text-gray-400">Pemasukan vs Pengeluaran</p>
              </div>
              <Link href="/kalkulator/arus-kas" className="text-[13px] font-semibold text-emerald-700 hover:text-emerald-800">
                Kelola →
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-emerald-50 p-3.5">
                <p className="text-[11px] font-medium text-emerald-700">Pemasukan</p>
                <p className="mt-1 text-sm font-bold text-emerald-900 truncate font-tabular">
                  {formatCompactRupiah(totalIncome)}
                </p>
              </div>
              <div className="rounded-lg bg-gray-50 p-3.5">
                <p className="text-[11px] font-medium text-gray-500">Pengeluaran</p>
                <p className="mt-1 text-sm font-bold text-gray-900 truncate font-tabular">
                  {formatCompactRupiah(totalExpense)}
                </p>
              </div>
              <div className="rounded-lg bg-teal-50 p-3.5">
                <p className="text-[11px] font-medium text-teal-700">Surplus</p>
                <p className="mt-1 text-sm font-bold text-teal-900 truncate font-tabular">
                  {formatCompactRupiah(surplus)}
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-gray-50 p-3.5 text-[13px] space-y-1.5">
              <div className="flex justify-between text-gray-600">
                <span>Rasio Pengeluaran</span>
                <span className="font-semibold text-gray-900 font-tabular">{formatPercent(totalExpense / (totalIncome || 1))}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Alokasi Investasi & Sedekah</span>
                <span className="font-semibold text-emerald-700 font-tabular">{formatPercent(surplus / (totalIncome || 1))}</span>
              </div>
            </div>
          </div>

          {/* Goals */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[15px] font-bold text-gray-900">Target Finansial Keluarga</h3>
                <p className="text-[13px] text-gray-400">Progres pencapaian tujuan</p>
              </div>
              <span className="text-[13px] font-semibold text-gray-900 font-tabular">{goals.length} target</span>
            </div>

            <div className="space-y-4">
              {goals.map((g) => {
                const percent = Math.min(100, Math.round((g.currentAmount / (g.targetAmount || 1)) * 100));
                return (
                  <div key={g.id} className="space-y-1.5">
                    <div className="flex justify-between text-[13px]">
                      <span className="font-medium text-gray-800">{g.name}</span>
                      <span className="text-gray-500 font-tabular">
                        <span className="font-semibold text-gray-900">{percent}%</span>
                        <span className="ml-1.5 text-[12px]">({formatCompactRupiah(g.currentAmount)} / {formatCompactRupiah(g.targetAmount)})</span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Quick Calculators ── */}
        <div className="space-y-4">
          <h2 className="text-[15px] font-bold text-gray-900">Kalkulator Cepat</h2>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {quickCalculators.map((c, i) => {
              const Icon = c.icon;
              return (
                <Link
                  key={i}
                  href={c.href}
                  className="group flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
                >
                  <Icon className="h-4.5 w-4.5 shrink-0 text-emerald-700" />
                  <span className="text-[13px] font-medium text-gray-800 group-hover:text-gray-900">
                    {c.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ── Daily Wisdom ── */}
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-start gap-4">
            <Sparkles className="h-5 w-5 shrink-0 text-amber-500 mt-0.5" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Tuntunan Finansial Hari Ini
              </p>
              <blockquote className="text-[15px] font-medium italic text-gray-700 leading-relaxed">
                &ldquo;Tangan yang di atas (memberi) lebih baik daripada tangan yang di bawah (meminta-minta). Dan mulailah dari orang yang menjadi tanggunganmu.&rdquo;
              </blockquote>
              <p className="mt-2 text-[13px] text-gray-400">
                Hadits Riwayat Al-Bukhari no. 1429 & Muslim no. 1036
              </p>
            </div>
          </div>
        </div>

      </div>
    </AppShell>
  );
}
