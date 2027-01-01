'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, Building2, ChevronDown, Coins, LogOut, Settings, ShieldCheck, Wallet, X } from 'lucide-react';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { logout } from '@/lib/store/sync';
import { formatRupiah } from '@/lib/utils/formatters';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ROLE_LABEL } from '@/lib/types';

/** Menandai kapan perubahan sedang dikirim ke server; pesan galat penuh tampil di pita bawah navbar. */
function SaveIndicator() {
  const saving = useFamilyStore((state) => state.saving);
  if (saving) return <span className="text-xs text-gray-500">Menyimpan...</span>;
  return null;
}

/** Pita pesan status/galat penuh di bawah navbar agar pesan konflik panjang tetap terbaca utuh di ponsel. */
function StatusBanner() {
  const message = useFamilyStore((state) => state.message);
  const clearMessage = useFamilyStore((state) => state.clearMessage);
  if (!message) return null;

  return (
    <div
      role="alert"
      className="border-b border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-800 sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl items-start justify-between gap-3">
        <p className="flex items-start gap-2 leading-relaxed">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
          <span>{message}</span>
        </p>
        <button
          type="button"
          onClick={clearMessage}
          aria-label="Tutup pemberitahuan"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-rose-700 transition-colors hover:bg-rose-100"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function Navbar() {
  const { familyName, members, settings, account, user, getNetWorth, getMonthlySurplus, getEmergencyFundTotal, getZakatableAssetsTotal } =
    useFamilyStore();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const nisab = 85 * settings.goldPricePerGram;
  const surplus = getMonthlySurplus();
  const mustPayZakat = getZakatableAssetsTotal() >= nisab;

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const summary = [
    { icon: Building2, label: 'Harta bersih', value: formatRupiah(getNetWorth()), tone: 'text-gray-900' },
    { icon: Wallet, label: 'Surplus bulanan', value: formatRupiah(surplus), tone: surplus >= 0 ? 'text-emerald-700' : 'text-rose-600' },
    { icon: ShieldCheck, label: 'Dana darurat', value: formatRupiah(getEmergencyFundTotal()), tone: 'text-gray-900' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
      <Link href="/dashboard">
        <Logo />
      </Link>

      <Link
        href="/pengaturan/parameter"
        className="hidden items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-[13px] text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50 lg:flex"
        title="Atur harga emas acuan nisab"
      >
        <Coins className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
        <span>
          Emas: <strong className="font-semibold text-gray-900">{formatRupiah(settings.goldPricePerGram)}/gr</strong>
        </span>
        <span className="text-gray-400" aria-hidden="true">·</span>
        <span className="text-[12px] text-gray-500">Nisab: {formatRupiah(nisab)}</span>
      </Link>

      <div className="flex items-center gap-2">
        <SaveIndicator />
        <ThemeToggle variant="compact" />
        <Link
          href="/pengaturan"
          className="hidden h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 lg:flex"
          title="Pengaturan"
          aria-label="Pengaturan"
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
        </Link>

        <div className="relative ml-1" ref={menuRef}>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Menu akun"
            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[13px] transition-colors ${
              isOpen ? 'border-emerald-600 bg-emerald-50/70' : 'border-gray-200 text-gray-900 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-bold text-white">
              {(account.name || familyName).charAt(0) || 'K'}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block max-w-[130px] truncate font-semibold leading-tight">{account.name || familyName}</span>
              <span className="block text-[11px] text-gray-500">{ROLE_LABEL[account.role]}</span>
            </span>
            <ChevronDown className={`h-3.5 w-3.5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>

          {isOpen && (
            <div className="pop-in absolute right-0 top-full z-50 mt-2 w-72 origin-top-right space-y-3 rounded-xl border border-gray-200 bg-white p-3.5 shadow-xl">
              <div className="rounded-lg border border-gray-100 bg-gray-50/80 p-3">
                <p className="truncate text-sm font-bold text-gray-900">{account.name || familyName}</p>
                <p className="truncate text-[11px] text-gray-500">{account.email || user?.username}</p>
                <p className="mt-1 text-[11px] text-gray-500">
                  {familyName} · {members.length} anggota
                </p>
              </div>

              <dl className="space-y-1.5 rounded-lg border border-gray-100 bg-gray-50/80 px-3 py-2 text-[12px]">
                {summary.map(({ icon: Icon, label, value, tone }) => (
                  <div key={label} className="flex items-center justify-between gap-2">
                    <dt className="flex items-center gap-1.5 text-gray-500">
                      <Icon className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                      {label}
                    </dt>
                    <dd className={`font-bold ${tone}`}>{value}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-2 border-t border-gray-200/70 pt-1.5">
                  <dt className="flex items-center gap-1.5 text-gray-500">
                    <Coins className="h-3 w-3 text-amber-600" aria-hidden="true" />
                    Zakat mal
                  </dt>
                  <dd className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${mustPayZakat ? 'bg-amber-100 text-amber-900' : 'bg-gray-200 text-gray-700'}`}>
                    {mustPayZakat ? 'Wajib zakat' : 'Belum nisab'}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={async () => {
                  await logout();
                  router.replace('/masuk');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 py-2.5 text-[13px] font-bold text-rose-700 transition-colors hover:bg-rose-50"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Keluar akun
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
    <StatusBanner />
    </>
  );
}
