import { requireAdmin } from '@/lib/sesi';
import { handle, HttpError } from '@saumamizan/backend/errors';

const MAX_RESTORE_BYTES = 40_000_000;
import { dumpSql, restoreSql } from '@saumamizan/backend/backup';
import { logActivity } from '@saumamizan/backend/activity';

export async function GET() {
  return handle(async () => {
    const admin = await requireAdmin();
    const sql = dumpSql();
    logActivity(admin, 'Mengunduh cadangan SQL');

    // Tanggal waktu setempat, bukan UTC: di zona WIB berkas malam hari akan tertulis mundur sehari.
    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    return new Response(sql, {
      headers: {
        'Content-Type': 'application/sql; charset=utf-8',
        'Content-Disposition': `attachment; filename="saumamizan-${stamp}.sql"`,
      },
    });
  });
}

export async function POST(request: Request) {
  return handle(async () => {
    const admin = await requireAdmin();

    // Ukuran diperiksa sebelum badan permintaan dibaca, agar berkas raksasa
    // tidak lebih dulu memenuhi memori proses.
    const declaredSize = Number(request.headers.get('content-length') ?? 0);
    if (declaredSize > MAX_RESTORE_BYTES) {
      throw new HttpError(413, 'BERKAS_TERLALU_BESAR', 'Berkas cadangan lebih besar dari 40 MB.');
    }

    const sql = await request.text();
    const { statements } = restoreSql(sql);
    // Pemulihan menulis ulang tabel users, jadi catatan ini memakai identitas admin sebelum pergantian.
    logActivity(admin, 'Memulihkan cadangan SQL', `${statements} pernyataan dijalankan`);
    return Response.json({ ok: true, statements });
  });
}
