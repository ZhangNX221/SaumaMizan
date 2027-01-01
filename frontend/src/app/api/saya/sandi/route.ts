import { getDb, hashPassword, verifyPassword } from '@saumamizan/backend/db';
import { requireUser, startSession } from '@/lib/sesi';
import { handle, HttpError } from '@saumamizan/backend/errors';
import { logActivity } from '@saumamizan/backend/activity';
import { checkPassword } from '@saumamizan/backend/users';
import { rateLimit } from '@saumamizan/backend/rateLimit';

export async function POST(request: Request) {
  return handle(async () => {
    const user = await requireUser({ allowPasswordChangeRequired: true });
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    rateLimit(`sandi:${user.id}`, 10, 5 * 60_000);

    const db = getDb();
    const row = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(user.id) as { password_hash: string };
    if (typeof body.currentPassword !== 'string' || !verifyPassword(body.currentPassword, row.password_hash)) {
      throw new HttpError(403, 'SANDI_LAMA_SALAH', 'Kata sandi saat ini salah.');
    }
    const next = checkPassword(body.newPassword);
    if (verifyPassword(next, row.password_hash)) {
      throw new HttpError(422, 'SANDI_SAMA', 'Kata sandi baru harus berbeda dari yang sekarang.');
    }

    db.prepare('UPDATE users SET password_hash = ?, must_change_password = 0 WHERE id = ?').run(hashPassword(next), user.id);
    // Semua sesi lama dicabut, lalu perangkat ini diberi sesi baru.
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(user.id);
    await startSession(user.id);
    logActivity(user, 'Mengganti kata sandi');

    return Response.json({ ok: true });
  });
}
