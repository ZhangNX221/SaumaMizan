'use client';

import React, { useState } from 'react';
import {
  Building2,
  Pencil,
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
import { Field, ReadOnlyNotice } from '@/components/ui/PageShell';
import { CalculatorCard, CalculatorHeader, MetricCard, inputClass, primaryButtonClass } from '@/components/ui/CalculatorShell';
import { formatRupiah, formatCompactRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import type { AssetItem, LiabilityItem } from '@/lib/types';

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
    updateAsset,
    removeAsset,
    addLiability,
    updateLiability,
    removeLiability,
    getTotalAssets,
    getTotalLiabilities,
    getNetWorth,
  } = useFamilyStore();
  const bisaUbah = canEdit(user);

  const [showAssetModal, setShowAssetModal] = useState(false);
  const [editingAssetId, setEditingAssetId] = useState<string | null>(null);
  const [assetName, setAssetName] = useState('');
  const [assetValue, setAssetValue] = useState('');
  const [assetCategory, setAssetCategory] = useState<AssetItem['category']>('TABUNGAN');
  const [isZakatable, setIsZakatable] = useState(true);
  const [assetNotes, setAssetNotes] = useState('');

  const [showLiabilityModal, setShowLiabilityModal] = useState(false);
  const [editingLiabilityId, setEditingLiabilityId] = useState<string | null>(null);
  const [liabilityName, setLiabilityName] = useState('');
  const [liabilityCreditor, setLiabilityCreditor] = useState('');
  const [liabilityRemaining, setLiabilityRemaining] = useState('');
  const [monthlyInstallment, setMonthlyInstallment] = useState('');
  const [remainingMonths, setRemainingMonths] = useState('');
  const [liabilityType, setLiabilityType] = useState<LiabilityItem['type']>('MURABAHAH');

  const totalAssets = getTotalAssets();
  const totalLiabilities = getTotalLiabilities();
  const netWorth = getNetWorth();

  const pieData = React.useMemo(() => {
    const categoryTotals: Record<string, number> = {};
    assets.forEach((a) => {
      categoryTotals[a.category] = (categoryTotals[a.category] || 0) + a.value;
    });
    return Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));
  }, [assets]);

  const openAddAsset = () => {
    setEditingAssetId(null);
    setAssetName('');
    setAssetValue('');
    setAssetCategory('TABUNGAN');
    setIsZakatable(true);
    setAssetNotes('');
    setShowAssetModal(true);
  };

  const openEditAsset = (asset: AssetItem) => {
    setEditingAssetId(asset.id);
    setAssetName(asset.name);
    setAssetValue(String(asset.value));
    setAssetCategory(asset.category);
    setIsZakatable(asset.isZakatable);
    setAssetNotes(asset.notes ?? '');
    setShowAssetModal(true);
  };

  const handleSaveAsset = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(assetValue);
    if (!assetName.trim() || Number.isNaN(val) || val < 0) return;
    const payload: Omit<AssetItem, 'id'> = {
      name: assetName.trim(),
      category: assetCategory,
      value: val,
      isZakatable,
      notes: assetNotes.trim() || undefined,
    };
    if (editingAssetId) updateAsset(editingAssetId, payload);
    else addAsset(payload);
    setShowAssetModal(false);
  };

  const openAddLiability = () => {
    setEditingLiabilityId(null);
    setLiabilityName('');
    setLiabilityCreditor('Lembaga Syariah');
    setLiabilityRemaining('');
    setMonthlyInstallment('');
    setRemainingMonths('');
    setLiabilityType('MURABAHAH');
    setShowLiabilityModal(true);
  };

  const openEditLiability = (item: LiabilityItem) => {
    setEditingLiabilityId(item.id);
    setLiabilityName(item.name);
    setLiabilityCreditor(item.creditor);
    setLiabilityRemaining(String(item.remainingAmount));
    setMonthlyInstallment(String(item.monthlyInstallment));
    setRemainingMonths(String(item.remainingMonths));
    setLiabilityType(item.type);
    setShowLiabilityModal(true);
  };

  const handleSaveLiability = (e: React.FormEvent) => {
    e.preventDefault();
    const rem = parseFloat(liabilityRemaining);
    const inst = parseFloat(monthlyInstallment) || 0;
    const months = parseInt(remainingMonths, 10);
    if (!liabilityName.trim() || Number.isNaN(rem) || rem < 0) return;
    const payload: Omit<LiabilityItem, 'id'> = {
      name: liabilityName.trim(),
      type: liabilityType,
      creditor: liabilityCreditor.trim() || 'Lembaga Syariah',
      remainingAmount: rem,
      monthlyInstallment: Math.max(0, inst),
      remainingMonths: Number.isFinite(months) && months >= 0 ? months : Math.round(rem / (inst || 1)),
    };
    if (editingLiabilityId) updateLiability(editingLiabilityId, payload);
    else addLiability(payload);
    setShowLiabilityModal(false);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 space-y-8">
        
        <CalculatorHeader
          icon={<Building2 className="h-7 w-7 text-emerald-700" aria-hidden="true" />}
          title="Kekayaan Bersih Keluarga (Net Worth)"
          description="Pencatatan portofolio aset riil & instrumen halal keluarga dikurangi kewajiban hutang syariah."
        />

        <ReadOnlyNotice canEdit={bisaUbah} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard label="Total Akumulasi Aset" value={formatRupiah(totalAssets)} subtext={`${assets.length} Item Aset Tercatat`} />
          <MetricCard tone="rose" label="Total Liabilitas (Hutang)" value={formatRupiah(totalLiabilities)} subtext={`${liabilities.length} Komitmen Cicilan`} />
          <MetricCard tone="emerald" label="Kekayaan Bersih (Net Worth)" value={formatRupiah(netWorth)} subtext="Aset Bebas Hutang" />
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <CalculatorCard
            title="Daftar Aset"
            action={
              bisaUbah && (
                <button
                  type="button"
                  onClick={openAddAsset}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tambah Aset</span>
                </button>
              )
            }
          >
            <div className="space-y-2.5">
              {assets.map((a) => (
                <div key={a.id} className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs dark:border-[#222E42] dark:bg-[#0E1420]">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-gray-900 dark:text-white">{a.name}</p>
                    <div className="mt-0.5 flex flex-wrap gap-2">
                      <span className="text-xs text-gray-500 dark:text-slate-400">{CATEGORY_LABELS[a.category] || a.category}</span>
                      {a.isZakatable && (
                        <span className="rounded bg-emerald-100 px-1.5 py-0.2 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Wajib Zakat
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="mr-1 font-bold text-gray-900 dark:text-white">{formatRupiah(a.value)}</span>
                    {bisaUbah && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditAsset(a)}
                          aria-label={`Ubah aset ${a.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-emerald-700"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeAsset(a.id)}
                          aria-label={`Hapus aset ${a.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CalculatorCard>

          <CalculatorCard
            title="Daftar Liabilitas (Cicilan Syariah)"
            action={
              bisaUbah && (
                <button
                  type="button"
                  onClick={openAddLiability}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-slate-900"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tambah Liabilitas</span>
                </button>
              )
            }
          >
            <div className="space-y-2.5">
              {liabilities.length === 0 ? (
                <p className="p-4 text-center text-xs italic text-gray-500 dark:text-slate-400">
                  Alhamdulillah, tidak ada catatan liabilitas atau hutang saat ini.
                </p>
              ) : (
                liabilities.map((l) => (
                  <div key={l.id} className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs dark:border-[#222E42] dark:bg-[#0E1420]">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-gray-900 dark:text-white">{l.name}</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">
                        {l.type} · Cicilan {formatRupiah(l.monthlyInstallment)}/bln
                        {l.remainingMonths > 0 ? ` · ${l.remainingMonths} bln` : ''}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="mr-1 font-bold text-rose-600 dark:text-rose-400">{formatRupiah(l.remainingAmount)}</span>
                      {bisaUbah && (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditLiability(l)}
                            aria-label={`Ubah liabilitas ${l.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-emerald-700"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeLiability(l.id)}
                            aria-label={`Hapus liabilitas ${l.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CalculatorCard>
        </div>

        <Modal
          isOpen={showAssetModal}
          onClose={() => setShowAssetModal(false)}
          title={editingAssetId ? 'Ubah Aset' : 'Tambah Aset Baru'}
          description="Catat aset fisik maupun keuangan syariah yang dimiliki keluarga."
        >
          <form onSubmit={handleSaveAsset} className="space-y-4">
            <Field label="Nama Aset">
              <input
                type="text"
                required
                placeholder="Contoh: Sukuk Negara ST011"
                value={assetName}
                onChange={(e) => setAssetName(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Kategori">
              <select
                value={assetCategory}
                onChange={(e) => {
                  const category = e.target.value as AssetItem['category'];
                  setAssetCategory(category);
                  if (!editingAssetId) setIsZakatable(category !== 'PROPERTI' && category !== 'KENDARAAN');
                }}
                className={inputClass}
              >
                <option value="KAS">Kas Tunai</option>
                <option value="TABUNGAN">Tabungan Rekening Syariah</option>
                <option value="DEPOSITO_SYARIAH">Deposito Syariah</option>
                <option value="EMAS">Emas Logam Mulia</option>
                <option value="SUKUK">Sukuk Negara / Ritel</option>
                <option value="REKSADANA_SYARIAH">Reksadana Syariah</option>
                <option value="SAHAM_SYARIAH">Saham Syariah (JII)</option>
                <option value="PIUTANG">Piutang Lancar</option>
                <option value="PROPERTI">Properti / Tanah</option>
                <option value="KENDARAAN">Kendaraan</option>
                <option value="USAHA">Aset Usaha / Dagang</option>
              </select>
            </Field>
            <Field label="Estimasi Nilai Pasar (Rp)">
              <input
                type="number"
                required
                min="0"
                placeholder="0"
                value={assetValue}
                onChange={(e) => setAssetValue(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Catatan (opsional)">
              <input
                type="text"
                placeholder="Misal: 50 gram Antam atau rekening BSI"
                value={assetNotes}
                onChange={(e) => setAssetNotes(e.target.value)}
                className={inputClass}
              />
            </Field>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isZakat"
                checked={isZakatable}
                onChange={(e) => setIsZakatable(e.target.checked)}
                className="rounded text-emerald-600"
              />
              <label htmlFor="isZakat" className="text-xs font-medium text-gray-700">
                Termasuk obyek Zakat Mal jika mencapai nisab
              </label>
            </div>
            <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
              <button type="button" onClick={() => setShowAssetModal(false)} className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-600 hover:bg-gray-100">
                Batal
              </button>
              <button type="submit" className={primaryButtonClass}>
                {editingAssetId ? 'Simpan perubahan' : 'Simpan Aset'}
              </button>
            </div>
          </form>
        </Modal>

        <Modal
          isOpen={showLiabilityModal}
          onClose={() => setShowLiabilityModal(false)}
          title={editingLiabilityId ? 'Ubah Liabilitas Syariah' : 'Tambah Liabilitas Syariah'}
          description="Catat kewajiban pembiayaan syariah atau hutang yang sedang berjalan."
        >
          <form onSubmit={handleSaveLiability} className="space-y-4">
            <Field label="Nama Pembiayaan">
              <input
                type="text"
                required
                placeholder="Contoh: KPR Murabahah Rumah"
                value={liabilityName}
                onChange={(e) => setLiabilityName(e.target.value)}
                className={inputClass}
              />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Akad Pembiayaan">
                <select
                  value={liabilityType}
                  onChange={(e) => setLiabilityType(e.target.value as LiabilityItem['type'])}
                  className={inputClass}
                >
                  <option value="MURABAHAH">Murabahah</option>
                  <option value="MMQ">Musyarakah Mutanaqisah (MMQ)</option>
                  <option value="IJARAH">Ijarah (IMBT)</option>
                  <option value="QARDH_HASAN">Qardh Hasan</option>
                  <option value="LAINNYA">Lainnya</option>
                </select>
              </Field>
              <Field label="Lembaga / Pemberi">
                <input
                  type="text"
                  placeholder="Contoh: Bank Syariah Indonesia"
                  value={liabilityCreditor}
                  onChange={(e) => setLiabilityCreditor(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Sisa Pokok Hutang (Rp)">
                <input
                  type="number"
                  required
                  min="0"
                  placeholder="0"
                  value={liabilityRemaining}
                  onChange={(e) => setLiabilityRemaining(e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Cicilan Bulanan (Rp)">
                <input
                  type="number"
                  required
                  min="0"
                  placeholder="0"
                  value={monthlyInstallment}
                  onChange={(e) => setMonthlyInstallment(e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
            <Field label="Sisa Tenor (bulan, opsional)">
              <input
                type="number"
                min="0"
                max="1200"
                placeholder="Dihitung otomatis bila kosong"
                value={remainingMonths}
                onChange={(e) => setRemainingMonths(e.target.value)}
                className={inputClass}
              />
            </Field>
            <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
              <button type="button" onClick={() => setShowLiabilityModal(false)} className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-600 hover:bg-gray-100">
                Batal
              </button>
              <button type="submit" className={primaryButtonClass}>
                {editingLiabilityId ? 'Simpan perubahan' : 'Simpan Liabilitas'}
              </button>
            </div>
          </form>
        </Modal>


      </div>
    </AppShell>
  );
}
