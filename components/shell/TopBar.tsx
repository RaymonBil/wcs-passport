"use client";

import Link from "next/link";
import { Stamp, Users } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";
import { useUpdates } from "./Updates";
import { InstallButton } from "./InstallPrompt";
import { ThemeToggle } from "./ThemeToggle";

export function TopBar() {
  const { lang, L } = useLang();
  const { available, apply, status } = useUpdates();
  const setLang = usePassport((s) => s.setLang);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/80 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-1 px-2 min-[365px]:gap-2 min-[365px]:px-4">
        <Link href="/" className="mr-auto flex items-center gap-2" aria-label="WCS Passport — inicio">
          <span className="hidden h-8 w-8 items-center justify-center rounded-lg min-[365px]:flex bg-gradient-to-br from-neon-magenta to-neon-cyan text-snow">
            <Stamp className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-extrabold uppercase tracking-wider">
            Passport <span className="text-neon-gradient">2027</span>
          </span>
        </Link>
        {available
          ? <button type="button" className="h-8 rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground" onClick={apply} disabled={status === "checking" || status === "updating"}>
              {status === "updating" ? L("Actualizando…", "Updating…") : L("Actualizar", "Update")}
            </button>
          : <InstallButton className="h-8 px-2 min-[365px]:px-3" />}
        <Link
          href="/comunidad/"
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
          aria-label={L("Manifiesto y comunidad", "Manifesto and community")}
        >
          <Users className="h-4 w-4" />
        </Link>
        <ThemeToggle />
        <button
          onClick={() => setLang(lang === "es" ? "en" : "es")}
          className="h-8 rounded-full border border-white/15 px-3 text-xs font-bold text-slate-200 hover:border-neon-cyan/60 hover:text-neon-cyan"
          aria-label={L("Cambiar idioma a inglés", "Switch language to Spanish")}
        >
          {lang === "es" ? "EN" : "ES"}
        </button>
      </div>
      {available && status === "failed" && <p role="alert" className="px-3 pb-2 text-center text-sm">
        {L("Revisa la conexión y vuelve a pulsar Actualizar.", "Check your connection and tap Update again.")}
      </p>}
    </header>
  );
}
