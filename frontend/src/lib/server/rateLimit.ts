import { HttpError } from './errors';

const windows = new Map<string, { count: number; resetAt: number }>();

/**
 * Pembatas percobaan sederhana di memori proses. Cukup untuk aplikasi satu
 * keluarga yang berjalan di satu proses; kalau nanti dijalankan multi-instance,
 * pindahkan hitungannya ke database.
 */
export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const entry = windows.get(key);

  if (!entry || entry.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    if (windows.size > 5000) {
      for (const [k, v] of windows) if (v.resetAt <= now) windows.delete(k);
    }
    return;
  }

  entry.count++;
  if (entry.count > max) {
    const seconds = Math.ceil((entry.resetAt - now) / 1000);
    throw new HttpError(429, 'TERLALU_SERING', `Terlalu banyak percobaan. Coba lagi dalam ${seconds} detik.`);
  }
}

export function clearRateLimit(key: string) {
  windows.delete(key);
}
