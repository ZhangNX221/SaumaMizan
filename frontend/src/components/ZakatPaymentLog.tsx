'use client';

import React, { useState } from 'react';
import { CheckCircle2, Pencil, Plus, Trash2 } from 'lucide-react';
import { CalculatorCard, inputClass, primaryButtonClass } from '@/components/ui/CalculatorShell';
import { Field } from '@/components/ui/PageShell';
import { Modal } from '@/components/ui/Modal';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { hasPaidZakatMal } from '@/lib/engines/healthInput';
import { formatDateId, formatRupiah, localDateStamp } from '@/lib/utils/formatters';
import type { ZakatPaymentRecord } from '@/lib/types';

const TYPE_LABELS: Record<ZakatPaymentRecord['type'], string> = {
  MAL: 'Zakat Mal',
  PROFESI: 'Zakat Profesi',
  FITRAH: 'Zakat Fitrah',
};

interface ZakatPaymentLogProps {
  suggestedType: ZakatPaymentRecord['type'];
  suggestedAmount: number;
}

export function ZakatPaymentLog({ suggestedType, suggestedAmount }: ZakatPaymentLogProps) {
  const { user, zakatPayments, addZakatPayment, updateZakatPayment, removeZakatPayment } = useFamilyStore();
  const editable = canEdit(user);
  const malPaidThisHaul = hasPaidZakatMal(zakatPayments);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [type, setType] = useState<ZakatPaymentRecord['type']>(suggestedType);
  const [amount, setAmount] = useState('');
  const [paidAt, setPaidAt] = useState(localDateStamp());
  const [recipient, setRecipient] = useState('');
  const [notes, setNotes] = useState('');

  const openAdd = () => {
    setEditingId(null);
    setType(suggestedType);
    setAmount(suggestedAmount > 0 ? String(Math.round(suggestedAmount)) : '');
    setPaidAt(localDateStamp());
    setRecipient('');
    setNotes('');
    setIsModalOpen(true);
  };

  const openEdit = (payment: ZakatPaymentRecord) => {
    setEditingId(payment.id);
    setType(payment.type);
    setAmount(String(payment.amount));
    setPaidAt(payment.paidAt);
    setRecipient(payment.recipient ?? '');
    setNotes(payment.notes ?? '');
    setIsModalOpen(true);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nominal = Number(amount);
    if (!Number.isFinite(nominal) || nominal <= 0 || !paidAt) return;
    const payload: Omit<ZakatPaymentRecord, 'id'> = {
      type,
      amount: nominal,
      paidAt,
      recipient: recipient.trim() || undefined,
      notes: notes.trim() || undefined,
    };
    if (editingId) updateZakatPayment(editingId, payload);
    else addZakatPayment(payload);
    setIsModalOpen(false);
  };

  return (
    <CalculatorCard
      title="Catatan Pembayaran Zakat Keluarga"
      description="Catatan pembayaran Zakat Mal dalam 1 tahun terakhir dipakai langsung sebagai dasar skor kepatuhan zakat di Cek Keuangan."
      action={
        editable && (
          <button type="button" onClick={openAdd} className={`inline-flex items-center gap-1.5 ${primaryButtonClass}`}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Catat Pembayaran</span>
          </button>
        )
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-xs">
        <span className="font-medium text-gray-700">Status Zakat Mal (periode 12 bulan terakhir):</span>
        {malPaidThisHaul ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Sudah tercatat ditunaikan
          </span>
        ) : (
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-900">
            Belum ada catatan Zakat Mal
          </span>
        )}
      </div>

      {zakatPayments.length === 0 ? (
        <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-xs text-gray-500">
          Belum ada catatan pembayaran zakat.
          {editable ? ' Klik "Catat Pembayaran" setelah menunaikan zakat mal, profesi, atau fitrah.' : ''}
        </p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {zakatPayments.map((payment) => (
            <li key={payment.id} className="flex items-center justify-between gap-3 py-3 text-xs">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 font-bold text-gray-900">
                  <span>{TYPE_LABELS[payment.type]}</span>
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    {formatDateId(payment.paidAt)}
                  </span>
                </p>
                <p className="mt-0.5 text-gray-500">
                  {payment.recipient ? `Penyalur: ${payment.recipient}` : 'Penyaluran langsung / mustahik'}
                  {payment.notes ? ` · ${payment.notes}` : ''}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="mr-1 font-bold text-emerald-700">{formatRupiah(payment.amount)}</span>
                {editable && (
                  <>
                    <button
                      type="button"
                      onClick={() => openEdit(payment)}
                      aria-label={`Ubah catatan ${TYPE_LABELS[payment.type]}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-emerald-700"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeZakatPayment(payment.id)}
                      aria-label={`Hapus catatan ${TYPE_LABELS[payment.type]}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Ubah Catatan Zakat' : 'Catat Pembayaran Zakat'}
        description="Simpan bukti penyaluran zakat keluarga untuk pencatatan haul dan skor kesehatan finansial."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Jenis Zakat">
              <select
                className={inputClass}
                value={type}
                onChange={(e) => setType(e.target.value as ZakatPaymentRecord['type'])}
              >
                <option value="MAL">Zakat Mal (Harta)</option>
                <option value="PROFESI">Zakat Profesi</option>
                <option value="FITRAH">Zakat Fitrah</option>
              </select>
            </Field>
            <Field label="Tanggal Penyaluran">
              <input className={inputClass} type="date" required value={paidAt} onChange={(e) => setPaidAt(e.target.value)} />
            </Field>
          </div>
          <Field label="Nominal Dibayarkan (Rp)">
            <input className={inputClass} type="number" required min="1000" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </Field>
          <Field label="Lembaga / Penerima (opsional)">
            <input className={inputClass} placeholder="Contoh: BAZNAS, Dompet Dhuafa, atau Mustahik" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
          </Field>
          <Field label="Catatan (opsional)">
            <input className={inputClass} placeholder="Misal: Haul Syawal 1447 H" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>
          <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
            <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-lg px-4 py-2 text-[13px] font-medium text-gray-600 hover:bg-gray-100">
              Batal
            </button>
            <button type="submit" className={primaryButtonClass}>
              {editingId ? 'Simpan perubahan' : 'Simpan catatan'}
            </button>
          </div>
        </form>
      </Modal>
    </CalculatorCard>
  );
}
