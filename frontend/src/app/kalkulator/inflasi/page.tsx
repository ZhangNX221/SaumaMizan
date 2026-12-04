'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Percent,
  ArrowLeft,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah, formatPercent } from '@/lib/utils/formatters';

export default function InflationCalculatorPage() {
  const { settings } = useFamilyStore();
  const [presentValue, setPresentValue] = useState<number>(100_000_000);
  const [inflationRate, setInflationRate] = useState<number>(settings.inflationAssumption);
  const [tenorYears, setTenorYears] = useState<number>(10);
  const [investmentReturn, setInvestmentReturn] = useState<number>(0.09); // 9%

  // Future nominal needed for equivalent purchasing power:
  // FV = PV * (1 + i)^n
  const futureCostEquivalent = Math.round(presentValue * Math.pow(1 + inflationRate, tenorYears));

  // Purchasing power of the same nominal money in future:
  // PP = PV / (1 + i)^n
  const futurePurchasingPower = Math.round(presentValue / Math.pow(1 + inflationRate, tenorYears));

  // Real return = ((1 + nominal) / (1 + inflation)) - 1
  const realReturn = ((1 + investmentReturn) / (1 + inflationRate)) - 1;

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        {/* Header */}
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Dashboard</span>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl flex items-center gap-2">
              <Percent className="h-7 w-7 text-emerald-700" />
              Kalkulator Kenaikan Inflasi & Daya Beli
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              Pahami bagaimana inflasi mengikis nilai uang tunai dan hitung imbal hasil riil portofolio syariah Anda.
            </p>
          </div>
        </div>

        {/* 3 Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500">Biaya Setara di Masa Depan</span>
            <p className="mt-1 text-2xl font-black text-rose-600">{formatRupiah(futureCostEquivalent)}</p>
            <span className="text-xs text-gray-400 mt-1 block">
              Dibutuhkan dalam {tenorYears} tahun untuk daya beli setara
            </span>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500">Daya Beli Uang Anda Nanti</span>
            <p className="mt-1 text-2xl font-black text-amber-700">{formatRupiah(futurePurchasingPower)}</p>
            <span className="text-xs text-gray-400 mt-1 block">
              Nilai riil dari {formatRupiah(presentValue)} jika hanya disimpan di kas
            </span>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm">
            <span className="text-[11px] font-bold text-emerald-800">Imbal Hasil Riil (Real Return)</span>
            <p className="mt-1 text-2xl font-black text-emerald-700">{realReturn > 0 && '+'}{formatPercent(realReturn, 2)}</p>
            <span className="text-xs text-emerald-800/80 mt-1 block">
              Setelah dikurangi laju inflasi tahunan
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
            Parameter Simulasi Inflasi
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-semibold text-gray-700">
            <div>
              <label className="block mb-1">Nilai Uang Saat Ini (Rp)</label>
              <input
                type="number"
                step="5000000"
                value={presentValue}
                onChange={(e) => setPresentValue(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Jangka Waktu:</span>
                <span className="font-bold text-emerald-700">{tenorYears} Tahun</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={tenorYears}
                onChange={(e) => setTenorYears(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Laju Inflasi Rata-rata / Tahun:</span>
                <span className="font-bold text-rose-600">{formatPercent(inflationRate, 1)}</span>
              </div>
              <input
                type="range"
                min="0.02"
                max="0.12"
                step="0.005"
                value={inflationRate}
                onChange={(e) => setInflationRate(parseFloat(e.target.value))}
                className="w-full accent-rose-600"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Return Investasi Syariah / Tahun:</span>
                <span className="font-bold text-emerald-700">{formatPercent(investmentReturn, 1)}</span>
              </div>
              <input
                type="range"
                min="0.04"
                max="0.16"
                step="0.005"
                value={investmentReturn}
                onChange={(e) => setInvestmentReturn(parseFloat(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>
        </div>

      </div>
    </AppShell>
  );
}
