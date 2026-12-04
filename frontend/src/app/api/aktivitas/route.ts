import { requireAdmin } from '@/lib/sesi';
import { handle } from '@saumamizan/backend/errors';
import { readActivity } from '@saumamizan/backend/activity';

export async function GET(request: Request) {
  return handle(async () => {
    await requireAdmin();
    const url = new URL(request.url);
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get('limit')) || 50));
    const before = Number(url.searchParams.get('before')) || undefined;
    return Response.json(readActivity(limit, before));
  });
}
