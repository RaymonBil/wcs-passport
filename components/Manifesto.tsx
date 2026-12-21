"use client";

import { useLang } from "@/lib/i18n";
import { site } from "@/data/site";

/** Texto común para la lectura opcional en Inicio y la página Comunidad. */
export function Manifesto() {
  const { L } = useLang();
  return (
    <article className="space-y-4 text-left leading-relaxed text-slate-300">
      <h2 className="font-display text-2xl font-bold leading-tight text-white">
        {L("El latido de una comunidad", "The heartbeat of a community")}
      </h2>
      <p>{L(
        "En octubre de 2025, todo empezó con una quedada de West Coast Swing en Alicante. Desde entonces nos hemos encontrado en las pistas de Cartagena, Murcia, Alicante y Torrevieja.",
        "It started with a West Coast Swing meetup in Alicante in October 2025. Since then we’ve danced together in Cartagena, Murcia, Alicante and Torrevieja."
      )}</p>
      <p>{L(
        "Gracias a Ray por las clases, a María Jesús e Isabel por la organización y a la Asociación Cultural LOBAILAO por su apoyo. Y gracias a Fran Vidal y Sara Mouchon por abrir camino al West Coast Swing en España.",
        "Thank you to Ray for teaching, to María Jesús and Isabel for organising, and to Asociación Cultural LOBAILAO for its support. And thank you to Fran Vidal and Sara Mouchon for helping West Coast Swing take root in Spain."
      )}</p>
      <h3 className="border-t pt-4 font-display text-lg font-bold text-white">{L("Carta del editor", "Editor’s letter")}</h3>
      <p>{L(
        "¿Qué fin de semana podemos ir? ¿Cuánto nos costará el viaje? Para eso hemos preparado el Passport. Puedes comparar fechas, guardar tus favoritos y hacer cuentas antes de comprar el pase.",
        "Which weekend can we go? How much will the trip cost? That’s why we made the Passport. Compare dates, save your favourites and plan your budget before buying a pass."
      )}</p>
      <p>{L(
        "Si una fecha figura como provisional, espera a que la confirme el festival antes de reservar. ¡Nos vemos en la pista!",
        "If a date is tentative, wait for the organisers to confirm it before booking. See you on the dance floor!"
      )}</p>
      <p className="font-bold text-white">{site.editor} · {site.community}</p>
    </article>
  );
}
