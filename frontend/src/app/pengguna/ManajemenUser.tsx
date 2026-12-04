'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound, Trash2, UserPlus } from 'lucide-react';
import { Card, Field, Notice, PageShell, inputClass, primaryButtonClass, useFlash } from '@/components/ui/PageShell';
import { Modal } from '@/components/ui/Modal';
import { readError } from '@/lib/store/sync';
import { ROLE_LABEL, type AppUser, type UserRole } from '@/lib/types';
import { formatDateId } from '@/lib/utils/formatters';

export function ManajemenUser({ users, currentUserId }: { users: AppUser[]; currentUserId: string }) {
  const router = useRouter();
  const { message, flash } = useFlash();
  const [error, setError] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [resetting, setResetting] = useState<AppUser | null>(null);
  const [removing, setRemoving] = useState<AppUser | null>(null);
  const [form, setForm] = useState({ username: '', name: '', email: '', password: '', role: 'ANGGOTA' as UserRole });
  const [newPassword, setNewPassword] = useState('');

  const send = async (url: string, method: string, body?: unknown) => {
    setError(null);
    const response = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) {
      setError(await readError(response));
      return false;
    }
    router.refresh();
    return true;
  };

  return (
    <PageShell
      title="Manajemen User"
      description="Siapa saja yang boleh masuk, dan apa yang boleh mereka lakukan. Admin bisa mengubah data keuangan, anggota hanya melihat."
      action={
        <button type="button" onClick={() => setIsAdding(true)} className={`inline-flex items-center gap-1.5 ${primaryButtonClass}`}>
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          Tambah pengguna
        </button>
      }
    >
      {message && <Notice tone="ok">{message}</Notice>}
      {error && <Notice tone="error">{error}</Notice>}

      <Card title={`Daftar Pengguna (${users.length})`}>
        <ul className="divide-y divide-gray-100">
          {users.map((user) => (
            <li key={user.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-gray-900">
                  {user.name}
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] font-semibold text-gray-700">
                    {ROLE_LABEL[user.role]}
                  </span>
                  {!user.isActive && (
                    <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[11px] font-semibold text-rose-800">Nonaktif</span>
                  )}
                  {user.id === currentUserId && (
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-800">Anda</span>
                  )}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  {user.username}
                  {user.email ? ` · ${user.email}` : ''} · terakhir aktif{' '}
                  {user.lastSeenAt ? formatDateId(user.lastSeenAt) : 'belum pernah'}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <select
                  aria-label={`Peran ${user.name}`}
                  value={user.role}
                  onChange={(e) => void send(`/api/pengguna/${user.id}`, 'PATCH', { role: e.target.value })}
                  className="rounded-lg border border-gray-300 px-2.5 py-2 text-[13px] text-gray-900"
                >
                  <option value="ADMIN">Admin</option>
                  <option value="ANGGOTA">Anggota</option>
                </select>
                <button
                  type="button"
                  onClick={() => void send(`/api/pengguna/${user.id}`, 'PATCH', { isActive: !user.isActive })}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-[13px] font-semibold text-gray-700 hover:bg-gray-50"
                >
                  {user.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <button
                  type="button"
                  onClick={() => { setResetting(user); setNewPassword(''); }}
                  aria-label={`Reset kata sandi ${user.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
                >
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                </button>
                {user.id !== currentUserId && (
                  <button
                    type="button"
                    onClick={() => setRemoving(user)}
                    aria-label={`Hapus ${user.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Modal
        isOpen={isAdding}
        onClose={() => setIsAdding(false)}
        title="Tambah Pengguna"
        description="Pengguna baru bisa langsung masuk dengan kata sandi yang Anda buat di sini."
      >
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            if (await send('/api/pengguna', 'POST', form)) {
              setIsAdding(false);
              flash(`Pengguna ${form.username} dibuat.`);
              setForm({ username: '', name: '', email: '', password: '', role: 'ANGGOTA' });
            }
          }}
          className="space-y-4"
        >
          <Field label="Nama pengguna" hint="Huruf kecil, angka, titik, garis bawah, atau strip. Dipakai untuk masuk.">
            <input className={inputClass} required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="fatimah" />
          </Field>
          <Field label="Nama lengkap">
            <input className={inputClass} required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email">
            <input className={inputClass} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Kata sandi awal" hint="Minimal 8 karakter. Sampaikan langsung ke orangnya, lalu minta diganti.">
            <input className={inputClass} type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
          <Field label="Peran">
            <select className={inputClass} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}>
              <option value="ANGGOTA">Anggota, hanya melihat</option>
              <option value="ADMIN">Admin, bisa mengubah</option>
            </select>
          </Field>
          <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
            <button type="button" onClick={() => setIsAdding(false)} className="rounded-lg px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100">Batal</button>
            <button type="submit" className={primaryButtonClass}>Buat pengguna</button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={resetting !== null}
        onClose={() => setResetting(null)}
        title="Reset Kata Sandi"
        description={`Kata sandi ${resetting?.name ?? ''} diganti dan sesinya yang sedang berjalan dikeluarkan.`}
      >
        <form
          onSubmit={async (event) => {
            event.preventDefault();
            if (resetting && (await send(`/api/pengguna/${resetting.id}`, 'PATCH', { password: newPassword }))) {
              flash(`Kata sandi ${resetting.username} direset.`);
              setResetting(null);
            }
          }}
          className="space-y-4"
        >
          <Field label="Kata sandi baru" hint="Minimal 8 karakter.">
            <input className={inputClass} type="password" required minLength={8} autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          </Field>
          <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
            <button type="button" onClick={() => setResetting(null)} className="rounded-lg px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100">Batal</button>
            <button type="submit" className={primaryButtonClass}>Reset kata sandi</button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={removing !== null}
        onClose={() => setRemoving(null)}
        title="Hapus pengguna?"
        description={`Akun ${removing?.name ?? ''} dihapus permanen. Catatan aktivitasnya tetap tersimpan.`}
      >
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setRemoving(null)} className="rounded-lg px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100">Batal</button>
          <button
            type="button"
            onClick={async () => {
              if (removing && (await send(`/api/pengguna/${removing.id}`, 'DELETE'))) {
                flash(`Pengguna ${removing.username} dihapus.`);
                setRemoving(null);
              }
            }}
            className="rounded-lg bg-rose-700 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-rose-800"
          >
            Ya, hapus
          </button>
        </div>
      </Modal>
    </PageShell>
  );
}
