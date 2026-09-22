'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Coins,
  HeartPulse,
  Hourglass,
  Scale,
  GraduationCap,
  Building2,
  Wallet,
  ArrowRight,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { formatRupiah } from '@/lib/utils/formatters';

export default function LandingPage() {
  const [quickSavings, setQuickSavings] = useState(120_000_000);
  const [quickDebts, setQuickDebts] = useState(10_000_000);
  const goldPrice = 1_450_000;
  const nisab = 85 * goldPrice;
  const netAssets = Math.max(0, quickSavings - quickDebts);
  const isWajib = netAssets >= nisab;
  const zakatNominal = isWajib ? Math.round(netAssets * 0.025) : 0;

  const features = [
    {
      title: 'Cek Kesehatan Keuangan',
      desc: 'Audit 5 dimensi: dana darurat, rasio cicilan, tabungan, proteksi, dan zakat dengan skor 0–100.',
      icon: HeartPulse,
      href: '/kalkulator/health-check',
    },
    {
      title: 'Kalkulator Zakat Terpadu',
      desc: 'Zakat Mal, Profesi, Fitrah, dan Saham dengan acuan harga emas murni 85 gram terkini.',
      icon: Coins,
      href: '/kalkulator/zakat',
    },
    {
      title: 'Dana Pensiun Syariah',
      desc: 'Proyeksi gaya hidup pensiun bebas riba dengan 3 skenario dan rekomendasi instrumen sukuk.',
      icon: Hourglass,
      href: '/kalkulator/dana-pensiun',
    },
    {
      title: 'Arus Kas & Budgeting Islam',
      desc: 'Kelola pemasukan dan alokasi 50/30/20 yang diadaptasi untuk sedekah, infaq, dan masa depan.',
      icon: Wallet,
      href: '/kalkulator/arus-kas',
    },
    {
      title: 'Kekayaan Bersih (Net Worth)',
      desc: 'Lacak pertumbuhan aset riil dan likuid keluarga terhadap liabilitas syariah.',
      icon: Building2,
      href: '/kalkulator/kekayaan',
    },
    {
      title: 'Simulasi Cicilan Murabahah',
      desc: 'Pembiayaan jual-beli syariah dengan margin transparan tanpa bunga berbunga.',
      icon: Scale,
      href: '/kalkulator/cicilan-syariah',
    },
    {
      title: 'Kalkulator Waris (Faraid)',
      desc: "Distribusi porsi ahli waris Dzawil Furudh dan Ashabah merujuk Al-Qur'an surat An-Nisa.",
      icon: Award,
      href: '/kalkulator/waris-faraid',
    },
    {
      title: 'Dana Pendidikan & Haji',
      desc: 'Perencanaan biaya sekolah multi-anak dengan inflasi pendidikan, serta estimasi porsi haji.',
      icon: GraduationCap,
      href: '/kalkulator/dana-pendidikan',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-gray-900">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
              <Sparkles className="h-4.5 w-4.5 text-amber-300" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900">
              Sauma<span className="text-emerald-700">Fin</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-gray-500 md:flex">
            <a href="#fitur" className="hover:text-gray-900 transition-colors">Fitur</a>
            <a href="#simulasi-zakat" className="hover:text-gray-900 transition-colors">Simulasi Zakat</a>
            <a href="#keunggulan" className="hover:text-gray-900 transition-colors">Keunggulan</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/onboarding"
              className="hidden rounded-lg border border-gray-300 px-3.5 py-2 text-[13px] font-semibold text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-colors sm:inline-flex"
            >
              Mulai Setup
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-emerald-800 transition-colors"
            >
              <span>Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pb-20 pt-16 lg:pb-28 lg:pt-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/60 to-transparent" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-[2.25rem] font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl">
                Kelola Keuangan Keluarga Muslim Lebih Berkah & Terarah
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
                Platform kalkulator keuangan keluarga Islam terlengkap. Rencanakan dana pensiun syariah,
                audit kesehatan finansial, hitung zakat mal secara akurat, hingga simulasi cicilan
                murabahah — semua dalam satu aplikasi.
              </p>
              <p className="text-sm font-medium text-emerald-800">
                100% Bebas Riba • Transparan • Berpedoman Fatwa DSN-MUI
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 hover:bg-emerald-800 transition-colors"
                >
                  Mulai Sekarang — Gratis
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/kalkulator/health-check"
                  className="rounded-lg border border-gray-300 bg-white px-5 py-3.5 text-sm font-semibold text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-colors"
                >
                  Cek Kesehatan Keuangan
                </Link>
              </div>

              {/* Key numbers – flat, no card wrapper */}
              <div className="flex items-center gap-10 border-t border-gray-200 pt-7 mt-4">
                <div>
                  <p className="text-2xl font-bold text-gray-900 font-tabular">15+</p>
                  <p className="text-[13px] text-gray-500">Kalkulator Syariah</p>
                </div>
                <div className="h-8 w-px bg-gray-200" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">100%</p>
                  <p className="text-[13px] text-gray-500">Bebas Bunga Riba</p>
                </div>
                <div className="h-8 w-px bg-gray-200" />
                <div>
                  <p className="text-2xl font-bold text-gray-900">DSN-MUI</p>
                  <p className="text-[13px] text-gray-500">Pedoman Fiqih</p>
                </div>
              </div>
            </div>

            {/* ── Interactive Zakat Widget ── */}
            <div className="lg:col-span-5" id="simulasi-zakat">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center justify-between pb-5 border-b border-gray-100">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                      <Coins className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">Simulasi Cepat Zakat Mal</h3>
                      <p className="text-[11px] text-gray-500 font-tabular">Nisab 85g = {formatRupiah(nisab)}</p>
                    </div>
                  </div>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    Live
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex justify-between text-[13px] font-medium text-gray-700 mb-2">
                      <span>Total Tabungan & Investasi</span>
                      <span className="font-semibold text-gray-900 font-tabular">{formatRupiah(quickSavings)}</span>
                    </div>
                    <input
                      type="range"
                      min="20000000"
                      max="300000000"
                      step="5000000"
                      value={quickSavings}
                      onChange={(e) => setQuickSavings(parseInt(e.target.value, 10))}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[13px] font-medium text-gray-700 mb-2">
                      <span>Hutang Jatuh Tempo</span>
                      <span className="font-semibold text-rose-700 font-tabular">{formatRupiah(quickDebts)}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50000000"
                      step="2500000"
                      value={quickDebts}
                      onChange={(e) => setQuickDebts(parseInt(e.target.value, 10))}
                      className="accent-rose"
                    />
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4 space-y-2.5">
                    <div className="flex justify-between items-center text-[13px] text-gray-600">
                      <span>Harta Bersih Wajib Zakat</span>
                      <span className="font-bold text-gray-900 font-tabular">{formatRupiah(netAssets)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[13px] text-gray-600">
                      <span>Status Kewajiban</span>
                      {isWajib ? (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-800 text-[12px]">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Wajib Zakat 2,5%
                        </span>
                      ) : (
                        <span className="font-medium text-gray-400 text-[12px]">
                          Belum Mencapai Nisab
                        </span>
                      )}
                    </div>

                    <div className="pt-2.5 border-t border-gray-200 flex justify-between items-baseline">
                      <span className="text-[13px] font-semibold text-gray-700">Zakat Dikeluarkan</span>
                      <span className="text-xl font-bold text-emerald-800 font-tabular">
                        {formatRupiah(zakatNominal)}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/kalkulator/zakat"
                    className="flex items-center justify-center gap-2 w-full rounded-lg bg-emerald-700 py-2.5 text-[13px] font-bold text-white hover:bg-emerald-800 transition-colors"
                  >
                    Buka Kalkulator Zakat Lengkap
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Grid ── */}
      <section className="border-y border-gray-200 bg-white py-20" id="fitur">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              15+ Kalkulator & Modul Terstruktur untuk Keluarga Muslim
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-gray-500">
              Setiap kalkulator dibangun dengan formula matematis presisi dan kepatuhan hukum fiqih muamalah kontemporer.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px bg-gray-200 sm:grid-cols-2 lg:grid-cols-4 rounded-xl overflow-hidden border border-gray-200">
            {features.map((item, i) => {
              const Icon = item.icon;
              return (
                <Link
                  key={i}
                  href={item.href}
                  className="group flex flex-col bg-white p-6 transition-colors hover:bg-gray-50"
                >
                  <Icon className="h-5 w-5 text-emerald-700 mb-4" />
                  <h3 className="text-[15px] font-bold text-gray-900 group-hover:text-emerald-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-gray-500 flex-1">
                    {item.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    Mulai Hitung <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Keunggulan ── */}
      <section className="py-20 bg-[var(--bg-page)]" id="keunggulan">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl max-w-lg">
            Mengapa Memilih SaumaFin?
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-base font-bold text-gray-900">Anti-Riba & Halal Investment</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-gray-500">
                Semua perhitungan simulasi investasi dan cicilan mengacu pada akad syariah murni: Murabahah, Mudharabah/Musyarakah, serta instrumen Sukuk dan Saham Syariah (JII).
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-base font-bold text-gray-900">Privasi Keluarga Terjaga</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-gray-500">
                Data finansial keluarga tersimpan secara privat di perangkat Anda via local storage. Tidak ada data yang dijual atau dibagikan ke pihak ketiga.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-base font-bold text-gray-900">Terintegrasi & Actionable</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-gray-500">
                Bukan sekadar kalkulator statis. SaumaFin menghubungkan hasil hitungan dengan skor kesehatan keuangan dan memberikan rekomendasi langkah nyata.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-emerald-900 py-20 text-white">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Mulai Perjalanan Keuangan Keluarga yang Lebih Berkah
          </h2>
          <p className="mt-4 text-[15px] text-emerald-200 leading-relaxed">
            Gunakan SaumaFin secara gratis sekarang. Rencanakan masa depan keluarga, persiapkan dana haji,
            dan penuhi hak sesama dengan zakat yang benar.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-50 transition-colors"
            >
              Buka Dashboard
            </Link>
            <Link
              href="/onboarding"
              className="rounded-lg border border-emerald-600 px-6 py-3 text-sm font-semibold text-emerald-100 hover:bg-emerald-800 transition-colors"
            >
              Panduan Onboarding
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 bg-white py-10 text-center">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-semibold text-gray-800">
            SaumaFin &copy; 2026 — SaumaTech Team
          </p>
          <p className="mt-1.5 text-[13px] text-gray-400">
            Seluruh formula dan perhitungan zakat, waris, dan investasi syariah merujuk pada fatwa DSN-MUI dan konsensus jumhur ulama.
          </p>
        </div>
      </footer>
    </div>
  );
}
