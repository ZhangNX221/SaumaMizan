'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Card, Field, Notice, PageShell, ReadOnlyNotice, inputClass, primaryButtonClass, useFlash } from '@/components/ui/PageShell';
import { Modal } from '@/components/ui/Modal';
import { canEdit, useFamilyStore } from '@/lib/store/useFamilyStore';
import { formatRupiah } from '@/lib/utils/formatters';

const RELATIONSHIP_LABEL: Record<string, string> = {
  HEAD: 'Kepala Keluarga',
  SPOUSE: 'Pasangan',
  CHILD: 'Anak',
  DEPENDENT: 'Tanggungan',
};

const ZAKAT_FITRAH_PER_PERSON = 45_000;

export default function ProfilKeluargaPage() {
  const { familyName, city, province, members, settings, user, updateFamilyProfile, addMember, removeMember, getZakatableAssetsTotal } =
    useFamilyStore();
  const editable = canEdit(user);
  const { message, flash } = useFlash();

  const [name, setName] = useState(familyName);
  const [town, setTown] = useState(city);
  const [region, setRegion] = useState(province);

  const [isAdding, setIsAdding] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [memberRelationship, setMemberRelationship] = useState<'HEAD' | 'SPOUSE' | 'CHILD' | 'DEPENDENT'>('CHILD');
  const [memberJob, setMemberJob] = useState('');
  const [memberIncome, setMemberIncome] = useState('');

  const nisab = 85 * settings.goldPricePerGram;
  const zakatableTotal = getZakatableAssetsTotal();

  const handleSaveProfile = (event: React.FormEvent) => {
    event.preventDefault();
    updateFamilyProfile(name, town, region);
    flash('Identitas keluarga tersimpan.');
  };

  const handleAddMember = (event: React.FormEvent) => {
    event.preventDefault();
    if (!memberName.trim()) return;
    addMember({
      name: memberName.trim(),
      relationship: memberRelationship,
      occupation: memberJob.trim() || undefined,
      monthlyIncome: Number(memberIncome) || 0,
    });
    setMemberName('');
    setMemberJob('');
    setMemberIncome('');
    setIsAdding(false);
  };

  return (
    <PageShell
      title="Profil Keluarga"
      description="Identitas keluarga dan susunan anggota. Jumlah anggota memengaruhi hitungan zakat fitrah dan waris."
    >
      <ReadOnlyNotice canEdit={editable} />
      {message && <Notice tone="ok">{message}</Notice>}

      <Card title="Identitas Keluarga" description="Nama dan domisili yang muncul di seluruh laporan.">
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <Field label="Nama keluarga">
            <input className={inputClass} required disabled={!editable} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Kota atau kabupaten">
              <input className={inputClass} required disabled={!editable} value={town} onChange={(e) => setTown(e.target.value)} />
            </Field>
            <Field label="Provinsi">
              <input className={inputClass} required disabled={!editable} value={region} onChange={(e) => setRegion(e.target.value)} />
            </Field>
          </div>
          {editable && (
            <div className="flex justify-end pt-1">
              <button type="submit" className={primaryButtonClass}>Simpan identitas</button>
            </div>
          )}
        </form>
      </Card>

      <Card title={`Anggota Keluarga (${members.length})`} description="Setiap jiwa di sini dihitung sebagai penerima nafkah dan wajib zakat fitrah.">
        {members.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-[13px] text-gray-500">
            Belum ada anggota. Tambahkan minimal kepala keluarga agar kalkulator zakat fitrah dan waris bisa dipakai.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {members.map((member) => (
              <li key={member.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">{member.name}</p>
                  <p className="text-xs text-gray-500">
                    {RELATIONSHIP_LABEL[member.relationship]}
                    {member.occupation ? ` · ${member.occupation}` : ''}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[13px] font-semibold text-gray-900">
                    {member.monthlyIncome > 0 ? `${formatRupiah(member.monthlyIncome)}/bln` : 'Tanpa penghasilan'}
                  </span>
                  {editable && members.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMember(member.id)}
                      aria-label={`Hapus ${member.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {editable && (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2 text-[13px] font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tambah anggota
          </button>
        )}
      </Card>

      <Card title="Status Syariah Rumah Tangga" description="Ringkasan kewajiban berdasarkan susunan keluarga dan harta saat ini.">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-gray-50 p-4">
            <dt className="text-xs text-gray-500">Jiwa wajib zakat fitrah</dt>
            <dd className="mt-1 text-lg font-bold text-gray-900">{members.length} orang</dd>
            <p className="mt-1 text-xs text-gray-500">Sekitar {formatRupiah(members.length * ZAKAT_FITRAH_PER_PERSON)} per tahun</p>
          </div>
          <div className="rounded-lg bg-gray-50 p-4">
            <dt className="text-xs text-gray-500">Status zakat mal</dt>
            <dd className={`mt-1 text-lg font-bold ${zakatableTotal >= nisab ? 'text-amber-700' : 'text-gray-900'}`}>
              {zakatableTotal >= nisab ? 'Wajib zakat' : 'Belum capai nisab'}
            </dd>
            <p className="mt-1 text-xs text-gray-500">Nisab 85g emas: {formatRupiah(nisab)}</p>
          </div>
          <div className="rounded-lg bg-gray-50 p-4">
            <dt className="text-xs text-gray-500">Total aset wajib zakat</dt>
            <dd className="mt-1 text-lg font-bold text-gray-900">{formatRupiah(zakatableTotal)}</dd>
            <p className="mt-1 text-xs text-gray-500">Kas, tabungan, emas, dan investasi</p>
          </div>
        </dl>
      </Card>

      <Modal
        isOpen={isAdding}
        onClose={() => setIsAdding(false)}
        title="Tambah Anggota Keluarga"
        description="Data ini memperbarui hitungan zakat fitrah dan proyeksi biaya hidup."
      >
        <form onSubmit={handleAddMember} className="space-y-4">
          <Field label="Nama lengkap">
            <input className={inputClass} required value={memberName} onChange={(e) => setMemberName(e.target.value)} placeholder="Contoh: Maryam" />
          </Field>
          <Field label="Hubungan keluarga">
            <select
              className={inputClass}
              value={memberRelationship}
              onChange={(e) => setMemberRelationship(e.target.value as typeof memberRelationship)}
            >
              <option value="HEAD">Kepala keluarga</option>
              <option value="SPOUSE">Pasangan</option>
              <option value="CHILD">Anak kandung</option>
              <option value="DEPENDENT">Orang tua atau tanggungan lain</option>
            </select>
          </Field>
          <Field label="Pekerjaan atau aktivitas">
            <input className={inputClass} value={memberJob} onChange={(e) => setMemberJob(e.target.value)} placeholder="Contoh: Pelajar" />
          </Field>
          <Field label="Penghasilan bulanan (Rp)">
            <input className={inputClass} type="number" min="0" value={memberIncome} onChange={(e) => setMemberIncome(e.target.value)} placeholder="0 jika masih tanggungan" />
          </Field>
          <div className="flex justify-end gap-2 border-t border-gray-100 pt-4">
            <button type="button" onClick={() => setIsAdding(false)} className="rounded-lg px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100">
              Batal
            </button>
            <button type="submit" className={primaryButtonClass}>Simpan anggota</button>
          </div>
        </form>
      </Modal>
    </PageShell>
  );
}
