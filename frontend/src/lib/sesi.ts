import { cookies } from 'next/headers';
import {
  COOKIE_NAME,
  MAX_AGE_SECONDS,
  createSession,
  destroySession,
  userForToken,
} from '@saumamizan/backend/sessions';
import { HttpError } from '@saumamizan/backend/errors';

/**
 * Jembatan antara cookie Next.js dan lapisan sesi di backend. Satu-satunya berkas
 * di frontend yang menyentuh data sesi; sisanya memanggil fungsi di sini.
 */

export async function startSession(userId: string) {
  const token = createSession(userId);
  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE_SECONDS,
    secure: process.env.NODE_ENV === 'production',
  });
}

export async function endSession() {
  const store = await cookies();
  destroySession(store.get(COOKIE_NAME)?.value);
  store.delete(COOKIE_NAME);
}

export async function currentUser() {
  return userForToken((await cookies()).get(COOKIE_NAME)?.value);
}

export async function requireUser(options?: { allowPasswordChangeRequired?: boolean }) {
  const user = await currentUser();
  if (!user) throw new HttpError(401, 'TIDAK_LOGIN', 'Sesi Anda sudah berakhir. Masuk kembali untuk melanjutkan.');
  if (user.mustChangePassword && !options?.allowPasswordChangeRequired) {
    throw new HttpError(403, 'WAJIB_GANTI_SANDI', 'Ganti kata sandi bawaan terlebih dahulu sebelum mengakses aplikasi.');
  }
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== 'ADMIN') {
    throw new HttpError(403, 'BUKAN_ADMIN', 'Hanya admin keluarga yang boleh membuka halaman ini.');
  }
  return user;
}
