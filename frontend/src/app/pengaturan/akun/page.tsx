'use client';

import React, { useState } from 'react';
import { Card, Field, Notice, PageShell, inputClass, primaryButtonClass, useFlash } from '@/components/ui/PageShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { readError } from '@/lib/store/sync';
import { ROLE_LABEL } from '@/lib/types';

const NOTIFICATIONS = [
  { key: 'dailyHadith', title: 'Mutiara hadits harian', desc: 'Kutipan hadits tentang rezeki di halaman beranda.', isAvailable: true },
  { key: 'zakatHaul', title: 'Pengingat haul zakat', desc: 'Pengingat di beranda saat aset wajib zakat mencapai nisab dan belum ada catatan bayar setahun terakhir.', isAvailable: true },
  { key: 'deficitWarning', title: 'Peringatan defisit', desc: 'Peringatan di beranda saat total pengeluaran bulanan melewati pemasukan.', isAvailable: true },
  { key: 'hajjReminder', title: 'Pengingat tabungan haji', desc: 'Pengingat progres dan setoran bulanan target haji atau umrah di beranda.', isAvailable: true },
] as const;

export default function AkunPage() {
  const { account, user, updateAccount, updateNotificationSettings } = useFamilyStore();
  const { message, flash } = useFlash();
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [phone, setPhone] = useState(account.phone);

  const patchProfile = async (body: Record<string, unknown>) => {
    setError(null);
    const response = await fetch('/api/saya', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      setError(await readError(response));
      return false;
    }
    return true;
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (await patchProfile({ name, email, phone })) {
      updateAccount({ name, email, phone });
      flash('Informasi akun tersimpan.');
    }
  };

  const handleToggle = async (key: (typeof NOTIFICATIONS)[number]['key'], next: boolean) => {
    const notifications = { ...account.notifications, [key]: next };
    updateNotificationSettings({ [key]: next });
    if (!(await patchProfile({ notifications }))) {
      updateNotificationSettings({ [key]: !next });
    }
  };

  return (
    <PageShell
      title="Akun Saya"
      description={`Masuk sebagai ${user?.username ?? '-'}. Informasi ini milik akun Anda sendiri, bukan data keluarga.`}
    >
      {message && <Notice tone="ok">{message}</Notice>}
      {error && <Notice tone="error">{error}</Notice>}

      <Card title="Informasi Akun" description="Nama yang muncul pada log aktivitas dan laporan yang Anda simpan.">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Nama lengkap">
              <input className={inputClass} required value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="Peran" hint="Peran hanya bisa diubah admin lewat menu Manajemen User.">
              <input className={inputClass} disabled value={ROLE_LABEL[account.role]} />
            </Field>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Alamat email">
              <input className={inputClass} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <Field label="Nomor WhatsApp">
              <input className={inputClass} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </Field>
          </div>
          <div className="flex justify-end pt-1">
            <button type="submit" className={primaryButtonClass}>Simpan informasi akun</button>
          </div>
        </form>
      </Card>

      <Card title="Notifikasi" description="Pengaturan ini berlaku untuk akun Anda saja.">
        <ul className="divide-y divide-gray-100">
          {NOTIFICATIONS.map(({ key, title, desc, isAvailable }) => {
            const isOn = isAvailable && account.notifications[key];
            return (
              <li key={key} className="flex items-center justify-between gap-4 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {title}
                    {!isAvailable && <span className="ml-2 text-xs font-medium text-gray-500">Segera hadir</span>}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">{desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  aria-label={title}
                  disabled={!isAvailable}
                  onClick={() => void handleToggle(key, !isOn)}
                  className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-50 ${
                    isOn ? 'bg-emerald-700' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transition ${
                      isOn ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
    </PageShell>
  );
}
