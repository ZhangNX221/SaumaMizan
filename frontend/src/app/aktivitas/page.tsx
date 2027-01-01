import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/sesi';
import { readActivity } from '@saumamizan/backend/activity';
import { Notice, PageShell } from '@/components/ui/PageShell';
import { ACTIVITY_PAGE_SIZE } from '@/lib/types';
import { LogAktivitas } from './LogAktivitas';

export default async function LogAktivitasPage() {
  const me = await currentUser();
  if (me?.mustChangePassword) redirect('/ganti-sandi');

  if (me?.role !== 'ADMIN') {
    return (
      <PageShell title="Log Aktivitas" description="Halaman ini khusus admin keluarga.">
        <Notice tone="error">Akun Anda berperan sebagai anggota, jadi log aktivitas tidak bisa dibuka.</Notice>
      </PageShell>
    );
  }

  const firstPage = readActivity(ACTIVITY_PAGE_SIZE);
  return <LogAktivitas initialEntries={firstPage.entries} initialCursor={firstPage.nextCursor} />;
}
