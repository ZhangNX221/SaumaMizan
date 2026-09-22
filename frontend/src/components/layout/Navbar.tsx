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
  LayoutDashboard
} from 'lucide-react';

import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function Navbar() {
  const router = useRouter();
  const { familyName, members, settings, account, updateSettings, resetToSampleData } = useFamilyStore();
  const [showGoldModal, setShowGoldModal] = useState(false);
  const [goldInput, setGoldInput] = useState(settings.goldPricePerGram.toString());
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const nisab85g = 85 * settings.goldPricePerGram;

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
          <span>Emas: <strong className="font-semibold text-gray-900 font-tabular">{formatRupiah(settings.goldPricePerGram)}/gr</strong></span>
          <span className="text-gray-400">•</span>
          <span className="text-[12px] text-gray-500 font-tabular">Nisab: {formatRupiah(nisab85g)}</span>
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
            <div className="absolute right-0 top-full mt-2 w-72 origin-top-right rounded-xl border border-gray-200 bg-white p-2 shadow-xl backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-100">
              {/* Header Profil */}
              <div className="flex items-start gap-3 rounded-lg bg-gray-50/80 p-3 border border-gray-100/80">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-bold text-white shadow-sm">
                  {familyName.charAt(0) || 'K'}
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-gray-900 truncate">
                    {account?.name || 'Ahmad Fauzi'}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate">
                    {account?.email || 'ahmad.fauzi@saumafin.id'}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                      {account?.role || 'Kepala Finansial'}
                    </span>
                    <span className="text-[10px] text-gray-400 font-tabular">
                      • {members.length} Anggota
                    </span>
                  </div>
                </div>
              </div>

              {/* Nama Keluarga */}
              <div className="px-2.5 py-2 text-[11px] text-gray-500 border-b border-gray-100 flex items-center justify-between">
                <span className="text-gray-400">Keluarga:</span>
                <span className="font-semibold text-gray-800 truncate max-w-[170px]">
                  {familyName}
                </span>
              </div>

              {/* Menu Links */}
              <div className="py-1 space-y-0.5">
                <Link
                  href="/pengaturan?tab=profil"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <Users className="h-4 w-4 text-gray-400" />
                  <span>Profil & Anggota Keluarga</span>
                </Link>

                <Link
                  href="/pengaturan?tab=akun"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <Settings className="h-4 w-4 text-gray-400" />
                  <span>Pengaturan Akun & Keamanan</span>
                </Link>

                <Link
                  href="/dashboard"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <LayoutDashboard className="h-4 w-4 text-gray-400" />
                  <span>Ringkasan Dashboard</span>
                </Link>
              </div>

              {/* Tombol Logout */}
              <div className="border-t border-gray-100 pt-1 mt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    setShowLogoutConfirm(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer"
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
