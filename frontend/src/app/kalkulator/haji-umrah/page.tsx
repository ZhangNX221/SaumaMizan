'use client';

import React, { useState, useMemo } from 'react';
import { Plane, Clock } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { CalculatorCard, CalculatorHeader, DataSourceNotice, MetricCard, SaveCalculationButton, inputClass } from '@/components/ui/CalculatorShell';
import { toDocument, useFamilyStore } from '@/lib/store/useFamilyStore';
import { deriveHajjDefaults } from '@/lib/utils/calculatorDefaults';
import { calculateHajjUmrah } from '@/lib/engines/hajjEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function HajjUmrahPage() {
  const store = useFamilyStore();
  const { saveCalculation } = store;
  const defaults = deriveHajjDefaults(toDocument(store));

  const [type, setType] = useState<'HAJJ_REGULAR' | 'HAJJ_PLUS' | 'UMRAH'>(defaults.type);
  const [pilgrimCount, setPilgrimCount] = useState<number>(defaults.pilgrimCount);
  const [targetYears, setTargetYears] = useState<number>(defaults.targetYears);
  const [currentSavings, setCurrentSavings] = useState<number>(defaults.currentSavings);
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
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        <CalculatorHeader
          icon={<Plane className="h-7 w-7 text-emerald-600" aria-hidden="true" />}
          title="Perencanaan Tabungan Haji & Umrah"
          description="Hitung target setoran bulanan untuk memenuhi panggilan ke Baitullah bersama keluarga tercinta."
          action={<SaveCalculationButton onClick={handleSave} saved={saveSuccess} label="Simpan Target" />}
        />

        <DataSourceNotice
          fromFamily={defaults.fromFamily}
          familyMessage="Program, tabungan saat ini, dan perkiraan waktu diisi otomatis dari target Haji/Umrah keluarga Anda."
          exampleMessage="Belum ada target Haji atau Umrah tercatat. Nilai awal di bawah adalah angka contoh simulasi."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard
            label="Estimasi Biaya Masa Depan"
            value={formatCompactRupiah(result.futureTotalCost)}
            subtext={`Untuk ${pilgrimCount} orang jamaah dalam ${targetYears} tahun`}
          />
          <MetricCard
            tone="amber"
            label="Estimasi Antrean Porsi"
            value={
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-5 w-5" aria-hidden="true" />
                <span>{result.estimatedWaitingQueueYears > 0 ? `~${result.estimatedWaitingQueueYears} Tahun` : 'Langsung Berangkat'}</span>
              </span>
            }
            subtext="Setelah pendaftaran setoran awal"
          />
          <MetricCard
            tone="emerald"
            label="Setoran Bulanan yang Dibutuhkan"
            value={formatRupiah(result.monthlySavingNeeded)}
            subtext={`Rutin selama ${targetYears * 12} bulan`}
          />
        </div>

        <CalculatorCard title="Pilihan Program & Kemampuan Finansial" className="space-y-6">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setType('HAJJ_REGULAR')}
              className={`rounded-2xl border p-4 text-left transition ${
                type === 'HAJJ_REGULAR'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-600/20'
                  : 'border-gray-200 text-gray-600'
              }`}
            >
              <p className="text-xs font-bold">Haji Reguler Kemenag</p>
              <p className="text-xs text-gray-500 mt-1">Biaya terjangkau (~Rp 56jt/org), antrean panjang</p>
            </button>

            <button
              type="button"
              onClick={() => setType('HAJJ_PLUS')}
              className={`rounded-2xl border p-4 text-left transition ${
                type === 'HAJJ_PLUS'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-600/20'
                  : 'border-gray-200 text-gray-600'
              }`}
            >
              <p className="text-xs font-bold">Haji Khusus / Plus</p>
              <p className="text-xs text-gray-500 mt-1">Fasilitas hotel dekat, antrean ~5-7 tahun</p>
            </button>

            <button
              type="button"
              onClick={() => setType('UMRAH')}
              className={`rounded-2xl border p-4 text-left transition ${
                type === 'UMRAH'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-600/20'
                  : 'border-gray-200 text-gray-600'
              }`}
            >
              <p className="text-xs font-bold">Ibadah Umrah</p>
              <p className="text-xs text-gray-500 mt-1">Berangkat sewaktu-waktu tanpa antrean kuota</p>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-semibold text-gray-700">
            <div>
              <label className="block mb-1">Jumlah Jamaah (Orang)</label>
              <input
                type="number"
                min="1"
                max="10"
                value={pilgrimCount}
                onChange={(e) => setPilgrimCount(parseInt(e.target.value) || 1)}
                className={inputClass}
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
                className={inputClass}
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
        </CalculatorCard>

      </div>
    </AppShell>
  );
}
