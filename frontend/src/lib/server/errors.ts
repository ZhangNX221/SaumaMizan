/**
 * Dipisahkan dari auth.ts supaya modul logika (family, users, backup) tidak ikut
 * menarik next/headers, sehingga bisa diuji langsung dengan node --test.
 */
export class HttpError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
  }
}

export function badRequest(message: string, code = 'DATA_TIDAK_VALID'): never {
  throw new HttpError(422, code, message);
}

/** Semua route handler memakai ini, supaya bentuk badan error selalu sama. */
export async function handle(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (error) {
    if (error instanceof HttpError) {
      return Response.json({ error: { code: error.code, message: error.message } }, { status: error.status });
    }
    console.error('[api]', error);
    return Response.json(
      { error: { code: 'GAGAL_SERVER', message: 'Terjadi kesalahan di server. Coba lagi.' } },
      { status: 500 }
    );
  }
}
