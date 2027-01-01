import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/sesi';
import { listUsers } from '@saumamizan/backend/users';
import { Notice, PageShell } from '@/components/ui/PageShell';
import { ManajemenUser } from './ManajemenUser';

// Server component: daftar dibaca langsung dari database, tanpa perjalanan HTTP tambahan.
export default async function ManajemenUserPage() {
  const me = await currentUser();
  if (me?.mustChangePassword) redirect('/ganti-sandi');

  if (me?.role !== 'ADMIN') {
    return (
      <PageShell title="Manajemen User" description="Halaman ini khusus admin keluarga.">
        <Notice tone="error">Akun Anda berperan sebagai anggota, jadi daftar pengguna tidak bisa dibuka.</Notice>
      </PageShell>
    );
  }

  return <ManajemenUser users={listUsers()} currentUserId={me.id} />;
}
