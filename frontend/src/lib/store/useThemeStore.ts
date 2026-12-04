'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'system';

/**
 * Tema sengaja tidak ikut ke server: ini preferensi perangkat, bukan data keluarga.
 * Menyimpannya di localStorage juga membuat skrip anti-kedip di layout bisa membacanya
 * sebelum React jalan. Nama kunci ini dipakai juga di src/app/layout.tsx.
 */
export const THEME_STORAGE_KEY = 'saumamizan_tema';

export const useThemeStore = create<{ theme: ThemeMode; setTheme: (theme: ThemeMode) => void }>()(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
    }),
    { name: THEME_STORAGE_KEY, storage: createJSONStorage(() => localStorage) }
  )
);
