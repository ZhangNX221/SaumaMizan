'use client';

import React, { useState } from 'react';
import { Card, Notice, PageShell } from '@/components/ui/PageShell';
import { readError } from '@/lib/store/sync';
import { ACTIVITY_PAGE_SIZE, type ActivityEntry } from '@/lib/types';

// Hanya huruf pertama yang diturunkan, supaya singkatan seperti "SQL" tidak ikut jadi kecil.
const sambungan = (action: string) => action.charAt(0).toLowerCase() + action.slice(1);

const timestamp = (value: string) =>
  new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));

export function LogAktivitas({
  initialEntries,
  initialCursor,
}: {
  initialEntries: ActivityEntry[];
  initialCursor: number | null;
}) {
  const [entries, setEntries] = useState(initialEntries);
  const [cursor, setCursor] = useState(initialCursor);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMore = async () => {
    if (cursor === null) return;
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/aktivitas?limit=${ACTIVITY_PAGE_SIZE}&before=${cursor}`);
      if (!response.ok) {
        setError(await readError(response));
        return;
      }
      const page = (await response.json()) as { entries: ActivityEntry[]; nextCursor: number | null };
      setEntries((current) => [...current, ...page.entries]);
      setCursor(page.nextCursor);
    } catch {
      setError('Tidak bisa menghubungi server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageShell
      title="Log Aktivitas"
      description="Siapa mengubah apa, dan kapan. Dicatat otomatis setiap data keluarga, pengguna, atau cadangan berubah."
    >
      {error && <Notice tone="error">{error}</Notice>}

      <Card title="Riwayat Perubahan">
        {entries.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-[13px] text-gray-500">
            Belum ada aktivitas tercatat. Setiap perubahan data mulai sekarang akan muncul di sini.
          </p>
        ) : (
          <ol className="divide-y divide-gray-100">
            {entries.map((entry) => (
              <li key={entry.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                <div className="min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-semibold">{entry.userName}</span> {sambungan(entry.action)}
                  </p>
                  {entry.detail && <p className="mt-0.5 text-xs text-gray-500">{entry.detail}</p>}
                </div>
                <time dateTime={entry.createdAt} className="shrink-0 text-xs text-gray-400">
                  {timestamp(entry.createdAt)}
                </time>
              </li>
            ))}
          </ol>
        )}

        {cursor !== null && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => void loadMore()}
              disabled={isLoading}
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-[13px] font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              {isLoading ? 'Memuat...' : 'Muat lebih lama'}
            </button>
          </div>
        )}
      </Card>
    </PageShell>
  );
}
