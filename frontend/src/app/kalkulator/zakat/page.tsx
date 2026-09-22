'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Coins,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Save,
  Download,
  Share2,
  Sparkles,
  Info,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import {
  calculateZakatMal,
  calculateZakatProfesi,
  calculateZakatFitrah,
} from '@/lib/engines/zakatEngine';
import { formatRupiah } from '@/lib/utils/formatters';

export default function ZakatCalculatorPage() {
  const { settings, members, saveCalculation } = useFamilyStore();
  const [activeTab, setActiveTab] = useState<'MAL' | 'PROFESI' | 'FITRAH'>('MAL');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form Zakat Mal
  const [goldGrams, setGoldGrams] = useState<number>(60);
  const [cashAndSavings, setCashAndSavings] = useState<number>(45_000_000);
  const [deposits, setDeposits] = useState<number>(65_000_000);
  const [stocksAndFunds, setStocksAndFunds] = useState<number>(55_000_000);
  const [receivables, setReceivables] = useState<number>(0);
  const [dueDebts, setDueDebts] = useState<number>(10_000_000);

  // Form Zakat Profesi
  const [monthlySalary, setMonthlySalary] = useState<number>(18_000_000);
  const [otherMonthlyIncome, setOtherMonthlyIncome] = useState<number>(6_000_000);
  const [monthlyNeeds, setMonthlyNeeds] = useState<number>(8_000_000);
  const [approach, setApproach] = useState<'GROSS' | 'NETT'>('GROSS');

  // Form Zakat Fitrah
  const [fitrahPersons, setFitrahPersons] = useState<number>(members.length || 4);
  const [ricePricePerKg, setRicePricePerKg] = useState<number>(18_000);

  // Perhitungan Zakat Mal
  const malResult = calculateZakatMal({
    goldGrams,
    cashAndSavings,
    deposits,
    stocksAndMutualFunds: stocksAndFunds,
    receivables,
    otherAssets: 0,
    dueDebts,
    basicNeedsDeduction: 0,
    goldPricePerGram: settings.goldPricePerGram,
  });

  // Perhitungan Zakat Profesi
  const profesiResult = calculateZakatProfesi({
    monthlyIncome: monthlySalary,
    otherMonthlyIncome,
    monthlyBasicNeeds: monthlyNeeds,
    goldPricePerGram: settings.goldPricePerGram,
    approach,
  });

  // Perhitungan Zakat Fitrah
  const fitrahResult = calculateZakatFitrah({
    familyMemberCount: fitrahPersons,
    pricePerKgRice: ricePricePerKg,
  });

  const handleSaveMal = () => {
    saveCalculation({
      calculatorType: 'ZAKAT',
      title: 'Perhitungan Zakat Mal',
      summary: `Wajib Zakat: ${formatRupiah(malResult.zakatAmount)} (Harta: ${formatRupiah(malResult.netZakatableAssets)})`,
      inputData: { goldGrams, cashAndSavings, deposits, stocksAndFunds, dueDebts },
      resultData: malResult as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        
        {/* Navigation & Header */}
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
                <Coins className="h-7 w-7 text-amber-500" />
                Kalkulator Zakat Syariah
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Hitung kewajiban zakat mal, zakat profesi, dan zakat fitrah sesuai ketentuan syariat Islam.
              </p>
            </div>

            {/* Nisab Info Badge */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block">
                Acuan Nisab Hari Ini (85gr Emas)
              </span>
              <span className="text-sm font-extrabold text-amber-950">
                {formatRupiah(malResult.nisabAmount)}
              </span>
              <span className="text-[10px] text-amber-800/80 block">
                Emas: {formatRupiah(settings.goldPricePerGram)} / gram
              </span>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm max-w-md">
          <button
            onClick={() => setActiveTab('MAL')}
            className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
              activeTab === 'MAL'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Zakat Mal (Harta)
          </button>
          <button
            onClick={() => setActiveTab('PROFESI')}
            className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
              activeTab === 'PROFESI'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Zakat Profesi
          </button>
          <button
            onClick={() => setActiveTab('FITRAH')}
            className={`flex-1 rounded-xl py-2 text-xs font-bold transition-all ${
              activeTab === 'FITRAH'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Zakat Fitrah
          </button>
        </div>

        {/* TAB 1: ZAKAT MAL */}
        {activeTab === 'MAL' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* Input Form Column */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Input Harta Simpanan (Haul 1 Tahun)</h3>
                <p className="text-xs text-slate-500">Harta yang telah dimiliki dan mengendap selama 1 tahun hijriah.</p>
              </div>

              <div className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Emas Logam Mulia (Gram):</span>
                    <span className="text-emerald-700 font-bold">{goldGrams} Gram ({formatRupiah(goldGrams * settings.goldPricePerGram)})</span>
                  </div>
                  <input
                    type="number"
                    min="0"
                    value={goldGrams}
                    onChange={(e) => setGoldGrams(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1">Uang Tunai & Tabungan Bank (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    step="1000000"
                    value={cashAndSavings}
                    onChange={(e) => setCashAndSavings(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1">Deposito Syariah (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    step="1000000"
                    value={deposits}
                    onChange={(e) => setDeposits(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1">Investasi Saham & Reksadana Syariah (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    step="1000000"
                    value={stocksAndFunds}
                    onChange={(e) => setStocksAndFunds(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1">Piutang Lancar yang Diharapkan Cair (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    step="1000000"
                    value={receivables}
                    onChange={(e) => setReceivables(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <label className="block mb-1 text-rose-700">Hutang Jatuh Tempo (Pengurang Harta)</label>
                  <input
                    type="number"
                    min="0"
                    step="500000"
                    value={dueDebts}
                    onChange={(e) => setDueDebts(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-rose-200 bg-rose-50/40 px-3.5 py-2 text-sm text-slate-900 focus:border-rose-600 focus:ring-2 focus:ring-rose-600/20"
                  />
                </div>
              </div>
            </div>

            {/* Result Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50/50 to-white p-6 shadow-sm space-y-5">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    Hasil Kalkulasi Zakat Mal
                  </span>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-slate-600">Status Kewajiban:</span>
                    {malResult.isAboveNisab ? (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full text-xs">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Wajib Zakat
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-bold text-slate-600 bg-slate-200 px-2.5 py-1 rounded-full text-xs">
                        <AlertCircle className="h-3.5 w-3.5 text-slate-500" /> Belum Wajib
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-2 border-y border-emerald-200/60 py-4 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Total Harta Kotor:</span>
                    <span className="font-semibold text-slate-900">{formatRupiah(malResult.grossZakatableAssets)}</span>
                  </div>
                  <div className="flex justify-between text-rose-600">
                    <span>Hutang Pengurang:</span>
                    <span className="font-semibold">-{formatRupiah(malResult.totalDeductions)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-900 pt-1">
                    <span>Harta Bersih Wajib Zakat:</span>
                    <span>{formatRupiah(malResult.netZakatableAssets)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 text-[11px]">
                    <span>Batas Nisab 85g Emas:</span>
                    <span>{formatRupiah(malResult.nisabAmount)}</span>
                  </div>
                </div>

                {/* Big Highlight Zakat Amount */}
                <div className="rounded-2xl bg-white p-4 border border-emerald-100 text-center shadow-sm">
                  <p className="text-[11px] font-semibold text-slate-500">Zakat yang Wajib Ditunaikan (2,5%):</p>
                  <p className="mt-1 text-3xl font-black text-emerald-700">
                    {formatRupiah(malResult.zakatAmount)}
                  </p>
                  {malResult.isAboveNisab && (
                    <p className="mt-1 text-[11px] text-emerald-600">
                      Disalurkan kepada 8 asnaf penerima zakat (Mustahik)
                    </p>
                  )}
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={handleSaveMal}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Perhitungan'}</span>
                  </button>
                </div>
              </div>

              {/* Fiqh Guidance Note */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Info className="h-4 w-4 text-emerald-600" />
                  <span>Ketentuan Syariah Zakat Mal</span>
                </div>
                <p>
                  Harta simpanan wajib dikeluarkan zakatnya sebesar 2,5% apabila telah memenuhi syarat: beragama Islam, milik sempurna (*milk at-tamm*), telah mencapai batas nisab 85 gram emas, dan telah mengendap selama 1 tahun hijriah (*haul*).
                </p>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: ZAKAT PROFESI */}
        {activeTab === 'PROFESI' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Penghasilan Rutin per Bulan</h3>
                <p className="text-xs text-slate-500">Zakat penghasilan dikeluarkan saat menerima gaji bulanan.</p>
              </div>

              <div className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block mb-1">Gaji Pokok / Penghasilan Bulanan (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    step="500000"
                    value={monthlySalary}
                    onChange={(e) => setMonthlySalary(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1">Penghasilan Tambahan / Freelance (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    step="500000"
                    value={otherMonthlyIncome}
                    onChange={(e) => setOtherMonthlyIncome(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1">Pendekatan Perhitungan</label>
                  <div className="grid grid-cols-2 gap-3 mt-1">
                    <button
                      type="button"
                      onClick={() => setApproach('GROSS')}
                      className={`rounded-xl border p-2.5 text-left text-xs font-semibold transition ${
                        approach === 'GROSS'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-600/20'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <p className="font-bold">Pendapatan Bruto</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">2,5% dari total pemasukan kotor</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setApproach('NETT')}
                      className={`rounded-xl border p-2.5 text-left text-xs font-semibold transition ${
                        approach === 'NETT'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-600/20'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      <p className="font-bold">Pendapatan Neto</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Setelah dikurangi kebutuhan pokok</p>
                    </button>
                  </div>
                </div>

                {approach === 'NETT' && (
                  <div>
                    <label className="block mb-1">Kebutuhan Pokok Bulanan (Pengurang)</label>
                    <input
                      type="number"
                      min="0"
                      step="500000"
                      value={monthlyNeeds}
                      onChange={(e) => setMonthlyNeeds(parseFloat(e.target.value) || 0)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  Hasil Zakat Profesi
                </span>

                <div className="space-y-2 border-y border-emerald-100 py-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Total Pemasukan Bulanan:</span>
                    <span className="font-bold text-slate-900">{formatRupiah(profesiResult.monthlyGross)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Nisab Bulanan:</span>
                    <span className="font-bold text-slate-900">{formatRupiah(profesiResult.monthlyNisab)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Status:</span>
                    <span className="font-bold text-emerald-700">
                      {profesiResult.isAboveNisab ? 'Wajib Zakat' : 'Belum Mencapai Nisab'}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-4 border border-emerald-100 text-center shadow-sm">
                  <p className="text-[11px] font-semibold text-slate-500">Zakat Profesi Tiap Bulan:</p>
                  <p className="mt-1 text-3xl font-black text-emerald-700">
                    {formatRupiah(profesiResult.zakatAmount)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Estimasi Setahun: {formatRupiah(profesiResult.annualizedZakat)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ZAKAT FITRAH */}
        {activeTab === 'FITRAH' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Zakat Fitrah Jiwa Keluarga</h3>
                <p className="text-xs text-slate-500">Kewajiban per jiwa yang ditunaikan menjelang Idul Fitri.</p>
              </div>

              <div className="space-y-4 text-xs font-semibold text-slate-700">
                <div>
                  <label className="block mb-1">Jumlah Jiwa yang Ditanggung</label>
                  <input
                    type="number"
                    min="1"
                    value={fitrahPersons}
                    onChange={(e) => setFitrahPersons(parseInt(e.target.value, 10) || 1)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div>
                  <label className="block mb-1">Harga Beras per Kg yang Dikonsumsi (Rp)</label>
                  <input
                    type="number"
                    min="10000"
                    step="1000"
                    value={ricePricePerKg}
                    onChange={(e) => setRicePricePerKg(parseFloat(e.target.value) || 18000)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  />
                  <p className="mt-1 text-[11px] text-slate-400">Standar BAZNAS: 2.5 kg atau 3.5 liter beras per jiwa.</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  Hasil Zakat Fitrah
                </span>

                <div className="space-y-2 border-y border-emerald-100 py-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Total Tanggungan:</span>
                    <span className="font-bold text-slate-900">{fitrahResult.totalPersons} Orang</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Kebutuhan Beras:</span>
                    <span className="font-bold text-slate-900">{fitrahResult.totalKgRice} Kg</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-4 border border-emerald-100 text-center shadow-sm">
                  <p className="text-[11px] font-semibold text-slate-500">Jika Dikonversi ke Uang Tunai:</p>
                  <p className="mt-1 text-3xl font-black text-emerald-700">
                    {formatRupiah(fitrahResult.totalCashEquivalent)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </AppShell>
  );
}
