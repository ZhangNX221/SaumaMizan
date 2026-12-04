'use client';

import type { AccountInfo, AppUser, FamilyDocument } from '../types';
import { canEdit, toDocument, useFamilyStore } from './useFamilyStore';

const SAVE_DELAY_MS = 500;

export async function readError(response: Response): Promise<string> {
  const body = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
  return body?.error?.message ?? 'Permintaan gagal. Coba lagi.';
}

type Me = AppUser & { notifications: AccountInfo['notifications'] };

/** Mengambil user dan dokumen keluarga. Dipanggil sekali saat aplikasi dibuka. */
export async function loadFamily(): Promise<void> {
  useFamilyStore.setState({ status: 'memuat', message: null });
  try {
    const meResponse = await fetch('/api/saya');
    const me = ((await meResponse.json()) as { user: Me | null }).user;
    if (!me) {
      useFamilyStore.setState({ status: 'belum-masuk', user: null });
      return;
    }

    const familyResponse = await fetch('/api/keluarga');
    if (!familyResponse.ok) {
      useFamilyStore.setState({ status: 'gagal', message: await readError(familyResponse) });
      return;
    }
    const { doc, version } = (await familyResponse.json()) as { doc: FamilyDocument; version: number };

    useFamilyStore.setState({
      ...doc,
      version,
      user: me,
      account: {
        name: me.name,
        email: me.email,
        phone: me.phone,
        role: me.role,
        notifications: me.notifications,
      },
      status: 'siap',
      message: null,
    });
  } catch {
    useFamilyStore.setState({ status: 'gagal', message: 'Tidak bisa menghubungi server.' });
  }
}

let timer: ReturnType<typeof setTimeout> | null = null;
let inFlight = false;
let queued = false;

async function save(): Promise<void> {
  if (inFlight) {
    queued = true;
    return;
  }
  inFlight = true;
  useFamilyStore.setState({ saving: true });
  try {
    const state = useFamilyStore.getState();
    const response = await fetch('/api/keluarga', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ doc: toDocument(state), version: state.version }),
    });

    if (response.ok) {
      const { version } = (await response.json()) as { version: number };
      useFamilyStore.setState({ version, message: null });
    } else if (response.status === 409) {
      // Perangkat lain menyimpan lebih dulu. Ambil ulang supaya layar tidak menampilkan angka basi.
      useFamilyStore.setState({ message: await readError(response) });
      await loadFamily();
    } else {
      useFamilyStore.setState({ message: await readError(response) });
    }
  } catch {
    useFamilyStore.setState({ message: 'Perubahan belum tersimpan: server tidak terjangkau.' });
  } finally {
    inFlight = false;
    useFamilyStore.setState({ saving: false });
    if (queued) {
      queued = false;
      void save();
    }
  }
}

/** Menyimpan otomatis setiap dokumen berubah, digabung supaya satu rentetan edit jadi satu permintaan. */
export function watchAndSave(): () => void {
  let previous = JSON.stringify(toDocument(useFamilyStore.getState()));

  return useFamilyStore.subscribe((state) => {
    if (state.status !== 'siap' || !canEdit(state.user)) return;
    const next = JSON.stringify(toDocument(state));
    if (next === previous) return;
    previous = next;

    if (timer) clearTimeout(timer);
    timer = setTimeout(() => void save(), SAVE_DELAY_MS);
  });
}

/** Mengakhiri sesi di server lalu mengosongkan store, agar data tidak tertinggal di memori. */
export async function logout(): Promise<void> {
  await fetch('/api/masuk', { method: 'DELETE' }).catch(() => null);
  useFamilyStore.getState().signOut();
}
