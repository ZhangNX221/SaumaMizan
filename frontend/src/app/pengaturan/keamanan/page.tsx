'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, Field, Notice, PageShell, inputClass, primaryButtonClass, useFlash } from '@/components/ui/PageShell';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { logout, readError } from '@/lib/store/sync';

export default function KeamananPage() {
  const router = useRouter();
  const user = useFamilyStore((state) => state.user);
  const { message, flash } = useFlash();
  const [error, setError] = useState<string | null>(null);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (next !== confirm) {
      setError('Konfirmasi kata sandi tidak sama dengan kata sandi baru.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/saya/sandi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      if (!response.ok) {
        setError(await readError(response));
        return;
      }
      setCurrent('');
      setNext('');
      setConfirm('');
      flash('Kata sandi diganti. Perangkat lain yang masih masuk sudah dikeluarkan.');
    } catch {
      setError('Tidak bisa menghubungi server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell
      title="Keamanan"
      description="Kata sandi akun dan cara keluar dari aplikasi. Data keuangan hanya terbuka setelah masuk."
    >
      {message && <Notice tone="ok">{message}</Notice>}
      {error && <Notice tone="error">{error}</Notice>}

      <Card title="Ganti Kata Sandi" description="Minimal 8 karakter. Setelah diganti, semua sesi lain ikut dikeluarkan.">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="username" autoComplete="username" value={user?.username ?? ''} readOnly hidden />
          <Field label="Kata sandi saat ini">
            <input
              className={inputClass}
              type="password"
              required
              autoComplete="current-password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
            />
          </Field>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Kata sandi baru">
              <input
                className={inputClass}
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={next}
                onChange={(e) => setNext(e.target.value)}
              />
            </Field>
            <Field label="Ulangi kata sandi baru">
              <input
                className={inputClass}
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </Field>
          </div>
          <div className="flex justify-end pt-1">
            <button type="submit" disabled={isSubmitting} className={primaryButtonClass}>
              {isSubmitting ? 'Menyimpan...' : 'Ganti kata sandi'}
            </button>
          </div>
        </form>
      </Card>

      <Card title="Sesi Perangkat Ini" description="Keluar akan menghapus cookie sesi di perangkat ini.">
        <button
          type="button"
          onClick={async () => {
            await logout();
            router.replace('/masuk');
          }}
          className="rounded-lg border border-rose-300 px-5 py-2.5 text-[13px] font-bold text-rose-700 transition-colors hover:bg-rose-50"
        >
          Keluar dari akun
        </button>
      </Card>
    </PageShell>
  );
}
