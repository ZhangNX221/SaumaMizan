'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FilePlus2, Trash2 } from 'lucide-react';
import { Card, Notice, PageShell, primaryButtonClass, useFlash } from '@/components/ui/PageShell';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { readError } from '@/lib/store/sync';
import { formatDateId } from '@/lib/utils/formatters';
import type { ReportSummary } from '@/lib/types';

const CALCULATOR_LABEL: Record<string, string> = {
  HEALTH_CHECK: 'Cek kesehatan',
  ZAKAT: 'Zakat',
  RETIREMENT: 'Dana pensiun',
  EMERGENCY: 'Dana darurat',
  INVESTMENT: 'Investasi',
  MURABAHAH: 'Cicilan syariah',
  FARAID: 'Waris',
  EDUCATION: 'Dana pendidikan',
  INFLATION: 'Inflasi',
  HAJJ_UMRAH: 'Haji & umrah',
};

export function DaftarLaporan({ reports }: { reports: ReportSummary[] }) {
  const router = useRouter();
  const { history, user, deleteCalculation } = useFamilyStore();
  const editable = canEdit(user);
  const { message, flash } = useFlash();
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    setIsCreating(true);
    setError(null);
    try {
      const response = await fetch('/api/laporan', { method: 'POST' });
      if (!response.ok) {
        setError(await readError(response));
        return;
      }
      router.refresh();
      flash('Laporan baru disimpan dengan angka keuangan hari ini.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    const response = await fetch(`/api/laporan/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      setError(await readError(response));
      return;
    }
    router.refresh();
  };

  return (
    <PageShell
      title="Laporan"
      description="Laporan bulanan yang dibekukan agar angkanya tidak berubah, dan riwayat setiap kalkulasi yang Anda simpan."
      action={
        editable && (
          <button
            type="button"
            onClick={() => void handleCreate()}
            disabled={isCreating}
            className={`inline-flex items-center gap-1.5 ${primaryButtonClass}`}
          >
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            {isCreating ? 'Menyimpan...' : 'Buat laporan'}
          </button>
        )
      }
    >
      {message && <Notice tone="ok">{message}</Notice>}
      {error && <Notice tone="error">{error}</Notice>}

      <Card title="Laporan Tersimpan" description="Setiap laporan menyimpan salinan angka saat dibuat, jadi tetap sama walau data berubah.">
        {reports.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-[13px] text-gray-500">
            Belum ada laporan tersimpan.
            {editable ? ' Tekan "Buat laporan" untuk membekukan kondisi keuangan bulan ini.' : ' Minta admin keluarga membuat laporan pertama.'}
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {reports.map((report) => (
              <li key={report.id} className="flex items-center justify-between gap-3 py-3.5">
                <div className="min-w-0">
                  <Link href={`/laporan/${report.id}`} className="truncate text-sm font-semibold text-gray-900 hover:text-emerald-700">
                    Laporan {report.period}
                  </Link>
                  <p className="mt-0.5 text-xs text-gray-500">
                    Dibuat {formatDateId(report.createdAt)} oleh {report.createdBy}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/laporan/${report.id}`}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-[13px] font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Buka
                  </Link>
                  {editable && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(report.id)}
                      aria-label={`Hapus laporan ${report.period}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card title={`Riwayat Kalkulasi (${history.length})`} description="Hasil kalkulator yang Anda simpan lewat tombol Simpan di tiap halaman.">
        {history.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-[13px] text-gray-500">
            Belum ada kalkulasi tersimpan. Buka salah satu kalkulator, lalu tekan tombol simpan untuk mencatat hasilnya di sini.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {history.map((record) => (
              <li key={record.id} className="flex items-start justify-between gap-3 py-3.5">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-gray-900">
                    {record.title}
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] font-semibold text-gray-700">
                      {CALCULATOR_LABEL[record.calculatorType] ?? record.calculatorType}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-gray-600">{record.summary}</p>
                  <p className="mt-0.5 text-xs text-gray-400">Disimpan {formatDateId(record.createdAt)}</p>
                </div>
                {editable && (
                  <button
                    type="button"
                    onClick={() => deleteCalculation(record.id)}
                    aria-label={`Hapus ${record.title}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </PageShell>
  );
}
