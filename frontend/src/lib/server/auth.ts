import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { getDb } from './db';
import type { AppUser } from '../types';
import { HttpError } from './errors';
import { toUser, type UserRow } from './users';

const COOKIE = 'saumamizan_sesi';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 14;

// Yang disimpan hanya sidik jari token, supaya salinan database tidak berisi sesi yang bisa dipakai.
const fingerprint = (token: string) => createHash('sha256').update(token).digest('hex');

export async function startSession(userId: string) {
  const token = randomBytes(32).toString('base64url');
  const now = Date.now();
  getDb()
    .prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run(fingerprint(token), userId, new Date(now).toISOString(), new Date(now + MAX_AGE_SECONDS * 1000).toISOString());

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE_SECONDS,
    secure: process.env.NODE_ENV === 'production',
  });
}

export async function endSession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) getDb().prepare('DELETE FROM sessions WHERE token_hash = ?').run(fingerprint(token));
  store.delete(COOKIE);
}

/** User dari cookie sesi, atau null kalau tidak ada / kedaluwarsa / akun dinonaktifkan. */
export async function currentUser(): Promise<(AppUser & { notifications: string }) | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;

  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ? AND u.is_active = 1`
    )
    .get(fingerprint(token), new Date().toISOString()) as UserRow | undefined;
  if (!row) return null;

  const today = new Date().toISOString();
  if (row.last_seen_at?.slice(0, 10) !== today.slice(0, 10)) {
    db.prepare('UPDATE users SET last_seen_at = ? WHERE id = ?').run(today, row.id);
  }
  return { ...toUser(row), notifications: row.notifications };
}

export async function requireUser() {
  const user = await currentUser();
  if (!user) throw new HttpError(401, 'TIDAK_LOGIN', 'Sesi Anda sudah berakhir. Masuk kembali untuk melanjutkan.');
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== 'ADMIN') {
    throw new HttpError(403, 'BUKAN_ADMIN', 'Hanya admin keluarga yang boleh membuka halaman ini.');
  }
  return user;
}
