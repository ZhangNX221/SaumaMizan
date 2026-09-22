'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Coins, 
  RefreshCw, 
  RotateCcw,
  Sparkles,
  Users,
  Settings
} from 'lucide-react';

import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';

export function Navbar() {
  const { familyName, members, settings, updateSettings, resetToSampleData } = useFamilyStore();
  const [showGoldModal, setShowGoldModal] = useState(false);
  const [goldInput, setGoldInput] = useState(settings.goldPricePerGram.toString());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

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

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-emerald-950 flex items-center gap-1">
              Sauma<span className="text-emerald-600">Fin</span>
            </span>
            <span className="hidden text-[10px] font-medium tracking-wider uppercase text-emerald-700/80 sm:block">
              Keuangan Keluarga Islam
            </span>
          </div>
        </Link>
      </div>

      {/* Center / Gold Price Indicator */}
      <div className="hidden items-center gap-3 md:flex">
        <button
          onClick={() => setShowGoldModal(true)}
          className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-xs text-amber-900 transition hover:bg-amber-100 hover:border-amber-300"
          title="Klik untuk menyesuaikan harga acuan emas nisab zakat"
        >
          <Coins className="h-3.5 w-3.5 text-amber-600" />
          <span>Emas Nisab: <strong className="font-semibold">{formatRupiah(settings.goldPricePerGram)}/gr</strong></span>
          <span className="rounded bg-amber-200/80 px-1.5 py-0.5 text-[10px] font-medium text-amber-900">
            Nisab 85g: {formatRupiah(nisab85g)}
          </span>
        </button>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Reset sample data button */}
        <button
          onClick={() => setShowResetConfirm(true)}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          title="Reset ke data contoh"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset Data</span>
        </button>

        {/* Settings button */}
        <Link
          href="/pengaturan"
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          title="Pengaturan Profil & Akun"
        >
          <Settings className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Pengaturan</span>
        </Link>

        {/* Family Pill */}
        <Link
          href="/pengaturan?tab=profil"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs text-emerald-900 transition hover:bg-emerald-100"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
            {familyName.charAt(0) || 'K'}
          </div>
          <div className="text-left">
            <p className="font-semibold leading-tight max-w-[120px] truncate sm:max-w-[160px]">{familyName}</p>
            <p className="text-[10px] text-emerald-700 flex items-center gap-1">
              <Users className="h-2.5 w-2.5" /> {members.length} Anggota
            </p>
          </div>
        </Link>
      </div>


      {/* Modal Edit Harga Emas */}
      <Modal
        isOpen={showGoldModal}
        onClose={() => setShowGoldModal(false)}
        title={
          <span className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-amber-500" />
            Sesuaikan Harga Emas Nisab
          </span>
        }
        description="Harga emas digunakan untuk mengkalkulasi batas nisab Zakat Mal & Zakat Profesi (85 gram emas murni)."
      >
        <form onSubmit={handleSaveGold} className="space-y-4 text-xs font-semibold text-slate-700">
          <div>
            <label className="block mb-1.5">Harga Emas per Gram (Rp)</label>
            <input
              type="number"
              value={goldInput}
              onChange={(e) => setGoldInput(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              min="500000"
              step="10000"
              autoFocus
            />
            <p className="mt-1.5 text-[11px] text-slate-500">
              Estimasi Nisab 85g: {formatRupiah((parseInt(goldInput, 10) || 0) * 85)}
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowGoldModal(false)}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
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
            <RefreshCw className="h-5 w-5 text-emerald-600" />
            Reset ke Data Contoh?
          </span>
        }
        description="Tindakan ini akan mengembalikan profil keluarga, data arus kas, aset, dan target finansial ke data simulasi default (Keluarga Ahmad & Fatimah)."
      >
        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowResetConfirm(false)}
            className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
          >
            Ya, Reset Data
          </button>
        </div>
      </Modal>

    </header>
  );
}
