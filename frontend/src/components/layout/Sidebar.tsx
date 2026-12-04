'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useFamilyStore } from '@/lib/store/useFamilyStore';
import { isCurrent, visibleSections } from './navigation';

export function Sidebar() {
  const pathname = usePathname();
  const role = useFamilyStore((state) => state.user?.role);

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 border-r border-gray-200 bg-white lg:block">
      <div className="flex h-full flex-col gap-6 overflow-y-auto px-3 py-5">
        {visibleSections(role).map((section) => (
          <nav key={section.heading} aria-label={section.heading} className="space-y-0.5">
            <h2 className="px-3 pb-1 text-xs font-semibold text-gray-400">{section.heading}</h2>
            {section.items.map(({ title, href, icon: Icon }) => {
              const active = isCurrent(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  data-active={active ? 'true' : undefined}
                  className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors ${
                    active
                      ? 'bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-400'
                      : 'bg-transparent font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-200'
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      active
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-gray-400 group-hover:text-gray-600 dark:text-slate-400 dark:group-hover:text-slate-200'
                    }`}
                  />
                  <span>{title}</span>
                </Link>
              );
            })}
          </nav>
        ))}
      </div>
    </aside>
  );
}
