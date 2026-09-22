'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Save,
  Coins,
  Building,
  CreditCard,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateEmergencyFund } from '@/lib/engines/emergencyEngine';
import { formatRupiah, formatCompactRupiah } from '@/lib/utils/formatters';

export default function EmergencyFundPage() {
  const { saveCalculation, getTotalMonthlyExpense, getEmergencyFundTotal } = useFamilyStore();

  const [monthlyExpense, setMonthlyExpense] = useState<number>(getTotalMonthlyExpense() || 10_000_000);
  const [maritalStatus, setMaritalStatus] = useState<'SINGLE' | 'MARRIED'>('MARRIED');
  const [childrenCount, setChildrenCount] = useState<number>(2);
  const [incomeStability, setIncomeStability] = useState<'STABLE' | 'FREELANCE_BUSINESS'>('STABLE');
  const [currentFund, setCurrentFund] = useState<number>(getEmergencyFundTotal() || 65_000_000);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const result = useMemo(() => {
    return calculateEmergencyFund({
      monthlyExpense,
      maritalStatus,
      childrenCount,
      currentEmergencyFund: currentFund,
      incomeStability,
    });
  }, [monthlyExpense, maritalStatus, childrenCount, currentFund, incomeStability]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'EMERGENCY',
      title: 'Kalkulator Dana Darurat',
      summary: `Target: ${result.recommendedMonths} Bulan (${formatRupiah(result.idealFundNeeded)}) • Kesiapan: ${result.fundedPercentage}%`,
      inputData: { monthlyExpense, maritalStatus, childrenCount, currentFund, incomeStability },
      resultData: result as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Dashboard</span>
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl flex items-center gap-2">
                <ShieldCheck className="h-7 w-7 text-blue-600" />
                Kalkulator Dana Darurat Keluarga
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Hitung batas aman cadangan likuiditas keluarga sebelum memulai investasi berisiko tinggi.
              </p>
            </div>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition self-start sm:self-auto"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Target'}</span>
            </button>
          </div>
        </div>

        {/* Highlight Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Kebutuhan Cadangan Ideal</span>
            <p className="mt-1 text-3xl font-black text-slate-900">{result.recommendedMonths} Bulan</p>
            <span className="text-[10px] text-slate-400 mt-1 block">
              Berdasarkan status keluarga & tanggungan
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Nominal Target Ideal</span>
            <p className="mt-1 text-3xl font-black text-emerald-700">{formatRupiah(result.idealFundNeeded)}</p>
            <span className="text-[10px] text-slate-400 mt-1 block">
              {result.recommendedMonths} x {formatRupiah(monthlyExpense)}/bln
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Kesiapan Saat Ini</span>
            <p className="mt-1 text-3xl font-black text-blue-700">{result.fundedPercentage}%</p>
            <span className="text-[10px] text-slate-400 mt-1 block">
              Status: {result.statusLabel}
            </span>
          </div>
        </div>

        {/* Input & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Profil Risiko & Beban Tanggungan
            </h3>

            <div className="space-y-4 text-xs font-semibold text-slate-700">
              <div>
                <label className="block mb-1">Pengeluaran Rutin Keluarga / Bulan (Rp)</label>
                <input
                  type="number"
                  step="500000"
                  value={monthlyExpense}
                  onChange={(e) => setMonthlyExpense(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block mb-1">Status Pernikahan</label>
                <div className="grid grid-cols-2 gap-3 mt-1">
                  <button
                    type="button"
                    onClick={() => setMaritalStatus('SINGLE')}
                    className={`rounded-xl border p-2.5 text-center transition ${
                      maritalStatus === 'SINGLE'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Lajang (Single)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMaritalStatus('MARRIED')}
                    className={`rounded-xl border p-2.5 text-center transition ${
                      maritalStatus === 'MARRIED'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Menikah
                  </button>
                </div>
              </div>

              {maritalStatus === 'MARRIED' && (
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Jumlah Anak / Tanggungan:</span>
                    <span className="font-bold text-emerald-700">{childrenCount} Orang</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    value={childrenCount}
                    onChange={(e) => setChildrenCount(parseInt(e.target.value, 10))}
                    className="w-full accent-emerald-600"
                  />
                </div>
              )}

              <div>
                <label className="block mb-1">Stabilitas Sumber Pendapatan</label>
                <div className="grid grid-cols-2 gap-3 mt-1">
                  <button
                    type="button"
                    onClick={() => setIncomeStability('STABLE')}
                    className={`rounded-xl border p-2.5 text-center transition ${
                      incomeStability === 'STABLE'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Gaji Tetap (Karyawan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncomeStability('FREELANCE_BUSINESS')}
                    className={`rounded-xl border p-2.5 text-center transition ${
                      incomeStability === 'FREELANCE_BUSINESS'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    Bisnis / Freelance
                  </button>
                </div>
              </div>

              <div>
                <label className="block mb-1">Dana Darurat yang Dimiliki Saat Ini (Rp)</label>
                <input
                  type="number"
                  step="1000000"
                  value={currentFund}
                  onChange={(e) => setCurrentFund(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Allocation & Advice */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900">
                Rekomendasi Penempatan Dana Darurat Syariah
              </h3>
              <p className="text-xs text-slate-500">
                Hindari menaruh seluruh dana darurat dalam satu tempat. Bagi ke dalam 3 kantong likuiditas:
              </p>

              <div className="space-y-3">
                {result.recommendedAllocations.map((alloc, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-900">{alloc.instrument}</span>
                      <span className="font-extrabold text-emerald-700">{alloc.percentage}% ({formatCompactRupiah(alloc.amount)})</span>
                    </div>
                    <p className="text-[11px] text-slate-600">{alloc.reason}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Gap Alert */}
            {result.gapAmount > 0 && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900">
                  <p className="font-bold">Masih terdapat kekurangan {formatRupiah(result.gapAmount)}</p>
                  <p className="mt-0.5 text-amber-800/80 leading-relaxed">
                    Prioritaskan menyisihkan sebagian surplus bulanan Anda ke rekening dana darurat sebelum menambah porsi instrumen berisiko tinggi.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </AppShell>
  );
}
