'use client';

import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, Notice, PageShell, ReadOnlyNotice, primaryButtonClass, useFlash } from '@/components/ui/PageShell';
import { Modal } from '@/components/ui/Modal';
import { canEdit, toDocument, useFamilyStore } from '@/lib/store/useFamilyStore';
import { readError } from '@/lib/store/sync';
import { localDateStamp } from '@/lib/utils/formatters';

const outlineButton =
  'rounded-lg border border-gray-300 px-4 py-2.5 text-[13px] font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50';

function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export default function ManajemenDataPage() {
  const router = useRouter();
  const store = useFamilyStore();
  const editable = canEdit(store.user);
  const isAdmin = store.user?.role === 'ADMIN';
  const { message, flash } = useFlash();
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<'contoh' | 'kosong' | null>(null);
  const [isRestoring, setIsRestoring] = useState(false);
  const jsonInput = useRef<HTMLInputElement>(null);
  const sqlInput = useRef<HTMLInputElement>(null);

  const handleExportJson = () => {
    download(`saumamizan-${localDateStamp()}.json`, JSON.stringify(toDocument(store), null, 2), 'application/json');
  };

  const handleImportJson = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setError(null);
    if (store.importAllData(await file.text().catch(() => ''))) {
      flash('Data dari berkas JSON dimuat dan sedang disimpan ke server.');
    } else {
      setError('Berkas itu bukan cadangan SaumaMizan yang valid. Data Anda tidak berubah.');
    }
  };

  const handleDownloadSql = async () => {
    setError(null);
    const response = await fetch('/api/cadangan');
    if (!response.ok) {
      setError(await readError(response));
      return;
    }
    download(`saumamizan-${localDateStamp()}.sql`, await response.text(), 'application/sql');
    flash('Cadangan SQL terunduh.');
  };

  const handleRestoreSql = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setError(null);
    setIsRestoring(true);
    try {
      const response = await fetch('/api/cadangan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/sql' },
        body: await file.text(),
      });
      if (!response.ok) {
        setError(await readError(response));
        return;
      }
      // Pemulihan menulis ulang tabel users, jadi sesi lama sudah tidak berlaku.
      store.signOut();
      router.replace('/masuk');
    } catch {
      setError('Tidak bisa menghubungi server.');
    } finally {
      setIsRestoring(false);
    }
  };

  return (
    <PageShell
      title="Cadangkan Data"
      description="Unduh salinan, pulihkan dari cadangan, atau kosongkan data keuangan keluarga."
    >
      <ReadOnlyNotice canEdit={editable} />
      {message && <Notice tone="ok">{message}</Notice>}
      {error && <Notice tone="error">{error}</Notice>}

      <Card
        title="Cadangan JSON"
        description="Berisi data keuangan keluarga saja, tanpa daftar pengguna. Cocok untuk dipindahkan atau dibaca manual."
      >
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={handleExportJson} className={outlineButton}>
            Unduh cadangan JSON
          </button>
          {editable && (
            <>
              <button type="button" onClick={() => jsonInput.current?.click()} className={outlineButton}>
                Pulihkan dari JSON
              </button>
              <input ref={jsonInput} type="file" accept=".json,application/json" onChange={handleImportJson} className="hidden" />
            </>
          )}
        </div>
      </Card>

      {isAdmin && (
        <Card
          title="Cadangan SQL"
          description="Salinan lengkap database, termasuk daftar pengguna dan log aktivitas. Simpan di tempat aman."
        >
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => void handleDownloadSql()} className={outlineButton}>
              Unduh cadangan SQL
            </button>
            <button type="button" onClick={() => sqlInput.current?.click()} disabled={isRestoring} className={outlineButton}>
              {isRestoring ? 'Memulihkan...' : 'Pulihkan dari SQL'}
            </button>
            <input ref={sqlInput} type="file" accept=".sql" onChange={handleRestoreSql} className="hidden" />
          </div>
          <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
            Memulihkan cadangan SQL menimpa seluruh isi database, termasuk kata sandi semua pengguna, lalu
            mengeluarkan semua orang. Anda perlu masuk lagi memakai kata sandi dari cadangan itu.
          </p>
        </Card>
      )}

      {editable && (
        <Card
          tone="danger"
          title="Zona Berbahaya"
          description="Dua tindakan di bawah mengganti seluruh data keuangan keluarga dan tidak bisa dibatalkan."
        >
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setConfirming('contoh')}
              className="rounded-lg border border-rose-300 bg-white px-4 py-2.5 text-[13px] font-semibold text-rose-700 transition-colors hover:bg-rose-50"
            >
              Ganti dengan data contoh
            </button>
            <button
              type="button"
              onClick={() => setConfirming('kosong')}
              className="rounded-lg bg-rose-700 px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-rose-800"
            >
              Kosongkan semua data
            </button>
          </div>
        </Card>
      )}

      <Modal
        isOpen={confirming !== null}
        onClose={() => setConfirming(null)}
        title={confirming === 'kosong' ? 'Kosongkan semua data keuangan?' : 'Ganti dengan data contoh?'}
        description={
          confirming === 'kosong'
            ? 'Anggota, arus kas, aset, target, dan riwayat kalkulasi akan dihapus. Akun pengguna dan log aktivitas tetap ada.'
            : 'Data keuangan sekarang akan diganti dengan simulasi Keluarga Ahmad & Fatimah.'
        }
      >
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setConfirming(null)} className="rounded-lg px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100">
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              if (confirming === 'kosong') store.clearAllData();
              else store.resetToSampleData();
              setConfirming(null);
              flash(confirming === 'kosong' ? 'Data keuangan dikosongkan.' : 'Data contoh dimuat.');
            }}
            className={confirming === 'kosong' ? 'rounded-lg bg-rose-700 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-rose-800' : primaryButtonClass}
          >
            {confirming === 'kosong' ? 'Ya, kosongkan' : 'Ya, ganti'}
          </button>
        </div>
      </Modal>
    </PageShell>
  );
}
