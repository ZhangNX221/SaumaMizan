'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Users,
  Wallet,
  Target,
  ShieldCheck,
  Building,
} from 'lucide-react';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';

export default function OnboardingPage() {
  const router = useRouter();
  const {
    familyName,
    city,
    province,
    members,
    incomes,
    expenses,
    assets,
    liabilities,
    goals,
    updateFamilyProfile,
    completeOnboarding,
  } = useFamilyStore();

  const [step, setStep] = useState(1);

  // Form states for Step 1
  const [formFamilyName, setFormFamilyName] = useState(familyName || 'Keluarga Baru');
  const [formCity, setFormCity] = useState(city || 'Jakarta');
  const [formProvince, setFormProvince] = useState(province || 'DKI Jakarta');

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    updateFamilyProfile(formFamilyName, formCity, formProvince);
    setStep(2);
  };

  const handleFinish = () => {
    completeOnboarding();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-3xl">
        
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/dashboard" className="inline-flex items-center gap-2 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md">
              <Sparkles className="h-5 w-5 text-amber-300" />
            </div>
            <span className="text-xl font-bold text-slate-900">SaumaFin</span>
          </Link>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Onboarding Setup Keuangan Keluarga
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            5 Langkah mudah membangun fondasi finansial syariah keluarga Anda
          </p>

          {/* Stepper Progress Indicator */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    step === s
                      ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                      : step > s
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {step > s ? '✓' : s}
                </div>
                {s < 5 && (
                  <div
                    className={`h-1 w-8 sm:w-12 transition-colors ${
                      step > s ? 'bg-emerald-600' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          
          {/* Step 1: Profil Keluarga */}
          {step === 1 && (
            <form onSubmit={handleNextStep1} className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Users className="h-5 w-5 text-emerald-600" />
                  Langkah 1: Profil Kepala Keluarga
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Masukkan identitas nama keluarga dan domisili tempat tinggal Anda.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Nama Keluarga / Kepala Keluarga</label>
                <input
                  type="text"
                  required
                  value={formFamilyName}
                  onChange={(e) => setFormFamilyName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                  placeholder="Contoh: Keluarga Ahmad Fauzi"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Kota / Kabupaten</label>
                  <input
                    type="text"
                    required
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="Contoh: Jakarta Selatan"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Provinsi</label>
                  <input
                    type="text"
                    required
                    value={formProvince}
                    onChange={(e) => setFormProvince(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="Contoh: DKI Jakarta"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
                >
                  <span>Lanjut ke Anggota Keluarga</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}

          {/* Step 2: Anggota Keluarga */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Users className="h-5 w-5 text-emerald-600" />
                  Langkah 2: Anggota Keluarga & Tanggungan
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Data anggota keluarga membantu penentuan besaran dana darurat dan biaya pendidikan.
                </p>
              </div>

              <div className="space-y-3">
                {members.map((m) => (
                  <div key={m.id} className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{m.name}</p>
                      <p className="text-slate-500 text-[11px]">{m.relationship} • {m.occupation || 'Tanggungan'}</p>
                    </div>
                    <span className="font-semibold text-emerald-700">{formatRupiah(m.monthlyIncome)}/bln</span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-slate-500 italic">
                * Anda dapat menambah atau merubah detail anggota keluarga kapan saja di halaman Profil.
              </p>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kembali</span>
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
                >
                  <span>Lanjut ke Arus Kas</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Arus Kas & Finansial */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-emerald-600" />
                  Langkah 3: Pemasukan & Pengeluaran Bulanan
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Ringkasan cash flow bulanan yang sudah disiapkan untuk simulasi Anda.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                  <p className="text-xs font-bold text-emerald-900">Total Pemasukan Bulanan</p>
                  <p className="text-2xl font-black text-emerald-700 mt-1">
                    {formatRupiah(incomes.reduce((acc, i) => acc + i.amount, 0))}
                  </p>
                  <p className="text-[11px] text-emerald-800/80 mt-1">{incomes.length} Sumber pemasukan aktif</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-bold text-slate-700">Total Pengeluaran Rutin</p>
                  <p className="text-2xl font-black text-slate-900 mt-1">
                    {formatRupiah(expenses.reduce((acc, e) => acc + e.amount, 0))}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">{expenses.length} Pos pengeluaran rutin</p>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kembali</span>
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
                >
                  <span>Lanjut ke Target Finansial</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Target Finansial */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Target className="h-5 w-5 text-emerald-600" />
                  Langkah 4: Target & Impian Keluarga
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Target finansial mulia yang ingin dicapai keluarga Anda.
                </p>
              </div>

              <div className="space-y-3">
                {goals.map((g) => (
                  <div key={g.id} className="rounded-xl border border-slate-200 p-3 text-xs flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-900">{g.name}</p>
                      <p className="text-slate-500 text-[11px]">Prioritas {g.priority} • Target {g.targetDate}</p>
                    </div>
                    <span className="font-extrabold text-emerald-700">{formatRupiah(g.targetAmount)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kembali</span>
                </button>
                <button
                  onClick={() => setStep(5)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
                >
                  <span>Review & Konfirmasi</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Review & Konfirmasi */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 mb-2">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  Semua Data Siap Digunakan!
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Profil {formFamilyName} telah siap untuk dihubungkan ke seluruh 15+ kalkulator syariah.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 text-xs space-y-2 border border-slate-200">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nama Keluarga:</span>
                  <span className="font-bold text-slate-900">{formFamilyName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Domisili:</span>
                  <span className="font-bold text-slate-900">{formCity}, {formProvince}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Anggota Keluarga:</span>
                  <span className="font-bold text-slate-900">{members.length} Orang</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Aset Tercatat:</span>
                  <span className="font-bold text-emerald-700">{formatRupiah(assets.reduce((acc, a) => acc + a.value, 0))}</span>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  onClick={() => setStep(4)}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kembali</span>
                </button>
                <button
                  onClick={handleFinish}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:from-emerald-700 hover:to-teal-800 transition"
                >
                  <span>Selesai & Masuk ke Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
