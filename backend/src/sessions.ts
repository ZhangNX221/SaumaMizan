import { createHash, randomBytes } from 'node:crypto';
import { getDb } from './db';
import type { AppUser } from './types';
import { toUser, type UserRow } from './users';

/**
 * Sesi sebagai data, bukan sebagai cookie. Modul ini tidak tahu apa pun tentang
 * HTTP maupun Next.js; pembacaan dan penulisan cookie dikerjakan pemanggilnya.
 */

export const COOKIE_NAME = 'saumamizan_sesi';
export const MAX_AGE_SECONDS = 60 * 60 * 24 * 14;
export const PRUNE_INTERVAL_MS = 60 * 60 * 1000;

// Yang disimpan hanya sidik jari token, supaya salinan database tidak berisi sesi yang bisa dipakai.
const fingerprint = (token: string) => createHash('sha256').update(token).digest('hex');

let lastPrunedAt = 0;

/** Menghapus seluruh sesi yang sudah melewati waktu kedaluwarsa dari SQLite. */
export function pruneExpiredSessions(now: Date = new Date()): number {
  const result = getDb().prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now.toISOString());
  lastPrunedAt = now.getTime();
  return Number(result.changes);
}

/** Menjalankan pembersihan sesi berkala paling sering sekali per jam agar tidak membebani tiap permintaan. */
export function maybePruneExpiredSessions(nowMs: number = Date.now()): number {
  if (nowMs - lastPrunedAt < PRUNE_INTERVAL_MS) return 0;
  return pruneExpiredSessions(new Date(nowMs));
}

/** Membuat sesi baru dan mengembalikan tokennya. Token asli hanya ada di sini dan di cookie. */
export function createSession(userId: string): string {
  const now = Date.now();
  maybePruneExpiredSessions(now);
  const token = randomBytes(32).toString('base64url');
  getDb()
    .prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .run(
      fingerprint(token),
      userId,
      new Date(now).toISOString(),
      new Date(now + MAX_AGE_SECONDS * 1000).toISOString()
    );
  return token;
}

export function destroySession(token: string | undefined): void {
  if (!token) return;
  getDb().prepare('DELETE FROM sessions WHERE token_hash = ?').run(fingerprint(token));
}

/** User pemilik token, atau null kalau tidak ada, kedaluwarsa, atau akunnya dinonaktifkan. */
export function userForToken(token: string | undefined): (AppUser & { notifications: string }) | null {
  if (!token) return null;

  const now = Date.now();
  maybePruneExpiredSessions(now);

  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ? AND u.is_active = 1`
    )
    .get(fingerprint(token), new Date(now).toISOString()) as UserRow | undefined;
  if (!row) return null;

  const today = new Date(now).toISOString();
  if (row.last_seen_at?.slice(0, 10) !== today.slice(0, 10)) {
    db.prepare('UPDATE users SET last_seen_at = ? WHERE id = ?').run(today, row.id);
  }
  return { ...toUser(row), notifications: row.notifications };
}
