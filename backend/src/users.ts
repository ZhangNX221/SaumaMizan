import { getDb, hashPassword } from './db';
import { badRequest, HttpError } from './errors';

export type UserRow = {
  id: string; username: string; name: string; email: string; phone: string;
  role: UserRole; is_active: number; must_change_password: number;
  created_at: string; last_seen_at: string | null; notifications: string;
};

export function toUser(row: UserRow): AppUser {
  return {
    id: row.id,
    username: row.username,
    name: row.name,
    email: row.email,
    phone: row.phone,
    role: row.role,
    isActive: row.is_active === 1,
    mustChangePassword: row.must_change_password === 1,
    createdAt: row.created_at,
    lastSeenAt: row.last_seen_at,
  };
}
import { logActivity } from './activity';
import type { AppUser, UserRole } from './types';

const USERNAME = /^[a-z0-9][a-z0-9._-]{2,23}$/;
const MIN_PASSWORD = 8;

export function checkPassword(value: unknown): string {
  if (typeof value !== 'string' || value.length < MIN_PASSWORD) {
    badRequest(`Kata sandi minimal ${MIN_PASSWORD} karakter.`, 'SANDI_TERLALU_PENDEK');
  }
  if (value.length > 200) badRequest('Kata sandi terlalu panjang.', 'SANDI_TERLALU_PANJANG');
  return value;
}

const field = (value: unknown, label: string, max = 120): string => {
  if (typeof value !== 'string') badRequest(`${label} harus berupa teks.`);
  const trimmed = value.trim();
  if (trimmed.length > max) badRequest(`${label} maksimal ${max} karakter.`);
  return trimmed;
};

export function listUsers(): AppUser[] {
  const rows = getDb().prepare('SELECT * FROM users ORDER BY role, username').all();
  return (rows as never[]).map(toUser);
}

function adminCount(): number {
  const row = getDb()
    .prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'ADMIN' AND is_active = 1")
    .get() as { n: number };
  return row.n;
}

export function createUser(input: Record<string, unknown>, actor: { id: string; name: string }): AppUser {
  const username = field(input.username, 'Nama pengguna', 24).toLowerCase();
  if (!USERNAME.test(username)) {
    badRequest('Nama pengguna 3 sampai 24 karakter, hanya huruf kecil, angka, titik, garis bawah, atau strip.', 'USERNAME_TIDAK_VALID');
  }
  const role: UserRole = input.role === 'ADMIN' ? 'ADMIN' : 'ANGGOTA';
  const password = checkPassword(input.password);

  const user = {
    id: `usr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    username,
    name: field(input.name, 'Nama lengkap') || username,
    email: field(input.email ?? '', 'Email'),
    phone: field(input.phone ?? '', 'Nomor telepon', 32),
    role,
  };

  try {
    getDb()
      .prepare(
        `INSERT INTO users (id, username, name, email, phone, role, password_hash, notifications, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        user.id, user.username, user.name, user.email, user.phone, user.role,
        hashPassword(password),
        JSON.stringify({ zakatHaul: true, deficitWarning: true, dailyHadith: true, hajjReminder: true }),
        new Date().toISOString()
      );
  } catch (error) {
    if (String(error).includes('UNIQUE')) {
      throw new HttpError(409, 'USERNAME_DIPAKAI', `Nama pengguna "${username}" sudah dipakai.`);
    }
    throw error;
  }

  logActivity(actor, 'Menambah pengguna', `${user.name} (${username}) sebagai ${user.role}`);
  return toUser(getDb().prepare('SELECT * FROM users WHERE id = ?').get(user.id) as never);
}

export function updateUser(
  id: string,
  input: Record<string, unknown>,
  actor: { id: string; name: string; role: UserRole }
): AppUser {
  const db = getDb();
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as
    | { id: string; username: string; name: string; role: UserRole; is_active: number }
    | undefined;
  if (!row) throw new HttpError(404, 'USER_TIDAK_ADA', 'Pengguna tidak ditemukan.');

  const changes: string[] = [];
  const nextRole: UserRole = input.role === undefined ? row.role : input.role === 'ADMIN' ? 'ADMIN' : 'ANGGOTA';
  const nextActive = input.isActive === undefined ? row.is_active === 1 : input.isActive === true;

  // Tanpa penjaga ini, admin terakhir bisa menurunkan dirinya sendiri dan mengunci semua orang.
  const losesAdmin = row.role === 'ADMIN' && row.is_active === 1 && (nextRole !== 'ADMIN' || !nextActive);
  if (losesAdmin && adminCount() <= 1) {
    throw new HttpError(409, 'ADMIN_TERAKHIR', 'Ini satu-satunya admin aktif. Angkat admin lain dulu sebelum mengubah akun ini.');
  }

  if (nextRole !== row.role) changes.push(`peran menjadi ${nextRole}`);
  if (nextActive !== (row.is_active === 1)) changes.push(nextActive ? 'diaktifkan' : 'dinonaktifkan');

  db.prepare('UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email), phone = COALESCE(?, phone), role = ?, is_active = ? WHERE id = ?')
    .run(
      input.name === undefined ? null : field(input.name, 'Nama lengkap'),
      input.email === undefined ? null : field(input.email, 'Email'),
      input.phone === undefined ? null : field(input.phone, 'Nomor telepon', 32),
      nextRole,
      nextActive ? 1 : 0,
      id
    );

  if (input.password !== undefined) {
    db.prepare('UPDATE users SET password_hash = ?, must_change_password = 0 WHERE id = ?').run(
      hashPassword(checkPassword(input.password)),
      id
    );
    // Sesi lama dibuang supaya reset sandi benar-benar memutus akses yang sedang berjalan.
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(id);
    changes.push('kata sandi direset');
  }
  if (!nextActive) db.prepare('DELETE FROM sessions WHERE user_id = ?').run(id);

  if (changes.length) logActivity(actor, 'Mengubah pengguna', `${row.username}: ${changes.join(', ')}`);
  return toUser(db.prepare('SELECT * FROM users WHERE id = ?').get(id) as never);
}

export function deleteUser(id: string, actor: { id: string; name: string }) {
  const db = getDb();
  const row = db.prepare('SELECT username, role, is_active FROM users WHERE id = ?').get(id) as
    | { username: string; role: UserRole; is_active: number }
    | undefined;
  if (!row) throw new HttpError(404, 'USER_TIDAK_ADA', 'Pengguna tidak ditemukan.');
  if (id === actor.id) throw new HttpError(409, 'HAPUS_DIRI_SENDIRI', 'Anda tidak bisa menghapus akun Anda sendiri.');
  if (row.role === 'ADMIN' && row.is_active === 1 && adminCount() <= 1) {
    throw new HttpError(409, 'ADMIN_TERAKHIR', 'Ini satu-satunya admin aktif dan tidak bisa dihapus.');
  }

  db.prepare('DELETE FROM users WHERE id = ?').run(id);
  logActivity(actor, 'Menghapus pengguna', row.username);
}

export function updateOwnProfile(userId: string, input: Record<string, unknown>) {
  const db = getDb();
  if (input.notifications !== undefined) {
    const value = input.notifications as Record<string, unknown>;
    db.prepare('UPDATE users SET notifications = ? WHERE id = ?').run(
      JSON.stringify({
        zakatHaul: value?.zakatHaul === true,
        deficitWarning: value?.deficitWarning === true,
        dailyHadith: value?.dailyHadith === true,
        hajjReminder: value?.hajjReminder === true,
      }),
      userId
    );
  }
  db.prepare('UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email), phone = COALESCE(?, phone) WHERE id = ?')
    .run(
      input.name === undefined ? null : field(input.name, 'Nama lengkap'),
      input.email === undefined ? null : field(input.email, 'Email'),
      input.phone === undefined ? null : field(input.phone, 'Nomor telepon', 32),
      userId
    );
}
