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

import Script from 'next/script';
import { ThemeProvider } from '@/components/layout/ThemeProvider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
        >
          {`
            (function() {
              try {
                var raw = localStorage.getItem('saumafin_family_storage_v1');
                var theme = 'light';
                if (raw) {
                  var parsed = JSON.parse(raw);
                  if (parsed && parsed.state && parsed.state.settings && parsed.state.settings.theme) {
                    theme = parsed.state.settings.theme;
                  }
                }
                var isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                if (isDark) {
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              } catch (e) {}
            })();
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] antialiased selection:bg-emerald-100 selection:text-emerald-900 dark:selection:bg-emerald-800 dark:selection:text-emerald-100">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
