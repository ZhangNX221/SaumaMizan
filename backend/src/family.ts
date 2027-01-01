import type { DatabaseSync } from 'node:sqlite';
import { getDb, transaction } from './db';
import { badRequest, HttpError } from './errors';
import { logActivity } from './activity';
import type { FamilyDocument } from './types';

const RELATIONSHIPS = ['HEAD', 'SPOUSE', 'CHILD', 'DEPENDENT'];
const CASH_CATEGORIES = [
  'GAJI', 'USAHA', 'INVESTASI', 'LAINNYA', 'KEBUTUHAN_POKOK', 'TEMPAT_TINGGAL', 'MAKANAN',
  'TRANSPORT', 'PENDIDIKAN', 'KESEHATAN', 'KEINGINAN', 'TABUNGAN_INVESTASI', 'ZAKAT_INFAQ',
  'CICILAN_SYARIAH', 'LAINNYA_PENGELUARAN',
];
const ASSET_CATEGORIES = [
  'KAS', 'TABUNGAN', 'DEPOSITO_SYARIAH', 'EMAS', 'REKSADANA_SYARIAH', 'SAHAM_SYARIAH',
  'SUKUK', 'PROPERTI', 'KENDARAAN', 'USAHA', 'PIUTANG',
];
const LIABILITY_TYPES = ['MURABAHAH', 'MMQ', 'IJARAH', 'QARDH_HASAN', 'LAINNYA'];
const GOAL_TYPES = ['HOUSE', 'HAJJ', 'UMRAH', 'EDUCATION', 'RETIREMENT', 'EMERGENCY_FUND', 'VEHICLE', 'OTHER'];
const PRIORITIES = ['HIGH', 'MEDIUM', 'LOW'];
const ZAKAT_PAYMENT_TYPES = ['MAL', 'PROFESI', 'FITRAH'];
const CALCULATOR_TYPES = [
  'HEALTH_CHECK', 'ZAKAT', 'RETIREMENT', 'EMERGENCY', 'INVESTMENT',
  'MURABAHAH', 'FARAID', 'EDUCATION', 'INFLATION', 'HAJJ_UMRAH',
];

const MAX_MONEY = 1e15;

type Raw = Record<string, unknown>;

const asObject = (value: unknown, field: string): Raw => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) badRequest(`${field} harus berupa objek.`);
  return value as Raw;
};

const text = (value: unknown, field: string, max = 160): string => {
  if (typeof value !== 'string') badRequest(`${field} harus berupa teks.`);
  const trimmed = value.trim();
  if (trimmed.length > max) badRequest(`${field} maksimal ${max} karakter.`);
  return trimmed;
};

const optionalText = (value: unknown, field: string, max = 160): string | null =>
  value === undefined || value === null || value === '' ? null : text(value, field, max);

const money = (value: unknown, field: string): number => {
  if (typeof value !== 'number' || !Number.isFinite(value)) badRequest(`${field} harus berupa angka.`);
  if (value < 0) badRequest(`${field} tidak boleh negatif.`);
  if (value > MAX_MONEY) badRequest(`${field} terlalu besar.`);
  return value;
};

const pick = (value: unknown, allowed: string[], field: string): string => {
  if (typeof value !== 'string' || !allowed.includes(value)) badRequest(`${field} tidak dikenal.`);
  return value;
};

const flag = (value: unknown): number => (value === true ? 1 : 0);

const listOf = <T>(value: unknown, field: string, max: number, map: (item: Raw, index: number) => T): T[] => {
  if (!Array.isArray(value)) badRequest(`${field} harus berupa daftar.`);
  if (value.length > max) badRequest(`${field} maksimal ${max} item.`);
  const seen = new Set<string>();
  return value.map((item, index) => {
    const row = asObject(item, `${field}[${index}]`);
    const id = text(row.id, `${field}[${index}].id`, 64);
    if (!id) badRequest(`${field}[${index}].id tidak boleh kosong.`);
    if (seen.has(id)) badRequest(`${field} memuat id ganda: ${id}.`);
    seen.add(id);
    return map(row, index);
  });
};

/** Satu-satunya pintu masuk data dari browser, jadi semuanya diperiksa di sini. */
export function parseFamily(input: unknown): FamilyDocument {
  const doc = asObject(input, 'Data keluarga');
  const settings = asObject(doc.settings, 'settings');

  const goldPrice = money(settings.goldPricePerGram, 'Harga emas');
  if (goldPrice <= 0) badRequest('Harga emas harus lebih besar dari nol.');
  const inflation = settings.inflationAssumption;
  if (typeof inflation !== 'number' || !Number.isFinite(inflation) || inflation < 0 || inflation > 1) {
    badRequest('Asumsi inflasi harus antara 0 dan 1.');
  }

  const cashFlow = (kind: 'INCOME' | 'EXPENSE') => (row: Raw) => ({
    id: text(row.id, 'id', 64),
    title: text(row.title, 'Nama pos'),
    type: kind,
    category: pick(row.category, CASH_CATEGORIES, 'Kategori') as never,
    amount: money(row.amount, 'Jumlah'),
    isRecurring: row.isRecurring === true,
  });

  return {
    familyName: text(doc.familyName, 'Nama keluarga'),
    city: text(doc.city, 'Kota'),
    province: text(doc.province, 'Provinsi'),
    hasCompletedOnboarding: doc.hasCompletedOnboarding === true,
    settings: {
      goldPricePerGram: goldPrice,
      inflationAssumption: inflation,
      currency: pick(settings.currency, ['IDR'], 'Mata uang'),
    },
    members: listOf(doc.members, 'members', 50, (row) => ({
      id: text(row.id, 'id', 64),
      name: text(row.name, 'Nama anggota'),
      relationship: pick(row.relationship, RELATIONSHIPS, 'Hubungan keluarga') as never,
      birthDate: optionalText(row.birthDate, 'Tanggal lahir', 32) ?? undefined,
      occupation: optionalText(row.occupation, 'Pekerjaan') ?? undefined,
      monthlyIncome: money(row.monthlyIncome, 'Penghasilan'),
    })),
    incomes: listOf(doc.incomes, 'incomes', 200, cashFlow('INCOME')),
    expenses: listOf(doc.expenses, 'expenses', 200, cashFlow('EXPENSE')),
    assets: listOf(doc.assets, 'assets', 200, (row) => ({
      id: text(row.id, 'id', 64),
      name: text(row.name, 'Nama aset'),
      category: pick(row.category, ASSET_CATEGORIES, 'Kategori aset') as never,
      value: money(row.value, 'Nilai aset'),
      isZakatable: row.isZakatable === true,
      notes: optionalText(row.notes, 'Catatan', 400) ?? undefined,
    })),
    liabilities: listOf(doc.liabilities, 'liabilities', 100, (row) => ({
      id: text(row.id, 'id', 64),
      name: text(row.name, 'Nama pembiayaan'),
      type: pick(row.type, LIABILITY_TYPES, 'Akad pembiayaan') as never,
      creditor: optionalText(row.creditor, 'Pemberi pembiayaan') ?? '',
      remainingAmount: money(row.remainingAmount, 'Sisa pokok'),
      monthlyInstallment: money(row.monthlyInstallment, 'Cicilan bulanan'),
      remainingMonths: Math.min(1200, Math.round(money(row.remainingMonths, 'Sisa tenor'))),
    })),
    goals: listOf(doc.goals, 'goals', 100, (row) => ({
      id: text(row.id, 'id', 64),
      name: text(row.name, 'Nama target'),
      type: pick(row.type, GOAL_TYPES, 'Jenis target') as never,
      targetAmount: money(row.targetAmount, 'Nilai target'),
      currentAmount: money(row.currentAmount, 'Dana terkumpul'),
      targetDate: optionalText(row.targetDate, 'Tanggal target', 32) ?? '',
      priority: pick(row.priority, PRIORITIES, 'Prioritas') as never,
      monthlyAllocation: money(row.monthlyAllocation, 'Alokasi bulanan'),
    })),
    zakatPayments: doc.zakatPayments === undefined
      ? []
      : listOf(doc.zakatPayments, 'zakatPayments', 200, (row) => ({
          id: text(row.id, 'id', 64),
          type: pick(row.type, ZAKAT_PAYMENT_TYPES, 'Jenis zakat') as never,
          amount: money(row.amount, 'Nominal zakat'),
          paidAt: text(row.paidAt, 'Tanggal bayar zakat', 32),
          recipient: optionalText(row.recipient, 'Lembaga atau penerima') ?? undefined,
          notes: optionalText(row.notes, 'Catatan zakat', 400) ?? undefined,
        })),
    history: listOf(doc.history, 'history', 500, (row) => {
      const inputData = JSON.stringify(row.inputData ?? {});
      const resultData = JSON.stringify(row.resultData ?? {});
      if (inputData.length + resultData.length > 60_000) badRequest('Satu rekaman kalkulasi terlalu besar.');
      return {
        id: text(row.id, 'id', 64),
        calculatorType: pick(row.calculatorType, CALCULATOR_TYPES, 'Jenis kalkulator') as never,
        title: text(row.title, 'Judul kalkulasi'),
        summary: text(row.summary, 'Ringkasan', 400),
        inputData: JSON.parse(inputData),
        resultData: JSON.parse(resultData),
        createdAt: text(row.createdAt, 'Waktu kalkulasi', 40),
      };
    }),
  };
}

export function readFamily(db: DatabaseSync = getDb()): { doc: FamilyDocument; version: number } {
  const family = db.prepare('SELECT * FROM family WHERE id = 1').get() as Raw;
  const rows = <T>(sql: string) => db.prepare(sql).all() as T[];
  const settings = Object.fromEntries(
    (rows<{ key: string; value: string }>('SELECT key, value FROM settings')).map((s) => [s.key, s.value])
  );
  const cash = rows<Raw>('SELECT * FROM cash_flow ORDER BY pos');
  const toCash = (kind: string) =>
    cash.filter((c) => c.kind === kind).map((c) => ({
      id: c.id as string,
      title: c.title as string,
      type: c.kind as 'INCOME' | 'EXPENSE',
      category: c.category as never,
      amount: c.amount as number,
      isRecurring: c.is_recurring === 1,
    }));

  return {
    version: family.version as number,
    doc: {
      familyName: family.name as string,
      city: family.city as string,
      province: family.province as string,
      hasCompletedOnboarding: family.has_completed_onboarding === 1,
      settings: {
        goldPricePerGram: Number(settings.goldPricePerGram ?? 1_450_000),
        inflationAssumption: Number(settings.inflationAssumption ?? 0.045),
        currency: settings.currency ?? 'IDR',
      },
      members: rows<Raw>('SELECT * FROM members ORDER BY pos').map((m) => ({
        id: m.id as string,
        name: m.name as string,
        relationship: m.relationship as never,
        birthDate: (m.birth_date as string) ?? undefined,
        occupation: (m.occupation as string) ?? undefined,
        monthlyIncome: m.monthly_income as number,
      })),
      incomes: toCash('INCOME'),
      expenses: toCash('EXPENSE'),
      assets: rows<Raw>('SELECT * FROM assets ORDER BY pos').map((a) => ({
        id: a.id as string,
        name: a.name as string,
        category: a.category as never,
        value: a.value as number,
        isZakatable: a.is_zakatable === 1,
        notes: (a.notes as string) ?? undefined,
      })),
      liabilities: rows<Raw>('SELECT * FROM liabilities ORDER BY pos').map((l) => ({
        id: l.id as string,
        name: l.name as string,
        type: l.type as never,
        creditor: l.creditor as string,
        remainingAmount: l.remaining_amount as number,
        monthlyInstallment: l.monthly_installment as number,
        remainingMonths: l.remaining_months as number,
      })),
      goals: rows<Raw>('SELECT * FROM goals ORDER BY pos').map((g) => ({
        id: g.id as string,
        name: g.name as string,
        type: g.type as never,
        targetAmount: g.target_amount as number,
        currentAmount: g.current_amount as number,
        targetDate: g.target_date as string,
        priority: g.priority as never,
        monthlyAllocation: g.monthly_allocation as number,
      })),
      zakatPayments: rows<Raw>('SELECT * FROM zakat_payments ORDER BY pos').map((z) => ({
        id: z.id as string,
        type: z.type as never,
        amount: z.amount as number,
        paidAt: z.paid_at as string,
        recipient: (z.recipient as string) || undefined,
        notes: (z.notes as string) ?? undefined,
      })),
      history: rows<Raw>('SELECT * FROM calculations ORDER BY pos').map((c) => ({
        id: c.id as string,
        calculatorType: c.calculator_type as never,
        title: c.title as string,
        summary: c.summary as string,
        inputData: JSON.parse(c.input_data as string),
        resultData: JSON.parse(c.result_data as string),
        createdAt: c.created_at as string,
      })),
    },
  };
}

type Named = { id: string; name?: string; title?: string };

function describeChanges(before: FamilyDocument, after: FamilyDocument): string[] {
  const changes: string[] = [];
  const compare = (label: string, a: Named[], b: Named[]) => {
    const byId = (list: Named[]) => new Map(list.map((item) => [item.id, item]));
    const [old, next] = [byId(a), byId(b)];
    const nameOf = (item: Named) => item.name ?? item.title ?? item.id;
    for (const [id, item] of next) {
      if (!old.has(id)) changes.push(`Menambah ${label}: ${nameOf(item)}`);
      else if (JSON.stringify(old.get(id)) !== JSON.stringify(item)) changes.push(`Mengubah ${label}: ${nameOf(item)}`);
    }
    for (const [id, item] of old) if (!next.has(id)) changes.push(`Menghapus ${label}: ${nameOf(item)}`);
  };

  if (before.familyName !== after.familyName || before.city !== after.city || before.province !== after.province) {
    changes.push(`Mengubah identitas keluarga menjadi ${after.familyName}, ${after.city}`);
  }
  if (before.settings.goldPricePerGram !== after.settings.goldPricePerGram) {
    changes.push(`Mengubah harga emas acuan menjadi Rp ${after.settings.goldPricePerGram.toLocaleString('id-ID')}/gram`);
  }
  if (before.settings.inflationAssumption !== after.settings.inflationAssumption) {
    changes.push(`Mengubah asumsi inflasi menjadi ${(after.settings.inflationAssumption * 100).toFixed(1)}%`);
  }
  compare('anggota keluarga', before.members, after.members);
  compare('pemasukan', before.incomes, after.incomes);
  compare('pengeluaran', before.expenses, after.expenses);
  compare('aset', before.assets, after.assets);
  compare('liabilitas', before.liabilities, after.liabilities);
  compare('target', before.goals, after.goals);
  compare(
    'pembayaran zakat',
    before.zakatPayments.map((z) => ({ ...z, name: `Zakat ${z.type} (${z.paidAt})` })),
    after.zakatPayments.map((z) => ({ ...z, name: `Zakat ${z.type} (${z.paidAt})` }))
  );
  compare('rekaman kalkulasi', before.history, after.history);
  return changes;
}

/**
 * Mengganti seluruh dokumen keluarga. `expectedVersion` menolak simpanan dari
 * halaman yang sudah basi, supaya perubahan user lain tidak tertimpa diam-diam.
 */
export function writeFamily(
  doc: FamilyDocument,
  expectedVersion: number,
  actor: { id: string; name: string }
): { version: number } {
  const changes = transaction((db) => {
    const current = db.prepare('SELECT version FROM family WHERE id = 1').get() as { version: number };
    if (current.version !== expectedVersion) {
      throw new HttpError(409, 'DATA_SUDAH_BERUBAH', 'Data keluarga baru saja diubah di perangkat lain. Muat ulang halaman sebelum menyimpan.');
    }
    const before = readFamily(db).doc;

    for (const table of ['members', 'cash_flow', 'assets', 'liabilities', 'goals', 'zakat_payments', 'calculations']) {
      db.prepare(`DELETE FROM ${table}`).run();
    }
    db.prepare('UPDATE family SET name = ?, city = ?, province = ?, has_completed_onboarding = ?, version = version + 1 WHERE id = 1')
      .run(doc.familyName, doc.city, doc.province, flag(doc.hasCompletedOnboarding));

    const insertMember = db.prepare('INSERT INTO members (id, pos, name, relationship, birth_date, occupation, monthly_income) VALUES (?, ?, ?, ?, ?, ?, ?)');
    doc.members.forEach((m, i) => insertMember.run(m.id, i, m.name, m.relationship, m.birthDate ?? null, m.occupation ?? null, m.monthlyIncome));

    const insertCash = db.prepare('INSERT INTO cash_flow (id, pos, kind, title, category, amount, is_recurring) VALUES (?, ?, ?, ?, ?, ?, ?)');
    [...doc.incomes, ...doc.expenses].forEach((c, i) => insertCash.run(c.id, i, c.type, c.title, c.category, c.amount, flag(c.isRecurring)));

    const insertAsset = db.prepare('INSERT INTO assets (id, pos, name, category, value, is_zakatable, notes) VALUES (?, ?, ?, ?, ?, ?, ?)');
    doc.assets.forEach((a, i) => insertAsset.run(a.id, i, a.name, a.category, a.value, flag(a.isZakatable), a.notes ?? null));

    const insertLiability = db.prepare('INSERT INTO liabilities (id, pos, name, type, creditor, remaining_amount, monthly_installment, remaining_months) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    doc.liabilities.forEach((l, i) => insertLiability.run(l.id, i, l.name, l.type, l.creditor, l.remainingAmount, l.monthlyInstallment, l.remainingMonths));

    const insertGoal = db.prepare('INSERT INTO goals (id, pos, name, type, target_amount, current_amount, target_date, priority, monthly_allocation) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
    doc.goals.forEach((g, i) => insertGoal.run(g.id, i, g.name, g.type, g.targetAmount, g.currentAmount, g.targetDate, g.priority, g.monthlyAllocation));

    const insertZakat = db.prepare('INSERT INTO zakat_payments (id, pos, type, amount, paid_at, recipient, notes) VALUES (?, ?, ?, ?, ?, ?, ?)');
    doc.zakatPayments.forEach((z, i) => insertZakat.run(z.id, i, z.type, z.amount, z.paidAt, z.recipient ?? '', z.notes ?? null));

    const insertCalculation = db.prepare('INSERT INTO calculations (id, pos, calculator_type, title, summary, input_data, result_data, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    doc.history.forEach((h, i) => insertCalculation.run(h.id, i, h.calculatorType, h.title, h.summary, JSON.stringify(h.inputData), JSON.stringify(h.resultData), h.createdAt));

    const upsertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
    for (const [key, value] of Object.entries(doc.settings)) upsertSetting.run(key, String(value));

    return describeChanges(before, doc);
  });

  // Satu simpanan bisa memuat banyak perubahan; dicatat terpisah agar logya terbaca.
  for (const detail of changes.slice(0, 20)) logActivity(actor, 'Memperbarui data keluarga', detail);
  if (changes.length > 20) logActivity(actor, 'Memperbarui data keluarga', `dan ${changes.length - 20} perubahan lain`);

  return { version: expectedVersion + 1 };
}
