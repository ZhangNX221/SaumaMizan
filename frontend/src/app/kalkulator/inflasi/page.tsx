'use client';

import React, { useState } from 'react';
import { Percent } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { CalculatorCard, CalculatorHeader, MetricCard, SaveCalculationButton, inputClass } from '@/components/ui/CalculatorShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatCompactRupiah, formatRupiah, formatPercent } from '@/lib/utils/formatters';

export default function InflationCalculatorPage() {
  const { settings, saveCalculation } = useFamilyStore();
  const [presentValue, setPresentValue] = useState<number>(100_000_000);
  const [inflationRate, setInflationRate] = useState<number>(settings.inflationAssumption);
  const [tenorYears, setTenorYears] = useState<number>(10);
  const [investmentReturn, setInvestmentReturn] = useState<number>(0.09);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const futureCostEquivalent = Math.round(presentValue * Math.pow(1 + inflationRate, tenorYears));
  const futurePurchasingPower = Math.round(presentValue / Math.pow(1 + inflationRate, tenorYears));
  const realReturn = (1 + investmentReturn) / (1 + inflationRate) - 1;

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'INFLATION',
      title: 'Simulasi Inflasi & Daya Beli',
      summary: `Setara ${formatCompactRupiah(futureCostEquivalent)} dalam ${tenorYears} thn • Imbal hasil riil ${formatPercent(realReturn, 2)}`,
      inputData: { presentValue, inflationRate, tenorYears, investmentReturn },
      resultData: { futureCostEquivalent, futurePurchasingPower, realReturn },
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-8 px-5 py-8 sm:px-8">
        <CalculatorHeader
          icon={<Percent className="h-7 w-7 text-emerald-700" aria-hidden="true" />}
          title="Kalkulator Kenaikan Inflasi & Daya Beli"
          description="Pahami bagaimana inflasi mengikis nilai uang tunai dan hitung imbal hasil riil portofolio syariah Anda."
          action={<SaveCalculationButton onClick={handleSave} saved={saveSuccess} label="Simpan Simulasi" />}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard
            tone="rose"
            label="Biaya Setara di Masa Depan"
            value={formatRupiah(futureCostEquivalent)}
            subtext={`Dibutuhkan dalam ${tenorYears} tahun untuk daya beli setara`}
          />
          <MetricCard
            tone="amber"
            label="Daya Beli Uang Anda Nanti"
            value={formatRupiah(futurePurchasingPower)}
            subtext={`Nilai riil dari ${formatRupiah(presentValue)} jika hanya disimpan di kas`}
          />
          <MetricCard
            tone="emerald"
            label="Imbal Hasil Riil (Real Return)"
            value={`${realReturn > 0 ? '+' : ''}${formatPercent(realReturn, 2)}`}
            subtext="Setelah dikurangi laju inflasi tahunan"
          />
        </div>

        <CalculatorCard title="Parameter Simulasi Inflasi">
          <div className="grid grid-cols-1 gap-5 text-xs font-semibold text-gray-700 sm:grid-cols-2">
            <div>
              <label htmlFor="inflation-present-value" className="mb-1.5 block">Nilai Uang Saat Ini (Rp)</label>
              <input
                id="inflation-present-value"
                type="number"
                step="5000000"
                value={presentValue}
                onChange={(e) => setPresentValue(parseFloat(e.target.value) || 0)}
                className={inputClass}
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between">
                <label htmlFor="inflation-tenor">Jangka Waktu:</label>
                <span className="font-bold text-emerald-700">{tenorYears} Tahun</span>
              </div>
              <input
                id="inflation-tenor"
                type="range"
                min="1"
                max="30"
                value={tenorYears}
                onChange={(e) => setTenorYears(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between">
                <label htmlFor="inflation-rate">Laju Inflasi Rata-rata / Tahun:</label>
                <span className="font-bold text-rose-600">{formatPercent(inflationRate, 1)}</span>
              </div>
              <input
                id="inflation-rate"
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
              <div className="mb-1.5 flex justify-between">
                <label htmlFor="inflation-return">Return Investasi Syariah / Tahun:</label>
                <span className="font-bold text-emerald-700">{formatPercent(investmentReturn, 1)}</span>
              </div>
              <input
                id="inflation-return"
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
        </CalculatorCard>
      </div>
    </AppShell>
  );
}
