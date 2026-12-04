import { getDb } from './db';
import type { ActivityEntry } from '../types';

export function logActivity(actor: { id: string; name: string }, action: string, detail = '') {
  getDb()
    .prepare('INSERT INTO activity (user_id, user_name, action, detail, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(actor.id, actor.name, action.slice(0, 120), detail.slice(0, 300), new Date().toISOString());
}

export function readActivity(limit: number, before?: number): { entries: ActivityEntry[]; nextCursor: number | null } {
  // Satu baris lebih dari yang diminta, hanya untuk tahu apakah masih ada halaman berikutnya.
  const rows = getDb()
    .prepare(
      `SELECT id, user_name, action, detail, created_at FROM activity
       WHERE (? IS NULL OR id < ?) ORDER BY created_at DESC, id DESC LIMIT ?`
    )
    .all(before ?? null, before ?? null, limit + 1) as Array<{
      id: number; user_name: string; action: string; detail: string; created_at: string;
    }>;

  const page = rows.slice(0, limit);
  return {
    entries: page.map((r) => ({
      id: r.id,
      userName: r.user_name,
      action: r.action,
      detail: r.detail,
      createdAt: r.created_at,
    })),
    nextCursor: rows.length > limit ? page[page.length - 1].id : null,
  };
}
