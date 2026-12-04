'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { loadFamily, watchAndSave } from '@/lib/store/sync';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { LogoMark } from '@/components/ui/Logo';

const PUBLIC_PATHS = ['/', '/masuk'];

/**
 * Data keluarga ada di server, jadi tidak ada yang bisa digambar sebelum
 * dokumennya tiba. Gerbang ini menahan isi halaman sampai data siap, dan
 * mengantar ke halaman masuk kalau sesinya habis.
 */
export function FamilyDataGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useFamilyStore((state) => state.status);
  const message = useFamilyStore((state) => state.message);
  const isPublic = PUBLIC_PATHS.includes(pathname);

  useEffect(() => {
    void loadFamily();
    return watchAndSave();
  }, []);

  useEffect(() => {
    if (status === 'belum-masuk' && !isPublic) router.replace('/masuk');
  }, [status, isPublic, router]);

  if (isPublic) return children;

  if (status === 'memuat' || status === 'belum-masuk') {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <p className="flex items-center gap-3 text-sm text-gray-500">
          <LogoMark className="h-10" />
          Memuat data keluarga...
        </p>
      </div>
    );
  }

  if (status === 'gagal') {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="max-w-sm rounded-xl border border-rose-200 bg-white p-6 text-center">
          <h1 className="text-base font-bold text-gray-900">Data keluarga tidak bisa dimuat</h1>
          <p className="mt-2 text-sm text-gray-600">{message}</p>
          <button
            type="button"
            onClick={() => void loadFamily()}
            className="mt-4 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800"
          >
            Coba lagi
          </button>
        </div>
      </div>
    );
  }

  return children;
}
