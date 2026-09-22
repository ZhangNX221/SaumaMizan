'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  ArrowLeft,
  Plus,
  Trash2,
  PieChart as PieIcon,
  ShieldCheck,
  Coins,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { AppShell } from '@/components/layout/AppShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah, formatCompactRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';

const ASSET_COLORS = ['#047857', '#0d9488', '#0284c7', '#d97706', '#6366f1', '#ec4899', '#8b5cf6'];


export default function FamilyWealthPage() {
  const {
    assets,
    liabilities,
    addAsset,
    removeAsset,
    addLiability,
    removeLiability,
    getTotalAssets,
    getTotalLiabilities,
    getNetWorth,
  } = useFamilyStore();

  const [showAddAsset, setShowAddAsset] = useState(false);
  const [assetName, setAssetName] = useState('');
  const [assetValue, setAssetValue] = useState('');
  const [assetCategory, setAssetCategory] = useState<any>('TABUNGAN');
  const [isZakatable, setIsZakatable] = useState(true);

  const [showAddLiability, setShowAddLiability] = useState(false);
  const [liabilityName, setLiabilityName] = useState('');
  const [liabilityRemaining, setLiabilityRemaining] = useState('');
  const [monthlyInstallment, setMonthlyInstallment] = useState('');
  const [liabilityType, setLiabilityType] = useState<any>('MURABAHAH');

  const totalAssets = getTotalAssets();
  const totalLiabilities = getTotalLiabilities();
  const netWorth = getNetWorth();

  // Pie chart data by category
  const pieData = React.useMemo(() => {
    const categoryTotals: Record<string, number> = {};
    assets.forEach((a) => {
      categoryTotals[a.category] = (categoryTotals[a.category] || 0) + a.value;
    });
    return Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));
  }, [assets]);

  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(assetValue);
    if (assetName && !isNaN(val) && val > 0) {
      addAsset({
        name: assetName,
        category: assetCategory,
        value: val,
        isZakatable,
      });
      setAssetName('');
      setAssetValue('');
      setShowAddAsset(false);
    }
  };

  const handleAddLiability = (e: React.FormEvent) => {
    e.preventDefault();
    const rem = parseFloat(liabilityRemaining);
    const inst = parseFloat(monthlyInstallment) || 0;
    if (liabilityName && !isNaN(rem) && rem > 0) {
      addLiability({
        name: liabilityName,
        type: liabilityType,
        creditor: 'Lembaga Syariah',
        remainingAmount: rem,
        monthlyInstallment: inst,
        remainingMonths: Math.round(rem / (inst || 1)),
      });
      setLiabilityName('');
      setLiabilityRemaining('');
      setMonthlyInstallment('');
      setShowAddLiability(false);
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
        
        {/* Header */}
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline mb-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Dashboard</span>
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl flex items-center gap-2">
                <Building2 className="h-7 w-7 text-teal-600" />
                Kekayaan Bersih Keluarga (Net Worth)
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Pencatatan portofolio aset riil & instrumen halal keluarga dikurangi kewajiban hutang syariah.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Total Akumulasi Aset</span>
            <p className="mt-1 text-2xl font-black text-emerald-900">{formatRupiah(totalAssets)}</p>
            <span className="text-[10px] text-slate-400 mt-1 block">{assets.length} Item Aset Tercatat</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500">Total Liabilitas (Hutang)</span>
            <p className="mt-1 text-2xl font-black text-rose-600">{formatRupiah(totalLiabilities)}</p>
            <span className="text-[10px] text-slate-400 mt-1 block">{liabilities.length} Komitmen Cicilan</span>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/50 p-5 shadow-sm">
            <span className="text-[11px] font-bold text-emerald-800">Kekayaan Bersih (Net Worth)</span>
            <p className="mt-1 text-2xl font-black text-emerald-700">{formatRupiah(netWorth)}</p>
            <span className="text-[10px] text-emerald-600 mt-1 block font-medium">Aset Bebas Hutang</span>
          </div>
        </div>

        {/* Pie Distribution & Visuals */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PieIcon className="h-5 w-5 text-emerald-600" />
                Distribusi Kategori Aset Keluarga
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Diversifikasi yang seimbang antara aset likuid (kas & deposito), aset investasi (sukuk & saham syariah), serta aset riil (properti & emas) melindungi kekayaan dari inflasi.
              </p>
            </div>

            <div className="h-48 w-48 sm:h-56 sm:w-56 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
                  >
                    {pieData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={ASSET_COLORS[index % ASSET_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: any) => formatRupiah(Number(val))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Two Columns: Asset List & Liability List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Assets */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Daftar Aset</h3>
              <button
                onClick={() => setShowAddAsset(true)}
                className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Aset</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {assets.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{a.name}</p>
                    <div className="flex gap-2 mt-0.5">
                      <span className="text-[10px] text-slate-500">{a.category}</span>
                      {a.isZakatable && (
                        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                          Wajib Zakat
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-slate-900">{formatRupiah(a.value)}</span>
                    <button
                      onClick={() => removeAsset(a.id)}
                      className="text-slate-400 hover:text-rose-600 transition"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Liabilities */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">Daftar Liabilitas (Cicilan Syariah)</h3>
              <button
                onClick={() => setShowAddLiability(true)}
                className="flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-900 transition"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Liabilitas</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {liabilities.length === 0 ? (
                <p className="text-xs text-slate-500 italic p-4 text-center">
                  Alhamdulillah, tidak ada catatan liabilitas atau hutang saat ini.
                </p>
              ) : (
                liabilities.map((l) => (
                  <div key={l.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{l.name}</p>
                      <p className="text-[10px] text-slate-500">
                        {l.type} • Cicilan {formatRupiah(l.monthlyInstallment)}/bln
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-rose-600">{formatRupiah(l.remainingAmount)}</span>
                      <button
                        onClick={() => removeLiability(l.id)}
                        className="text-slate-400 hover:text-rose-600 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Modal Tambah Aset */}
        <Modal
          isOpen={showAddAsset}
          onClose={() => setShowAddAsset(false)}
          title="Tambah Aset Baru"
          description="Catat aset fisik maupun keuangan syariah yang dimiliki keluarga."
        >
          <form onSubmit={handleAddAsset} className="space-y-4 text-xs font-semibold text-slate-700">
            <div>
              <label className="block mb-1">Nama Aset</label>
              <input
                type="text"
                required
                placeholder="Contoh: Sukuk Negara ST011"
                value={assetName}
                onChange={(e) => setAssetName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                autoFocus
              />
            </div>
            <div>
              <label className="block mb-1">Kategori</label>
              <select
                value={assetCategory}
                onChange={(e) => setAssetCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                <option value="TABUNGAN">Tabungan Rekening Syariah</option>
                <option value="DEPOSITO_SYARIAH">Deposito Syariah</option>
                <option value="EMAS">Emas Logam Mulia</option>
                <option value="SUKUK">Sukuk Negara / Ritel</option>
                <option value="REKSADANA_SYARIAH">Reksadana Syariah</option>
                <option value="SAHAM_SYARIAH">Saham Syariah (JII)</option>
                <option value="PROPERTI">Properti / Tanah</option>
                <option value="KENDARAAN">Kendaraan</option>
                <option value="USAHA">Aset Usaha / Dagang</option>
              </select>
            </div>
            <div>
              <label className="block mb-1">Estimasi Nilai Pasar (Rp)</label>
              <input
                type="number"
                required
                min="100000"
                placeholder="0"
                value={assetValue}
                onChange={(e) => setAssetValue(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isZakat"
                checked={isZakatable}
                onChange={(e) => setIsZakatable(e.target.checked)}
                className="rounded text-emerald-600"
              />
              <label htmlFor="isZakat" className="text-slate-600 cursor-pointer">
                Termasuk obyek Zakat Mal jika mencapai nisab
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAddAsset(false)}
                className="rounded-xl px-4 py-2 text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white hover:bg-emerald-700 shadow-sm transition"
              >
                Simpan Aset
              </button>
            </div>
          </form>
        </Modal>

        {/* Modal Tambah Liabilitas */}
        <Modal
          isOpen={showAddLiability}
          onClose={() => setShowAddLiability(false)}
          title="Tambah Liabilitas Syariah"
          description="Catat kewajiban pembiayaan syariah atau hutang yang sedang berjalan."
        >
          <form onSubmit={handleAddLiability} className="space-y-4 text-xs font-semibold text-slate-700">
            <div>
              <label className="block mb-1">Nama Pembiayaan</label>
              <input
                type="text"
                required
                placeholder="Contoh: KPR Murabahah Rumah"
                value={liabilityName}
                onChange={(e) => setLiabilityName(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                autoFocus
              />
            </div>
            <div>
              <label className="block mb-1">Akad Pembiayaan</label>
              <select
                value={liabilityType}
                onChange={(e) => setLiabilityType(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                <option value="MURABAHAH">Murabahah (Jual Beli Margin Tetap)</option>
                <option value="MMQ">Musyarakah Mutanaqisah (Kepemilikan Berkurang)</option>
                <option value="IJARAH">Ijarah Muntahiya Bittamlik (Sewa Beli)</option>
                <option value="QARDH_HASAN">Qardh Hasan (Pinjaman Kebajikan Tanpa Margin)</option>
              </select>
            </div>
            <div>
              <label className="block mb-1">Sisa Pokok Hutang (Rp)</label>
              <input
                type="number"
                required
                min="100000"
                placeholder="0"
                value={liabilityRemaining}
                onChange={(e) => setLiabilityRemaining(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1">Cicilan Bulanan (Rp)</label>
              <input
                type="number"
                required
                min="100000"
                placeholder="0"
                value={monthlyInstallment}
                onChange={(e) => setMonthlyInstallment(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowAddLiability(false)}
                className="rounded-xl px-4 py-2 text-slate-600 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-slate-800 px-4 py-2 font-bold text-white hover:bg-slate-900 shadow-sm transition"
              >
                Simpan Liabilitas
              </button>
            </div>
          </form>
        </Modal>


      </div>
    </AppShell>
  );
}
