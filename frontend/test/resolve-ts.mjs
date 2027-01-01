import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve as resolvePath } from 'node:path';

const FRONTEND_SRC = resolvePath(dirname(fileURLToPath(import.meta.url)), '..', 'src');
const NEXT_HEADERS_MOCK = new URL('./next-headers-mock.mjs', import.meta.url).href;

/**
 * Kode sumber memakai impor tanpa ekstensi (gaya bundler) dan alias `@/*`,
 * sedangkan route API mengimpor `next/headers`. Hook ini hanya aktif di `node --test`
 * agar modul dan route handler bisa diuji langsung tanpa server Next.js.
 */
export async function resolve(specifier, context, next) {
  if (specifier === 'next/headers') {
    return { url: NEXT_HEADERS_MOCK, shortCircuit: true };
  }

  const mapped = specifier.startsWith('@/')
    ? pathToFileURL(resolvePath(FRONTEND_SRC, specifier.slice(2))).href
    : specifier;

  try {
    return await next(mapped, context);
  } catch (error) {
    if (!specifier.startsWith('.') && !specifier.startsWith('@/')) throw error;
    for (const candidate of [`${mapped}.ts`, `${mapped}/index.ts`]) {
      try {
        return await next(candidate, context);
      } catch {
        // coba kandidat berikutnya
      }
    }
    throw error;
  }
}
