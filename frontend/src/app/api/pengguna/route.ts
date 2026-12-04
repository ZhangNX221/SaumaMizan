import { requireAdmin } from '@/lib/sesi';
import { handle } from '@saumamizan/backend/errors';
import { createUser, listUsers } from '@saumamizan/backend/users';

export async function GET() {
  return handle(async () => {
    await requireAdmin();
    return Response.json({ users: listUsers() });
  });
}

export async function POST(request: Request) {
  return handle(async () => {
    const admin = await requireAdmin();
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    return Response.json({ user: createUser(body, admin) }, { status: 201 });
  });
}
