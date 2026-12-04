import { requireAdmin } from '@/lib/sesi';
import { handle } from '@saumamizan/backend/errors';
import { deleteUser, updateUser } from '@saumamizan/backend/users';

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  return handle(async () => {
    const admin = await requireAdmin();
    const { id } = await params;
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    return Response.json({ user: updateUser(id, body, admin) });
  });
}

export async function DELETE(_request: Request, { params }: Context) {
  return handle(async () => {
    const admin = await requireAdmin();
    const { id } = await params;
    deleteUser(id, admin);
    return Response.json({ ok: true });
  });
}
