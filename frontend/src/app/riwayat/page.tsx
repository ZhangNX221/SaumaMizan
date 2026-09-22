'use client';

import React from 'react';
import Link from 'next/link';
import {
  History,
  ArrowLeft,
  Trash2,
  Calendar,
  Sparkles,
  Calculator,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatDateId } from '@/lib/utils/formatters';

export default function HistoryPage() {
  const { history, deleteCalculation } = useFamilyStore();

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
        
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
                <History className="h-7 w-7 text-emerald-600" />
                Riwayat Kalkulasi Tersimpan
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Daftar rekaman simulasi zakat, pensiun, dana darurat, dan waris yang pernah Anda simpan.
              </p>
            </div>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Calculator className="h-7 w-7" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Belum Ada Riwayat Perhitungan</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Gunakan kalkulator zakat, dana pensiun, atau cek kesehatan finansial dan klik tombol &quot;Simpan&quot; untuk mencatat riwayat di sini.
            </p>
            <div className="pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition"
              >
                Mulai Kalkulator Pertama
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between gap-4 transition hover:border-emerald-200"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {item.calculatorType}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600">{item.summary}</p>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>Disimpan pada {formatDateId(item.createdAt)}</span>
                  </p>
                </div>

                <button
                  onClick={() => deleteCalculation(item.id)}
                  className="rounded-xl border border-slate-200 p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition"
                  title="Hapus rekaman ini"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </AppShell>
  );
}
