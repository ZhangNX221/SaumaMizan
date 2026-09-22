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
import { ThemeToggle } from '@/components/ui/ThemeToggle';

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

        {/* Family Pill */}
        <Link
          href="/pengaturan?tab=profil"
          className="ml-1 flex items-center gap-2 rounded-lg border border-gray-200 px-2.5 py-1.5 text-[13px] transition-colors hover:border-gray-300 hover:bg-gray-50"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-[11px] font-bold text-white">
            {familyName.charAt(0) || 'K'}
          </div>
          <div className="text-left hidden sm:block">
            <p className="font-semibold leading-tight text-gray-900 max-w-[140px] truncate">{familyName}</p>
            <p className="text-[11px] text-gray-400 flex items-center gap-1 font-tabular">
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

    </header>
  );
}
