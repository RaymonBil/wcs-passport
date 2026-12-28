"use client";

import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import type { Lang } from "./format";
import type { OriginId } from "./geo";

export type ViewMode = "grid" | "list" | "map";

export interface BudgetEntry {
  pass?: number;
  travel?: number;
  hotelPerNight?: number;
  foodPerDay?: number;
  /** Gastos que añade el usuario (cena de gala, taxi, ropa…), tantos como quiera. */
  extras?: BudgetExtra[];
}

export interface BudgetExtra {
  id: string;
  label: string;
  amount: number;
}

interface PassportState {
  /** Confirmación de newsletter recordada en este navegador. La guía es de acceso directo. */
  activated: boolean;
  activate: () => void;
  installNotice: "show" | "installed" | "dismissed";
  setInstallNotice: (value: PassportState["installNotice"]) => void;
  lang: Lang;
  origin: OriginId;
  view: ViewMode;
  favorites: string[];
  /** slug → fecha ISO en la que se marcó como asistido. */
  attended: Record<string, string>;
  checklist: Record<string, boolean>;
  budgets: Record<string, BudgetEntry>;
  /** Festivales que el usuario envió a su calendario (solo indica que pulsó, no que lo guardara). */
  calendar: string[];
  setLang: (lang: Lang) => void;
  setOrigin: (origin: OriginId) => void;
  setView: (view: ViewMode) => void;
  toggleFavorite: (slug: string) => void;
  toggleAttended: (slug: string, today: string) => void;
  toggleCheck: (id: string) => void;
  resetChecklist: () => void;
  setBudget: (slug: string, entry: BudgetEntry) => void;
  markCalendar: (slug: string) => void;
  unmarkCalendar: (slug: string) => void;
}

/** localStorage puede no existir o lanzar (modo privado, previews): la app debe funcionar igual. */
const safeStorage: StateStorage = {
  getItem: (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  setItem: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
  removeItem: (k) => {
    try {
      localStorage.removeItem(k);
    } catch {}
  },
};

export const usePassport = create<PassportState>()(
  persist(
    (set) => ({
      activated: false,
      installNotice: "show",
      setInstallNotice: (installNotice) => set({ installNotice }),
      activate: () => set({ activated: true }),
      lang: "es",
      origin: "madrid",
      view: "grid",
      favorites: [],
      attended: {},
      checklist: {},
      budgets: {},
      calendar: [],
      setLang: (lang) => set({ lang }),
      setOrigin: (origin) => set({ origin }),
      setView: (view) => set({ view }),
      toggleFavorite: (slug) =>
        set((s) => ({
          favorites: s.favorites.includes(slug) ? s.favorites.filter((x) => x !== slug) : [...s.favorites, slug],
        })),
      toggleAttended: (slug, today) =>
        set((s) => {
          const next = { ...s.attended };
          if (next[slug]) delete next[slug];
          else next[slug] = today;
          return { attended: next };
        }),
      toggleCheck: (id) => set((s) => ({ checklist: { ...s.checklist, [id]: !s.checklist[id] } })),
      resetChecklist: () => set({ checklist: {} }),
      setBudget: (slug, entry) => set((s) => ({ budgets: { ...s.budgets, [slug]: { ...s.budgets[slug], ...entry } } })),
      markCalendar: (slug) => set((s) => (s.calendar.includes(slug) ? s : { calendar: [...s.calendar, slug] })),
      unmarkCalendar: (slug) => set((s) => ({ calendar: s.calendar.filter((x) => x !== slug) })),
    }),
    {
      name: "wcs-passport",
      version: 2,
      // v1 permitía salir desde Alicante, Murcia, Valencia…: ahora solo Madrid o Barcelona.
      migrate: (state) => {
        const s = (state ?? {}) as Partial<PassportState>;
        return { ...s, origin: s.origin === "barcelona" ? "barcelona" : "madrid" } as PassportState;
      },
      storage: createJSONStorage(() => safeStorage),
      // Se rehidrata tras el montaje (ver <Hydrator />) para no romper el HTML estático.
      skipHydration: true,
      partialize: ({ activated, installNotice, lang, origin, view, favorites, attended, checklist, budgets, calendar }) => ({
        activated,
        installNotice,
        lang,
        origin,
        view,
        favorites,
        attended,
        checklist,
        budgets,
        calendar,
      }),
    }
  )
);
