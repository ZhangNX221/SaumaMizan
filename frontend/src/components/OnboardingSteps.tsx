'use client';

import React, { useState } from 'react';
import { Plus, Target, Trash2, Users, Wallet } from 'lucide-react';
import { inputClass } from '@/components/ui/PageShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';
import type { CashFlowItem, FamilyMember, FinancialGoal } from '@/lib/types';

export function OnboardingMembersStep({ editable }: { editable: boolean }) {
  const { members, addMember, removeMember } = useFamilyStore();
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState<FamilyMember['relationship']>('CHILD');
  const [occupation, setOccupation] = useState('');
  const [monthlyIncome, setMonthlyIncome] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editable || !name.trim()) return;
    addMember({
      name: name.trim(),
      relationship,
      occupation: occupation.trim() || undefined,
      monthlyIncome: Math.max(0, Number(monthlyIncome) || 0),
    });
    setName('');
    setOccupation('');
    setMonthlyIncome('');
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
          <Users className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          Langkah 2: Anggota Keluarga & Tanggungan
        </h2>
        <p className="mt-1 text-xs text-gray-500">Tambah atau hapus anggota keluarga untuk hitungan zakat fitrah, dana darurat, dan pendidikan.</p>
      </div>

      <div className="space-y-2.5">
        {members.map((m) => (
          <div key={m.id} className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 p-3 text-xs">
            <div>
              <p className="font-bold text-gray-900">{m.name}</p>
              <p className="text-[11px] text-gray-500">{m.relationship} · {m.occupation || 'Tanggungan'}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-emerald-700">{formatRupiah(m.monthlyIncome)}/bln</span>
              {editable && members.length > 1 && (
                <button type="button" onClick={() => removeMember(m.id)} aria-label={`Hapus ${m.name}`} className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-600">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {editable && (
        <form onSubmit={handleAdd} className="space-y-3 rounded-xl border border-gray-200 bg-gray-50/70 p-4">
          <p className="text-xs font-bold text-gray-800">Tambah anggota baru</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input className={inputClass} required placeholder="Nama anggota" value={name} onChange={(e) => setName(e.target.value)} />
            <select className={inputClass} value={relationship} onChange={(e) => setRelationship(e.target.value as FamilyMember['relationship'])}>
              <option value="HEAD">Kepala Keluarga</option>
              <option value="SPOUSE">Pasangan</option>
              <option value="CHILD">Anak</option>
              <option value="DEPENDENT">Tanggungan</option>
            </select>
            <input className={inputClass} placeholder="Pekerjaan / aktivitas (opsional)" value={occupation} onChange={(e) => setOccupation(e.target.value)} />
            <input className={inputClass} type="number" min="0" placeholder="Penghasilan/bln (Rp)" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} />
          </div>
          <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Tambah anggota
          </button>
        </form>
      )}
    </div>
  );
}

export function OnboardingCashFlowStep({ editable }: { editable: boolean }) {
  const { incomes, expenses, addIncome, removeIncome, addExpense, removeExpense } = useFamilyStore();
  const [kind, setKind] = useState<'INCOME' | 'EXPENSE'>('INCOME');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CashFlowItem['category']>('GAJI');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(amount);
    if (!editable || !title.trim() || !Number.isFinite(value) || value <= 0) return;
    if (kind === 'INCOME') addIncome({ title: title.trim(), category, amount: value, isRecurring: true });
    else addExpense({ title: title.trim(), category, amount: value, isRecurring: true });
    setTitle('');
    setAmount('');
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
          <Wallet className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          Langkah 3: Pemasukan & Pengeluaran Bulanan
        </h2>
        <p className="mt-1 text-xs text-gray-500">Tambahkan atau sesuaikan pos pemasukan dan pengeluaran rutin keluarga.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
          <p className="text-xs font-bold text-emerald-900">Total Pemasukan Bulanan</p>
          <p className="mt-1 text-xl font-bold text-emerald-700">{formatRupiah(incomes.reduce((acc, i) => acc + i.amount, 0))}</p>
          <ul className="mt-3 space-y-1.5 text-xs">
            {incomes.map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-2">
                <span className="truncate text-gray-800">{i.title}</span>
                <span className="flex shrink-0 items-center gap-1 font-semibold text-emerald-800">
                  {formatRupiah(i.amount)}
                  {editable && (
                    <button type="button" onClick={() => removeIncome(i.id)} aria-label={`Hapus ${i.title}`} className="p-1 text-gray-400 hover:text-rose-600">
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <p className="text-xs font-bold text-gray-700">Total Pengeluaran Rutin</p>
          <p className="mt-1 text-xl font-bold text-gray-900">{formatRupiah(expenses.reduce((acc, e) => acc + e.amount, 0))}</p>
          <ul className="mt-3 space-y-1.5 text-xs">
            {expenses.map((e) => (
              <li key={e.id} className="flex items-center justify-between gap-2">
                <span className="truncate text-gray-800">{e.title}</span>
                <span className="flex shrink-0 items-center gap-1 font-semibold text-gray-900">
                  {formatRupiah(e.amount)}
                  {editable && (
                    <button type="button" onClick={() => removeExpense(e.id)} aria-label={`Hapus ${e.title}`} className="p-1 text-gray-400 hover:text-rose-600">
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {editable && (
        <form onSubmit={handleAdd} className="space-y-3 rounded-xl border border-gray-200 bg-gray-50/70 p-4">
          <p className="text-xs font-bold text-gray-800">Tambah pos arus kas</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              className={inputClass}
              value={kind}
              onChange={(e) => {
                const next = e.target.value as 'INCOME' | 'EXPENSE';
                setKind(next);
                setCategory(next === 'INCOME' ? 'GAJI' : 'MAKANAN');
              }}
            >
              <option value="INCOME">Pemasukan</option>
              <option value="EXPENSE">Pengeluaran</option>
            </select>
            <select className={inputClass} value={category} onChange={(e) => setCategory(e.target.value as CashFlowItem['category'])}>
              {kind === 'INCOME' ? (
                <>
                  <option value="GAJI">Gaji</option>
                  <option value="USAHA">Usaha</option>
                  <option value="INVESTASI">Investasi</option>
                  <option value="LAINNYA">Lainnya</option>
                </>
              ) : (
                <>
                  <option value="MAKANAN">Makanan</option>
                  <option value="TEMPAT_TINGGAL">Tempat Tinggal</option>
                  <option value="TRANSPORT">Transportasi</option>
                  <option value="PENDIDIKAN">Pendidikan</option>
                  <option value="CICILAN_SYARIAH">Cicilan Syariah</option>
                  <option value="ZAKAT_INFAQ">Zakat & Infaq</option>
                  <option value="TABUNGAN_INVESTASI">Tabungan & Investasi</option>
                </>
              )}
            </select>
            <input className={inputClass} required placeholder="Nama pos" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input className={inputClass} type="number" required min="1000" placeholder="Nominal bulanan (Rp)" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Tambah pos
          </button>
        </form>
      )}
    </div>
  );
}

export function OnboardingGoalsStep({ editable }: { editable: boolean }) {
  const { goals, addGoal, removeGoal } = useFamilyStore();
  const [name, setName] = useState('');
  const [type, setType] = useState<FinancialGoal['type']>('HAJJ');
  const [target, setTarget] = useState('');
  const [current, setCurrent] = useState('0');
  const [targetDate, setTargetDate] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const targetAmount = Number(target);
    if (!editable || !name.trim() || !Number.isFinite(targetAmount) || targetAmount <= 0) return;
    addGoal({
      name: name.trim(),
      type,
      targetAmount,
      currentAmount: Math.max(0, Number(current) || 0),
      targetDate,
      priority: 'HIGH',
      monthlyAllocation: 0,
    });
    setName('');
    setTarget('');
    setCurrent('0');
    setTargetDate('');
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
          <Target className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          Langkah 4: Target & Impian Keluarga
        </h2>
        <p className="mt-1 text-xs text-gray-500">Catat target finansial yang ingin dicapai seperti haji, pendidikan, atau rumah.</p>
      </div>

      <div className="space-y-2.5">
        {goals.map((g) => (
          <div key={g.id} className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 p-3 text-xs">
            <div>
              <p className="font-bold text-gray-900">{g.name}</p>
              <p className="text-[11px] text-gray-500">Terkumpul {formatRupiah(g.currentAmount)} · Target {g.targetDate || 'fleksibel'}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-emerald-700">{formatRupiah(g.targetAmount)}</span>
              {editable && (
                <button type="button" onClick={() => removeGoal(g.id)} aria-label={`Hapus target ${g.name}`} className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-600">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {editable && (
        <form onSubmit={handleAdd} className="space-y-3 rounded-xl border border-gray-200 bg-gray-50/70 p-4">
          <p className="text-xs font-bold text-gray-800">Tambah target baru</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input className={inputClass} required placeholder="Nama target (misal: Haji Reguler)" value={name} onChange={(e) => setName(e.target.value)} />
            <select className={inputClass} value={type} onChange={(e) => setType(e.target.value as FinancialGoal['type'])}>
              <option value="HAJJ">Ibadah Haji</option>
              <option value="UMRAH">Ibadah Umrah</option>
              <option value="EDUCATION">Pendidikan Anak</option>
              <option value="HOUSE">Rumah / Properti</option>
              <option value="RETIREMENT">Dana Pensiun</option>
              <option value="EMERGENCY_FUND">Dana Darurat</option>
              <option value="OTHER">Lainnya</option>
            </select>
            <input className={inputClass} type="number" required min="100000" placeholder="Nominal target (Rp)" value={target} onChange={(e) => setTarget(e.target.value)} />
            <input className={inputClass} type="number" min="0" placeholder="Dana terkumpul saat ini (Rp)" value={current} onChange={(e) => setCurrent(e.target.value)} />
            <input className={inputClass} type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
          </div>
          <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 px-3.5 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Tambah target
          </button>
        </form>
      )}
    </div>
  );
}
