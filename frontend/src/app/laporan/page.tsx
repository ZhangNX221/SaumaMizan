import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/sesi';
import { listReports } from '@saumamizan/backend/reports';
import { Notice, PageShell } from '@/components/ui/PageShell';
import { DaftarLaporan } from './DaftarLaporan';

export default async function LaporanPage() {
  const me = await currentUser();
  if (me?.mustChangePassword) redirect('/ganti-sandi');

  if (!me) {
    return (
      <PageShell title="Laporan" description="Masuk dulu untuk membuka laporan keluarga.">
        <Notice tone="error">Sesi Anda sudah berakhir.</Notice>
      </PageShell>
    );
  }

  return <DaftarLaporan reports={listReports()} />;
}
