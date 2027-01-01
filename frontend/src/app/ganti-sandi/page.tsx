'use client';

import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, KeyRound, LogOut, ShieldAlert } from 'lucide-react';
import { LogoMark } from '@/components/ui/Logo';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { loadFamily, logout } from '@/lib/store/sync';

const fieldClass =
  'min-h-12 w-full rounded-xl border border-gray-300 px-4 py-3 pr-12 text-base text-gray-900 transition-colors placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-600/10 sm:text-sm';

type InvalidField = 'current' | 'next' | 'confirm' | null;

export default function GantiSandiPage() {
  const router = useRouter();
  const user = useFamilyStore((state) => state.user);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [invalidField, setInvalidField] = useState<InvalidField>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);

  const clearFieldError = (field: Exclude<InvalidField, null>) => {
    if (invalidField === field) {
      setInvalidField(null);
      setError(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setInvalidField(null);

    if (newPassword.length < 8) {
      setError('Kata sandi baru minimal 8 karakter.');
      setInvalidField('next');
      nextRef.current?.focus();
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak sama dengan kata sandi baru.');
      setInvalidField('confirm');
      confirmRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/saya/sandi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: { code?: string; message?: string } } | null;
        const message = body?.error?.message ?? 'Permintaan gagal. Coba lagi.';
        setError(message);
        if (body?.error?.code === 'SANDI_LAMA_SALAH') {
          setInvalidField('current');
          currentRef.current?.focus();
        } else if (body?.error?.code === 'SANDI_SAMA' || body?.error?.code === 'SANDI_TERLALU_PENDEK') {
          setInvalidField('next');
          nextRef.current?.focus();
        }
        return;
      }

      await loadFamily();
      router.replace('/dashboard');
    } catch {
      setError('Tidak bisa menghubungi server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/masuk');
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--bg-page)] px-5 py-10 sm:px-8">
      <div className="pop-in w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gray-200 bg-gray-50">
            <LogoMark className="h-7" />
          </span>
          <div className="leading-tight">
            <p className="text-[15px] font-bold tracking-tight text-gray-900">
              Sauma<span className="text-amber-600 dark:text-amber-400">Mizan</span>
            </p>
            <p className="text-xs text-gray-500">Pengamanan Awal Akun Admin</p>
          </div>
        </div>

        <h1 id="ganti-sandi-heading" className="mt-6 text-xl font-bold tracking-tight text-gray-900">
          Ganti kata sandi bawaan
        </h1>
        <p className="mt-1.5 text-[13px] leading-relaxed text-gray-600">
          Akun <strong className="font-semibold text-gray-900">{user?.username ?? 'admin'}</strong> masih memakai kata
          sandi bawaan. Ganti dulu sebelum membuka data keuangan keluarga.
        </p>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p>
            Catat kata sandi baru Anda di pengelola sandi atau tempat aman. Aplikasi ini berjalan di server sendiri
            tanpa reset lewat email.
          </p>
        </div>

        <form
          method="post"
          onSubmit={handleSubmit}
          aria-labelledby="ganti-sandi-heading"
          className="mt-6 space-y-5"
        >
          {/* Membantu pengelola sandi browser mengaitkan sandi baru dengan nama pengguna ini. */}
          <input
            type="text"
            name="username"
            autoComplete="username"
            value={user?.username ?? 'admin'}
            readOnly
            tabIndex={-1}
            aria-hidden="true"
            className="sr-only"
          />

          {error && (
            <p
              id="ganti-sandi-error"
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-[13px] font-medium text-rose-800"
            >
              {error}
            </p>
          )}

          <div>
            <label htmlFor="current-password" className="mb-1.5 block text-[13px] font-semibold text-gray-700">
              Kata sandi saat ini <span aria-hidden="true" className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <input
                ref={currentRef}
                id="current-password"
                name="current-password"
                type={showCurrent ? 'text' : 'password'}
                required
                autoFocus
                autoComplete="current-password"
                enterKeyHint="next"
                aria-invalid={invalidField === 'current' ? 'true' : undefined}
                aria-describedby={invalidField === 'current' ? 'ganti-sandi-error' : undefined}
                value={currentPassword}
                onChange={(e) => {
                  setCurrentPassword(e.target.value);
                  clearFieldError('current');
                }}
                className={fieldClass}
              />
              <button
                type="button"
                onClick={() => setShowCurrent((shown) => !shown)}
                aria-pressed={showCurrent}
                aria-label={showCurrent ? 'Sembunyikan kata sandi saat ini' : 'Tampilkan kata sandi saat ini'}
                className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-gray-400 transition-colors hover:text-gray-900 focus-visible:text-gray-900"
              >
                {showCurrent ? <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" /> : <Eye className="h-[18px] w-[18px]" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="new-password" className="mb-1.5 block text-[13px] font-semibold text-gray-700">
              Kata sandi baru <span aria-hidden="true" className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <input
                ref={nextRef}
                id="new-password"
                name="new-password"
                type={showNew ? 'text' : 'password'}
                required
                minLength={8}
                autoComplete="new-password"
                enterKeyHint="next"
                aria-invalid={invalidField === 'next' ? 'true' : undefined}
                aria-describedby={invalidField === 'next' ? 'new-password-hint ganti-sandi-error' : 'new-password-hint'}
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  clearFieldError('next');
                }}
                className={fieldClass}
              />
              <button
                type="button"
                onClick={() => setShowNew((shown) => !shown)}
                aria-pressed={showNew}
                aria-label={showNew ? 'Sembunyikan kata sandi baru' : 'Tampilkan kata sandi baru'}
                className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-gray-400 transition-colors hover:text-gray-900 focus-visible:text-gray-900"
              >
                {showNew ? <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" /> : <Eye className="h-[18px] w-[18px]" aria-hidden="true" />}
              </button>
            </div>
            <p id="new-password-hint" className="mt-1.5 text-xs text-gray-500">
              Minimal 8 karakter dan berbeda dari kata sandi bawaan.
            </p>
          </div>

          <div>
            <label htmlFor="confirm-password" className="mb-1.5 block text-[13px] font-semibold text-gray-700">
              Ulangi kata sandi baru <span aria-hidden="true" className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <input
                ref={confirmRef}
                id="confirm-password"
                name="confirm-password"
                type={showConfirm ? 'text' : 'password'}
                required
                minLength={8}
                autoComplete="new-password"
                enterKeyHint="done"
                aria-invalid={invalidField === 'confirm' ? 'true' : undefined}
                aria-describedby={invalidField === 'confirm' ? 'ganti-sandi-error' : undefined}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError('confirm');
                }}
                className={fieldClass}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((shown) => !shown)}
                aria-pressed={showConfirm}
                aria-label={showConfirm ? 'Sembunyikan ulangi kata sandi baru' : 'Tampilkan ulangi kata sandi baru'}
                className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-gray-400 transition-colors hover:text-gray-900 focus-visible:text-gray-900"
              >
                {showConfirm ? <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" /> : <Eye className="h-[18px] w-[18px]" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800 disabled:opacity-60"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? 'Menyimpan...' : 'Simpan kata sandi baru'}
          </button>
        </form>

        <div className="mt-6 border-t border-gray-100 pt-5 text-center">
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Keluar dari akun
          </button>
        </div>
      </div>
    </main>
  );
}
