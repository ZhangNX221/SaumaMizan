'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, CheckCircle2, Users } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Field, ReadOnlyNotice, inputClass, primaryButtonClass } from '@/components/ui/PageShell';
import { OnboardingCashFlowStep, OnboardingGoalsStep, OnboardingMembersStep } from '@/components/OnboardingSteps';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';

export default function OnboardingPage() {
  const router = useRouter();
  const { user, familyName, city, province, members, assets, goals, updateFamilyProfile, completeOnboarding } =
    useFamilyStore();
  const editable = canEdit(user);

  const [step, setStep] = useState(1);
  const [formFamilyName, setFormFamilyName] = useState(familyName || 'Keluarga Baru');
  const [formCity, setFormCity] = useState(city || 'Jakarta');
  const [formProvince, setFormProvince] = useState(province || 'DKI Jakarta');

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (editable) updateFamilyProfile(formFamilyName, formCity, formProvince);
    setStep(2);
  };

  const handleFinish = () => {
    if (editable) completeOnboarding();
    router.push('/dashboard');
  };

  const navButtons = (prev: number, nextLabel: string, onNext: () => void) => (
    <div className="flex justify-between pt-5">
      <button
        type="button"
        onClick={() => setStep(prev)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-gray-50"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali</span>
      </button>
      <button type="button" onClick={onNext} className={`inline-flex items-center gap-2 ${primaryButtonClass}`}>
        <span>{nextLabel}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-page)] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <Link href="/dashboard" className="mizan-settle mb-4 inline-flex">
            <Logo />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Panduan Awal Keuangan Keluarga
          </h1>
          <p className="mt-1 text-xs text-gray-600">
            5 langkah menyiapkan data keluarga untuk 12 kalkulator dan pencatatan syariah.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    step === s
                      ? 'bg-emerald-700 text-white ring-4 ring-emerald-100'
                      : step > s
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-gray-500'
                  }`}
                >
                  {step > s ? '✓' : s}
                </div>
                {s < 5 && <div className={`h-1 w-8 transition-colors sm:w-12 ${step > s ? 'bg-emerald-700' : 'bg-slate-200'}`} />}
              </div>
            ))}
          </div>
        </div>

        <ReadOnlyNotice canEdit={editable} />

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <form onSubmit={handleNextStep1} className="space-y-5">
              <div className="border-b border-gray-100 pb-4">
                <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
                  <Users className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                  Langkah 1: Profil Kepala Keluarga
                </h2>
                <p className="mt-1 text-xs text-gray-500">Masukkan identitas nama keluarga dan domisili tempat tinggal Anda.</p>
              </div>
              <Field label="Nama Keluarga / Kepala Keluarga">
                <input className={inputClass} required disabled={!editable} value={formFamilyName} onChange={(e) => setFormFamilyName(e.target.value)} />
              </Field>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Kota / Kabupaten">
                  <input className={inputClass} required disabled={!editable} value={formCity} onChange={(e) => setFormCity(e.target.value)} />
                </Field>
                <Field label="Provinsi">
                  <input className={inputClass} required disabled={!editable} value={formProvince} onChange={(e) => setFormProvince(e.target.value)} />
                </Field>
              </div>
              <div className="flex justify-end pt-4">
                <button type="submit" className={`inline-flex items-center gap-2 ${primaryButtonClass}`}>
                  <span>Lanjut ke Anggota Keluarga</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <div>
              <OnboardingMembersStep editable={editable} />
              {navButtons(1, 'Lanjut ke Arus Kas', () => setStep(3))}
            </div>
          )}

          {step === 3 && (
            <div>
              <OnboardingCashFlowStep editable={editable} />
              {navButtons(2, 'Lanjut ke Target Finansial', () => setStep(4))}
            </div>
          )}

          {step === 4 && (
            <div>
              <OnboardingGoalsStep editable={editable} />
              {navButtons(3, 'Review & Konfirmasi', () => setStep(5))}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <div className="border-b border-gray-100 pb-4 text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">Semua Data Siap Digunakan</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Profil {formFamilyName} telah terhubung ke seluruh 12 kalkulator dan pencatatan syariah.
                </p>
              </div>

              <div className="space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs">
                <div className="flex justify-between"><span className="text-gray-500">Nama Keluarga:</span><span className="font-bold text-gray-900">{formFamilyName}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Domisili:</span><span className="font-bold text-gray-900">{formCity}, {formProvince}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Anggota Keluarga:</span><span className="font-bold text-gray-900">{members.length} Orang</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Target Finansial:</span><span className="font-bold text-gray-900">{goals.length} Target</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Total Aset Tercatat:</span><span className="font-bold text-emerald-700">{formatRupiah(assets.reduce((acc, a) => acc + a.value, 0))}</span></div>
              </div>

              {navButtons(4, 'Selesai & Masuk ke Beranda', handleFinish)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
