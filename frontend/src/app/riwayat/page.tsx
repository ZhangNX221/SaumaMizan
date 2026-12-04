import { redirect } from 'next/navigation';

// Riwayat kalkulasi sekarang jadi satu halaman dengan laporan.
export default function RiwayatRedirectPage() {
  redirect('/laporan');
}
