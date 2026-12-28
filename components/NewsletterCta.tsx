"use client";

import { Share2, Megaphone } from "lucide-react";
import publicSite from "@/data/public-site.json";
import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";

/** Comparte siempre la página pública, nunca el enlace personal. */
export function NewsletterCta() {
  const { L } = useLang();
  const url = new URL("/unete/?origen=amigos", publicSite.origin).href;
  return (
    <a className="flex min-h-12 items-center justify-center gap-2 rounded-2xl px-2 py-2 text-center text-sm font-bold text-cyan-300 hover:bg-neon-cyan/5" title="WhatsApp" target="_blank" rel="noopener noreferrer"
      href={"https://wa.me/?text="+encodeURIComponent(L("¿Qué festival hacemos juntos? Este es el Passport 2027 de WCS Levante. ", "Which festival should we go to together? Here's WCS Levante’s Passport 2027. ")+url)}>
      <Share2 size={17} className="shrink-0" aria-hidden />{L("Enviar Passport a otro westie","Send Passport to a fellow westie")}
    </a>
  );
}

/** Aviso para organizadores al pie de las fichas. */
export function OrganizerNote() {
  const { L } = useLang();
  if (!site.contactEmail) return null;
  return (
    <p className="flex items-start gap-2 text-xs text-slate-500">
      <Megaphone className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>
        {L("¿Organizas un festival que no aparece o ves un dato desactualizado? ", "Organising a festival that isn't listed, or spotted outdated info? ")}
        <a className="underline hover:text-slate-300" href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("WCS Passport")}`}>
          {L("Escríbenos", "Email us")}
        </a>
        .
      </span>
    </p>
  );
}
