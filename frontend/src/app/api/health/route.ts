import { getDb } from '@saumamizan/backend/db';
import { getSchemaVersion } from '@saumamizan/backend/migrations';

export const dynamic = 'force-dynamic';

/** Endpoint health check publik untuk reverse proxy, Docker, atau pemantau proses. */
export async function GET() {
  try {
    const db = getDb();
    db.prepare('SELECT 1 AS ok').get();
    return Response.json(
      {
        status: 'ok',
        database: 'ok',
        schemaVersion: getSchemaVersion(db),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('[health]', error);
    return Response.json(
      { status: 'error', database: 'unavailable' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
