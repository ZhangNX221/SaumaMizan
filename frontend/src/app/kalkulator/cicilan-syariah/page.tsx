'use client';

import React, { useState, useMemo } from 'react';
import { Scale } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { CalculatorHeader, MetricCard, SaveCalculationButton, inputClass } from '@/components/ui/CalculatorShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateMurabahah } from '@/lib/engines/murabahahEngine';
import { formatRupiah, formatCompactRupiah } from '@/lib/utils/formatters';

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
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        <CalculatorHeader
          icon={<Scale className="h-7 w-7 text-emerald-600" aria-hidden="true" />}
          title="Simulasi Cicilan Syariah (Murabahah)"
          description="Skema jual beli syariah berkeadilan dengan kepastian angsuran tetap hingga lunas tanpa denda rente."
          action={<SaveCalculationButton onClick={handleSave} saved={saveSuccess} label="Simpan Simulasi" />}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            tone="emerald"
            label="Angsuran Bulanan Tetap"
            value={formatRupiah(result.monthlyInstallment)}
            subtext={`Selama ${result.totalMonths} Bulan (${tenorYears} Tahun)`}
          />
          <MetricCard
            label="Uang Muka (DP)"
            value={formatRupiah(result.downPaymentAmount)}
            subtext={`${downPaymentPercent}% dari harga objek`}
          />
          <MetricCard
            label="Pokok Pembiayaan"
            value={formatRupiah(result.principalFinancing)}
            subtext="Dana ditalangi bank syariah"
          />
          <MetricCard
            label="Total Harga Jual Akad"
            value={formatRupiah(result.totalSellingPrice)}
            subtext="Pokok + Margin Transparan"
          />
        </div>

        {/* Input Parameters & Fiqh Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-6 space-y-5">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
              Parameter Pembiayaan
            </h3>

            <div className="space-y-4 text-xs font-semibold text-gray-700">
              <div>
                <label className="block mb-1">Harga Objek Properti / Kendaraan (Rp)</label>
                <input
                  type="number"
                  step="10000000"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(parseFloat(e.target.value) || 0)}
                  className={inputClass}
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
                  <span className="font-bold text-gray-900">{tenorYears} Tahun ({tenorYears * 12} Bulan)</span>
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
            <div className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                Prinsip Syariah Akad Murabahah
              </h3>
              <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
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
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-gray-900">Perjalanan Saldo Angsuran</h3>
              <div className="max-h-48 overflow-y-auto">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-white border-b border-gray-200 text-gray-500">
                    <tr>
                      <th className="pb-1.5 font-semibold">Tahun ke-</th>
                      <th className="pb-1.5 font-semibold">Total Terbayar</th>
                      <th className="pb-1.5 font-semibold">Sisa Pelunasan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-gray-800">
                    {result.amortizationPreview.map((row) => (
                      <tr key={row.year}>
                        <td className="py-2 font-bold text-gray-600">Thn {row.year}</td>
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
