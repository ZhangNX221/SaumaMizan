import { requireUser } from '@/lib/server/auth';
import { handle, HttpError } from '@/lib/server/errors';
import { createReport, listReports } from '@/lib/server/reports';

export async function GET() {
  return handle(async () => {
    await requireUser();
    return Response.json({ reports: listReports() });
  });
}

export async function POST() {
  return handle(async () => {
    const user = await requireUser();
    if (user.role !== 'ADMIN') {
      throw new HttpError(403, 'HANYA_BACA', 'Hanya admin keluarga yang bisa menyimpan laporan baru.');
    }
    return Response.json({ report: createReport(user) }, { status: 201 });
  });
}
