import { getDb } from './db';
import { HttpError } from './errors';
import { logActivity } from './activity';
import { readFamily } from './family';
import type { FamilyDocument, HealthCheckResult, ReportSummary } from './types';

export interface SavedReport extends ReportSummary {
  doc: FamilyDocument;
  health: HealthCheckResult;
}

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function listReports(): ReportSummary[] {
  const rows = getDb()
    .prepare('SELECT id, title, period, created_by, created_at FROM reports ORDER BY created_at DESC LIMIT 200')
    .all() as Array<{ id: string; title: string; period: string; created_by: string; created_at: string }>;
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    period: r.period,
    createdBy: r.created_by,
    createdAt: r.created_at,
  }));
}

export function readReport(id: string): SavedReport {
  const row = getDb().prepare('SELECT * FROM reports WHERE id = ?').get(id) as
    | { id: string; title: string; period: string; payload: string; created_by: string; created_at: string }
    | undefined;
  if (!row) throw new HttpError(404, 'LAPORAN_TIDAK_ADA', 'Laporan tidak ditemukan.');
  const payload = JSON.parse(row.payload) as { doc: FamilyDocument; health: HealthCheckResult };
  return {
    id: row.id,
    title: row.title,
    period: row.period,
    createdBy: row.created_by,
    createdAt: row.created_at,
    ...payload,
  };
}

/**
 * Membekukan keadaan keuangan hari ini, supaya laporan lama tetap menunjukkan angka saat itu.
 * Skor kesehatan dihitung oleh pemanggil: mesin hitungnya milik lapisan domain di frontend,
 * jadi backend cukup menyimpan hasilnya.
 */
export function createReport(
  actor: { id: string; name: string },
  hitungSkor: (doc: FamilyDocument) => HealthCheckResult
): ReportSummary {
  const { doc } = readFamily();
  const now = new Date();
  const period = `${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  const report = {
    id: `lap-${now.getTime().toString(36)}`,
    title: `Laporan Keuangan ${doc.familyName}`,
    period,
    createdBy: actor.name,
    createdAt: now.toISOString(),
  };

  getDb()
    .prepare('INSERT INTO reports (id, title, period, payload, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(
      report.id,
      report.title,
      report.period,
      JSON.stringify({ doc, health: hitungSkor(doc) }),
      report.createdBy,
      report.createdAt
    );

  logActivity(actor, 'Menyimpan laporan', period);
  return report;
}

export function deleteReport(id: string, actor: { id: string; name: string }) {
  const row = getDb().prepare('SELECT period FROM reports WHERE id = ?').get(id) as { period: string } | undefined;
  if (!row) throw new HttpError(404, 'LAPORAN_TIDAK_ADA', 'Laporan tidak ditemukan.');
  getDb().prepare('DELETE FROM reports WHERE id = ?').run(id);
  logActivity(actor, 'Menghapus laporan', row.period);
}
