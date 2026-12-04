import { DATA_TABLES, transaction, getDb } from './db';
import { badRequest } from './errors';

const MARKER = '-- SaumaMizan backup v1';

const quote = (value: unknown): string => {
  if (value === null || value === undefined) return 'NULL';
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return 'NULL';
    return String(value);
  }
  if (typeof value === 'bigint') return String(value);
  return `'${String(value).replace(/'/g, "''")}'`;
};

export function dumpSql(): string {
  const db = getDb();
  const lines = [MARKER, `-- Dibuat: ${new Date().toISOString()}`, 'BEGIN TRANSACTION;'];

  for (const table of DATA_TABLES) {
    lines.push(`DELETE FROM "${table}";`);
    const rows = db.prepare(`SELECT * FROM "${table}"`).all() as Record<string, unknown>[];
    for (const row of rows) {
      const columns = Object.keys(row).map((c) => `"${c}"`).join(', ');
      const values = Object.values(row).map(quote).join(', ');
      lines.push(`INSERT INTO "${table}" (${columns}) VALUES (${values});`);
    }
  }

  lines.push('COMMIT;', '');
  return lines.join('\n');
}

/** Memecah file jadi pernyataan, dengan tetap menghormati tanda kutip dan komentar. */
function* statements(sql: string): Generator<string> {
  let buffer = '';
  let inString = false;

  for (let i = 0; i < sql.length; i++) {
    const char = sql[i];
    if (inString) {
      buffer += char;
      if (char === "'") {
        if (sql[i + 1] === "'") buffer += sql[++i];
        else inString = false;
      }
      continue;
    }
    if (char === "'") {
      inString = true;
      buffer += char;
      continue;
    }
    if (char === '-' && sql[i + 1] === '-') {
      while (i < sql.length && sql[i] !== '\n') i++;
      continue;
    }
    if (char === ';') {
      if (buffer.trim()) yield buffer.trim();
      buffer = '';
      continue;
    }
    buffer += char;
  }
  if (buffer.trim()) yield buffer.trim();
}

// Akhir baris ikut diterima: "DELETE FROM \"family\"" tidak punya apa pun setelah tanda kutip.
const ALLOWED = new RegExp(`^(INSERT INTO|DELETE FROM) "(${DATA_TABLES.join('|')})"(?:[\\s(]|$)`, 'i');

/**
 * Hanya menerima berkas hasil dumpSql. Setiap pernyataan dicocokkan dengan daftar
 * yang diizinkan, jadi ATTACH, PRAGMA, DROP, dan teman-temannya ditolak sebelum dijalankan.
 */
export function restoreSql(sql: string): { statements: number } {
  if (!sql.startsWith(MARKER)) {
    badRequest('Berkas ini bukan cadangan SaumaMizan. Gunakan berkas hasil tombol "Unduh cadangan SQL".', 'BUKAN_CADANGAN');
  }
  if (sql.length > 40_000_000) badRequest('Berkas cadangan terlalu besar.', 'BERKAS_TERLALU_BESAR');

  const queue: string[] = [];
  for (const statement of statements(sql)) {
    if (/^(BEGIN|COMMIT|END)\b/i.test(statement)) continue;
    if (!ALLOWED.test(statement)) {
      badRequest(`Cadangan memuat perintah yang tidak diizinkan: ${statement.slice(0, 60)}`, 'PERINTAH_TERLARANG');
    }
    queue.push(statement);
  }
  if (!queue.length) badRequest('Cadangan tidak memuat data apa pun.', 'CADANGAN_KOSONG');

  transaction((db) => {
    // Baris users diganti seluruhnya, jadi sesi lama harus ikut dibuang agar tidak menunjuk user yang hilang.
    db.prepare('DELETE FROM sessions').run();
    for (const statement of queue) db.prepare(statement).run();
  });

  return { statements: queue.length };
}
