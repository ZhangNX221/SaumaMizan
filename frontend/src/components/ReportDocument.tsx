'use client';

import React from 'react';
import { LogoMark } from '@/components/ui/Logo';
import { formatCompactRupiah, formatDateId, formatRupiah } from '@/lib/utils/formatters';
import type { FamilyDocument, HealthCheckResult } from '@/lib/types';

const sum = <T,>(items: T[], value: (item: T) => number) => items.reduce((total, item) => total + value(item), 0);

function Column({ title, rows, empty }: { title: string; rows: Array<{ id: string; label: string; value: string; tone?: string }>; empty: string }) {
  return (
    <div>
      <h4 className="mb-2 text-xs font-bold text-gray-700">{title}</h4>
      {rows.length === 0 ? (
        <p className="text-xs italic text-gray-400">{empty}</p>
      ) : (
        <dl className="divide-y divide-gray-100 text-xs">
          {rows.map((row) => (
            <div key={row.id} className="flex justify-between gap-4 py-1.5">
              <dt className="text-gray-700">{row.label}</dt>
              <dd className={`shrink-0 font-semibold ${row.tone ?? 'text-gray-900'}`}>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/** Dokumen laporan siap cetak. Dipakai untuk laporan tersimpan maupun pratinjau hari ini. */
export function ReportDocument({
  doc,
  health,
  period,
  createdAt,
  createdBy,
}: {
  doc: FamilyDocument;
  health: HealthCheckResult;
  period: string;
  createdAt: string;
  createdBy?: string;
}) {
  const totalIncome = sum(doc.incomes, (i) => i.amount);
  const totalExpense = sum(doc.expenses, (e) => e.amount);
  const totalAssets = sum(doc.assets, (a) => a.value);
  const totalLiabilities = sum(doc.liabilities, (l) => l.remainingAmount);

  const summary = [
    { label: 'Skor kesehatan', value: `${health.totalScore}/100`, note: health.categoryLabel, strong: true },
    { label: 'Kekayaan bersih', value: formatCompactRupiah(totalAssets - totalLiabilities), note: 'Aset dikurangi utang' },
    { label: 'Pemasukan rutin', value: formatCompactRupiah(totalIncome), note: 'Per bulan' },
    { label: 'Surplus bulanan', value: formatCompactRupiah(totalIncome - totalExpense), note: 'Dana bebas', strong: true },
  ];

  return (
    <article className="space-y-8 rounded-xl border border-gray-200 bg-white p-8 sm:p-12 print:border-none print:p-0">
      <header className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <LogoMark className="h-16" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">Laporan Keuangan Keluarga</h2>
            <p className="text-xs text-gray-500">{doc.familyName}, {doc.city}, {doc.province}</p>
          </div>
        </div>
        <div className="text-xs text-gray-500 sm:text-right">
          <p className="font-semibold text-gray-800">Periode {period}</p>
          <p>Dibuat {formatDateId(createdAt)}{createdBy ? ` oleh ${createdBy}` : ''}</p>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {summary.map((item) => (
          <div key={item.label} className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center">
            <dt className="text-xs font-semibold text-gray-500">{item.label}</dt>
            <dd className={`mt-1 text-xl font-bold ${item.strong ? 'text-emerald-700' : 'text-gray-900'}`}>{item.value}</dd>
            <p className="text-xs text-gray-500">{item.note}</p>
          </div>
        ))}
      </dl>

      <section className="space-y-4">
        <h3 className="border-b border-gray-100 pb-2 text-sm font-bold text-gray-900">1. Neraca kekayaan keluarga</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Column
            title={`Aset (${formatRupiah(totalAssets)})`}
            empty="Belum ada aset tercatat."
            rows={doc.assets.map((a) => ({ id: a.id, label: a.name, value: formatRupiah(a.value) }))}
          />
          <Column
            title={`Liabilitas (${formatRupiah(totalLiabilities)})`}
            empty="Tidak ada kewajiban hutang."
            rows={doc.liabilities.map((l) => ({ id: l.id, label: l.name, value: formatRupiah(l.remainingAmount), tone: 'text-rose-700' }))}
          />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="border-b border-gray-100 pb-2 text-sm font-bold text-gray-900">2. Arus kas bulanan</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Column
            title={`Pemasukan (${formatRupiah(totalIncome)})`}
            empty="Belum ada pemasukan tercatat."
            rows={doc.incomes.map((i) => ({ id: i.id, label: i.title, value: formatRupiah(i.amount), tone: 'text-emerald-700' }))}
          />
          <Column
            title={`Pengeluaran (${formatRupiah(totalExpense)})`}
            empty="Belum ada pengeluaran tercatat."
            rows={doc.expenses.map((e) => ({ id: e.id, label: e.title, value: formatRupiah(e.amount) }))}
          />
        </div>
      </section>

      {doc.goals.length > 0 && (
        <section className="space-y-3">
          <h3 className="border-b border-gray-100 pb-2 text-sm font-bold text-gray-900">3. Pencapaian target finansial</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {doc.goals.map((goal) => (
              <div key={goal.id} className="rounded-lg border border-gray-200 bg-gray-50/60 p-3">
                <p className="text-xs font-bold text-gray-900">{goal.name}</p>
                <p className="mt-0.5 text-[11px] text-gray-500">
                  {formatCompactRupiah(goal.currentAmount)} dari {formatCompactRupiah(goal.targetAmount)}
                </p>
                <p className="mt-1 text-[11px] font-bold text-emerald-700">
                  {Math.round((goal.currentAmount / (goal.targetAmount || 1)) * 100)}% tercapai
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="mt-12 flex justify-between border-t border-gray-200 pt-8 text-center text-xs text-gray-600">
        <div>
          <p>Kepala keluarga,</p>
          <div className="h-16" />
          <p className="border-t border-gray-300 px-6 pt-1 font-bold text-gray-900">( {doc.familyName} )</p>
        </div>
        <div>
          <p>Dibuat dengan</p>
          <div className="flex h-16 items-center justify-center">
            <LogoMark className="h-12" />
          </div>
          <p className="font-bold text-gray-900">SaumaMizan</p>
        </div>
      </footer>
    </article>
  );
}
