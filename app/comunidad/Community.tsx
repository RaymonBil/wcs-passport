"use client";

import QRCode from "react-qr-code";
import { motion } from "framer-motion";
import { Camera, ExternalLink, Globe, HeartPulse, MessageCircle, type LucideIcon } from "lucide-react";
import { Manifesto } from "@/components/Manifesto";
import { NewsletterCta } from "@/components/NewsletterCta";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";

const socials: { title: string; es: string; en: string; cta: [string, string]; url: string; icon: LucideIcon }[] = [
  {
    title: "WCS Levante",
    es: "Consulta la información sobre las clases.",
    en: "Find information about classes.",
    cta: ["Visitar web", "Visit website"],
    url: site.links.web,
    icon: Globe,
  },
  {
    title: "WhatsApp",
    es: "Grupo de la comunidad de WCS Levante.",
    en: "WCS Levante community group.",
    cta: ["Ver grupo", "View group"],
    url: site.links.whatsapp,
    icon: MessageCircle,
  },
  {
    title: "Instagram",
    es: "Publicaciones de WCS Levante.",
    en: "Posts by WCS Levante.",
    cta: ["Ver perfil", "View profile"],
    url: site.links.instagram,
    icon: Camera,
  },
];

export function Community() {
  const { L } = useLang();
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6">
      <section>
        <h1 className="section-kicker mb-4 flex items-center gap-2">
          <HeartPulse className="h-4 w-4" /> {L("Manifiesto de WCS Levante", "WCS Levante manifesto")}
        </h1>
        <div className="max-w-2xl border-l-2 border-neon-magenta/60 pl-5 sm:pl-8">
          <Manifesto />
        </div>
      </section>

      {/* Hub social */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-black">
          {L("Conecta con la ", "Connect with the ")}
          <span className="text-neon-gradient">{L("pista", "floor")}</span>
        </h2>
        <p className="mt-1 text-sm text-slate-400">{L("Toca para abrir, o enseña el QR en la social para que otros lo escaneen.", "Tap to open, or show the QR at the social for others to scan.")}</p>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {socials.map((s, i) => (
            <motion.div
              key={s.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass flex flex-col rounded-3xl p-5"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan/25 to-neon-magenta/25">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display font-bold">{s.title}</h3>
                  <p className="text-sm text-slate-400">{L(s.es, s.en)}</p>
                </div>
              </div>
              <div className="mx-auto my-5 w-fit rounded-2xl bg-snow p-3">
                <QRCode value={s.url} size={140} fgColor="#130B20" aria-label={`QR ${s.title}`} />
              </div>
              <Button asChild variant="outline" className="mt-auto w-full">
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {L(...s.cta)} <ExternalLink />
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <NewsletterCta />
      </div>

      <footer className="mt-10 border-t border-white/10 pb-4 pt-6 text-center text-xs text-slate-500">
        <p className="font-display text-sm font-black uppercase tracking-widest text-slate-300">
          <span className="text-neon-gradient">WCS Passport</span> 2027
        </p>
        <p className="mt-2">
          {site.community} · {site.association}
        </p>
        <p className="mt-2">
          {L(
            "Cada ficha incluye sus fuentes y la fecha de revisión. Consulta la web del festival antes de reservar.",
            "Each listing includes sources and a review date. Check the festival website before booking."
          )}
        </p>
        <p className="mt-1">{L("Cartografía de Natural Earth (dominio público).", "Map data from Natural Earth (public domain).")}</p>
      </footer>
    </div>
  );
}
