'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Scale,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Save,
  Info,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateMurabahah } from '@/lib/engines/murabahahEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function ShariaInstallmentPage() {
  const { saveCalculation } = useFamilyStore();

  const [propertyPrice, setPropertyPrice] = useState<number>(500_000_000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [marginRate, setMarginRate] = useState<number>(9.5); // 9.5% flat margin per tahun
  const [tenorYears, setTenorYears] = useState<number>(15);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const result = useMemo(() => {
    return calculateMurabahah({
      propertyPrice,
      downPaymentPercent,
      marginRatePerYear: marginRate,
      tenorYears,
    });
  }, [propertyPrice, downPaymentPercent, marginRate, tenorYears]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'MURABAHAH',
      title: 'Simulasi Pembiayaan Murabahah',
      summary: `Cicilan: ${formatRupiah(result.monthlyInstallment)}/bln • Tenor: ${tenorYears} Thn • Harga Jual: ${formatCompactRupiah(result.totalSellingPrice)}`,
      inputData: { propertyPrice, downPaymentPercent, marginRate, tenorYears },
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
                <Scale className="h-7 w-7 text-emerald-600" />
                Simulasi Cicilan Syariah (Murabahah)
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Skema jual beli syariah berkeadilan dengan kepastian angsuran tetap hingga lunas tanpa denda rente.
              </p>
            </div>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition self-start sm:self-auto"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Simulasi'}</span>
            </button>
          </div>
        </div>

        {/* 4 Result Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/50 p-5 shadow-sm">
            <span className="text-[11px] font-bold text-emerald-800">Angsuran Bulanan Tetap</span>
            <p className="mt-1 text-2xl font-black text-emerald-700">{formatRupiah(result.monthlyInstallment)}</p>
            <span className="text-[10px] text-emerald-800/80 mt-1 block font-semibold">
              Selama {result.totalMonths} Bulan ({tenorYears} Tahun)
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Uang Muka (DP)</span>
            <p className="mt-1 text-2xl font-black text-slate-900">{formatRupiah(result.downPaymentAmount)}</p>
            <span className="text-[10px] text-slate-400 mt-1 block">{downPaymentPercent}% dari harga objek</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Pokok Pembiayaan</span>
            <p className="mt-1 text-2xl font-black text-slate-900">{formatRupiah(result.principalFinancing)}</p>
            <span className="text-[10px] text-slate-400 mt-1 block">Dana ditalangi bank syariah</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Total Harga Jual Akad</span>
            <p className="mt-1 text-2xl font-black text-teal-800">{formatRupiah(result.totalSellingPrice)}</p>
            <span className="text-[10px] text-slate-400 mt-1 block">Pokok + Margin Transparan</span>
          </div>
        </div>

        {/* Input Parameters & Fiqh Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-6 space-y-5">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
              Parameter Pembiayaan
            </h3>

            <div className="space-y-4 text-xs font-semibold text-slate-700">
              <div>
                <label className="block mb-1">Harga Objek Properti / Kendaraan (Rp)</label>
                <input
                  type="number"
                  step="10000000"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Uang Muka (DP %):</span>
                  <span className="font-bold text-emerald-700">{downPaymentPercent}% ({formatRupiah(result.downPaymentAmount)})</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Margin Keuntungan Bank Syariah (% Flat / Thn):</span>
                  <span className="font-bold text-emerald-700">{marginRate}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="16"
                  step="0.25"
                  value={marginRate}
                  onChange={(e) => setMarginRate(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Jangka Waktu Tenor:</span>
                  <span className="font-bold text-slate-900">{tenorYears} Tahun ({tenorYears * 12} Bulan)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="25"
                  value={tenorYears}
                  onChange={(e) => setTenorYears(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Fiqh & Explanation */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                Prinsip Syariah Akad Murabahah
              </h3>
              <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <p>
                  <strong>Akad Murabahah</strong> adalah akad jual beli barang dengan menyatakan harga perolehan dan keuntungan (margin) yang disepakati oleh bank syariah dan nasabah di awal perjanjian.
                </p>
                <p>
                  ✓ <strong>Pasti & Tetap:</strong> Nilai cicilan tidak akan naik mengikuti fluktuasi suku bunga acuan BI, sehingga keluarga terhindar dari lonjakan cicilan yang mencekik.
                </p>
                <p>
                  ✓ <strong>Bebas Riba:</strong> Keuntungan bank murni berasal dari selisih harga jual beli barang riil, bukan bunga pinjaman uang.
                </p>
              </div>
            </div>

            {/* Amortization Table */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Perjalanan Saldo Angsuran</h3>
              <div className="max-h-48 overflow-y-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-white border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="pb-1.5 font-semibold">Tahun ke-</th>
                      <th className="pb-1.5 font-semibold">Total Terbayar</th>
                      <th className="pb-1.5 font-semibold">Sisa Pelunasan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {result.amortizationPreview.map((row) => (
                      <tr key={row.year}>
                        <td className="py-2 font-bold text-slate-600">Thn {row.year}</td>
                        <td className="text-emerald-700">{formatRupiah(row.cumulativePayment)}</td>
                        <td className="font-semibold">{formatRupiah(row.remainingPrincipal)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>

      </div>
    </AppShell>
  );
}
