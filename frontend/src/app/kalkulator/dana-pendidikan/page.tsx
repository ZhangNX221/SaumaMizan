'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Sparkles,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateEducationPlan, ChildEducationPlan } from '@/lib/engines/educationEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function EducationFundPage() {
  const { saveCalculation } = useFamilyStore();

  const [educationInflation, setEducationInflation] = useState<number>(0.10); // 10% inflasi pendidikan
  const [expectedReturn, setExpectedReturn] = useState<number>(0.08); // 8% return syariah
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const [plans, setPlans] = useState<ChildEducationPlan[]>([
    {
      id: 'edu-1',
      childName: 'Ibrahim',
      currentAge: 5,
      targetLevel: 'SD',
      targetAge: 7,
      costToday: 25_000_000,
      currentSavings: 10_000_000,
    },
    {
      id: 'edu-2',
      childName: 'Ibrahim (Kuliah S1)',
      currentAge: 5,
      targetLevel: 'S1',
      targetAge: 18,
      costToday: 120_000_000,
      currentSavings: 15_000_000,
    },
    {
      id: 'edu-3',
      childName: 'Aisyah',
      currentAge: 2,
      targetLevel: 'TK',
      targetAge: 4,
      costToday: 15_000_000,
      currentSavings: 5_000_000,
    },
  ]);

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

  const handleUpdatePlan = (id: string, field: keyof ChildEducationPlan, val: any) => {
    setPlans(plans.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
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
                <GraduationCap className="h-7 w-7 text-rose-600" />
                Dana Pendidikan Anak Multi-Jenjang
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Hitung proyeksi biaya uang pangkal & SPP sekolah dengan faktor inflasi pendidikan tinggi (8-12%).
              </p>
            </div>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition self-start sm:self-auto"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Rencana'}</span>
            </button>
          </div>
        </div>

        {/* 2 Big Overview Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Total Biaya Masa Depan Seluruh Anak</span>
            <p className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">
              {formatCompactRupiah(result.totalFutureCostAllChildren)}
            </p>
            <span className="text-[10px] text-rose-600 mt-1 block font-semibold">
              Dengan laju inflasi pendidikan {formatPercent(educationInflation, 0)}/tahun
            </span>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/50 p-5 shadow-sm">
            <span className="text-[11px] font-bold text-emerald-800">Total Setoran Bulanan Rutin Dibutuhkan</span>
            <p className="mt-1 text-2xl sm:text-3xl font-black text-emerald-700">
              {formatRupiah(result.totalMonthlySavingNeeded)}
            </p>
            <span className="text-[10px] text-emerald-700 mt-1 block">
              Untuk mengcover seluruh target jenjang pendidikan
            </span>
          </div>
        </div>

        {/* Child Plan Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Daftar Rencana Jenjang Pendidikan</h3>
            <button
              onClick={handleAddPlan}
              className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Target Jenjang</span>
            </button>
          </div>

          <div className="space-y-4">
            {plans.map((p, index) => {
              const itemResult = result.items[index];
              return (
                <div key={p.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-100 font-bold text-xs text-rose-700">
                        {index + 1}
                      </span>
                      <input
                        type="text"
                        value={p.childName}
                        onChange={(e) => handleUpdatePlan(p.id, 'childName', e.target.value)}
                        className="font-bold text-sm text-slate-900 border-b border-transparent hover:border-slate-300 focus:border-emerald-600 px-1 py-0.5 focus:outline-none"
                      />
                    </div>
                    {plans.length > 1 && (
                      <button
                        onClick={() => handleRemovePlan(p.id)}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-slate-700">
                    <div>
                      <label className="block mb-1">Jenjang Target</label>
                      <select
                        value={p.targetLevel}
                        onChange={(e) => handleUpdatePlan(p.id, 'targetLevel', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-600"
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
                        className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-600"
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
                        className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="block mb-1">Tabungan Terkumpul (Rp)</label>
                      <input
                        type="number"
                        step="1000000"
                        value={p.currentSavings}
                        onChange={(e) => handleUpdatePlan(p.id, 'currentSavings', parseFloat(e.target.value) || 0)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-600"
                      />
                    </div>

                    <div className="col-span-2">
                      <label className="block mb-1">Perkiraan Biaya Hari Ini (Rp)</label>
                      <input
                        type="number"
                        step="1000000"
                        value={p.costToday}
                        onChange={(e) => handleUpdatePlan(p.id, 'costToday', parseFloat(e.target.value) || 0)}
                        className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-600"
                      />
                    </div>
                  </div>

                  {/* Calculated summary for this child */}
                  {itemResult && (
                    <div className="rounded-2xl bg-slate-50 p-4 text-xs border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-slate-500">
                          Sisa Waktu: <strong className="text-slate-800">{itemResult.yearsRemaining} Tahun</strong>
                        </span>
                        <span className="mx-2">•</span>
                        <span className="text-slate-500">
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
