import { requireAdmin } from '@/lib/server/auth';
import { handle } from '@/lib/server/errors';
import { createUser, listUsers } from '@/lib/server/users';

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
