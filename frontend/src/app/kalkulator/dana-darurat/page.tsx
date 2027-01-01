'use client';

import React, { useState, useMemo } from 'react';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { CalculatorHeader, MetricCard, SaveCalculationButton, inputClass } from '@/components/ui/CalculatorShell';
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
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        <CalculatorHeader
          icon={<ShieldCheck className="h-7 w-7 text-emerald-700" aria-hidden="true" />}
          title="Kalkulator Dana Darurat Keluarga"
          description="Hitung batas aman cadangan likuiditas keluarga sebelum memulai investasi berisiko tinggi."
          action={<SaveCalculationButton onClick={handleSave} saved={saveSuccess} label="Simpan Target" />}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard
            label="Kebutuhan Cadangan Ideal"
            value={`${result.recommendedMonths} Bulan`}
            subtext="Berdasarkan status keluarga & tanggungan"
          />
          <MetricCard
            tone="emerald"
            label="Nominal Target Ideal"
            value={formatRupiah(result.idealFundNeeded)}
            subtext={`${result.recommendedMonths} × ${formatRupiah(monthlyExpense)}/bln`}
          />
          <MetricCard
            label="Kesiapan Saat Ini"
            value={`${result.fundedPercentage}%`}
            subtext={`Status: ${result.statusLabel}`}
          />
        </div>

        {/* Input & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-6 space-y-5">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
              Profil Risiko & Beban Tanggungan
            </h3>

            <div className="space-y-4 text-xs font-semibold text-gray-700">
              <div>
                <label className="block mb-1">Pengeluaran Rutin Keluarga / Bulan (Rp)</label>
                <input
                  type="number"
                  step="500000"
                  value={monthlyExpense}
                  onChange={(e) => setMonthlyExpense(parseFloat(e.target.value) || 0)}
                  className={inputClass}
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
                        : 'border-gray-200 text-gray-600'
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
                        : 'border-gray-200 text-gray-600'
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
                        : 'border-gray-200 text-gray-600'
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
                        : 'border-gray-200 text-gray-600'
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
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Allocation & Advice */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-gray-900">
                Rekomendasi Penempatan Dana Darurat Syariah
              </h3>
              <p className="text-xs text-gray-500">
                Hindari menaruh seluruh dana darurat dalam satu tempat. Bagi ke dalam 3 kantong likuiditas:
              </p>

              <div className="space-y-3">
                {result.recommendedAllocations.map((alloc, idx) => (
                  <div key={idx} className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4 space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-gray-900">{alloc.instrument}</span>
                      <span className="font-extrabold text-emerald-700">{alloc.percentage}% ({formatCompactRupiah(alloc.amount)})</span>
                    </div>
                    <p className="text-[11px] text-gray-600">{alloc.reason}</p>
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
