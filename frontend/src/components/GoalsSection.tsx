'use client';

import React, { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Field, inputClass, primaryButtonClass } from '@/components/ui/PageShell';
import { Modal } from '@/components/ui/Modal';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatCompactRupiah, formatRupiah } from '@/lib/utils/formatters';
import type { FinancialGoal } from '@/lib/types';

const GOAL_TYPE_LABELS: Record<FinancialGoal['type'], string> = {
  HOUSE: 'Rumah / Properti',
  HAJJ: 'Ibadah Haji',
  UMRAH: 'Ibadah Umrah',
  EDUCATION: 'Pendidikan Anak',
  RETIREMENT: 'Dana Pensiun',
  EMERGENCY_FUND: 'Dana Darurat',
  VEHICLE: 'Kendaraan',
  OTHER: 'Lainnya',
};

const PRIORITY_LABELS: Record<FinancialGoal['priority'], string> = {
  HIGH: 'Tinggi',
  MEDIUM: 'Sedang',
  LOW: 'Rendah',
};

interface GoalFormState {
  name: string;
  type: FinancialGoal['type'];
  targetAmount: string;
  currentAmount: string;
  targetDate: string;
  priority: FinancialGoal['priority'];
  monthlyAllocation: string;
}

const EMPTY_FORM: GoalFormState = {
  name: '',
  type: 'HAJJ',
  targetAmount: '',
  currentAmount: '0',
  targetDate: '',
  priority: 'MEDIUM',
  monthlyAllocation: '0',
};

export function GoalsSection() {
  const { user, goals, addGoal, updateGoal, removeGoal } = useFamilyStore();
  const editable = canEdit(user);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<GoalFormState>(EMPTY_FORM);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEdit = (goal: FinancialGoal) => {
    setEditingId(goal.id);
    setForm({
      name: goal.name,
      type: goal.type,
      targetAmount: String(goal.targetAmount),
      currentAmount: String(goal.currentAmount),
      targetDate: goal.targetDate,
      priority: goal.priority,
      monthlyAllocation: String(goal.monthlyAllocation),
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const targetAmount = Number(form.targetAmount);
    const currentAmount = Math.max(0, Number(form.currentAmount) || 0);
    const monthlyAllocation = Math.max(0, Number(form.monthlyAllocation) || 0);
    if (!form.name.trim() || !Number.isFinite(targetAmount) || targetAmount <= 0) return;

    const payload: Omit<FinancialGoal, 'id'> = {
      name: form.name.trim(),
      type: form.type,
      targetAmount,
      currentAmount,
      targetDate: form.targetDate,
      priority: form.priority,
      monthlyAllocation,
    };

    if (editingId) updateGoal(editingId, payload);
    else addGoal(payload);

    setIsModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-bold text-gray-900">Target Finansial Keluarga</h3>
          <p className="text-[13px] text-gray-400">Progres pencapaian tujuan ({goals.length} target)</p>
        </div>
        {editable && (
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tambah</span>
          </button>
        )}
      </div>

      {goals.length === 0 ? (
        <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-xs text-gray-500">
          Belum ada target finansial.
          {editable ? ' Klik "Tambah" untuk membuat target keluarga seperti haji, pendidikan, atau rumah.' : ''}
        </p>
      ) : (
        <div className="space-y-4">
          {goals.map((g) => {
            const percent = Math.min(100, Math.round((g.currentAmount / (g.targetAmount || 1)) * 100));
            return (
              <div key={g.id} className="space-y-1.5 rounded-lg border border-gray-100 bg-gray-50/60 p-3">
                <div className="flex items-start justify-between gap-2 text-[13px]">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-gray-900">{g.name}</p>
                    <p className="text-[11px] text-gray-500">
                      {GOAL_TYPE_LABELS[g.type]} · Prioritas {PRIORITY_LABELS[g.priority]}
                      {g.targetDate ? ` · Target ${g.targetDate}` : ''}
                      {g.monthlyAllocation > 0 ? ` · ${formatRupiah(g.monthlyAllocation)}/bln` : ''}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {editable && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEdit(g)}
                          aria-label={`Ubah target ${g.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-emerald-700"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeGoal(g.id)}
                          aria-label={`Hapus target ${g.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span className="font-semibold text-gray-900">{percent}%</span>
                  <span>
                    {formatCompactRupiah(g.currentAmount)} / {formatCompactRupiah(g.targetAmount)}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200/80">
                  <div className="bar-fill h-full rounded-full bg-emerald-600" style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Ubah Target Finansial' : 'Tambah Target Finansial'}
        description="Tentukan nominal tujuan, dana yang sudah terkumpul, dan rencana setoran bulanan."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Nama target">
            <input
              className={inputClass}
              required
              placeholder="Contoh: Porsi Haji Reguler"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Jenis target">
              <select
                className={inputClass}
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as FinancialGoal['type'] })}
              >
                {Object.entries(GOAL_TYPE_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
            </Field>
            <Field label="Prioritas">
              <select
                className={inputClass}
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as FinancialGoal['priority'] })}
              >
                <option value="HIGH">Tinggi</option>
                <option value="MEDIUM">Sedang</option>
                <option value="LOW">Rendah</option>
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Nominal target (Rp)">
              <input
                className={inputClass}
                type="number"
                required
                min="100000"
                value={form.targetAmount}
                onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
              />
            </Field>
            <Field label="Dana terkumpul (Rp)">
              <input
                className={inputClass}
                type="number"
                min="0"
                value={form.currentAmount}
                onChange={(e) => setForm({ ...form, currentAmount: e.target.value })}
              />
            </Field>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Alokasi bulanan (Rp)">
              <input
                className={inputClass}
                type="number"
                min="0"
                value={form.monthlyAllocation}
                onChange={(e) => setForm({ ...form, monthlyAllocation: e.target.value })}
              />
            </Field>
            <Field label="Tanggal target">
              <input
                className={inputClass}
                type="date"
                value={form.targetDate}
                onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
              />
            </Field>
          </div>
          <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="rounded-lg px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100"
            >
              Batal
            </button>
            <button type="submit" className={primaryButtonClass}>
              {editingId ? 'Simpan perubahan' : 'Simpan target'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
