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

const WINDOW_MS = 5 * 60_000;
const MAX_PER_IP = 20;
const MAX_PER_IP_USER = 8;

function clientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  return realIp || 'local';
}

export async function POST(request: Request) {
  return handle(async () => {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const username = typeof body.username === 'string' ? body.username.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const ip = clientIp(request);

    // Batas per IP mencegah penyemprotan sandi ke banyak akun; pasangan IP+username
    // mencegah orang dari IP lain mengunci akun anggota keluarga.
    rateLimit(`masuk:ip:${ip}`, MAX_PER_IP, WINDOW_MS);
    rateLimit(`masuk:ip-user:${ip}:${username}`, MAX_PER_IP_USER, WINDOW_MS);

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

    clearRateLimit(`masuk:ip-user:${ip}:${username}`);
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
