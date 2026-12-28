"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "@/lib/i18n";

const KEY = "wcsl-theme"; // misma clave que Nexo y Ritmo

/** Botón claro/oscuro. Claro por defecto; la elección se guarda en el navegador. */
export function ThemeToggle() {
  const { L } = useLang();
  const [dark, setDark] = useState(false);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", next ? "#130B20" : "#FFFFFF"));
    try {
      localStorage.setItem(KEY, next ? "oscuro" : "claro");
    } catch {
      /* sin almacenamiento: solo esta visita */
    }
  }

  const label = dark ? L("Cambiar a modo claro", "Switch to light mode") : L("Cambiar a modo oscuro", "Switch to dark mode");
  return (
    <button
      onClick={toggle}
      aria-pressed={dark}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
