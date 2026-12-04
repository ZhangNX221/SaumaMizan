/**
 * Kode sumber memakai impor tanpa ekstensi (gaya bundler), tapi ESM Node menuntut
 * ekstensi. Hook ini mencoba menambahkan .ts hanya ketika resolusi normal gagal,
 * supaya `node --test` bisa memuat modul aplikasi apa adanya.
 */
export async function resolve(specifier, context, next) {
  try {
    return await next(specifier, context);
  } catch (error) {
    if (!specifier.startsWith('.')) throw error;
    for (const candidate of [`${specifier}.ts`, `${specifier}/index.ts`]) {
      try {
        return await next(candidate, context);
      } catch {
        // coba kandidat berikutnya
      }
    }
    throw error;
  }
}
