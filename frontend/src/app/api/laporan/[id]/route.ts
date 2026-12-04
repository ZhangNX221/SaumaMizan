import { requireUser } from '@/lib/server/auth';
import { handle, HttpError } from '@/lib/server/errors';
import { deleteReport, readReport } from '@/lib/server/reports';

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  return handle(async () => {
    await requireUser();
    const { id } = await params;
    return Response.json({ report: readReport(id) });
  });
}

export async function DELETE(_request: Request, { params }: Context) {
  return handle(async () => {
    const user = await requireUser();
    if (user.role !== 'ADMIN') {
      throw new HttpError(403, 'HANYA_BACA', 'Hanya admin keluarga yang bisa menghapus laporan.');
    }
    const { id } = await params;
    deleteReport(id, user);
    return Response.json({ ok: true });
  });
}
