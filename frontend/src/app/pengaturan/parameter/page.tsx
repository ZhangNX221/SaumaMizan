'use client';

import React, { useState } from 'react';
import { Card, Field, Notice, PageShell, ReadOnlyNotice, inputClass, primaryButtonClass, useFlash } from '@/components/ui/PageShell';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';

export default function ParameterPage() {
  const { settings, user, updateSettings } = useFamilyStore();
  const editable = canEdit(user);
  const { message, flash } = useFlash();
  const [error, setError] = useState<string | null>(null);

  const [gold, setGold] = useState(String(settings.goldPricePerGram));
  const [inflation, setInflation] = useState((settings.inflationAssumption * 100).toFixed(1));

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const goldValue = Number(gold);
    const inflationValue = Number(inflation) / 100;
    setError(null);

    if (!Number.isFinite(goldValue) || goldValue <= 0) {
      setError('Harga emas harus berupa angka lebih besar dari nol.');
      return;
    }
    if (!Number.isFinite(inflationValue) || inflationValue < 0 || inflationValue > 1) {
      setError('Asumsi inflasi harus antara 0% dan 100%.');
      return;
    }

    updateSettings({ goldPricePerGram: goldValue, inflationAssumption: inflationValue });
    flash('Parameter acuan tersimpan.');
  };

  return (
    <PageShell
      title="Parameter & Acuan Syariah"
      description="Angka dasar yang dipakai seluruh kalkulator: nisab zakat, proyeksi inflasi, dan mata uang."
    >
      <ReadOnlyNotice canEdit={editable} />
      {message && <Notice tone="ok">{message}</Notice>}
      {error && <Notice tone="error">{error}</Notice>}

      <Card title="Acuan Perhitungan" description="Berlaku untuk seluruh anggota keluarga.">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Harga emas per gram (Rp)" hint={`Nisab 85 gram: ${formatRupiah((Number(gold) || 0) * 85)}`}>
              <input
                className={inputClass}
                type="number"
                min="1"
                step="1"
                required
                disabled={!editable}
                value={gold}
                onChange={(e) => setGold(e.target.value)}
              />
            </Field>
            <Field label="Asumsi inflasi tahunan (%)" hint="Acuan BPS beberapa tahun terakhir: 3% sampai 5%.">
              <input
                className={inputClass}
                type="number"
                min="0"
                max="100"
                step="0.1"
                required
                disabled={!editable}
                value={inflation}
                onChange={(e) => setInflation(e.target.value)}
              />
            </Field>
          </div>
          <Field label="Mata uang" hint="Kalkulator dan laporan masih khusus rupiah.">
            <input className={inputClass} disabled value="IDR (Rupiah Indonesia)" />
          </Field>
          {editable && (
            <div className="flex justify-end pt-1">
              <button type="submit" className={primaryButtonClass}>Simpan parameter</button>
            </div>
          )}
        </form>
      </Card>

      <Card title="Tema Tampilan" description="Tersimpan di perangkat ini saja, jadi tidak mengubah tampilan anggota lain.">
        <ThemeToggle variant="segmented" />
      </Card>
    </PageShell>
  );
}
