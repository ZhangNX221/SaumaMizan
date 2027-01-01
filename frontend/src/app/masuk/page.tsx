'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { LogoMark } from '@/components/ui/Logo';
import { loadFamily, readError } from '@/lib/store/sync';

const fieldClass =
  'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-colors placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-600/10';

export default function MasukPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/masuk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) {
        setError(await readError(response));
        return;
      }
      const data = (await response.json().catch(() => ({}))) as { user?: { mustChangePassword?: boolean } };
      await loadFamily();
      router.replace(data.user?.mustChangePassword ? '/ganti-sandi' : '/dashboard');
    } catch {
      setError('Tidak bisa menghubungi server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-dvh flex-col lg:flex-row">
      {/* Panel merek. Tetap hijau tua di mode terang maupun gelap karena ini wajah aplikasi. */}
      <section className="relative overflow-hidden bg-[radial-gradient(130%_125%_at_16%_0%,#0d5a46_0%,#0a4738_46%,#06271e_100%)] px-6 py-9 text-white sm:px-10 lg:flex lg:w-[52%] lg:flex-col lg:justify-between lg:px-14 lg:py-14">
        {/* Jalinan bintang delapan (khatim): geometri Islam yang berulang rapi, tanpa awal dan akhir. */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.07]"
          style={{
            // Tekstur dipudarkan di sisi teks supaya huruf tetap bersih dibaca.
            maskImage: 'linear-gradient(100deg, transparent 8%, #000 58%)',
            WebkitMaskImage: 'linear-gradient(100deg, transparent 8%, #000 58%)',
          }}
        >
          <defs>
            <pattern id="khatim" width="76" height="76" patternUnits="userSpaceOnUse">
              <path
                d="M11 11h54v54H11z M38 0 76 38 38 76 0 38z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#khatim)" />
        </svg>

        {/* Lengkung mihrab, bentuk yang sama dengan bingkai pada logo SaumaMizan. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 560"
          preserveAspectRatio="xMidYMax meet"
          className="pointer-events-none absolute -right-16 bottom-0 hidden h-[82%] w-auto lg:block"
        >
          <path
            d="M0 560V360A424 424 0 0 1 200 0a424 424 0 0 1 200 360v200Z"
            fill="rgba(255,255,255,0.045)"
            stroke="#c5a157"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M60 560V372A350 350 0 0 1 200 92a350 350 0 0 1 140 280v188Z"
            fill="none"
            stroke="#c5a157"
            strokeOpacity="0.14"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="mizan-settle relative flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white shadow-sm">
            <LogoMark className="h-7" />
          </span>
          <div className="leading-tight">
            <p className="text-[15px] font-extrabold tracking-tight">
              Sauma<span className="text-amber-300">Mizan</span>
            </p>
            <p className="text-xs text-emerald-200/80">Finansial Keluarga Islam</p>
          </div>
        </div>

        <div className="relative mt-8 max-w-md lg:mt-0">
          <h1 className="text-[1.6rem] font-bold leading-[1.2] tracking-tight sm:text-3xl lg:text-[2.6rem]">
            Satu neraca untuk seluruh keuangan keluarga.
          </h1>
          <p className="mt-4 hidden text-[15px] leading-relaxed text-emerald-100/80 lg:block">
            Zakat, warisan, dana pendidikan, sampai laporan bulanan tercatat di satu tempat, dan hanya terbuka
            untuk akun keluarga Anda.
          </p>
        </div>

        <p className="relative mt-8 hidden items-center gap-2 text-xs text-emerald-200/70 lg:mt-0 lg:flex">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          Data tersimpan di server Anda sendiri &middot; setiap perubahan tercatat di log aktivitas
        </p>
      </section>

      {/* Panel formulir */}
      <section className="flex flex-1 items-center justify-center bg-[var(--bg-page)] px-5 py-10 sm:px-8 lg:py-14">
        <div className="pop-in w-full max-w-sm">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">Masuk</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-gray-500">
            Gunakan nama pengguna yang dibuatkan admin keluarga.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-[13px] font-medium text-rose-800"
              >
                {error}
              </p>
            )}

            <div>
              <label htmlFor="username" className="mb-2 block text-[13px] font-semibold text-gray-700">
                Nama pengguna
              </label>
              <input
                id="username"
                name="username"
                required
                autoFocus
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-[13px] font-semibold text-gray-700">
                Kata sandi
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${fieldClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-gray-400 transition-colors hover:text-gray-700 focus-visible:text-gray-700 focus-visible:outline-none"
                >
                  {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800 disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {isSubmitting ? 'Memeriksa...' : 'Masuk'}
            </button>
          </form>

          <p className="mt-7 text-center text-xs leading-relaxed text-gray-400">
            Lupa kata sandi? Minta admin keluarga meresetnya dari Pengaturan &rarr; Manajemen User.
          </p>
        </div>
      </section>
    </main>
  );
}
