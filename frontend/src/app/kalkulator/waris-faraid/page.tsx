'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Network,
  ArrowLeft,
  Save,
  BookOpen,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { calculateFaraid } from '@/lib/engines/faraidEngine';
import { formatRupiah } from '@/lib/utils/formatters';

export default function FaraidCalculatorPage() {
  const { saveCalculation } = useFamilyStore();

  const [totalEstate, setTotalEstate] = useState<number>(1_000_000_000);
  const [funeralCost, setFuneralCost] = useState<number>(10_000_000);
  const [debts, setDebts] = useState<number>(40_000_000);
  const [wills, setWills] = useState<number>(0);
  const [deceasedGender, setDeceasedGender] = useState<'MALE' | 'FEMALE'>('MALE');
  const [hasSpouse, setHasSpouse] = useState<boolean>(true);
  const [sonsCount, setSonsCount] = useState<number>(1);
  const [daughtersCount, setDaughtersCount] = useState<number>(1);
  const [fatherAlive, setFatherAlive] = useState<boolean>(false);
  const [motherAlive, setMotherAlive] = useState<boolean>(true);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const result = useMemo(() => {
    return calculateFaraid({
      totalEstateValue: totalEstate,
      funeralCost,
      debts,
      wills,
      deceasedGender,
      hasSpouse,
      sonsCount,
      daughtersCount,
      fatherAlive,
      motherAlive,
    });
  }, [
    totalEstate,
    funeralCost,
    debts,
    wills,
    deceasedGender,
    hasSpouse,
    sonsCount,
    daughtersCount,
    fatherAlive,
    motherAlive,
  ]);

  const handleSave = () => {
    saveCalculation({
      calculatorType: 'FARAID',
      title: 'Kalkulasi Waris Faraid',
      summary: `Harta Bersih: ${formatRupiah(result.netEstateForDistribution)} • ${result.heirs.length} Golongan Ahli Waris`,
      inputData: { totalEstate, funeralCost, debts, deceasedGender, sonsCount, daughtersCount },
      resultData: result as unknown as Record<string, unknown>,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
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
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl flex items-center gap-2">
                <Network className="h-7 w-7 text-emerald-700" />
                Kalkulator Waris Islam (Faraid)
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Simulasi pembagian porsi waris syariah Dzawil Furudh dan Ashabah sesuai hukum fiqih mawaris Islam.
              </p>
            </div>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-800 transition self-start sm:self-auto"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Pembagian'}</span>
            </button>
          </div>
        </div>

        {/* 3 Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500">Total Harta Warisan Kotor</span>
            <p className="mt-1 text-2xl font-black text-gray-900">{formatRupiah(result.grossEstate)}</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500">Biaya Jenazah, Hutang & Wasiat</span>
            <p className="mt-1 text-2xl font-black text-rose-600">-{formatRupiah(result.totalDeductions)}</p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm">
            <span className="text-[11px] font-bold text-emerald-800">Harta Bersih Siap Dibagi (Tirkah)</span>
            <p className="mt-1 text-2xl font-black text-emerald-700">{formatRupiah(result.netEstateForDistribution)}</p>
          </div>
        </div>

        {/* Inputs & Ahli Waris Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm lg:col-span-5 space-y-5">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
              Informasi Pewaris & Kewajiban
            </h3>

            <div className="space-y-4 text-xs font-semibold text-gray-700">
              <div>
                <label className="block mb-1">Total Nilai Harta Peninggalan (Rp)</label>
                <input
                  type="number"
                  step="50000000"
                  value={totalEstate}
                  onChange={(e) => setTotalEstate(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-rose-700">Biaya Jenazah (Rp)</label>
                  <input
                    type="number"
                    step="1000000"
                    value={funeralCost}
                    onChange={(e) => setFuneralCost(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-rose-700">Pelunasan Hutang (Rp)</label>
                  <input
                    type="number"
                    step="1000000"
                    value={debts}
                    onChange={(e) => setDebts(parseFloat(e.target.value) || 0)}
                    className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-rose-700">Wasiat (Rp, maksimal 1/3 sisa harta)</label>
                <input
                  type="number"
                  min="0"
                  step="1000000"
                  value={wills}
                  onChange={(e) => setWills(parseFloat(e.target.value) || 0)}
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block mb-1">Jenis Kelamin Pewaris (Yang Wafat)</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeceasedGender('MALE')}
                    className={`rounded-xl border p-2.5 text-center transition ${
                      deceasedGender === 'MALE'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    Pria (Suami / Ayah)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeceasedGender('FEMALE')}
                    className={`rounded-xl border p-2.5 text-center transition ${
                      deceasedGender === 'FEMALE'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-gray-200 text-gray-600'
                    }`}
                  >
                    Wanita (Istri / Ibu)
                  </button>
                </div>
              </div>

              {/* Ahli Waris Toggles */}
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span>Meninggalkan Pasangan ({deceasedGender === 'MALE' ? 'Istri' : 'Suami'}):</span>
                  <input
                    type="checkbox"
                    checked={hasSpouse}
                    onChange={(e) => setHasSpouse(e.target.checked)}
                    className="h-4 w-4 rounded text-emerald-600"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span>Ayah Kandung Masih Hidup:</span>
                  <input
                    type="checkbox"
                    checked={fatherAlive}
                    onChange={(e) => setFatherAlive(e.target.checked)}
                    className="h-4 w-4 rounded text-emerald-600"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span>Ibu Kandung Masih Hidup:</span>
                  <input
                    type="checkbox"
                    checked={motherAlive}
                    onChange={(e) => setMotherAlive(e.target.checked)}
                    className="h-4 w-4 rounded text-emerald-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Jumlah Anak Laki-laki:</span>
                    <span className="font-bold text-emerald-700">{sonsCount} Orang</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    value={sonsCount}
                    onChange={(e) => setSonsCount(parseInt(e.target.value, 10))}
                    className="w-full accent-emerald-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Jumlah Anak Perempuan:</span>
                    <span className="font-bold text-emerald-700">{daughtersCount} Orang</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    value={daughtersCount}
                    onChange={(e) => setDaughtersCount(parseInt(e.target.value, 10))}
                    className="w-full accent-emerald-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Table */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-gray-900">
                Tabel Distribusi Waris (Faraid)
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gray-200 text-gray-500 bg-gray-50">
                    <tr>
                      <th className="p-2.5 font-semibold">Ahli Waris</th>
                      <th className="p-2.5 font-semibold">Bagian Syariat</th>
                      <th className="p-2.5 font-semibold text-right">Total Nominal</th>
                      <th className="p-2.5 font-semibold text-right">Per Orang</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-gray-800">
                    {result.heirs.map((h, i) => (
                      <tr key={i} className="hover:bg-gray-50/70">
                        <td className="p-2.5 font-bold">
                          <p className="text-gray-900">{h.relationship}</p>
                          <span className="text-xs text-gray-400 font-normal">{h.dalilNote}</span>
                        </td>
                        <td className="p-2.5 text-emerald-700 font-semibold">{h.fractionLabel}</td>
                        <td className="p-2.5 font-bold text-right text-gray-900">{formatRupiah(h.totalAmount)}</td>
                        <td className="p-2.5 text-right font-extrabold text-emerald-700">{formatRupiah(h.amountPerPerson)}</td>
                      </tr>
                    ))}
                    {result.undistributedAmount > 0 && (
                      <tr className="bg-amber-50 text-amber-900">
                        <td colSpan={2} className="p-2.5">
                          <p className="font-bold">Sisa belum terbagi</p>
                          <span className="text-xs">
                            Hak ashabah lain (saudara, paman). Bila tidak ada, konsultasikan pengembalian (radd).
                          </span>
                        </td>
                        <td className="p-2.5 font-bold text-right">{formatRupiah(result.undistributedAmount)}</td>
                        <td />
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Notes */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 text-xs text-gray-900 space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <BookOpen className="h-4 w-4 text-emerald-700" />
                <span>Rujukan Fiqih Mawaris Islam</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                {result.shariaNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </AppShell>
  );
}
