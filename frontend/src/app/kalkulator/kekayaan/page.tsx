'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  ArrowLeft,
  Plus,
  Trash2,
  PieChart as PieIcon,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import { AppShell } from '@/components/layout/AppShell';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { ReadOnlyNotice } from '@/components/ui/PageShell';
import { formatRupiah, formatCompactRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import { AssetItem, LiabilityItem } from '@/lib/types';

const ASSET_COLORS = ['#1f9774', '#d1ab3f', '#3f6a9c', '#80cfb1', '#96612f', '#8fa9cc', '#5d6c82'];

const CATEGORY_LABELS: Record<string, string> = {
  KAS: 'Kas Tunai',
  TABUNGAN: 'Tabungan Bank',
  DEPOSITO_SYARIAH: 'Deposito Syariah',
  EMAS: 'Logam Mulia / Emas',
  REKSADANA_SYARIAH: 'Reksadana Syariah',
  SAHAM_SYARIAH: 'Saham Syariah',
  SUKUK: 'Sukuk / Obligasi',
  PROPERTI: 'Properti & Tanah',
  KENDARAAN: 'Kendaraan',
  USAHA: 'Modal Usaha',
  PIUTANG: 'Piutang Lancar',
};

export default function FamilyWealthPage() {
  const {
    user,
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
  const bisaUbah = canEdit(user);

  const [showAddAsset, setShowAddAsset] = useState(false);
  const [assetName, setAssetName] = useState('');
  const [assetValue, setAssetValue] = useState('');
  const [assetCategory, setAssetCategory] = useState<AssetItem['category']>('TABUNGAN');
  const [isZakatable, setIsZakatable] = useState(true);

  const [showAddLiability, setShowAddLiability] = useState(false);
  const [liabilityName, setLiabilityName] = useState('');
  const [liabilityRemaining, setLiabilityRemaining] = useState('');
  const [monthlyInstallment, setMonthlyInstallment] = useState('');
  const [liabilityType, setLiabilityType] = useState<LiabilityItem['type']>('MURABAHAH');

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
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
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
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl flex items-center gap-2">
                <Building2 className="h-7 w-7 text-emerald-700" />
                Kekayaan Bersih Keluarga (Net Worth)
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Pencatatan portofolio aset riil & instrumen halal keluarga dikurangi kewajiban hutang syariah.
              </p>
            </div>
          </div>
        </div>

        <ReadOnlyNotice canEdit={bisaUbah} />

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500">Total Akumulasi Aset</span>
            <p className="mt-1 text-2xl font-black text-emerald-900">{formatRupiah(totalAssets)}</p>
            <span className="text-xs text-gray-400 mt-1 block">{assets.length} Item Aset Tercatat</span>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500">Total Liabilitas (Hutang)</span>
            <p className="mt-1 text-2xl font-black text-rose-600">{formatRupiah(totalLiabilities)}</p>
            <span className="text-xs text-gray-400 mt-1 block">{liabilities.length} Komitmen Cicilan</span>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm">
            <span className="text-[11px] font-bold text-emerald-800">Kekayaan Bersih (Net Worth)</span>
            <p className="mt-1 text-2xl font-black text-emerald-700">{formatRupiah(netWorth)}</p>
            <span className="text-xs text-emerald-600 mt-1 block font-medium">Aset Bebas Hutang</span>
          </div>
        </div>

        {/* Pie Distribution & Visuals */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
          {/* Header & Deskripsi */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div className="space-y-1 max-w-xl">
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <PieIcon className="h-5 w-5 text-emerald-600" />
                Distribusi Kategori Aset Keluarga
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Diversifikasi yang seimbang antara aset likuid (kas & deposito), aset investasi (sukuk & saham syariah), serta aset riil (properti & emas) melindungi kekayaan dari inflasi.
              </p>
            </div>

            {/* Quick Metrics Badges */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="rounded-xl border border-gray-200 bg-gray-50/80 px-3.5 py-2 dark:border-[#222E42] dark:bg-[#0E1420]">
                <span className="text-xs font-semibold text-gray-400 dark:text-slate-400 block">Kategori</span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{pieData.length} Jenis Aset</span>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 px-3.5 py-2 dark:border-emerald-800/60 dark:bg-emerald-950/40">
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 block">Total Portofolio</span>
                <span className="text-sm font-black text-emerald-700 dark:text-emerald-300">{formatCompactRupiah(totalAssets)}</span>
              </div>
            </div>
          </div>

          {/* Breakdown List & Donut Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Center/Left: Category Breakdown Cards with Progress Bars */}
            <div className="lg:col-span-8">
              {pieData.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pieData.map((item, idx) => {
                    const color = ASSET_COLORS[idx % ASSET_COLORS.length];
                    const percent = totalAssets > 0 ? ((item.value / totalAssets) * 100).toFixed(1) : '0';
                    const friendlyName = CATEGORY_LABELS[item.name] || item.name;

                    return (
                      <div
                        key={item.name}
                        className="rounded-xl border border-gray-100 bg-gray-50/60 p-3 hover:bg-gray-50 hover:border-gray-200 transition-colors dark:border-[#222E42] dark:bg-[#0E1420] dark:hover:bg-[#161F2E]"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-2 truncate pr-2">
                            <span
                              className="h-2.5 w-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: color }}
                            />
                            <span className="text-xs font-semibold text-gray-800 dark:text-slate-100 truncate" title={friendlyName}>
                              {friendlyName}
                            </span>
                          </div>
                          <span className="text-xs font-bold text-gray-900 dark:text-white shrink-0">
                            {percent}%
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[11px] mb-1.5">
                          <span className="text-gray-500 dark:text-slate-300 font-medium">Nominal</span>
                          <span className="font-semibold text-gray-700 dark:text-white">{formatRupiah(item.value)}</span>
                        </div>

                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200/80 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${percent}%`, backgroundColor: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                  Belum ada aset yang dicatat. Klik &ldquo;Tambah Aset&rdquo; di bawah untuk melengkapi data.
                </div>
              )}
            </div>

            {/* Right: Doughnut Chart with Center Metric */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center">
              <div className="relative h-52 w-52 sm:h-56 sm:w-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={3}
                    >
                      {pieData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={ASSET_COLORS[index % ASSET_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val) => formatRupiah(Number(val))}
                      contentStyle={{
                        borderRadius: '0.75rem',
                        border: '1px solid #e2e8f0',
                        fontSize: '12px',
                        padding: '8px 12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Centered Total Asset Metric */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xs font-semibold text-gray-400">Total Aset</span>
                  <span className="text-sm sm:text-base font-black text-gray-900 mt-0.5">
                    {formatCompactRupiah(totalAssets)}
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-gray-400 text-center mt-2">
                Porsi kategori terhadap total kekayaan
              </p>
            </div>

          </div>
        </div>

        {/* Two Columns: Asset List & Liability List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Assets */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">Daftar Aset</h3>
              {bisaUbah && (
                <button
                  onClick={() => setShowAddAsset(true)}
                  className="flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Aset</span>
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {assets.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs dark:border-[#222E42] dark:bg-[#0E1420]">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{a.name}</p>
                    <div className="flex gap-2 mt-0.5">
                      <span className="text-xs text-gray-500 dark:text-slate-400">{CATEGORY_LABELS[a.category] || a.category}</span>
                      {a.isZakatable && (
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300 px-1.5 py-0.2 rounded">
                          Wajib Zakat
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-gray-900 dark:text-white">{formatRupiah(a.value)}</span>
                    {bisaUbah && (
                      <button
                        onClick={() => removeAsset(a.id)}
                        className="text-gray-400 hover:text-rose-600 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Liabilities */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">Daftar Liabilitas (Cicilan Syariah)</h3>
              {bisaUbah && (
                <button
                  onClick={() => setShowAddLiability(true)}
                  className="flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-900 transition"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Liabilitas</span>
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {liabilities.length === 0 ? (
                <p className="text-xs text-gray-500 dark:text-slate-400 italic p-4 text-center">
                  Alhamdulillah, tidak ada catatan liabilitas atau hutang saat ini.
                </p>
              ) : (
                liabilities.map((l) => (
                  <div key={l.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs dark:border-[#222E42] dark:bg-[#0E1420]">
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">{l.name}</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">
                        {l.type} • Cicilan {formatRupiah(l.monthlyInstallment)}/bln
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-rose-600 dark:text-rose-400">{formatRupiah(l.remainingAmount)}</span>
                      {bisaUbah && (
                        <button
                          onClick={() => removeLiability(l.id)}
                          className="text-gray-400 hover:text-rose-600 transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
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
          <form onSubmit={handleAddAsset} className="space-y-4 text-xs font-semibold text-gray-700">
            <div>
              <label className="block mb-1">Nama Aset</label>
              <input
                type="text"
                required
                placeholder="Contoh: Sukuk Negara ST011"
                value={assetName}
                onChange={(e) => setAssetName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1">Kategori</label>
              <select
                value={assetCategory}
                onChange={(e) => {
                    const category = e.target.value as AssetItem['category'];
                    setAssetCategory(category);
                    setIsZakatable(category !== 'PROPERTI' && category !== 'KENDARAAN');
                  }}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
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
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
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
              <label htmlFor="isZakat" className="text-gray-600 cursor-pointer">
                Termasuk obyek Zakat Mal jika mencapai nisab
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowAddAsset(false)}
                className="rounded-xl px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-800 shadow-sm transition"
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
          <form onSubmit={handleAddLiability} className="space-y-4 text-xs font-semibold text-gray-700">
            <div>
              <label className="block mb-1">Nama Pembiayaan</label>
              <input
                type="text"
                required
                placeholder="Contoh: KPR Murabahah Rumah"
                value={liabilityName}
                onChange={(e) => setLiabilityName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1">Akad Pembiayaan</label>
              <select
                value={liabilityType}
                onChange={(e) => setLiabilityType(e.target.value as LiabilityItem['type'])}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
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
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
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
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowAddLiability(false)}
                className="rounded-xl px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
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
