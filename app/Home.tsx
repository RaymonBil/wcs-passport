"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CalendarDays, Compass, Globe2, Heart, Map, Search, Sparkles, Stamp } from "lucide-react";
import { FestivalCard } from "@/components/festival/FestivalCard";
import { Countdown } from "@/components/festival/Countdown";
import { Poster } from "@/components/festival/bits";
import { UpdateCheck } from "@/components/shell/Updates";
import { InstallGuide } from "@/components/shell/InstallPrompt";
import { NewsletterCta } from "@/components/NewsletterCta";
import { Button } from "@/components/ui/button";
import { withBase } from "@/lib/base-path";
import { activeFestivals, countryCount, flagEmoji, getCity, upcoming } from "@/lib/festivals";
import { formatRange } from "@/lib/format";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";
import { useToday } from "@/lib/use-today";

export function Home() {
  const { lang, L } = useLang();
  const today = useToday();
  const router = useRouter();
  const [q, setQ] = useState("");
  const confirmedHere = usePassport(s => s.activated);
  const favorites = usePassport((s) => s.favorites);

  const next = upcoming(today);
  const nextConfirmed = next.find((f) => f.dateStatus === "confirmed" && f.start > today);
  const nextFav = next.find((f) => f.start > today && favorites.includes(f.slug));
  const soon = next.slice(0, 8);
  const spain = activeFestivals.filter((f) => f.region === "espana").length;
  const countries = countryCount(activeFestivals.filter(f => f.region === "europa"));

  const tiles = [
    { href: "/explorar/?filtro=espana", icon: Sparkles, es: "Nacionales", en: "Spain", d: L(`${spain} en España`, `${spain} in Spain`) },
    { href: "/explorar/?filtro=europa", icon: Globe2, es: "Resto de Europa", en: "Rest of Europe", d: L(`${countries} países`, `${countries} countries`) },
    { href: "/explorar/?filtro=favorites", icon: Heart, es: "Favoritos", en: "Favourites", d: L("Los que guardas", "Saved festivals") },
    { href: "/agenda/", icon: CalendarDays, es: "Agenda", en: "Calendar", d: L("Mes a mes", "Month by month") },
  ];

  return (
    <div>
      {/* Portada */}
      <section className="relative isolate overflow-hidden px-4 pb-3 pt-6 sm:pb-5 sm:pt-12">
        <div
          aria-hidden
          className="hero-bg absolute inset-0 -z-20"
        />
        <div aria-hidden className="noise absolute inset-0 -z-10 opacity-60" />
        <motion.div
          aria-hidden
          className="absolute -left-20 top-10 -z-10 h-64 w-64 rounded-full bg-neon-cyan/25 blur-[100px]"
          animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute -right-20 bottom-0 -z-10 h-72 w-72 rounded-full bg-neon-magenta/25 blur-[110px]"
          animate={{ x: [0, -40, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(1.7rem,8.4vw,2.4rem)] font-black uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="text-neon-gradient animate-gradient-x bg-[length:200%_auto]">West Coast Swing Passport</span>
            <span className="mt-1 block text-xl font-extrabold tracking-[0.25em] text-white/90 sm:text-4xl">2027</span>
          </motion.h1>
          <p className="mx-auto mt-2 max-w-xl text-balance text-slate-300 sm:text-lg">
            {L("Festivales de West Coast Swing en España y el resto de Europa.", "West Coast Swing festivals in Spain and across Europe.")}
          </p>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/explorar/${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
            }}
            className="mx-auto mt-4 flex max-w-xl gap-2"
          >
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">{L("Buscar festivales", "Search festivals")}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={L("Festival o ciudad…", "Festival or city…")}
                className="h-12 w-full rounded-full border border-white/15 bg-slate-950/60 pl-10 pr-1 sm:pr-4 text-base text-white placeholder:text-slate-500 backdrop-blur focus:border-neon-cyan focus:outline-none"
              />
            </label>
            <Button type="submit" className="h-12 px-4 sm:px-6">
              {L("Buscar", "Search")}
            </Button>
          </form>
          <div className="mt-1 flex flex-wrap justify-center gap-1 text-[13px] sm:gap-2 sm:text-sm">
            <Link href="/agenda/" className="inline-flex items-center gap-1.5 min-h-11 rounded-full px-1 min-[365px]:px-2 sm:px-3 text-slate-300 hover:text-white">
              <CalendarDays className="h-4 w-4 text-neon-cyan" /> {L("Agenda", "Calendar")}
            </Link>
            <Link href="/explorar/?vista=map" className="inline-flex items-center gap-1.5 min-h-11 rounded-full px-1 min-[365px]:px-2 sm:px-3 text-slate-300 hover:text-white">
              <Map className="h-4 w-4 text-neon-magenta" /> {L("Mapa", "Map")}
            </Link>
            <Link href="/guia/" className="inline-flex items-center gap-1.5 min-h-11 rounded-full px-1 min-[365px]:px-2 sm:px-3 text-slate-300 hover:text-white">
              <BookOpen className="h-4 w-4 text-neon-cyan" /> <span className="min-[365px]:hidden">{L("Guía", "Guide")}</span><span className="hidden min-[365px]:inline">{L("Guía para empezar", "Beginner guide")}</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-3 sm:space-y-10">
        <div className="mx-auto max-w-xl divide-y rounded-2xl border bg-card">
          <NewsletterCta />
          <InstallGuide />
        </div>

        {/* Próximo festival */}
        {nextConfirmed && (
          <section aria-labelledby="next-title">
            <Link href={`/festival/${nextConfirmed.slug}/`} className="theme-dark group relative isolate block overflow-hidden rounded-3xl">
              <Poster festival={nextConfirmed} size="lg" className="absolute inset-0 -z-10 h-full rounded-3xl sm:h-full" />
              <div className="flex min-h-[18rem] flex-col justify-end gap-3 p-5 pt-24 sm:p-8 sm:pt-28">
                <p id="next-title" className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">
                  {L("Próxima fecha confirmada", "Next confirmed date")}
                </p>
                <h2 className="font-display text-3xl font-black text-white drop-shadow sm:text-4xl">{nextConfirmed.name}</h2>
                <p className="font-semibold text-white/90">
                  {formatRange(nextConfirmed, lang)} · {getCity(nextConfirmed).name}
                </p>
                <Countdown start={nextConfirmed.start} />
              </div>
            </Link>
          </section>
        )}

        {nextFav && nextFav.slug !== nextConfirmed?.slug && (
          <Link href={`/festival/${nextFav.slug}/`} className="glass flex items-center gap-4 rounded-3xl p-4 hover:border-neon-magenta/40">
            <Heart className="h-6 w-6 shrink-0 fill-current text-neon-magenta" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-neon-magenta">{L("Tu próximo favorito", "Your next favourite")}</p>
              <p className="truncate font-display font-bold">
                {flagEmoji(nextFav.countryCode)} {nextFav.name} · {formatRange(nextFav, lang)}{nextFav.dateStatus === "tentative" && L(" · Por confirmar"," · TBC")}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-400" />
          </Link>
        )}

        {/* Categorías */}
        <section aria-label={L("Categorías", "Categories")} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {tiles.map((t) => (
            <Link key={t.href} href={t.href} className="glass group rounded-3xl p-5 transition-colors hover:border-neon-cyan/40">
              <t.icon className="h-6 w-6 text-neon-cyan" />
              <p className="mt-3 font-display font-bold">{L(t.es, t.en)}</p>
              <p className="text-sm text-slate-400">{t.d}</p>
            </Link>
          ))}
        </section>

        {/* Próximos */}
        <section aria-labelledby="soon-title">
          <div className="mb-4 flex items-end justify-between">
            <h2 id="soon-title" className="font-display text-2xl font-black">
              {L("Próximamente", "Coming up")}
            </h2>
            <Link href="/agenda/" className="text-sm font-semibold text-neon-cyan">
              {L("Ver agenda", "See calendar")} →
            </Link>
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {soon.map((f) => (
              <div key={f.slug} className="w-[78vw] max-w-[320px] shrink-0 snap-start">
                <FestivalCard festival={f} />
              </div>
            ))}
          </div>
        </section>

        {/* Funciones */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { href: "/pasaporte/", icon: Stamp, t: L("Tu pasaporte", "Your passport"), d: L("Favoritos, sellos de los festivales a los que vas y presupuesto.", "Favourites, stamps for festivals you attend and budget.") },
            { href: "/agenda/", icon: CalendarDays, t: L("Calendario de festivales", "Festival calendar"), d: L("Suscríbete y tendrás toda la temporada en tu móvil.", "Subscribe and get the whole season on your phone.") },
            { href: "/explorar/?vista=map", icon: Compass, t: L("Mapa de Europa", "Map of Europe"), d: L("Mira qué festivales tienes más cerca de casa.", "See which festivals are closest to home.") },
          ].map((x) => (
            <Link key={x.href + x.t} href={x.href} className="glass rounded-3xl p-5 hover:border-neon-cyan/40">
              <x.icon className="h-6 w-6 text-neon-magenta" />
              <p className="mt-3 font-display font-bold">{x.t}</p>
              <p className="text-sm text-slate-400">{x.d}</p>
            </Link>
          ))}
        </section>


        {!confirmedHere && (
          <a className="block text-center text-sm font-bold text-neon-cyan underline" href={withBase("/unete/?origen=directo#suscribete")}>
            {L("Recibir cada mes consejos de baile y novedades de festivales", "Get monthly dance tips and festival news")}
          </a>
        )}

        <UpdateCheck />

        <footer className="border-t border-white/10 pb-6 pt-6 text-center text-xs text-slate-500">
          <p className="font-display text-sm font-black uppercase tracking-widest text-slate-300">
            <span className="text-neon-gradient">WCS Passport</span> 2027
          </p>
          <div className="logo-wcs mx-auto mt-4 w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-claro" src={withBase("/brand/wcs-levante-claro.png")} alt="WCS Levante" width={240} height={160} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo-oscuro" src={withBase("/brand/wcs-levante-negro.png")} alt="WCS Levante" width={240} height={160} />
          </div>
          <p className="mt-2">WCS Levante · Asociación Cultural LOBAILAO</p>
        </footer>
      </div>
    </div>
  );
}
