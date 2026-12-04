'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Wallet,
  ArrowLeft,
  Plus,
  Trash2,
  ArrowDownRight,
  ArrowUpRight,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { ReadOnlyNotice } from '@/components/ui/PageShell';
import { formatRupiah } from '@/lib/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import { CashFlowItem } from '@/lib/types';


export default function CashFlowPage() {
  const {
    user,
    incomes,
    expenses,
    addIncome,
    removeIncome,
    addExpense,
    removeExpense,
    getTotalMonthlyIncome,
    getTotalMonthlyExpense,
    getMonthlySurplus,
  } = useFamilyStore();
  const bisaUbah = canEdit(user);

  // Add Income Modal state
  const [showAddIncome, setShowAddIncome] = useState(false);
  const [incomeTitle, setIncomeTitle] = useState('');
  const [incomeAmount, setIncomeAmount] = useState('');
  const [incomeCategory, setIncomeCategory] = useState<'GAJI' | 'USAHA' | 'INVESTASI' | 'LAINNYA'>('GAJI');

  // Add Expense Modal state
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [expenseTitle, setExpenseTitle] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCategory, setExpenseCategory] = useState<CashFlowItem['category']>('KEBUTUHAN_POKOK');

  const totalIncome = getTotalMonthlyIncome();
  const totalExpense = getTotalMonthlyExpense();
  const surplus = getMonthlySurplus();

  const handleAddIncome = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(incomeAmount);
    if (incomeTitle && !isNaN(amt) && amt > 0) {
      addIncome({
        title: incomeTitle,
        category: incomeCategory,
        amount: amt,
        isRecurring: true,
      });
      setIncomeTitle('');
      setIncomeAmount('');
      setShowAddIncome(false);
    }
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(expenseAmount);
    if (expenseTitle && !isNaN(amt) && amt > 0) {
      addExpense({
        title: expenseTitle,
        category: expenseCategory,
        amount: amt,
        isRecurring: true,
      });
      setExpenseTitle('');
      setExpenseAmount('');
      setShowAddExpense(false);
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
                <Wallet className="h-7 w-7 text-emerald-600" />
                Arus Kas & Budgeting Keluarga Islam
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Pencatatan cash flow bulanan dengan pedoman alokasi syariah (Kebutuhan Pokok, Kebaikan & Tabungan).
              </p>
            </div>
          </div>
        </div>

        <ReadOnlyNotice canEdit={bisaUbah} />

        {/* 3 Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1">
              <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
              Total Pemasukan Bulanan
            </span>
            <p className="mt-1 text-2xl font-black text-emerald-900">{formatRupiah(totalIncome)}</p>
            <span className="text-xs text-gray-400 mt-1 block">{incomes.length} Sumber Pendapatan</span>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1">
              <ArrowDownRight className="h-3.5 w-3.5 text-rose-600" />
              Total Pengeluaran Rutin
            </span>
            <p className="mt-1 text-2xl font-black text-gray-900">{formatRupiah(totalExpense)}</p>
            <span className="text-xs text-gray-400 mt-1 block">{expenses.length} Pos Alokasi</span>
          </div>

          <div className={`rounded-2xl border p-5 shadow-sm ${
            surplus >= 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'
          }`}>
            <span className="text-[11px] font-bold text-gray-700">Surplus Bersih Bulanan</span>
            <p className={`mt-1 text-2xl font-black ${surplus >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
              {formatRupiah(surplus)}
            </p>
            <span className="text-xs text-gray-500 mt-1 block">
              {surplus >= 0 ? 'Dapat dialokasikan ke investasi & infaq' : 'Defisit! Evaluasi pos pengeluaran'}
            </span>
          </div>
        </div>

        {/* 2 Main Columns: Incomes & Expenses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Incomes List */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">Daftar Sumber Pemasukan</h3>
              {bisaUbah && (
                <button
                  onClick={() => setShowAddIncome(true)}
                  className="flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 transition"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah</span>
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {incomes.map((inc) => (
                <div key={inc.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs">
                  <div>
                    <p className="font-bold text-gray-900">{inc.title}</p>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                      {inc.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-emerald-700">{formatRupiah(inc.amount)}</span>
                    {bisaUbah && (
                      <button
                        onClick={() => removeIncome(inc.id)}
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

          {/* Expenses List */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">Daftar Pos Pengeluaran</h3>
              {bisaUbah && (
                <button
                  onClick={() => setShowAddExpense(true)}
                  className="flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-900 transition"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah</span>
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {expenses.map((exp) => (
                <div key={exp.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-xs">
                  <div>
                    <p className="font-bold text-gray-900">{exp.title}</p>
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-semibold text-gray-700">
                      {exp.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-gray-900">{formatRupiah(exp.amount)}</span>
                    {bisaUbah && (
                      <button
                        onClick={() => removeExpense(exp.id)}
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

        </div>

        {/* Modal Tambah Pemasukan */}
        <Modal
          isOpen={showAddIncome}
          onClose={() => setShowAddIncome(false)}
          title="Tambah Sumber Pemasukan"
          description="Catat pemasukan rutin bulanan keluarga dari berbagai sumber halal."
        >
          <form onSubmit={handleAddIncome} className="space-y-4 text-xs font-semibold text-gray-700">
            <div>
              <label className="block mb-1">Nama Pemasukan</label>
              <input
                type="text"
                required
                placeholder="Contoh: Honor Mengajar"
                value={incomeTitle}
                onChange={(e) => setIncomeTitle(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1">Kategori</label>
              <select
                value={incomeCategory}
                onChange={(e) => setIncomeCategory(e.target.value as 'GAJI' | 'USAHA' | 'INVESTASI' | 'LAINNYA')}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              >
                <option value="GAJI">Gaji Pokok</option>
                <option value="USAHA">Usaha / Bisnis</option>
                <option value="INVESTASI">Bagi Hasil Investasi</option>
                <option value="LAINNYA">Lainnya</option>
              </select>
            </div>
            <div>
              <label className="block mb-1">Jumlah per Bulan (Rp)</label>
              <input
                type="number"
                required
                min="10000"
                placeholder="0"
                value={incomeAmount}
                onChange={(e) => setIncomeAmount(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowAddIncome(false)}
                className="rounded-xl px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-800 shadow-sm transition"
              >
                Simpan
              </button>
            </div>
          </form>
        </Modal>

        {/* Modal Tambah Pengeluaran */}
        <Modal
          isOpen={showAddExpense}
          onClose={() => setShowAddExpense(false)}
          title="Tambah Pos Pengeluaran"
          description="Alokasikan pengeluaran keluarga sesuai prinsip proporsionalitas syariah."
        >
          <form onSubmit={handleAddExpense} className="space-y-4 text-xs font-semibold text-gray-700">
            <div>
              <label className="block mb-1">Nama Pengeluaran</label>
              <input
                type="text"
                required
                placeholder="Contoh: Belanja Bulanan"
                value={expenseTitle}
                onChange={(e) => setExpenseTitle(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block mb-1">Kategori</label>
              <select
                value={expenseCategory}
                onChange={(e) => setExpenseCategory(e.target.value as CashFlowItem['category'])}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              >
                <option value="MAKANAN">Makanan & Sembako</option>
                <option value="TEMPAT_TINGGAL">Tempat Tinggal & Listrik</option>
                <option value="TRANSPORT">Transportasi</option>
                <option value="PENDIDIKAN">Pendidikan Anak</option>
                <option value="CICILAN_SYARIAH">Cicilan Syariah</option>
                <option value="ZAKAT_INFAQ">Zakat & Infaq</option>
                <option value="TABUNGAN_INVESTASI">Tabungan & Investasi</option>
                <option value="KEINGINAN">Gaya Hidup / Keinginan</option>
              </select>
            </div>
            <div>
              <label className="block mb-1">Jumlah per Bulan (Rp)</label>
              <input
                type="number"
                required
                min="10000"
                placeholder="0"
                value={expenseAmount}
                onChange={(e) => setExpenseAmount(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setShowAddExpense(false)}
                className="rounded-xl px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-800 shadow-sm transition"
              >
                Simpan
              </button>
            </div>
          </form>
        </Modal>


      </div>
    </AppShell>
  );
}
