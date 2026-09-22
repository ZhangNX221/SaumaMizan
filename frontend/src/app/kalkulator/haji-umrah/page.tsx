'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Plane,
  ArrowLeft,
  Sparkles,
  Calendar,
  Save,
  Clock,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateHajjUmrah } from '@/lib/engines/hajjEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function HajjUmrahPage() {
  const { saveCalculation } = useFamilyStore();

  const [type, setType] = useState<'HAJJ_REGULAR' | 'HAJJ_PLUS' | 'UMRAH'>('HAJJ_REGULAR');
  const [pilgrimCount, setPilgrimCount] = useState<number>(2);
  const [targetYears, setTargetYears] = useState<number>(7);
  const [currentSavings, setCurrentSavings] = useState<number>(35_000_000);
  const [expectedReturn, setExpectedReturn] = useState<number>(0.065); // 6.5% return tabungan haji syariah
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const result = useMemo(() => {
    return calculateHajjUmrah({
      type,
      pilgrimCount,
      targetYears,
      currentSavings,
      expectedAnnualReturn: expectedReturn,
    });
  }, [type, pilgrimCount, targetYears, currentSavings, expectedReturn]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'HAJJ_UMRAH',
      title: `Perencanaan ${result.programName}`,
      summary: `Total Biaya: ${formatCompactRupiah(result.futureTotalCost)} • Setoran: ${formatRupiah(result.monthlySavingNeeded)}/bln (${pilgrimCount} Jamaah)`,
      inputData: { type, pilgrimCount, targetYears, currentSavings },
      resultData: result as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        
        {/* Header */}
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
                <Plane className="h-7 w-7 text-emerald-600" />
                Perencanaan Tabungan Haji & Umrah
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Hitung target setoran bulanan untuk memenuhi panggilan ke Baitullah bersama keluarga tercinta.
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

        {/* 3 Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Estimasi Biaya Masa Depan</span>
            <p className="mt-1 text-2xl font-black text-slate-900">{formatCompactRupiah(result.futureTotalCost)}</p>
            <span className="text-[10px] text-slate-400 mt-1 block">
              Untuk {pilgrimCount} orang jamaah dalam {targetYears} tahun
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Estimasi Antrean Porsi</span>
            <p className="mt-1 text-2xl font-black text-amber-600 flex items-center gap-1.5">
              <Clock className="h-5 w-5" />
              <span>{result.estimatedWaitingQueueYears > 0 ? `~${result.estimatedWaitingQueueYears} Tahun` : 'Langsung Berangkat'}</span>
            </p>
            <span className="text-[10px] text-slate-400 mt-1 block">Setelah pendaftaran setoran awal</span>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/50 p-5 shadow-sm">
            <span className="text-[11px] font-bold text-emerald-800">Setoran Bulanan yang Dibutuhkan</span>
            <p className="mt-1 text-2xl font-black text-emerald-700">{formatRupiah(result.monthlySavingNeeded)}</p>
            <span className="text-[10px] text-emerald-800/80 mt-1 block font-semibold">
              Rutin selama {targetYears * 12} bulan
            </span>
          </div>
        </div>

        {/* Controls Form */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Pilihan Program & Kemampuan Finansial
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setType('HAJJ_REGULAR')}
              className={`rounded-2xl border p-4 text-left transition ${
                type === 'HAJJ_REGULAR'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-600/20'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              <p className="text-xs font-bold">Haji Reguler Kemenag</p>
              <p className="text-[10px] text-slate-500 mt-1">Biaya terjangkau (~Rp 56jt/org), antrean panjang</p>
            </button>

            <button
              type="button"
              onClick={() => setType('HAJJ_PLUS')}
              className={`rounded-2xl border p-4 text-left transition ${
                type === 'HAJJ_PLUS'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-600/20'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              <p className="text-xs font-bold">Haji Khusus / Plus</p>
              <p className="text-[10px] text-slate-500 mt-1">Fasilitas hotel dekat, antrean ~5-7 tahun</p>
            </button>

            <button
              type="button"
              onClick={() => setType('UMRAH')}
              className={`rounded-2xl border p-4 text-left transition ${
                type === 'UMRAH'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-600/20'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              <p className="text-xs font-bold">Ibadah Umrah</p>
              <p className="text-[10px] text-slate-500 mt-1">Berangkat sewaktu-waktu tanpa antrean kuota</p>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-semibold text-slate-700">
            <div>
              <label className="block mb-1">Jumlah Jamaah (Orang)</label>
              <input
                type="number"
                min="1"
                max="10"
                value={pilgrimCount}
                onChange={(e) => setPilgrimCount(parseInt(e.target.value) || 1)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Rencana Tahun Mendaftar:</span>
                <span className="font-bold text-emerald-700">{targetYears} Tahun Lagi</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={targetYears}
                onChange={(e) => setTargetYears(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div>
              <label className="block mb-1">Tabungan Haji yang Sudah Ada Saat Ini (Rp)</label>
              <input
                type="number"
                step="5000000"
                value={currentSavings}
                onChange={(e) => setCurrentSavings(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Asumsi Imbal Hasil Tabungan Haji:</span>
                <span className="font-bold text-emerald-700">{formatPercent(expectedReturn, 1)}</span>
              </div>
              <input
                type="range"
                min="0.04"
                max="0.10"
                step="0.005"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(parseFloat(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>
        </div>

      </div>
    </AppShell>
  );
}
