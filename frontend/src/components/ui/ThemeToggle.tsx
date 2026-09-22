'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Laptop, Check } from 'lucide-react';
import { useFamilyStore } from '@/lib/store/useFamilyStore';

interface ThemeToggleProps {
  variant?: 'compact' | 'segmented';
  className?: string;
}

export function ThemeToggle({ variant = 'compact', className = '' }: ThemeToggleProps) {
  const { settings, updateSettings } = useFamilyStore();
  const currentTheme = settings?.theme || 'light';
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleSelect = (mode: 'light' | 'dark' | 'system') => {
    updateSettings({ theme: mode });
    setIsOpen(false);
  };

  if (variant === 'segmented') {
    return (
      <div className={`flex items-center rounded-lg border border-gray-200 bg-gray-100 p-1 dark:border-[#222E42] dark:bg-[#0E1420] ${className}`}>
        <button
          type="button"
          onClick={() => handleSelect('light')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
            currentTheme === 'light'
              ? 'bg-white text-gray-900 shadow-sm dark:bg-[#1C2638] dark:text-white'
              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
          title="Mode Terang"
        >
          <Sun className="h-3.5 w-3.5 text-amber-500" />
          <span>Terang</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('dark')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
            currentTheme === 'dark'
              ? 'bg-white text-gray-900 shadow-sm dark:bg-[#1C2638] dark:text-white'
              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
          title="Mode Gelap"
        >
          <Moon className="h-3.5 w-3.5 text-indigo-400" />
          <span>Gelap</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('system')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
            currentTheme === 'system'
              ? 'bg-white text-gray-900 shadow-sm dark:bg-[#1C2638] dark:text-white'
              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
          title="Ikuti Sistem"
        >
          <Laptop className="h-3.5 w-3.5 text-emerald-500" />
          <span>Sistem</span>
        </button>
      </div>
    );
  }

  // Compact variant with dropdown
  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-[#1C2638] dark:hover:text-gray-200"
        title="Ganti tema (Terang / Gelap / Sistem)"
        aria-label="Ganti tema tampilan"
        aria-expanded={isOpen}
      >
        {currentTheme === 'dark' && <Moon className="h-4 w-4 text-indigo-400" />}
        {currentTheme === 'light' && <Sun className="h-4 w-4 text-amber-500" />}
        {currentTheme === 'system' && <Laptop className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-44 origin-top-right rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg backdrop-blur-md dark:border-[#222E42] dark:bg-[#131B2A] z-50">
          <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-400">
            Pilih Tema
          </div>
          
          <button
            type="button"
            onClick={() => handleSelect('light')}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
              currentTheme === 'light'
                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-[#1C2638]'
            }`}
          >
            <div className="flex items-center gap-2">
              <Sun className="h-3.5 w-3.5 text-amber-500" />
              <span>Mode Terang</span>
            </div>
            {currentTheme === 'light' && <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}
          </button>

          <button
            type="button"
            onClick={() => handleSelect('dark')}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
              currentTheme === 'dark'
                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-[#1C2638]'
            }`}
          >
            <div className="flex items-center gap-2">
              <Moon className="h-3.5 w-3.5 text-indigo-400" />
              <span>Mode Gelap</span>
            </div>
            {currentTheme === 'dark' && <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}
          </button>

          <button
            type="button"
            onClick={() => handleSelect('system')}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
              currentTheme === 'system'
                ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-[#1C2638]'
            }`}
          >
            <div className="flex items-center gap-2">
              <Laptop className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Ikuti Sistem</span>
            </div>
            {currentTheme === 'system' && <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}
          </button>
        </div>
      )}
    </div>
  );
}
