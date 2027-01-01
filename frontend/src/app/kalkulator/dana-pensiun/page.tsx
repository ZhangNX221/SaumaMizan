'use client';

import React, { useState, useMemo } from 'react';
import { Hourglass } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { AppShell } from '@/components/layout/AppShell';
import { CalculatorHeader, DataSourceNotice, MetricCard, SaveCalculationButton } from '@/components/ui/CalculatorShell';
import { toDocument, useFamilyStore } from '@/lib/store/useFamilyStore';
import { derivePensionDefaults } from '@/lib/utils/calculatorDefaults';
import { calculatePension } from '@/lib/engines/pensionEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function PensionCalculatorPage() {
  const store = useFamilyStore();
  const { settings, saveCalculation } = store;
  const defaults = derivePensionDefaults(toDocument(store));

  // State sliders and inputs (diisi awal dari data keluarga bila tersedia)
  const [currentAge, setCurrentAge] = useState<number>(defaults.currentAge);
  const [retirementAge, setRetirementAge] = useState<number>(defaults.retirementAge);
  const [lifeExpectancy, setLifeExpectancy] = useState<number>(75);
  const [currentMonthlyExpense, setCurrentMonthlyExpense] = useState<number>(defaults.currentMonthlyExpense);
  const [replacementRatio, setReplacementRatio] = useState<number>(0.70);
  const [currentSavings, setCurrentSavings] = useState<number>(defaults.currentSavings);
  const [inflationRate, setInflationRate] = useState<number>(settings.inflationAssumption);
  const [expectedReturn, setExpectedReturn] = useState<number>(0.08);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const result = useMemo(() => {
    return calculatePension({
      currentAge,
      retirementAge,
      lifeExpectancy,
      currentMonthlyExpense,
      replacementRatio,
      currentSavings,
      annualInflationRate: inflationRate,
      expectedAnnualReturn: expectedReturn,
    });
  }, [
    currentAge,
    retirementAge,
    lifeExpectancy,
    currentMonthlyExpense,
    replacementRatio,
    currentSavings,
    inflationRate,
    expectedReturn,
  ]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'RETIREMENT',
      title: 'Perencanaan Dana Pensiun Syariah',
      summary: `Kebutuhan: ${formatCompactRupiah(result.totalFundNeeded)} • Setoran: ${formatRupiah(result.monthlySavingNeeded)}/bln`,
      inputData: { currentAge, retirementAge, lifeExpectancy, currentMonthlyExpense, replacementRatio, currentSavings },
      resultData: result as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        <CalculatorHeader
          icon={<Hourglass className="h-7 w-7 text-emerald-600" aria-hidden="true" />}
          title="Kalkulator Dana Pensiun Syariah"
          description="Hitung kebutuhan hari tua bebas riba dengan memperhitungkan faktor inflasi, masa pensiun, dan bagi hasil syariah."
          action={<SaveCalculationButton onClick={handleSave} saved={saveSuccess} label="Simpan Rencana" />}
        />

        <DataSourceNotice
          fromFamily={defaults.fromFamily}
          familyMessage="Usia, pengeluaran bulanan, dan dana awal diisi otomatis dari profil, arus kas, dan target/investasi keluarga Anda."
          exampleMessage="Data keluarga belum lengkap. Parameter awal di bawah menggunakan angka contoh simulasi."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="Total Dana Pensiun Dibutuhkan"
            value={formatCompactRupiah(result.totalFundNeeded)}
            subtext={`Untuk ${result.retirementPeriodYears} tahun masa pensiun`}
          />
          <MetricCard
            label="Nilai Tabungan Saat Pensiun (FV)"
            value={formatCompactRupiah(result.futureValueCurrentSavings)}
            subtext={`Dari modal awal ${formatCompactRupiah(currentSavings)}`}
          />
          <MetricCard
            tone="rose"
            label="Kekurangan Dana (Gap)"
            value={formatCompactRupiah(result.gapAmount)}
            subtext={`Perlu dikejar dalam ${result.yearsToRetirement} tahun`}
          />
          <MetricCard
            tone="emerald"
            label="Setoran Bulanan yang Dibutuhkan"
            value={formatRupiah(result.monthlySavingNeeded)}
            subtext="Investasi rutin per bulan"
          />
        </div>

        {/* Inputs & Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Column */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-6 space-y-6">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
              Parameter Informasi & Asumsi Pensiun
            </h3>

            {/* Usia sliders */}
            <div className="space-y-4 text-xs font-semibold text-gray-700">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Usia Saat Ini:</span>
                  <span className="font-bold text-emerald-700">{currentAge} Tahun</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="60"
                  value={currentAge}
                  onChange={(e) => {
                      const age = parseInt(e.target.value, 10);
                      const nextRetirementAge = Math.max(retirementAge, age + 1);
                      setCurrentAge(age);
                      setRetirementAge(nextRetirementAge);
                      setLifeExpectancy(Math.max(lifeExpectancy, nextRetirementAge + 1));
                    }}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Target Usia Pensiun:</span>
                  <span className="font-bold text-emerald-700">{retirementAge} Tahun ({result.yearsToRetirement} thn lagi)</span>
                </div>
                <input
                  type="range"
                  min={currentAge + 1}
                  max="70"
                  value={retirementAge}
                  onChange={(e) => {
                      const age = parseInt(e.target.value, 10);
                      setRetirementAge(age);
                      setLifeExpectancy(Math.max(lifeExpectancy, age + 1));
                    }}
                  className="w-full accent-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Harapan Hidup:</span>
                  <span className="font-bold text-gray-900">{lifeExpectancy} Tahun ({result.retirementPeriodYears} thn masa pensiun)</span>
                </div>
                <input
                  type="range"
                  min={retirementAge + 1}
                  max="90"
                  value={lifeExpectancy}
                  onChange={(e) => setLifeExpectancy(parseInt(e.target.value, 10))}
                  className="w-full accent-slate-600"
                />
              </div>
            </div>

            {/* Finansial Inputs */}
            <div className="space-y-4 pt-4 border-t border-gray-100 text-xs font-semibold text-gray-700">
              <div>
                <label className="block mb-1">Pengeluaran Keluarga Saat Ini / Bulan (Rp)</label>
                <input
                  type="number"
                  step="500000"
                  value={currentMonthlyExpense}
                  onChange={(e) => setCurrentMonthlyExpense(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Replacement Ratio (% Biaya saat pensiun):</span>
                  <span className="text-emerald-700 font-bold">{formatPercent(replacementRatio, 0)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.0"
                  step="0.05"
                  value={replacementRatio}
                  onChange={(e) => setReplacementRatio(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600"
                />
                <span className="text-[11px] text-gray-400 mt-0.5 block">
                  Kebutuhan saat pensiun: {formatRupiah(currentMonthlyExpense * replacementRatio)}/bln (nilai hari ini)
                </span>
              </div>

              <div>
                <label className="block mb-1">Dana Pensiun yang Sudah Terkumpul Saat Ini (Rp)</label>
                <input
                  type="number"
                  step="5000000"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600"
                />
              </div>

              {/* Asumsi Laju */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Asumsi Inflasi:</span>
                    <span className="text-rose-600 font-bold">{formatPercent(inflationRate, 1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.03"
                    max="0.10"
                    step="0.005"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(parseFloat(e.target.value))}
                    className="w-full accent-rose-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Return Syariah:</span>
                    <span className="text-emerald-700 font-bold">{formatPercent(expectedReturn, 1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.15"
                    step="0.005"
                    value={expectedReturn}
                    onChange={(e) => setExpectedReturn(parseFloat(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Projection Chart & Scenarios */}
          <div className="space-y-6 lg:col-span-6">
            
            {/* Chart */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-gray-900">
                Proyeksi Akumulasi Dana Pensiun ({result.yearsToRetirement} Tahun)
              </h3>
              <p className="text-xs text-gray-500">Pertumbuhan saldo jika rutin menabung {formatRupiah(result.monthlySavingNeeded)}/bulan.</p>
              
              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={result.yearlyProjections}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="age" tick={{ fontSize: 11 }} label={{ value: 'Usia', position: 'insideBottomRight', offset: -5 }} />
                    <YAxis width="auto" tick={{ fontSize: 11 }} tickFormatter={(val) => formatCompactRupiah(val)} />
                    <Tooltip
                      formatter={(val) => formatRupiah(Number(val))}
                      labelFormatter={(label) => `Usia ${label} Tahun`}
                    />
                    <Line
                      type="monotone"
                      dataKey="fundBalance"
                      name="Saldo Terkumpul"
                      stroke="#1f9774"
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Scenario Table */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-gray-900">Simulasi 3 Skenario Pasar</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500">
                      <th className="pb-2 font-semibold">Skenario</th>
                      <th className="pb-2 font-semibold">Imbal Hasil</th>
                      <th className="pb-2 font-semibold">Setoran Bulanan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-gray-800">
                    <tr>
                      <td className="py-2.5 font-bold text-gray-600">{result.scenarios.pessimistic.label}</td>
                      <td>{formatPercent(result.scenarios.pessimistic.expectedReturn)}</td>
                      <td className="font-bold text-rose-600">{formatRupiah(result.scenarios.pessimistic.monthlySavingNeeded)}/bln</td>
                    </tr>
                    <tr className="bg-emerald-50/50">
                      <td className="py-2.5 font-bold text-emerald-900">{result.scenarios.moderate.label}</td>
                      <td className="font-bold text-emerald-900">{formatPercent(result.scenarios.moderate.expectedReturn)}</td>
                      <td className="font-bold text-emerald-700">{formatRupiah(result.scenarios.moderate.monthlySavingNeeded)}/bln</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-bold text-gray-600">{result.scenarios.optimistic.label}</td>
                      <td>{formatPercent(result.scenarios.optimistic.expectedReturn)}</td>
                      <td className="font-bold text-emerald-700">{formatRupiah(result.scenarios.optimistic.monthlySavingNeeded)}/bln</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

        </div>

        {/* Recommended Sharia Portfolio */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              Rekomendasi Alokasi Portofolio Pensiun Syariah
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Komposisi diversifikasi instrumen halal untuk menjaga keamanan modal dan mengalahkan laju inflasi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {result.recommendedPortfolio.map((port, idx) => (
              <div key={idx} className="rounded-2xl border border-gray-200 bg-gray-50/60 p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-black text-emerald-700">{port.allocationPercent}%</span>
                  <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-bold text-gray-700">
                    Risiko {port.riskCategory}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-gray-900">{port.instrument}</h4>
                <p className="text-[11px] text-gray-600 leading-relaxed">{port.description}</p>
                <p className="text-[11px] font-semibold text-emerald-800">
                  Target Return: ~{port.expectedReturnRate}% / tahun
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AppShell>
  );
}
