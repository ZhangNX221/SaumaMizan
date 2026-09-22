'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  ArrowLeft,
  Coins,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Save,
} from 'lucide-react';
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
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import {
  calculateCompoundGrowth,
  determineRiskProfile,
} from '@/lib/engines/investmentEngine';
import { formatRupiah, formatCompactRupiah, formatPercent } from '@/lib/utils/formatters';

export default function InvestmentPage() {
  const { saveCalculation } = useFamilyStore();

  // Mode: Simulator vs Profiler
  const [activeView, setActiveView] = useState<'SIMULATOR' | 'PROFILER'>('SIMULATOR');

  // Simulator states
  const [initialLumpSum, setInitialLumpSum] = useState<number>(20_000_000);
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(2_500_000);
  const [expectedReturn, setExpectedReturn] = useState<number>(0.09); // 9% bagi hasil
  const [tenorYears, setTenorYears] = useState<number>(10);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Questionnaire answers
  const [answers, setAnswers] = useState<number[]>([2, 2, 2, 2, 2]);

  const questions = [
    {
      q: '1. Berapa lama rencana horizon waktu investasi keluarga Anda?',
      options: [
        { label: 'Kurang dari 2 tahun (Jangka Sangat Pendek)', score: 1 },
        { label: '2 hingga 5 tahun (Jangka Menengah)', score: 2 },
        { label: 'Lebih dari 5 tahun (Jangka Panjang)', score: 3 },
      ],
    },
    {
      q: '2. Bagaimana sikap Anda jika nilai investasi turun 15% dalam 1 bulan karena kondisi pasar?',
      options: [
        { label: 'Panik dan segera mencairkan seluruh dana ke rekening', score: 1 },
        { label: 'Tenang dan menunggu sampai nilai portofolio pulih kembali', score: 2 },
        { label: 'Memanfaatkan momentum penurunan untuk membeli lebih banyak (DCA)', score: 3 },
      ],
    },
    {
      q: '3. Apa tujuan utama investasi yang paling Anda harapkan?',
      options: [
        { label: 'Menjaga keutuhan dana pokok agar tidak berkurang', score: 1 },
        { label: 'Mendapatkan imbal hasil stabil yang mengalahkan laju inflasi', score: 2 },
        { label: 'Mengejar pertumbuhan kapital maksimal untuk kemandirian masa depan', score: 3 },
      ],
    },
    {
      q: '4. Seberapa akrab Anda dengan instrumen pasar modal syariah (Sukuk & Saham Syariah)?',
      options: [
        { label: 'Pemula, hanya terbiasa dengan tabungan & deposito bank syariah', score: 1 },
        { label: 'Paham dasar sukuk ritel dan reksadana syariah', score: 2 },
        { label: 'Berpengalaman menganalisis saham syariah (ISSI/JII)', score: 3 },
      ],
    },
    {
      q: '5. Sumber dana yang Anda investasikan saat ini berasal dari:',
      options: [
        { label: 'Sebagian dari dana darurat keluarga', score: 1 },
        { label: 'Surplus penghasilan rutin bulanan yang disisihkan', score: 2 },
        { label: 'Dana dingin murni yang tidak akan terpakai dalam 5-10 tahun', score: 3 },
      ],
    },
  ];

  const totalRiskScore = answers.reduce((acc, curr) => acc + curr, 0);
  const riskProfile = determineRiskProfile(totalRiskScore);

  const growthResult = useMemo(() => {
    return calculateCompoundGrowth({
      initialLumpSum,
      monthlyDeposit,
      expectedAnnualReturn: expectedReturn,
      tenorYears,
    });
  }, [initialLumpSum, monthlyDeposit, expectedReturn, tenorYears]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'INVESTMENT',
      title: 'Simulasi Pertumbuhan Investasi Syariah',
      summary: `Hasil: ${formatCompactRupiah(growthResult.futureValue)} dalam ${tenorYears} tahun (Modal: ${formatCompactRupiah(growthResult.totalInvestedCapital)})`,
      inputData: { initialLumpSum, monthlyDeposit, expectedReturn, tenorYears },
      resultData: growthResult as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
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
                <TrendingUp className="h-7 w-7 text-emerald-600" />
                Investasi Syariah & Profil Risiko
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Simulasikan compound return (bagi hasil) dan temukan profil risiko investasi syariah yang paling sesuai dengan keluarga Anda.
              </p>
            </div>

            <div className="flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
              <button
                onClick={() => setActiveView('SIMULATOR')}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  activeView === 'SIMULATOR' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                Kalkulator Compound
              </button>
              <button
                onClick={() => setActiveView('PROFILER')}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  activeView === 'PROFILER' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                Kuesioner Profil Risiko
              </button>
            </div>
          </div>
        </div>

        {/* VIEW 1: COMPOUND SIMULATOR */}
        {activeView === 'SIMULATOR' && (
          <div className="space-y-8">
            {/* Top Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="text-[11px] font-semibold text-slate-500">Total Modal Disetor (Principal)</span>
                <p className="mt-1 text-2xl font-black text-slate-900">{formatRupiah(growthResult.totalInvestedCapital)}</p>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Modal awal + setoran {tenorYears} tahun
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="text-[11px] font-semibold text-slate-500">Potensi Nilai Akumulasi (FV)</span>
                <p className="mt-1 text-2xl font-black text-emerald-700">{formatRupiah(growthResult.futureValue)}</p>
                <span className="text-[10px] text-emerald-600 mt-1 block font-semibold">
                  Pertumbuhan nilai masa depan
                </span>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/50 p-5 shadow-sm">
                <span className="text-[11px] font-bold text-emerald-800">Total Imbal Hasil Bagi Hasil</span>
                <p className="mt-1 text-2xl font-black text-teal-800">+{formatRupiah(growthResult.totalEarnings)}</p>
                <span className="text-[10px] text-emerald-700 mt-1 block font-medium">
                  {((growthResult.totalEarnings / (growthResult.totalInvestedCapital || 1)) * 100).toFixed(1)}% keuntungan
                </span>
              </div>
            </div>

            {/* Main Form & Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-5 space-y-5">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Parameter Investasi
                </h3>

                <div className="space-y-4 text-xs font-semibold text-slate-700">
                  <div>
                    <label className="block mb-1">Modal Awal Investasi (Lump Sum) (Rp)</label>
                    <input
                      type="number"
                      step="1000000"
                      value={initialLumpSum}
                      onChange={(e) => setInitialLumpSum(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block mb-1">Setoran Rutin Bulanan (DCA) (Rp)</label>
                    <input
                      type="number"
                      step="500000"
                      value={monthlyDeposit}
                      onChange={(e) => setMonthlyDeposit(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600"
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
                      <span>Perkiraan Return Bagi Hasil / Thn:</span>
                      <span className="font-bold text-emerald-700">{formatPercent(expectedReturn, 1)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.04"
                      max="0.18"
                      step="0.005"
                      value={expectedReturn}
                      onChange={(e) => setExpectedReturn(parseFloat(e.target.value))}
                      className="w-full accent-emerald-600"
                    />
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Catatan: Nisbah bagi hasil bersifat indikatif sesuai kinerja portofolio syariah nyata.
                    </span>
                  </div>

                  <button
                    onClick={handleSave}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition pt-3"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{saveSuccess ? 'Tersimpan ke Riwayat!' : 'Simpan Simulasi Ini'}</span>
                  </button>
                </div>
              </div>

              {/* Line Chart */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Kurva Pertumbuhan Investasi ({tenorYears} Tahun)
                </h3>
                <p className="text-xs text-slate-500">
                  Perbandingan akumulasi modal disetor vs total nilai investasi setelah bagi hasil majemuk.
                </p>

                <div className="h-72 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={growthResult.yearlyMilestones}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="year" tick={{ fontSize: 11 }} label={{ value: 'Tahun', position: 'insideBottomRight', offset: -5 }} />
                      <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => formatCompactRupiah(v)} />
                      <Tooltip formatter={(val: any) => formatRupiah(Number(val))} />
                      <Line
                        type="monotone"
                        dataKey="investedPrincipal"
                        name="Modal Disetor"
                        stroke="#94a3b8"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="totalBalance"
                        name="Total Saldo Berkah"
                        stroke="#047857"
                        strokeWidth={3}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: RISK PROFILER */}
        {activeView === 'PROFILER' && (
          <div className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900">Kuesioner Profil Toleransi Risiko</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Jawab 5 pertanyaan berikut untuk memetakan alokasi aset halal yang paling nyaman untuk ketenangan hati Anda.
                </p>
              </div>

              <div className="space-y-6">
                {questions.map((q, qIndex) => (
                  <div key={qIndex} className="space-y-2 border-b border-slate-100 pb-5">
                    <p className="text-xs font-bold text-slate-900">{q.q}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
                      {q.options.map((opt, optIndex) => (
                        <button
                          key={optIndex}
                          onClick={() => {
                            const newAns = [...answers];
                            newAns[qIndex] = opt.score;
                            setAnswers(newAns);
                          }}
                          className={`rounded-xl border p-3 text-left text-xs transition ${
                            answers[qIndex] === opt.score
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-600/20'
                              : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Result Profile */}
              <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Hasil Profil Risiko Anda:</span>
                </div>
                <h3 className="text-xl font-black text-emerald-900">{riskProfile.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{riskProfile.description}</p>

                <div className="pt-2">
                  <p className="text-xs font-bold text-slate-900 mb-2">Instrumen Syariah yang Disarankan:</p>
                  <div className="flex flex-wrap gap-2">
                    {riskProfile.recommendedInstruments.map((inst, i) => (
                      <span key={i} className="rounded-xl border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow-sm">
                        ✓ {inst}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </AppShell>
  );
}
