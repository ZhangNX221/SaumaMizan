import { currentUser, requireUser } from '@/lib/sesi';
import { handle } from '@saumamizan/backend/errors';
import { toUser, updateOwnProfile } from '@saumamizan/backend/users';
import { getDb } from '@saumamizan/backend/db';

const withNotifications = (userId: string) => {
  const row = getDb().prepare('SELECT * FROM users WHERE id = ?').get(userId) as never as {
    notifications: string;
  };
  return {
    ...toUser(row as never),
    notifications: JSON.parse(row.notifications || '{}'),
  };
};

export async function GET() {
  return handle(async () => {
    const user = await currentUser();
    if (!user) return Response.json({ user: null });
    return Response.json({ user: withNotifications(user.id) });
  });
}

export async function PATCH(request: Request) {
  return handle(async () => {
    const user = await requireUser();
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    updateOwnProfile(user.id, body);
    return Response.json({ user: withNotifications(user.id) });
  });
}
