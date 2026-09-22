'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Coins, 
  RefreshCw, 
  RotateCcw,
  Sparkles,
  Users,
  Settings,
  LogOut,
  ChevronDown,
  Building2,
  Wallet,
  ShieldCheck
} from 'lucide-react';

import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function Navbar() {
  const router = useRouter();
  const { 
    familyName, 
    members, 
    settings, 
    account, 
    updateSettings, 
    resetToSampleData,
    getNetWorth,
    getTotalMonthlyIncome,
    getTotalMonthlyExpense,
    getMonthlySurplus,
    getEmergencyFundTotal,
    getZakatableAssetsTotal,
  } = useFamilyStore();

  const [showGoldModal, setShowGoldModal] = useState(false);
  const [goldInput, setGoldInput] = useState(settings.goldPricePerGram.toString());
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const nisab85g = 85 * settings.goldPricePerGram;
  const netWorth = getNetWorth();
  const monthlyIncome = getTotalMonthlyIncome();
  const monthlyExpense = getTotalMonthlyExpense();
  const monthlySurplus = getMonthlySurplus();
  const emergencyFund = getEmergencyFundTotal();
  const zakatableAssets = getZakatableAssetsTotal();
  const isWajibZakat = zakatableAssets >= nisab85g;

  const handleSaveGold = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(goldInput, 10);
    if (!isNaN(val) && val > 0) {
      updateSettings({ goldPricePerGram: val });
      setShowGoldModal(false);
    }
  };

  const handleReset = () => {
    resetToSampleData();
    setShowResetConfirm(false);
  };

  useEffect(() => {
    if (!showProfileMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProfileMenu]);

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6">
      {/* Brand */}
      <Link href="/dashboard" className="flex items-center gap-2 group">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white transition-transform group-hover:scale-105">
          <Sparkles className="h-4 w-4 text-amber-300" />
        </div>
        <span className="text-base font-bold tracking-tight text-gray-900">
          Sauma<span className="text-emerald-700">Fin</span>
        </span>
      </Link>

      {/* Center / Gold Price Indicator */}
      <div className="hidden items-center md:flex">
        <button
          onClick={() => setShowGoldModal(true)}
          className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-[13px] text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50"
          title="Klik untuk menyesuaikan harga acuan emas nisab zakat"
        >
          <Coins className="h-3.5 w-3.5 text-amber-600" />
          <span>Emas: <strong className="font-semibold text-gray-900 font-tabular" suppressHydrationWarning>{formatRupiah(settings.goldPricePerGram)}/gr</strong></span>
          <span className="text-gray-400">•</span>
          <span className="text-[12px] text-gray-500 font-tabular" suppressHydrationWarning>Nisab: {formatRupiah(nisab85g)}</span>
        </button>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowResetConfirm(true)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          title="Reset ke data contoh"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        <ThemeToggle variant="compact" />

        <Link
          href="/pengaturan"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          title="Pengaturan"
        >
          <Settings className="h-4 w-4" />
        </Link>

        {/* Family Profile Pill & Dropdown Popover */}
        <div className="relative ml-1" ref={profileMenuRef}>
          <button
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[13px] transition-all cursor-pointer ${
              showProfileMenu
                ? 'border-emerald-600 bg-emerald-50/70 text-emerald-950 shadow-xs'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-900'
            }`}
            aria-expanded={showProfileMenu}
            aria-label="Menu Profil Keluarga"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-bold text-white shadow-xs">
              {familyName.charAt(0) || 'K'}
            </div>
            <div className="text-left hidden sm:block">
              <p className="font-semibold leading-tight max-w-[130px] truncate">
                {familyName}
              </p>
              <p className="text-[11px] text-gray-400 flex items-center gap-1 font-tabular">
                <Users className="h-2.5 w-2.5" /> {members.length} Anggota
              </p>
            </div>
            <ChevronDown
              className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ${
                showProfileMenu ? 'rotate-180 text-emerald-700' : ''
              }`}
            />
          </button>

          {/* Card Kecil Popover */}
          {showProfileMenu && (
            <div className="absolute right-0 top-full mt-2 w-80 origin-top-right rounded-2xl border border-gray-200 bg-white p-3.5 shadow-xl backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-100 space-y-3">
              {/* Header Profil */}
              <div className="flex items-start gap-3 rounded-xl bg-gray-50/90 p-3 border border-gray-100">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white shadow-sm">
                  {familyName.charAt(0) || 'K'}
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0E1420] bg-emerald-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-gray-900 truncate">
                    {account?.name || 'Ahmad Fauzi'}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate">
                    {account?.email || 'ahmad.fauzi@saumafin.id'}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                      {account?.role || 'Kepala Finansial'}
                    </span>
                    <span className="text-[10px] text-gray-400 font-tabular">
                      • {members.length} Anggota
                    </span>
                  </div>
                </div>
              </div>

              {/* Ringkasan Finansial Singkat */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Ringkasan Keuangan
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold truncate max-w-[140px]">
                    {familyName}
                  </span>
                </div>

                {/* Card Total Harta Bersih */}
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-gray-600 flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-emerald-700" />
                      Total Harta Bersih
                    </span>
                    <span className="text-[9px] font-bold rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-800">
                      Net Worth
                    </span>
                  </div>
                  <p className="mt-1 text-base font-extrabold text-emerald-950 font-tabular">
                    {formatRupiah(netWorth)}
                  </p>
                </div>

                {/* Grid 2 Kolom: Pemasukan & Pengeluaran */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-gray-100 bg-gray-50/80 p-2.5">
                    <span className="text-[10px] font-medium text-gray-500 block truncate">
                      Pemasukan / Bln
                    </span>
                    <p className="text-xs font-bold text-emerald-700 font-tabular mt-0.5">
                      {formatRupiah(monthlyIncome)}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-100 bg-gray-50/80 p-2.5">
                    <span className="text-[10px] font-medium text-gray-500 block truncate">
                      Pengeluaran / Bln
                    </span>
                    <p className="text-xs font-bold text-gray-900 font-tabular mt-0.5">
                      {formatRupiah(monthlyExpense)}
                    </p>
                  </div>
                </div>

                {/* List Info: Surplus, Dana Darurat, Zakat */}
                <div className="rounded-lg border border-gray-100 bg-gray-50/80 px-3 py-2 text-[11px] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <Wallet className="h-3 w-3 text-emerald-600" />
                      Surplus Bulanan:
                    </span>
                    <span className={`font-bold font-tabular ${monthlySurplus >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {monthlySurplus >= 0 ? `+${formatRupiah(monthlySurplus)}` : formatRupiah(monthlySurplus)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-200/60 pt-1.5">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <ShieldCheck className="h-3 w-3 text-blue-600" />
                      Dana Darurat:
                    </span>
                    <span className="font-bold text-gray-900 font-tabular">
                      {formatRupiah(emergencyFund)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-200/60 pt-1.5">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <Coins className="h-3 w-3 text-amber-500" />
                      Status Zakat Mal:
                    </span>
                    <span className={`text-[10px] font-bold rounded px-1.5 py-0.5 ${
                      isWajibZakat
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {isWajibZakat ? 'Wajib Zakat' : 'Belum Nisab'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tombol Logout Saja */}
              <div className="border-t border-gray-100 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    setShowLogoutConfirm(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4 text-rose-500" />
                  <span>Keluar Akun (Logout)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>


      {/* Modal Edit Harga Emas */}
      <Modal
        isOpen={showGoldModal}
        onClose={() => setShowGoldModal(false)}
        title={
          <span className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-amber-600" />
            Sesuaikan Harga Emas Nisab
          </span>
        }
        description="Harga emas digunakan untuk mengkalkulasi batas nisab Zakat Mal & Zakat Profesi (85 gram emas murni)."
      >
        <form onSubmit={handleSaveGold} className="space-y-4 text-[13px] text-gray-700">
          <div>
            <label className="block mb-1.5 font-medium">Harga Emas per Gram (Rp)</label>
            <input
              type="number"
              value={goldInput}
              onChange={(e) => setGoldInput(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm font-semibold text-gray-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 font-tabular"
              min="500000"
              step="10000"
              autoFocus
            />
            <p className="mt-1.5 text-[12px] text-gray-400 font-tabular">
              Estimasi Nisab 85g: {formatRupiah((parseInt(goldInput, 10) || 0) * 85)}
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setShowGoldModal(false)}
              className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-700 px-5 py-2 text-[13px] font-semibold text-white hover:bg-emerald-800 transition-colors"
            >
              Simpan Harga
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal Konfirmasi Reset Data */}
      <Modal
        isOpen={showResetConfirm}
        onClose={() => setShowResetConfirm(false)}
        title={
          <span className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-gray-600" />
            Reset ke Data Contoh?
          </span>
        }
        description="Tindakan ini akan mengembalikan profil keluarga, data arus kas, aset, dan target finansial ke data simulasi default (Keluarga Ahmad & Fatimah)."
      >
        <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setShowResetConfirm(false)}
            className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-600 hover:bg-gray-100 transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg bg-emerald-700 px-5 py-2 text-[13px] font-semibold text-white hover:bg-emerald-800 transition-colors"
          >
            Ya, Reset Data
          </button>
        </div>
      </Modal>

      {/* Modal Konfirmasi Logout */}
      <Modal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title={
          <span className="flex items-center gap-2 text-rose-600">
            <LogOut className="h-5 w-5" />
            Konfirmasi Keluar Akun
          </span>
        }
        description="Apakah Anda yakin ingin keluar dari sesi SaumaFin?"
      >
        <div className="space-y-4 pt-1">
          <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5 text-xs text-gray-600 leading-relaxed dark:border-[#222E42] dark:bg-[#0E1420] dark:text-gray-400">
            <p className="font-semibold text-gray-900 dark:text-white mb-1">
              Catatan Penyimpanan Data:
            </p>
            Seluruh data finansial keluarga Anda tetap tersimpan dengan aman di browser lokal perangkat ini (Offline-First). Anda dapat masuk kembali kapan saja.
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-[#1E293D]">
            <button
              type="button"
              onClick={() => setShowLogoutConfirm(false)}
              className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 transition-colors shadow-sm cursor-pointer"
            >
              Ya, Keluar Akun
            </button>
          </div>
        </div>
      </Modal>

    </header>
  );
}
