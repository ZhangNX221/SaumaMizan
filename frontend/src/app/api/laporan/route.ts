import { requireUser } from '@/lib/sesi';
import { handle, HttpError } from '@saumamizan/backend/errors';
import { createReport, listReports } from '@saumamizan/backend/reports';
import { calculateHealthScore } from '@/lib/engines/healthEngine';
import { deriveHealthInput } from '@/lib/engines/healthInput';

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
    const report = createReport(user, (doc) => calculateHealthScore(deriveHealthInput(doc)));
    return Response.json({ report }, { status: 201 });
  });
}
