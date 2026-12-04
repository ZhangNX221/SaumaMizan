import { currentUser, requireUser } from '@/lib/server/auth';
import { handle } from '@/lib/server/errors';
import { toUser, updateOwnProfile } from '@/lib/server/users';
import { getDb } from '@/lib/server/db';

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
