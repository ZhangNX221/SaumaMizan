import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SaumaFin — Kalkulator Keuangan Keluarga Islam Berbasis Syariah',
  description:
    'Platform perencanaan, analisis, dan kalkulator keuangan keluarga Muslim terlengkap berbasis prinsip syariah anti-riba: Zakat, Dana Pensiun, Arus Kas, Faraid & Health Check.',
  keywords: [
    'kalkulator keuangan islam',
    'kalkulator syariah',
    'zakat mal',
    'dana pensiun syariah',
    'financial health check syariah',
    'kalkulator waris islam',
    'saumafin',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
