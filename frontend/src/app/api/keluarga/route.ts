import { requireUser } from '@/lib/sesi';
import { handle, HttpError } from '@saumamizan/backend/errors';
import { parseFamily, readFamily, writeFamily } from '@saumamizan/backend/family';

export async function GET() {
  return handle(async () => {
    await requireUser();
    return Response.json(readFamily());
  });
}

export async function PUT(request: Request) {
  return handle(async () => {
    const user = await requireUser();
    if (user.role !== 'ADMIN') {
      throw new HttpError(403, 'HANYA_BACA', 'Akun anggota hanya bisa melihat data. Minta admin keluarga untuk mengubahnya.');
    }

    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    if (typeof body.version !== 'number') {
      throw new HttpError(422, 'VERSI_HILANG', 'Permintaan tidak menyertakan versi data.');
    }

    const doc = parseFamily(body.doc);
    const { version } = writeFamily(doc, body.version, user);
    return Response.json({ version });
  });
}
