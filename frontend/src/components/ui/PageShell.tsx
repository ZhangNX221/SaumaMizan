'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';

interface PageShellProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function PageShell({ title, description, action, children }: PageShellProps) {
  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6 px-5 py-8 sm:px-8">
        <div>
          <Link
            href="/dashboard"
            className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 transition-colors hover:text-emerald-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke Beranda
          </Link>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h1>
              <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-gray-500">{description}</p>
            </div>
            {action}
          </div>
        </div>
        {children}
      </div>
    </AppShell>
  );
}

interface CardProps {
  title: string;
  description?: string;
  tone?: 'default' | 'danger';
  children: React.ReactNode;
}

export function Card({ title, description, tone = 'default', children }: CardProps) {
  return (
    <section
      className={`rounded-xl border p-6 ${
        tone === 'danger' ? 'border-rose-200 bg-rose-50/40' : 'border-gray-200 bg-white'
      }`}
    >
      <h2 className={`text-[15px] font-bold ${tone === 'danger' ? 'text-rose-900' : 'text-gray-900'}`}>{title}</h2>
      {description && <p className="mt-1 text-[13px] leading-relaxed text-gray-500">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  const id = React.useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-gray-700">
        {label}
      </label>
      {React.isValidElement(children)
        ? React.cloneElement(children as React.ReactElement<{ id?: string }>, { id })
        : children}
      {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
    </div>
  );
}

export const inputClass =
  'w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none disabled:bg-gray-50 disabled:text-gray-500';

export const primaryButtonClass =
  'rounded-lg bg-emerald-700 px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50';

/** Pesan hijau sesaat setelah sebuah aksi berhasil. */
export function useFlash() {
  const [message, setMessage] = React.useState<string | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const flash = React.useCallback((text: string) => {
    setMessage(text);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 4000);
  }, []);

  return { message, flash };
}

export function Notice({ tone, children }: { tone: 'ok' | 'error'; children: React.ReactNode }) {
  if (!children) return null;
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border p-3 text-[13px] font-medium ${
        tone === 'ok' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-rose-200 bg-rose-50 text-rose-800'
      }`}
    >
      {children}
    </p>
  );
}

/** Ditampilkan di atas form yang hanya bisa diubah admin. */
export function ReadOnlyNotice({ canEdit }: { canEdit: boolean }) {
  if (canEdit) return null;
  return (
    <p className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[13px] text-amber-900">
      Akun Anda berperan sebagai anggota, jadi halaman ini hanya bisa dilihat. Minta admin keluarga untuk mengubahnya.
    </p>
  );
}
