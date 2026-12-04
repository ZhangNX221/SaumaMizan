import { getDb, hashPassword, verifyPassword } from '@saumamizan/backend/db';
import { currentUser, endSession, startSession } from '@/lib/sesi';
import { toUser } from '@saumamizan/backend/users';
import { handle, HttpError } from '@saumamizan/backend/errors';
import { logActivity } from '@saumamizan/backend/activity';
import { clearRateLimit, rateLimit } from '@saumamizan/backend/rateLimit';
import { randomBytes } from 'node:crypto';

// Hash tiruan dengan biaya kerja sama seperti hash asli, dipakai saat username tidak ada
// agar waktu balasan tidak membocorkan nama pengguna mana yang terdaftar.
const DUMMY_HASH = hashPassword(randomBytes(32).toString('hex'));

export async function POST(request: Request) {
  return handle(async () => {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const username = typeof body.username === 'string' ? body.username.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    rateLimit(`masuk:${username}`, 8, 5 * 60_000);

    const row = getDb().prepare('SELECT * FROM users WHERE username = ?').get(username) as
      | { id: string; password_hash: string; is_active: number; name: string }
      | undefined;

    // Pesan dan lama proses dibuat sama untuk username salah, sandi salah, dan akun nonaktif,
    // supaya halaman masuk tidak bisa dipakai menebak daftar pengguna.
    const ok = row ? verifyPassword(password, row.password_hash) && row.is_active === 1 : false;
    if (!ok) {
      if (!row) verifyPassword(password, DUMMY_HASH);
      throw new HttpError(401, 'MASUK_GAGAL', 'Nama pengguna atau kata sandi salah.');
    }

    clearRateLimit(`masuk:${username}`);
    await startSession(row!.id);
    logActivity({ id: row!.id, name: row!.name }, 'Masuk ke aplikasi');

    const user = toUser(getDb().prepare('SELECT * FROM users WHERE id = ?').get(row!.id) as never);
    return Response.json({ user });
  });
}

export async function DELETE() {
  return handle(async () => {
    const user = await currentUser();
    if (user) logActivity(user, 'Keluar dari aplikasi');
    await endSession();
    return Response.json({ ok: true });
  });
}
