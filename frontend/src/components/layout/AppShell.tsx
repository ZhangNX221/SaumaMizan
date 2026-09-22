'use client';

import React, { Suspense } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Suspense fallback={<aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:block" />}>
          <Sidebar />
        </Suspense>
        <main className="flex-1 overflow-y-auto pb-20 md:pb-12">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}

