'use client';

import React, { useState } from 'react';
import { Wallet, Plus, Pencil, Trash2, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { Field, ReadOnlyNotice } from '@/components/ui/PageShell';
import { CalculatorCard, CalculatorHeader, MetricCard, inputClass, primaryButtonClass } from '@/components/ui/CalculatorShell';
import { formatRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import type { CashFlowItem } from '@/lib/types';

type IncomeCategory = 'GAJI' | 'USAHA' | 'INVESTASI' | 'LAINNYA';

export default function CashFlowPage() {
  const {
    user,
    incomes,
    expenses,
    addIncome,
    updateIncome,
    removeIncome,
    addExpense,
    updateExpense,
    removeExpense,
    getTotalMonthlyIncome,
    getTotalMonthlyExpense,
    getMonthlySurplus,
  } = useFamilyStore();
  const bisaUbah = canEdit(user);

  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [editingIncomeId, setEditingIncomeId] = useState<string | null>(null);
  const [incomeTitle, setIncomeTitle] = useState('');
  const [incomeAmount, setIncomeAmount] = useState('');
  const [incomeCategory, setIncomeCategory] = useState<IncomeCategory>('GAJI');

  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [editingExpenseId, setEditingExpenseId] = useState<string | null>(null);
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCategory, setExpenseCategory] = useState<CashFlowItem['category']>('KEBUTUHAN_POKOK');

  const totalIncome = getTotalMonthlyIncome();
  const totalExpense = getTotalMonthlyExpense();
  const surplus = getMonthlySurplus();

  const openAddIncome = () => {
    setEditingIncomeId(null);
    setIncomeTitle('');
    setIncomeAmount('');
    setIncomeCategory('GAJI');
    setShowIncomeModal(true);
  };

  const openEditIncome = (item: CashFlowItem) => {
    setEditingIncomeId(item.id);
    setIncomeTitle(item.title);
    setIncomeAmount(String(item.amount));
    setIncomeCategory((['GAJI', 'USAHA', 'INVESTASI', 'LAINNYA'].includes(item.category) ? item.category : 'LAINNYA') as IncomeCategory);
    setShowIncomeModal(true);
  };

  const handleSaveIncome = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(incomeAmount);
    if (!incomeTitle.trim() || Number.isNaN(amt) || amt <= 0) return;
    const payload = { title: incomeTitle.trim(), category: incomeCategory, amount: amt, isRecurring: true };
    if (editingIncomeId) updateIncome(editingIncomeId, payload);
    else addIncome(payload);
    setShowIncomeModal(false);
  };

  const openAddExpense = () => {
    setEditingExpenseId(null);
    setExpenseTitle('');
    setExpenseAmount('');
    setExpenseCategory('MAKANAN');
    setShowExpenseModal(true);
  };

  const openEditExpense = (item: CashFlowItem) => {
    setEditingExpenseId(item.id);
    setExpenseTitle(item.title);
    setExpenseAmount(String(item.amount));
    setExpenseCategory(item.category);
    setShowExpenseModal(true);
  };

  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(expenseAmount);
    if (!expenseTitle.trim() || Number.isNaN(amt) || amt <= 0) return;
    const payload = { title: expenseTitle.trim(), category: expenseCategory, amount: amt, isRecurring: true };
    if (editingExpenseId) updateExpense(editingExpenseId, payload);
    else addExpense(payload);
    setShowExpenseModal(false);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-8 px-5 py-8 sm:px-8">
        <CalculatorHeader
          icon={<Wallet className="h-7 w-7 text-emerald-600" aria-hidden="true" />}
          title="Arus Kas & Budgeting Keluarga Islam"
          description="Pencatatan arus kas bulanan dengan pedoman alokasi syariah (Kebutuhan Pokok, Kebaikan, & Tabungan)."
        />

        <ReadOnlyNotice canEdit={bisaUbah} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard
            label={
              <span className="inline-flex items-center gap-1">
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Total Pemasukan Bulanan
              </span>
            }
            value={formatRupiah(totalIncome)}
            subtext={`${incomes.length} Sumber Pendapatan`}
          />
          <MetricCard
            label={
              <span className="inline-flex items-center gap-1">
                <ArrowDownRight className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                Total Pengeluaran Rutin
              </span>
            }
            value={formatRupiah(totalExpense)}
            subtext={`${expenses.length} Pos Alokasi`}
          />
          <MetricCard
            tone={surplus >= 0 ? 'emerald' : 'rose'}
            label="Surplus Bersih Bulanan"
            value={formatRupiah(surplus)}
            subtext={surplus >= 0 ? 'Dapat dialokasikan ke investasi & infaq' : 'Defisit! Evaluasi pos pengeluaran'}
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <CalculatorCard
            title="Daftar Sumber Pemasukan"
            action={
              bisaUbah && (
                <button
                  type="button"
                  onClick={openAddIncome}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tambah</span>
                </button>
              )
            }
          >
            <div className="space-y-2.5">
              {incomes.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-200 p-4 text-center text-xs text-gray-500">
                  Belum ada sumber pemasukan tercatat.
                </p>
              ) : (
                incomes.map((inc) => (
                  <div key={inc.id} className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-gray-900">{inc.title}</p>
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        {inc.category}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="mr-1 font-bold text-emerald-700">{formatRupiah(inc.amount)}</span>
                      {bisaUbah && (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditIncome(inc)}
                            aria-label={`Ubah ${inc.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-emerald-700"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeIncome(inc.id)}
                            aria-label={`Hapus ${inc.title}`}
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

          <CalculatorCard
            title="Daftar Pos Pengeluaran"
            action={
              bisaUbah && (
                <button
                  type="button"
                  onClick={openAddExpense}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-slate-900"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tambah</span>
                </button>
              )
            }
          >
            <div className="space-y-2.5">
              {expenses.length === 0 ? (
                <p className="rounded-lg border border-dashed border-gray-200 p-4 text-center text-xs text-gray-500">
                  Belum ada pos pengeluaran tercatat.
                </p>
              ) : (
                expenses.map((exp) => (
                  <div key={exp.id} className="flex items-center justify-between gap-2 rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-gray-900">{exp.title}</p>
                      <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-semibold text-gray-700">
                        {exp.category}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="mr-1 font-bold text-gray-900">{formatRupiah(exp.amount)}</span>
                      {bisaUbah && (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditExpense(exp)}
                            aria-label={`Ubah ${exp.title}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-emerald-700"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeExpense(exp.id)}
                            aria-label={`Hapus ${exp.title}`}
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
          isOpen={showIncomeModal}
          onClose={() => setShowIncomeModal(false)}
          title={editingIncomeId ? 'Ubah Sumber Pemasukan' : 'Tambah Sumber Pemasukan'}
          description="Catat pemasukan rutin bulanan keluarga dari berbagai sumber halal."
        >
          <form onSubmit={handleSaveIncome} className="space-y-4">
            <Field label="Nama Pemasukan">
              <input
                type="text"
                required
                placeholder="Contoh: Honor Mengajar"
                value={incomeTitle}
                onChange={(e) => setIncomeTitle(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Kategori">
              <select
                value={incomeCategory}
                onChange={(e) => setIncomeCategory(e.target.value as IncomeCategory)}
                className={inputClass}
              >
                <option value="GAJI">Gaji Pokok</option>
                <option value="USAHA">Usaha / Bisnis</option>
                <option value="INVESTASI">Bagi Hasil Investasi</option>
                <option value="LAINNYA">Lainnya</option>
              </select>
            </Field>
            <Field label="Jumlah per Bulan (Rp)">
              <input
                type="number"
                required
                min="1000"
                placeholder="0"
                value={incomeAmount}
                onChange={(e) => setIncomeAmount(e.target.value)}
                className={inputClass}
              />
            </Field>
            <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
              <button type="button" onClick={() => setShowIncomeModal(false)} className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-600 hover:bg-gray-100">
                Batal
              </button>
              <button type="submit" className={primaryButtonClass}>
                {editingIncomeId ? 'Simpan perubahan' : 'Simpan'}
              </button>
            </div>
          </form>
        </Modal>

        <Modal
          isOpen={showExpenseModal}
          onClose={() => setShowExpenseModal(false)}
          title={editingExpenseId ? 'Ubah Pos Pengeluaran' : 'Tambah Pos Pengeluaran'}
          description="Alokasikan pengeluaran keluarga sesuai prinsip proporsionalitas syariah."
        >
          <form onSubmit={handleSaveExpense} className="space-y-4">
            <Field label="Nama Pengeluaran">
              <input
                type="text"
                required
                placeholder="Contoh: Belanja Bulanan"
                value={expenseTitle}
                onChange={(e) => setExpenseTitle(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Kategori">
              <select
                value={expenseCategory}
                onChange={(e) => setExpenseCategory(e.target.value as CashFlowItem['category'])}
                className={inputClass}
              >
                <option value="KEBUTUHAN_POKOK">Kebutuhan Pokok</option>
                <option value="MAKANAN">Makanan & Sembako</option>
                <option value="TEMPAT_TINGGAL">Tempat Tinggal & Listrik</option>
                <option value="TRANSPORT">Transportasi</option>
                <option value="PENDIDIKAN">Pendidikan Anak</option>
                <option value="KESEHATAN">Kesehatan</option>
                <option value="CICILAN_SYARIAH">Cicilan Syariah</option>
                <option value="ZAKAT_INFAQ">Zakat & Infaq</option>
                <option value="TABUNGAN_INVESTASI">Tabungan & Investasi</option>
                <option value="KEINGINAN">Gaya Hidup / Keinginan</option>
                <option value="LAINNYA_PENGELUARAN">Pengeluaran Lainnya</option>
              </select>
            </Field>
            <Field label="Jumlah per Bulan (Rp)">
              <input
                type="number"
                required
                min="1000"
                placeholder="0"
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
                className={inputClass}
              />
            </Field>
            <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
              <button type="button" onClick={() => setShowExpenseModal(false)} className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-600 hover:bg-gray-100">
                Batal
              </button>
              <button type="submit" className={primaryButtonClass}>
                {editingExpenseId ? 'Simpan perubahan' : 'Simpan'}
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
