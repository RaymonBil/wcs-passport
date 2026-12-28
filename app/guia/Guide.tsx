"use client";

import { InstallGuide } from "@/components/shell/InstallPrompt";
import Link from "next/link";
import { BookOpen, ChevronDown, Clock, Gavel, Hash, HeartHandshake, Medal, PiggyBank, Shirt, Users } from "lucide-react";
import { useLang } from "@/lib/i18n";

function Block({ icon: Icon, title, children, open }: { icon: typeof BookOpen; title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="glass group rounded-3xl [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-5 sm:p-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan/25 to-neon-magenta/25">
          <Icon className="h-5 w-5 text-white" />
        </span>
        <h2 className="flex-1 font-display text-lg font-bold sm:text-xl">{title}</h2>
        <ChevronDown className="h-5 w-5 text-slate-400 transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-3 px-5 pb-6 text-[15px] leading-relaxed text-slate-300 sm:px-6">{children}</div>
    </details>
  );
}

export function Guide() {
  const { L } = useLang();

  const glossary: [string, string, string][] = [
    ["Jack & Jill (J&J)", "Competición con pareja asignada por sorteo. Comprueba si la división puntúa para el WSDC.", "Competition with randomly assigned partners. Check whether the division awards WSDC points."],
    ["Strictly Swing", "Competición con pareja elegida y música que selecciona la organización.", "Competition with a chosen partner and music selected by the organisers."],
    ["Routine / Showcase", "Coreografía preparada con música elegida de antemano.", "A choreographed performance to music selected in advance."],
    ["Heat", "Tanda de participantes que baila al mismo tiempo.", "Group of competitors dancing at the same time."],
    ["Callback", "Pase a la siguiente ronda.", "Advancement to the next round."],
    ["Bib / Dorsal", "Número que te identifica en la competición.", "Your competition number."],
    ["WSDC #", "Identificador en el registro de puntos del WSDC.", "Your ID in the WSDC points registry."],
    ["Full Pass", "Pase general. Comprueba si incluye intensivos y tasas de competición.", "General pass. Check whether intensives and competition fees are included."],
    ["Party Pass", "Pase para las fiestas. Consulta los días y las actividades incluidos.", "Social dance pass. Check which nights and activities are included."],
    ["Early bird", "Tarifa anticipada, sujeta a plazo o disponibilidad.", "Advance rate, subject to a deadline or availability."],
    ["Track", "Itinerario de clases por nivel.", "A levelled workshop track."],
    ["Intensive", "Taller de mayor duración sobre un tema concreto.", "An extended workshop on a specific topic."],
    ["Late night", "Baile social de madrugada.", "Late-night social dancing."],
    ["Taxi dancer", "Persona invitada a bailar con asistentes durante la fiesta.", "A dancer invited to dance with attendees at a social."],
    ["Anchor", "El final de cada patrón, el «ancla» del WCS.", "The ending of each pattern — WCS's signature."],
    ["Sugar push · Whip · Left side pass", "Tres figuras básicas de West Coast Swing.", "Three basic West Coast Swing patterns."],
    ["Leader / Follower", "Los dos roles (no dependen del género).", "The two roles (not gender-specific)."],
    ["Rising Star", "Circuito y división para talentos emergentes de nivel avanzado.", "Circuit and division for up-and-coming advanced dancers."],
    ["Sophisticated / Masters", "Divisiones por edad. Consulta los requisitos de la edición.", "Age divisions. Check the event’s eligibility rules."],
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6">
      <h1 className="font-display text-3xl font-black sm:text-4xl">
        {L("Guía del ", "The beginner ")}
        <span className="text-neon-gradient">{L("competidor principiante", "competitor's guide")}</span>
      </h1>
      <p className="mt-2 text-slate-400">
        {L(
          "Pasos para preparar tu primer festival y tu primer Jack & Jill.",
          "How to prepare for your first festival and your first Jack & Jill."
        )}
      </p>

      <div className="mt-6 space-y-3">
        <div className="rounded-2xl border bg-card"><InstallGuide reference /></div>
        <Block icon={BookOpen} title={L("¿Qué es el WSDC?", "What is the WSDC?")} open>
          <p>{L(
            "El World Swing Dance Council (WSDC) mantiene un registro de puntos de West Coast Swing. Si quieres sumar puntos, comprueba el evento, la división y el rol en el que vas a competir.",
            "The World Swing Dance Council (WSDC) maintains a West Coast Swing points registry. If you want to earn points, check the event, division and role you plan to enter."
          )}</p>
          <a className="inline-block font-bold text-cyan-300 underline" href="https://worldsdc.com/registry/" target="_blank" rel="noopener noreferrer">
            {L("Consultar el registro de puntos", "Check the points registry")}
          </a>
        </Block>

        <Block icon={Medal} title={L("¿En qué división me inscribo?", "Which division should I enter?")}>
          <p>{L(
            "Si es tu primer Jack & Jill, mira si el festival ofrece Newcomer o Novice y lee los requisitos de cada división. Si ya has competido, consulta tus puntos para el rol que quieras bailar.",
            "For your first Jack & Jill, check whether the festival offers Newcomer or Novice and read the entry requirements. If you’ve competed before, look up your points for the role you want to dance."
          )}</p>
          <p>{L(
            "Consulta la tabla de progresión vigente en la fecha del evento. Si tienes dudas, pregunta a la organización antes de pagar la inscripción.",
            "Use the advancement chart in effect on the event date. If in doubt, ask the organisers before paying the entry fee."
          )}</p>
          <a className="inline-block font-bold text-cyan-300 underline" href="https://worldsdc.com/rules/" target="_blank" rel="noopener noreferrer">
            {L("Consultar las reglas del WSDC", "Read the WSDC rules")}
          </a>
        </Block>

        <Block icon={Users} title={L("¿Cómo funciona un Jack & Jill?", "How does a Jack & Jill work?")}>
          <p>{L(
            "En las preliminares suele haber rotaciones de pareja y evaluación individual por rol. Busca tu dorsal en la lista de quienes pasan de ronda.",
            "Preliminaries typically involve partner rotations and individual judging by role. Look for your bib number on the callback list."
          )}</p>
          <p>{L(
            "En la final se suele sortear una pareja y valorar el baile en conjunto. Consulta el formato de tu división, ya que el número de rondas y las rotaciones pueden variar.",
            "In finals you’re usually paired by random draw and judged as a couple. Check your division’s format, as rounds and rotations can vary."
          )}</p>
        </Block>

        <Block icon={Clock} title={L("Antes de salir a pista", "Before you take the floor")}>
          <ul className="space-y-3">
            {[
              [Gavel, L("Comprueba la hora de cierre de inscripciones, la reunión de participantes y la primera ronda.", "Check the registration deadline, competitors’ meeting and first round.")],
              [Hash, L("Recoge el dorsal y colócalo donde indique la organización.", "Collect your bib and wear it as instructed.")],
              [Clock, L("Localiza la sala y llega con tiempo para calentar y escuchar los avisos.", "Find the room and arrive in time to warm up and hear announcements.")],
              [HeartHandshake, L("Adapta el baile a tu pareja y al espacio disponible. Agradece cada baile.", "Adapt to your partner and the available space. Thank each partner.")],
            ].map(([Icon, text], i) => {
              const I = Icon as typeof Hash;
              return <li key={i} className="flex gap-3"><I className="mt-1 h-4 w-4 shrink-0 text-neon-cyan"/>{text as string}</li>;
            })}
          </ul>
          <Link href="/pasaporte/?tab=maleta" className="inline-block font-semibold text-cyan-300 underline">
            {L("Abrir mi lista de viaje", "Open my packing list")}
          </Link>
        </Block>

        <Block icon={PiggyBank} title={L("Antes de reservar el viaje", "Before booking travel")}>
          <ul className="list-disc space-y-3 pl-5">
            <li>{L("Compara el precio final de los pases con las actividades que quieres hacer. Comprueba si las competiciones y los intensivos se pagan aparte.", "Compare the total for the activities you want. Check whether competitions and intensives cost extra.")}</li>
            <li>{L("Si hay tarifa de grupo o en pareja, revisa el mínimo de personas, los roles, el plazo y la forma de pago en la web de esta edición.", "If a group or couple rate is offered, check group size, roles, deadline and payment terms for this edition.")}</li>
            <li>{L("Suma el equipaje, los traslados y las noches de alojamiento. Comprueba si la última fiesta termina después de tu salida prevista.", "Include luggage, transfers and accommodation. Check whether the last social ends after your planned departure.")}</li>
            <li>{L("Consulta los requisitos oficiales de entrada según tu nacionalidad, el destino y las escalas.", "Check official entry requirements for your nationality, destination and transit countries.")}</li>
          </ul>
        </Block>

        <Block icon={Shirt} title={L("Glosario westie", "Westie glossary")}>
          <dl className="divide-y divide-white/5">
            {glossary.map(([term, es, en]) => (
              <div key={term} className="grid gap-1 py-2.5 sm:grid-cols-[12rem_1fr]">
                <dt className="font-semibold text-white">{term}</dt>
                <dd className="text-sm">{L(es, en)}</dd>
              </div>
            ))}
          </dl>
        </Block>
      </div>
    </div>
  );
}
