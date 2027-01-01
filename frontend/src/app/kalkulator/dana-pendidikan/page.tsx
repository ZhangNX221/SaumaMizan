'use client';

import React, { useState, useMemo } from 'react';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { CalculatorHeader, DataSourceNotice, MetricCard, SaveCalculationButton, inputClass } from '@/components/ui/CalculatorShell';
import { toDocument, useFamilyStore } from '@/lib/store/useFamilyStore';
import { deriveEducationDefaults } from '@/lib/utils/calculatorDefaults';
import { calculateEducationPlan, ChildEducationPlan } from '@/lib/engines/educationEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function EducationFundPage() {
  const store = useFamilyStore();
  const { saveCalculation } = store;
  const defaults = deriveEducationDefaults(toDocument(store));

  const educationInflation = 0.10; // 10% inflasi pendidikan
  const expectedReturn = 0.08; // 8% return syariah
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const [plans, setPlans] = useState<ChildEducationPlan[]>(defaults.plans);

  const result = useMemo(() => {
    return calculateEducationPlan(plans, educationInflation, expectedReturn);
  }, [plans, educationInflation, expectedReturn]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'EDUCATION',
      title: 'Perencanaan Dana Pendidikan Anak',
      summary: `Total Kebutuhan: ${formatCompactRupiah(result.totalFutureCostAllChildren)} • Setoran Total: ${formatRupiah(result.totalMonthlySavingNeeded)}/bln`,
      inputData: { plans, educationInflation, expectedReturn },
      resultData: result as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleAddPlan = () => {
    const newPlan: ChildEducationPlan = {
      id: `edu-${Date.now()}`,
      childName: 'Anak Baru',
      currentAge: 3,
      targetLevel: 'SD',
      targetAge: 7,
      costToday: 30_000_000,
      currentSavings: 0,
    };
    setPlans([...plans, newPlan]);
  };

  const handleRemovePlan = (id: string) => {
    setPlans(plans.filter((p) => p.id !== id));
  };

  const handleUpdatePlan = (id: string, field: keyof ChildEducationPlan, val: string | number) => {
    setPlans(plans.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        <CalculatorHeader
          icon={<GraduationCap className="h-7 w-7 text-rose-600" aria-hidden="true" />}
          title="Dana Pendidikan Anak Multi-Jenjang"
          description="Hitung proyeksi biaya uang pangkal & SPP sekolah dengan faktor inflasi pendidikan tinggi (8-12%)."
          action={<SaveCalculationButton onClick={handleSave} saved={saveSuccess} label="Simpan Rencana" />}
        />

        <DataSourceNotice
          fromFamily={defaults.fromFamily}
          familyMessage="Daftar anak, usia, dan tabungan pendidikan diisi otomatis dari Profil Keluarga dan Target Finansial Anda."
          exampleMessage="Belum ada anggota berstatus Anak di Profil Keluarga. Daftar di bawah menggunakan angka contoh simulasi."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MetricCard
            label="Total Biaya Masa Depan Seluruh Anak"
            value={formatCompactRupiah(result.totalFutureCostAllChildren)}
            subtext={`Dengan laju inflasi pendidikan ${formatPercent(educationInflation, 0)}/tahun`}
          />
          <MetricCard
            tone="emerald"
            label="Total Setoran Bulanan Rutin Dibutuhkan"
            value={formatRupiah(result.totalMonthlySavingNeeded)}
            subtext="Untuk mencakup seluruh target jenjang pendidikan"
          />
        </div>

        {/* Child Plan Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900">Daftar Rencana Jenjang Pendidikan</h3>
            <button
              onClick={handleAddPlan}
              className="flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Target Jenjang</span>
            </button>
          </div>

          <div className="space-y-4">
            {plans.map((p, index) => {
              const itemResult = result.items[index];
              return (
                <div key={p.id} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 font-bold text-xs text-rose-700">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        value={p.childName}
                        onChange={(e) => handleUpdatePlan(p.id, 'childName', e.target.value)}
                        className="font-bold text-sm text-gray-900 border-b border-transparent hover:border-gray-300 focus:border-emerald-600 px-1 py-0.5 focus:outline-none"
                      />
                    </div>
                    {plans.length > 1 && (
                      <button
                        onClick={() => handleRemovePlan(p.id)}
                        className="text-gray-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-gray-700">
                    <div>
                      <label className="block mb-1">Jenjang Target</label>
                      <select
                        value={p.targetLevel}
                        onChange={(e) => handleUpdatePlan(p.id, 'targetLevel', e.target.value)}
                        className={inputClass}
                      >
                        <option value="TK">TK (Taman Kanak-kanak)</option>
                        <option value="SD">SD (Sekolah Dasar)</option>
                        <option value="SMP">SMP</option>
                        <option value="SMA">SMA</option>
                        <option value="S1">S1 / Perguruan Tinggi</option>
                      </select>
                    </div>

                    <div>
                      <label className="block mb-1">Usia Anak Saat Ini (Thn)</label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={p.currentAge}
                        onChange={(e) => handleUpdatePlan(p.id, 'currentAge', parseInt(e.target.value) || 0)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block mb-1">Target Usia Masuk (Thn)</label>
                      <input
                        type="number"
                        min="1"
                        max="25"
                        value={p.targetAge}
                        onChange={(e) => handleUpdatePlan(p.id, 'targetAge', parseInt(e.target.value) || 0)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="block mb-1">Tabungan Terkumpul (Rp)</label>
                      <input
                        type="number"
                        step="1000000"
                        value={p.currentSavings}
                        onChange={(e) => handleUpdatePlan(p.id, 'currentSavings', parseFloat(e.target.value) || 0)}
                        className={inputClass}
                      />
                    </div>

                    <div className="col-span-2">
                      <label className="block mb-1">Perkiraan Biaya Hari Ini (Rp)</label>
                      <input
                        type="number"
                        step="1000000"
                        value={p.costToday}
                        onChange={(e) => handleUpdatePlan(p.id, 'costToday', parseFloat(e.target.value) || 0)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Calculated summary for this child */}
                  {itemResult && (
                    <div className="rounded-2xl bg-gray-50 p-4 text-xs border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-gray-500">
                          Sisa Waktu: <strong className="text-gray-800">{itemResult.yearsRemaining} Tahun</strong>
                        </span>
                        <span className="mx-2">•</span>
                        <span className="text-gray-500">
                          Biaya Saat Masuk (FV): <strong className="text-rose-600">{formatRupiah(itemResult.futureCost)}</strong>
                        </span>
                      </div>
                      <div className="font-bold text-emerald-800">
                        Setoran Bulanan: <span className="text-base text-emerald-700">{formatRupiah(itemResult.monthlySavingNeeded)}/bln</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </AppShell>
  );
}
