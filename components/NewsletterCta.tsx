"use client";

import Link from "next/link";
import { Mail, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";

/** Invitación discreta a la newsletter (enlaza a la landing «Únete»). */
export function NewsletterCta() {
  const { L } = useLang();
  return (
    <section className="glass flex flex-col items-start gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:p-6">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-magenta text-snow">
        <Mail className="h-6 w-6" />
      </span>
      <div className="flex-1">
        <p className="font-display text-lg font-bold">{L("🎄 El Passport es nuestro regalo de Navidad", "🎄 The Passport is our Christmas gift")}</p>
        <p className="text-sm text-slate-400">
          {L("Apúntate a la newsletter y te contamos cada función nueva, con contenido útil para tu West. Gratis, sin spam.", "Join the newsletter for every new feature and useful West content. Free, no spam.")}
        </p>
      </div>
      <Button asChild>
        <Link href="/unete/">{L("Quiero las novedades", "Keep me posted")}</Link>
      </Button>
    </section>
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
