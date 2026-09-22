import { redirect } from 'next/navigation';

export default function ProfilRedirectPage() {
  redirect('/pengaturan?tab=profil');
}
