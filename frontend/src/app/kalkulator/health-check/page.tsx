'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  ArrowLeft,
  ShieldCheck,
  Scale,
  Wallet,
  TrendingUp,
  Coins,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Save,
  RotateCcw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateHealthScore } from '@/lib/engines/healthEngine';
import { formatRupiah } from '@/lib/utils/formatters';

export default function HealthCheckPage() {
  const {
    settings,
    saveCalculation,
    getTotalMonthlyIncome,
    getTotalMonthlyExpense,
    getEmergencyFundTotal,
    getTotalAssets,
    getZakatableAssetsTotal,
  } = useFamilyStore();

  const defaultIncome = getTotalMonthlyIncome();
  const defaultExpense = getTotalMonthlyExpense();
  const defaultEmergency = getEmergencyFundTotal();
  const defaultAssets = getTotalAssets();
  const defaultZakatable = getZakatableAssetsTotal();

  // Local interactive form state pre-filled from family store
  const [income, setIncome] = useState<number>(defaultIncome);
  const [expense, setExpense] = useState<number>(defaultExpense);
  const [emergency, setEmergency] = useState<number>(defaultEmergency);
  const [debtPayment, setDebtPayment] = useState<number>(4_500_000);
  const [savingsMonthly, setSavingsMonthly] = useState<number>(5_500_000);
  const [totalInvestments, setTotalInvestments] = useState<number>(defaultAssets - defaultEmergency);
  const [zakatableAssets, setZakatableAssets] = useState<number>(defaultZakatable);
  const [hasPaidZakat, setHasPaidZakat] = useState<boolean>(true);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const result = useMemo(() => {
    return calculateHealthScore({
      monthlyIncome: income,
      monthlyExpense: expense,
      emergencyFund: emergency,
      totalMonthlyDebtPayment: debtPayment,
      monthlySavingsAndInvestments: savingsMonthly,
      totalInvestments,
      totalZakatableAssets: zakatableAssets,
      hasPaidZakat,
      goldPricePerGram: settings.goldPricePerGram,
    });
  }, [income, expense, emergency, debtPayment, savingsMonthly, totalInvestments, zakatableAssets, hasPaidZakat, settings.goldPricePerGram]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'HEALTH_CHECK',
      title: 'Audit Kesehatan Keuangan',
      summary: `Skor: ${result.totalScore}/100 (${result.categoryLabel})`,
      inputData: { income, expense, emergency, debtPayment, savingsMonthly, totalInvestments, zakatableAssets },
      resultData: result as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleResetToStore = () => {
    setIncome(defaultIncome);
    setExpense(defaultExpense);
    setEmergency(defaultEmergency);
    setTotalInvestments(defaultAssets - defaultEmergency);
    setZakatableAssets(defaultZakatable);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        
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
                <HeartPulse className="h-7 w-7 text-emerald-600" />
                Cek Kesehatan Keuangan Syariah
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Audit 5 area pilar finansial keluarga: Dana Darurat, Beban Hutang, Tabungan, Investasi, & Kepatuhan Zakat.
              </p>
            </div>

            <button
              onClick={handleResetToStore}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 self-start sm:self-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Sinkronkan Ulang Data</span>
            </button>
          </div>
        </div>

        {/* Score Hero Overview */}
        <div className="rounded-3xl border border-emerald-100 bg-white p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            
            {/* Score & Category */}
            <div className="lg:col-span-5 text-center lg:text-left space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                ● Status: {result.categoryLabel}
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Skor Kesehatan</p>
                <div className="mt-1 flex items-baseline justify-center lg:justify-start gap-2">
                  <span className="text-6xl sm:text-7xl font-black tracking-tight text-slate-900">
                    {result.totalScore}
                  </span>
                  <span className="text-lg font-bold text-slate-400">/ 100</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {result.totalScore >= 81
                  ? 'Keuangan keluarga Anda berada dalam kondisi prima, tangguh menghadapi risiko tidak terduga dan patuh syariat.'
                  : result.totalScore >= 61
                  ? 'Kondisi finansial keluarga sehat dengan pondasi yang baik. Lakukan beberapa optimasi untuk hasil maksimal.'
                  : 'Terdapat pilar keuangan yang memerlukan perhatian segera agar ketahanan finansial keluarga tidak rapuh.'}
              </p>

              <div className="pt-2 flex flex-wrap gap-2 justify-center lg:justify-start">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Hasil Audit'}</span>
                </button>
              </div>
            </div>

            {/* Radar Chart (Recharts) */}
            <div className="lg:col-span-7 h-64 sm:h-72 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={result.radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} />
                  <Radar
                    name="Skor Anda"
                    dataKey="score"
                    stroke="#047857"
                    fill="#10b981"
                    fillOpacity={0.45}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>

        {/* 5 Area Sub-Score Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
            <ShieldCheck className="h-5 w-5 mx-auto text-blue-600 mb-1" />
            <p className="text-[11px] text-slate-500 font-semibold">Dana Darurat</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{result.emergencyScore}/100</p>
            <span className="text-[10px] text-slate-400">Bobot 25%</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
            <Scale className="h-5 w-5 mx-auto text-rose-600 mb-1" />
            <p className="text-[11px] text-slate-500 font-semibold">Beban Hutang</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{result.debtScore}/100</p>
            <span className="text-[10px] text-slate-400">Bobot 25%</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
            <Wallet className="h-5 w-5 mx-auto text-teal-600 mb-1" />
            <p className="text-[11px] text-slate-500 font-semibold">Tabungan</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{result.savingsScore}/100</p>
            <span className="text-[10px] text-slate-400">Bobot 20%</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
            <TrendingUp className="h-5 w-5 mx-auto text-indigo-600 mb-1" />
            <p className="text-[11px] text-slate-500 font-semibold">Investasi</p>
            <p className="text-xl font-bold text-slate-900 mt-1">{result.investmentScore}/100</p>
            <span className="text-[10px] text-slate-400">Bobot 20%</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center col-span-2 sm:col-span-1">
            <Coins className="h-5 w-5 mx-auto text-amber-600 mb-1" />
            <p className="text-[11px] text-slate-500 font-semibold">Zakat</p>
            <p className="text-xl font-bold text-emerald-700 mt-1">{result.zakatScore}/100</p>
            <span className="text-[10px] text-slate-400">Bobot 10%</span>
          </div>
        </div>

        {/* Interactive Audit Input Form */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">Uji Ulang Angka Finansial Anda</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Sesuaikan nilai di bawah untuk melihat bagaimana perubahan variabel mempengaruhi skor kesehatan keuangan secara instan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs font-semibold text-slate-700">
            <div>
              <label className="block mb-1">Total Pemasukan Bulanan (Rp)</label>
              <input
                type="number"
                value={income}
                onChange={(e) => setIncome(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block mb-1">Total Pengeluaran Bulanan (Rp)</label>
              <input
                type="number"
                value={expense}
                onChange={(e) => setExpense(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block mb-1">Total Dana Darurat Saat Ini (Rp)</label>
              <input
                type="number"
                value={emergency}
                onChange={(e) => setEmergency(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                Mencukupi {(emergency / (expense || 1)).toFixed(1)}x pengeluaran bulanan
              </span>
            </div>

            <div>
              <label className="block mb-1">Cicilan Bulanan (Hutang / KPR) (Rp)</label>
              <input
                type="number"
                value={debtPayment}
                onChange={(e) => setDebtPayment(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                Rasio hutang: {((debtPayment / (income || 1)) * 100).toFixed(1)}% (Maks. ideal: 30%)
              </span>
            </div>

            <div>
              <label className="block mb-1">Tabungan & Investasi Rutin / Bulan (Rp)</label>
              <input
                type="number"
                value={savingsMonthly}
                onChange={(e) => setSavingsMonthly(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <div>
              <label className="block mb-1">Total Akumulasi Investasi Saat Ini (Rp)</label>
              <input
                type="number"
                value={totalInvestments}
                onChange={(e) => setTotalInvestments(parseFloat(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3 border-t border-slate-100 pt-4 flex items-center justify-between">
              <div>
                <span className="block font-bold text-slate-900">Kepatuhan Zakat Mal</span>
                <span className="text-slate-500 text-[11px]">
                  Apakah Anda sudah menunaikan zakat jika harta simpanan telah mencapai nisab?
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasPaidZakat}
                  onChange={(e) => setHasPaidZakat(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
                <span className="ml-3 text-xs font-bold text-slate-700">
                  {hasPaidZakat ? 'Sudah Menunaikan' : 'Belum'}
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Actionable Recommendations List */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900">Rekomendasi Langkah Nyata</h2>
          <div className="space-y-3">
            {result.recommendations.map((rec, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        rec.level === 'CRITICAL'
                          ? 'bg-rose-100 text-rose-800'
                          : rec.level === 'WARNING'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {rec.area}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900">{rec.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{rec.advice}</p>
                </div>

                {rec.actionUrl && (
                  <Link
                    href={rec.actionUrl}
                    className="shrink-0 flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                  >
                    <span>Tindak Lanjuti</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </AppShell>
  );
}
