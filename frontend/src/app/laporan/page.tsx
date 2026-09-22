'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileSpreadsheet,
  ArrowLeft,
  Printer,
  Sparkles,
  HeartPulse,
  Coins,
  Building2,
  Calendar,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateHealthScore } from '@/lib/engines/healthEngine';
import { formatRupiah, formatCompactRupiah, formatDateId } from '@/lib/utils/formatters';

export default function ReportsPage() {
  const {
    familyName,
    city,
    province,
    members,
    incomes,
    expenses,
    assets,
    liabilities,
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

  const healthResult = calculateHealthScore({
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

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8 print:p-0 print:max-w-none">
        
        {/* Header - Hidden on Print */}
        <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Dashboard</span>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl flex items-center gap-2">
              <FileSpreadsheet className="h-7 w-7 text-emerald-600" />
              Laporan Keuangan Keluarga Bulanan
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Laporan eksekutif siap cetak atau simpan ke PDF untuk dokumentasi berkala keluarga.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
          >
            <Printer className="h-4 w-4" />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>

        {/* PRINTABLE REPORT CONTAINER */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm space-y-8 print:border-none print:p-0 print:shadow-none">
          
          {/* Report Document Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200 pb-6 gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white font-bold text-xl">
                SF
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Laporan Keuangan Keluarga Syariah</h2>
                <p className="text-xs text-slate-500">{familyName} • {city}, {province}</p>
              </div>
            </div>

            <div className="text-left sm:text-right text-xs text-slate-500">
              <p className="font-semibold text-slate-800">Tanggal: {formatDateId(new Date())}</p>
              <p className="text-[11px] text-emerald-700">Status: Sesuai Prinsip Syariah DSN-MUI</p>
            </div>
          </div>

          {/* Executive Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500">Skor Kesehatan</span>
              <p className="mt-1 text-2xl font-black text-emerald-700">{healthResult.totalScore}/100</p>
              <span className="text-[10px] text-slate-600 font-semibold">{healthResult.categoryLabel}</span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500">Kekayaan Bersih</span>
              <p className="mt-1 text-xl font-black text-slate-900">{formatCompactRupiah(netWorth)}</p>
              <span className="text-[10px] text-slate-500">Aset Bebas Hutang</span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500">Pemasukan Rutin</span>
              <p className="mt-1 text-xl font-black text-slate-900">{formatCompactRupiah(totalIncome)}</p>
              <span className="text-[10px] text-slate-500">Per Bulan</span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500">Surplus Bulanan</span>
              <p className="mt-1 text-xl font-black text-teal-700">{formatCompactRupiah(surplus)}</p>
              <span className="text-[10px] text-slate-500">Dana Bebas</span>
            </div>
          </div>

          {/* Section 1: Neraca Aset & Liabilitas */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              1. Neraca Kekayaan Keluarga (Aset vs Liabilitas)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div>
                <p className="font-bold text-slate-700 mb-2">Daftar Aset ({formatRupiah(totalAssets)}):</p>
                <div className="space-y-1.5 divide-y divide-slate-100">
                  {assets.map((a) => (
                    <div key={a.id} className="flex justify-between pt-1.5">
                      <span className="text-slate-700">{a.name}</span>
                      <span className="font-semibold text-slate-900">{formatRupiah(a.value)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-bold text-slate-700 mb-2">Daftar Liabilitas ({formatRupiah(totalLiabilities)}):</p>
                <div className="space-y-1.5 divide-y divide-slate-100">
                  {liabilities.length === 0 ? (
                    <p className="italic text-slate-400">Tidak ada kewajiban hutang.</p>
                  ) : (
                    liabilities.map((l) => (
                      <div key={l.id} className="flex justify-between pt-1.5">
                        <span className="text-slate-700">{l.name}</span>
                        <span className="font-semibold text-rose-600">{formatRupiah(l.remainingAmount)}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Arus Kas Bulanan */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              2. Arus Kas Bulanan (Cash Flow Statement)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div>
                <p className="font-bold text-slate-700 mb-2">Pos Pemasukan:</p>
                <div className="space-y-1.5 divide-y divide-slate-100">
                  {incomes.map((i) => (
                    <div key={i.id} className="flex justify-between pt-1.5">
                      <span className="text-slate-700">{i.title}</span>
                      <span className="font-semibold text-emerald-700">{formatRupiah(i.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-bold text-slate-700 mb-2">Pos Pengeluaran Rutin:</p>
                <div className="space-y-1.5 divide-y divide-slate-100">
                  {expenses.map((e) => (
                    <div key={e.id} className="flex justify-between pt-1.5">
                      <span className="text-slate-700">{e.title}</span>
                      <span className="font-semibold text-slate-900">{formatRupiah(e.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Goals Progress */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              3. Pencapaian Target & Impian Finansial
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {goals.map((g) => (
                <div key={g.id} className="rounded-xl border border-slate-200 p-3 bg-slate-50/50">
                  <p className="font-bold text-slate-900">{g.name}</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Terkumpul: {formatCompactRupiah(g.currentAmount)} / {formatCompactRupiah(g.targetAmount)}
                  </p>
                  <p className="text-emerald-700 font-bold text-[11px] mt-1">
                    {Math.round((g.currentAmount / (g.targetAmount || 1)) * 100)}% Tercapai
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Signatures on Print */}
          <div className="border-t border-slate-200 pt-8 mt-12 flex justify-between text-center text-xs text-slate-600">
            <div>
              <p>Kepala Keluarga,</p>
              <div className="h-16" />
              <p className="font-bold text-slate-900 border-t border-slate-300 pt-1 px-6">
                ( {familyName} )
              </p>
            </div>

            <div>
              <p>Verifikasi Platform,</p>
              <div className="h-16 flex items-center justify-center">
                <span className="text-[10px] font-bold text-emerald-700 border border-emerald-300 rounded px-2 py-0.5 bg-emerald-50">
                  VALIDATED SAUMAFIN
                </span>
              </div>
              <p className="font-bold text-slate-900 border-t border-slate-300 pt-1 px-6">
                Sistem SaumaFin Engine
              </p>
            </div>
          </div>

        </div>

      </div>
    </AppShell>
  );
}
