"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarCheck2,
  Compass,
  Download,
  Gift,
  Globe2,
  GraduationCap,
  Map as MapIcon,
  Megaphone,
  Search,
  Sparkles,
  Stamp,
  Users,
  Wallet,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { activeFestivals } from "@/lib/festivals";
import { useLang } from "@/lib/i18n";
import { NewsletterForm } from "./NewsletterForm";

const count = activeFestivals.length;
const countries = new Set(activeFestivals.map((f) => f.country)).size;

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  );
}

export function Join() {
  const { L } = useLang();

  const features: { icon: LucideIcon; es: [string, string]; en: [string, string] }[] = [
    { icon: Compass, es: [`${count} festivales con ficha clara`, "Fechas, sede, precios, organización, profesorado y fuentes, todo en el mismo sitio."], en: [`${count} festivals, clearly laid out`, "Dates, venue, prices, organisers, teachers and sources in one place."] },
    { icon: Search, es: ["Buscador y filtros", "Por nombre, ciudad, país, mes o tipo WSDC. Tolera las erratas."], en: ["Search and filters", "By name, city, country, month or WSDC type. Typo-proof."] },
    { icon: MapIcon, es: ["Mapa de Europa", "Mira qué tienes cerca y a cuántos kilómetros de casa."], en: ["Map of Europe", "See what's near you and how far from home."] },
    { icon: CalendarCheck2, es: ["Agenda que se actualiza sola", "Suscríbete una vez y la temporada entera aparece en tu calendario."], en: ["A calendar that updates itself", "Subscribe once and the whole season shows up in your calendar."] },
    { icon: Stamp, es: ["Tu pasaporte westie", "Favoritos, sellos de los festivales a los que vas y estadísticas de tu temporada."], en: ["Your westie passport", "Favourites, stamps for the festivals you attend and season stats."] },
    { icon: Wallet, es: ["Presupuesto de cada viaje", "Pase, transporte, alojamiento, comida y los gastos que quieras añadir, con el total de tu temporada."], en: ["Budget for every trip", "Pass, travel, accommodation, food and any expenses you add, with your season total."] },
    { icon: BookOpen, es: ["Guía para empezar a competir", "Qué es la WSDC, cómo funcionan los puntos y cómo preparar tu primer Jack & Jill."], en: ["A guide to start competing", "What the WSDC is, how points work and how to prepare your first Jack & Jill."] },
    { icon: WifiOff, es: ["Se instala y funciona sin conexión", "En el móvil o el PC, como una app. También en el avión."], en: ["Installs and works offline", "On your phone or computer, like an app. Even on the plane."] },
  ];

  const audiences: { icon: LucideIcon; es: [string, string]; en: [string, string] }[] = [
    { icon: Sparkles, es: ["Si acabas de empezar", "Descubre qué festivales hay, cuándo son y cuánto te costaría ir."], en: ["If you've just started", "Find out what festivals exist, when they are and what it would cost you to go."] },
    { icon: Users, es: ["Si bailas o compites", "Planifica la temporada, compara precios y no se te pase ningún early bird."], en: ["If you dance or compete", "Plan your season, compare prices and never miss an early bird."] },
    { icon: GraduationCap, es: ["Si das clases", "Una ficha clara y sencilla de cada festival para recomendar a tus alumnos."], en: ["If you teach", "A clear, simple page for every festival to recommend to your students."] },
  ];

  return (
    <div className="pb-6">
      {/* Cabecera */}
      <section className="relative isolate overflow-hidden px-4 pb-12 pt-12 sm:pt-16">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ backgroundImage: "radial-gradient(ellipse at 15% 15%, rgba(6,182,212,0.25) 0%, transparent 55%), radial-gradient(ellipse at 85% 75%, rgba(217,70,239,0.25) 0%, transparent 55%)" }}
        />
        <div className="mx-auto max-w-3xl text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-slate-200">
            <Gift className="h-4 w-4 text-neon-magenta" /> {L("🎄 Nuestro regalo de Navidad · Gratis", "🎄 Our Christmas gift · Free")}
          </p>
          <h1 className="mt-5 font-display text-4xl font-black leading-[1.05] sm:text-6xl">
            {L("Tu pasaporte al ", "Your passport to ")}
            <span className="text-neon-gradient">West Coast Swing</span>
            {L(" en Europa", " in Europe")}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
            {L(
              `Lo hicimos pensando en el Levante y, por Navidad, se lo regalamos a toda la comunidad westie, de aquí y de fuera. ${count} festivales de ${countries} países, gratis y sin registrarte.`,
              `We built it for the Levante community and, this Christmas, we're giving it to every westie, here and abroad. ${count} festivals in ${countries} countries, free and with no sign-up.`
            )}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#suscribete">{L("Quiero las novedades", "Keep me posted")}</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/">{L("Abrir la app", "Open the app")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-16 px-4">
        {/* No es un calendario */}
        <section aria-labelledby="no-calendario">
          <Reveal>
            <h2 id="no-calendario" className="font-display text-3xl font-black sm:text-4xl">
              {L("No es un calendario de eventos.", "It's not just an events calendar.")}
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              {L(
                "Es todo lo que necesitas para elegir, planificar y disfrutar tus festivales, en una app que llevas en el bolsillo. Y es solo el principio: iremos sumando funciones.",
                "It's everything you need to choose, plan and enjoy your festivals, in an app that fits in your pocket. And it's only the beginning: we'll keep adding features."
              )}
            </p>
          </Reveal>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <li key={f.es[0]}>
                <Reveal delay={i * 0.04}>
                  <div className="glass h-full rounded-3xl p-5">
                    <f.icon className="h-6 w-6 text-neon-cyan" />
                    <p className="mt-3 font-display font-bold">{L(f.es[0], f.en[0])}</p>
                    <p className="mt-1 text-sm text-slate-400">{L(f.es[1], f.en[1])}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* Para quién */}
        <section aria-labelledby="para-quien">
          <Reveal>
            <h2 id="para-quien" className="font-display text-3xl font-black sm:text-4xl">
              {L("Para quien baila West, lleve un mes o diez años", "For anyone who dances West, one month in or ten years")}
            </h2>
          </Reveal>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {audiences.map((a) => (
              <li key={a.es[0]} className="glass rounded-3xl p-5">
                <a.icon className="h-6 w-6 text-neon-magenta" />
                <p className="mt-3 font-display font-bold">{L(a.es[0], a.en[0])}</p>
                <p className="mt-1 text-sm text-slate-400">{L(a.es[1], a.en[1])}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Suscripción */}
        <section id="suscribete" aria-labelledby="que-recibes" className="scroll-mt-20">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
            <Reveal>
              <h2 id="que-recibes" className="font-display text-3xl font-black sm:text-4xl">
                {L("Déjanos tu correo y te contamos lo que vaya llegando", "Leave your email and we'll tell you what's coming")}
              </h2>
              <ul className="mt-5 space-y-3 text-slate-300">
                {[
                  L("Contenido útil sobre West Coast Swing: técnica, festivales, competición y comunidad.", "Useful West Coast Swing content: technique, festivals, competing and community."),
                  L("Cada novedad que integremos en el Passport, antes que nadie.", "Every new Passport feature, before anyone else."),
                  L("Sin spam: pocos correos y con algo que contar. Te das de baja con un clic.", "No spam: few emails, each worth reading. Unsubscribe in one click."),
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta" /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-slate-500">
                {L("La app seguirá siendo gratis y abierta, te suscribas o no.", "The app stays free and open whether you subscribe or not.")}
              </p>
            </Reveal>
            <NewsletterForm />
          </div>
        </section>

        {/* Organizadores */}
        <section aria-labelledby="organizadores" className="rounded-3xl border border-neon-cyan/30 bg-gradient-to-br from-neon-cyan/10 to-neon-magenta/10 p-6 sm:p-8">
          <h2 id="organizadores" className="flex items-center gap-2 font-display text-2xl font-black">
            <Megaphone className="h-6 w-6 text-neon-cyan" /> {L("¿Organizas un festival y no lo ves?", "Running a festival and can't find it?")}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            {L(
              "Escríbenos con la web, las fechas y la sede, y lo publicamos. Si ya está y algún dato ha cambiado (fechas, precios, profesorado), avísanos y lo corregimos.",
              "Email us the website, dates and venue and we'll add it. If it's already listed and something changed (dates, prices, teachers), tell us and we'll fix it."
            )}
          </p>
          {site.contactEmail && (
            <Button asChild className="mt-5">
              <a href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("Mi festival en el WCS Passport")}`}>
                {L("Escribir a ", "Email ")}
                {site.contactEmail}
              </a>
            </Button>
          )}
        </section>

        {/* Preguntas */}
        <section aria-labelledby="faq">
          <h2 id="faq" className="font-display text-2xl font-black">
            {L("Preguntas rápidas", "Quick questions")}
          </h2>
          <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              [L("¿Es gratis?", "Is it free?"), L("Sí, y lo seguirá siendo.", "Yes, and it will stay free.")],
              [L("¿Tengo que suscribirme para usarla?", "Do I have to subscribe to use it?"), L("No. La suscripción es para recibir novedades y contenido.", "No. Subscribing is for updates and content.")],
              [L("¿Cómo la instalo en el móvil?", "How do I install it on my phone?"), L("Ábrela y pulsa «Instalar» o, en iPhone, Compartir → «Añadir a pantalla de inicio».", "Open it and tap 'Install' or, on iPhone, Share → 'Add to Home Screen'.")],
              [L("¿Quién está detrás?", "Who's behind it?"), L(`${site.community} y la ${site.association}.`, `${site.community} and the ${site.association}.`)],
            ].map(([q, a]) => (
              <div key={q} className="glass rounded-2xl p-4">
                <dt className="font-semibold text-white">{q}</dt>
                <dd className="mt-1 text-sm text-slate-400">{a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="outline">
              <Link href="/explorar/">
                <Globe2 /> {L("Ver los festivales", "See the festivals")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">
                <Download /> {L("Abrir e instalar la app", "Open and install the app")}
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
