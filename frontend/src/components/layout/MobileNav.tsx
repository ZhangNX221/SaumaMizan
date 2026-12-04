'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Coins, HeartPulse, LayoutDashboard, Menu, Users, X } from 'lucide-react';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { LogoMark } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { isCurrent, visibleSections } from './navigation';

const bottomLinks = [
  { label: 'Beranda', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Keuangan', icon: HeartPulse, href: '/kalkulator/health-check' },
  { label: 'Zakat', icon: Coins, href: '/kalkulator/zakat' },
  { label: 'Profil', icon: Users, href: '/pengaturan' },
];

const itemClass = 'flex min-h-[52px] flex-1 flex-col items-center justify-center gap-1 text-[11px]';

export function MobileNav() {
  const pathname = usePathname();
  const familyName = useFamilyStore((state) => state.familyName);
  const role = useFamilyStore((state) => state.user?.role);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const closeMenu = () => sheetRef.current?.close();

  const links = bottomLinks.map(({ label, icon: Icon, href }) => {
    const active = isCurrent(pathname, href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`${itemClass} ${active ? 'font-bold text-emerald-700' : 'font-medium text-gray-500'}`}
      >
        <Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} aria-hidden="true" />
        {label}
      </Link>
    );
  });

  return (
    <>
      <nav
        aria-label="Navigasi utama"
        className="safe-area-bottom fixed bottom-0 left-0 z-40 flex h-16 w-full items-center border-t border-gray-200 bg-white px-1 lg:hidden"
      >
        {links.slice(0, 2)}
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => sheetRef.current?.showModal()}
          className={`${itemClass} font-medium text-gray-500`}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
          Menu
        </button>
        {links.slice(2)}
      </nav>

      <dialog
        ref={sheetRef}
        aria-labelledby="mobile-menu-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
        className="sheet mx-0 mb-0 mt-auto max-h-[85dvh] w-full max-w-none flex-col overflow-hidden overscroll-contain rounded-t-2xl bg-white shadow-2xl backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-black/40 open:flex lg:hidden"
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10" />
            <div>
              <h2 id="mobile-menu-title" className="text-sm font-bold text-gray-900">Semua menu</h2>
              <p className="text-xs text-gray-400">{familyName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeMenu}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-500"
            aria-label="Tutup menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
          {visibleSections(role).map((section) => (
            <nav key={section.heading} aria-label={section.heading}>
              <h3 className="px-2 pb-1 text-xs font-semibold text-gray-400">{section.heading}</h3>
              {section.items.map(({ title, href, icon: Icon, desc }) => {
                const active = isCurrent(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${
                      active ? 'bg-emerald-50 text-emerald-900' : 'text-gray-800'
                    }`}
                  >
                    <Icon className={`h-5 w-5 shrink-0 ${active ? 'text-emerald-700' : 'text-gray-400'}`} aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-medium leading-tight">{title}</span>
                      <span className="mt-0.5 block text-xs text-gray-400">{desc}</span>
                    </span>
                  </Link>
                );
              })}
            </nav>
          ))}
        </div>

        <div className="border-t border-gray-100 px-4 py-3">
          <ThemeToggle variant="segmented" />
        </div>
      </dialog>
    </>
  );
}
