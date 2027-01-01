'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Info, Save } from 'lucide-react';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { inputClass, primaryButtonClass } from './PageShell';

export { inputClass, primaryButtonClass };

export const secondaryButtonClass =
  'inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-[13px] font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50';

interface CalculatorHeaderProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function CalculatorHeader({ icon, title, description, action }: CalculatorHeaderProps) {
  return (
    <div>
      <Link
        href="/dashboard"
        className="mb-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 transition-colors hover:text-emerald-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </Link>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {icon}
            <span>{title}</span>
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-[13px]">{description}</p>
        </div>
        {action && <div className="shrink-0 self-start sm:self-auto">{action}</div>}
      </div>
    </div>
  );
}

interface MetricCardProps {
  label: React.ReactNode;
  value: React.ReactNode;
  subtext?: React.ReactNode;
  tone?: 'default' | 'emerald' | 'amber' | 'rose';
}

const METRIC_TONE: Record<NonNullable<MetricCardProps['tone']>, { box: string; label: string; value: string; sub: string }> = {
  default: {
    box: 'border-gray-200 bg-white',
    label: 'text-gray-500',
    value: 'text-gray-900',
    sub: 'text-gray-400',
  },
  emerald: {
    box: 'border-emerald-200 bg-emerald-50',
    label: 'text-emerald-800',
    value: 'text-emerald-700',
    sub: 'text-emerald-800/80',
  },
  amber: {
    box: 'border-amber-200 bg-amber-50',
    label: 'text-amber-800',
    value: 'text-amber-700',
    sub: 'text-amber-800/80',
  },
  rose: {
    box: 'border-rose-200 bg-rose-50',
    label: 'text-rose-800',
    value: 'text-rose-600',
    sub: 'text-rose-800/80',
  },
};

export function MetricCard({ label, value, subtext, tone = 'default' }: MetricCardProps) {
  const style = METRIC_TONE[tone];
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${style.box}`}>
      <span className={`block text-[11px] font-semibold ${style.label}`}>{label}</span>
      <p className={`mt-1 text-2xl font-bold tracking-tight ${style.value}`}>{value}</p>
      {subtext && <span className={`mt-1 block text-xs ${style.sub}`}>{subtext}</span>}
    </div>
  );
}

interface CalculatorCardProps {
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function CalculatorCard({ title, description, action, children, className = '' }: CalculatorCardProps) {
  return (
    <section className={`rounded-xl border border-gray-200 bg-white p-6 shadow-sm ${className}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-sm font-bold text-gray-900">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-gray-500">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function SaveCalculationButton({
  onClick,
  saved,
  label = 'Simpan ke Riwayat',
}: {
  onClick: () => void;
  saved: boolean;
  label?: string;
}) {
  const user = useFamilyStore((state) => state.user);
  if (!canEdit(user)) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 ${primaryButtonClass}`}
    >
      <Save className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{saved ? 'Tersimpan!' : label}</span>
    </button>
  );
}

/** Menjelaskan apakah nilai awal kalkulator berasal dari data keluarga atau angka contoh. */
export function DataSourceNotice({
  fromFamily,
  familyMessage = 'Nilai awal diisi otomatis dari data keluarga Anda dan dapat diubah bebas untuk simulasi.',
  exampleMessage = 'Sebagian atau seluruh nilai awal menggunakan angka contoh karena data keluarga terkait belum terisi.',
}: {
  fromFamily: boolean;
  familyMessage?: string;
  exampleMessage?: string;
}) {
  return (
    <p
      className={`flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
        fromFamily
          ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
          : 'border-amber-200 bg-amber-50 text-amber-900'
      }`}
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{fromFamily ? familyMessage : exampleMessage}</span>
    </p>
  );
}
