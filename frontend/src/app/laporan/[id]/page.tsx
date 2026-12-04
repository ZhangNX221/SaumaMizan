'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Printer } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ReportDocument } from '@/components/ReportDocument';
import { Notice } from '@/components/ui/PageShell';
import { readError } from '@/lib/store/sync';
import type { FamilyDocument, HealthCheckResult } from '@/lib/types';

interface SavedReport {
  id: string;
  title: string;
  period: string;
  createdBy: string;
  createdAt: string;
  doc: FamilyDocument;
  health: HealthCheckResult;
}

export default function LaporanTersimpanPage() {
  const { id } = useParams<{ id: string }>();
  const [report, setReport] = useState<SavedReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const response = await fetch(`/api/laporan/${id}`);
      if (!response.ok) {
        setError(await readError(response));
        return;
      }
      setReport(((await response.json()) as { report: SavedReport }).report);
    })().catch(() => setError('Tidak bisa menghubungi server.'));
  }, [id]);

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl space-y-6 px-5 py-8 sm:px-8 print:max-w-none print:p-0">
        <div className="flex flex-wrap items-start justify-between gap-3 print:hidden">
          <div>
            <Link
              href="/laporan"
              className="mb-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 transition-colors hover:text-emerald-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kembali ke daftar laporan
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              {report ? `Laporan ${report.period}` : 'Memuat laporan...'}
            </h1>
          </div>

          {report && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-emerald-800"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Cetak atau simpan PDF
            </button>
          )}
        </div>

        {error && <Notice tone="error">{error}</Notice>}

        {report && (
          <ReportDocument
            doc={report.doc}
            health={report.health}
            period={report.period}
            createdAt={report.createdAt}
            createdBy={report.createdBy}
          />
        )}
      </div>
    </AppShell>
  );
}
