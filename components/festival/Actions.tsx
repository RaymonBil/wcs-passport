"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, CalendarPlus, ExternalLink, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { googleCalendarUrl, icsPath } from "@/lib/calendar";
import type { Festival } from "@/lib/festivals";
import { getCity } from "@/lib/festivals";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";

const ORIGIN_AIRPORT: Record<string, string> = {
  madrid: "MAD",
  barcelona: "BCN",
};

export function flightsUrl(f: Festival, originId: string) {
  const to = getCity(f).airports[0]?.code ?? f.cityId;
  const from = ORIGIN_AIRPORT[originId] ?? "MAD";
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(`Vuelos de ${from} a ${to}${f.dateStatus === "confirmed" ? " el " + f.start : ""}`)}&hl=es`;
}

/** Menú «Añadir al calendario»: Google Calendar o archivo .ics (iPhone, Outlook, Android). */
export function CalendarMenu({ festival }: { festival: Festival }) {
  const { L } = useLang();
  const [open, setOpen] = useState(false);
  const added = usePassport((s) => s.calendar.includes(festival.slug));
  const markCalendar = usePassport((s) => s.markCalendar);
  const unmarkCalendar = usePassport((s) => s.unmarkCalendar);
  const choose = () => {
    markCalendar(festival.slug);
    setOpen(false);
  };
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <Button variant="outline" onClick={() => setOpen((o) => !o)} aria-expanded={open} className={added ? "w-full px-2 border-emerald-400/50 text-emerald-300" : "w-full px-2"}>
        {added ? <CalendarCheck /> : <CalendarPlus />} {added ? L("Exportado", "Exported") : L("Al calendario", "Add to calendar")}
      </Button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="glass absolute left-0 right-0 top-full z-30 mt-2 min-w-[min(14rem,80vw)] overflow-hidden rounded-2xl bg-slate-950/95 p-1.5 shadow-2xl"
          >
            <a
              href={googleCalendarUrl(festival)}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl px-3 py-2.5 text-sm hover:bg-white/10"
              onClick={choose}
            >
              Google Calendar
            </a>
            <a href={icsPath(festival.slug)} download className="block rounded-xl px-3 py-2.5 text-sm hover:bg-white/10" onClick={choose}>
              {L("iPhone / Outlook / otro (.ics)", "iPhone / Outlook / other (.ics)")}
            </a>
            <p className="px-3 py-2 text-xs text-slate-300">
              {L("Guarda el evento en tu calendario para completar la exportación.", "Save the event in your calendar to finish the export.")}
            </p>
            {festival.dateStatus === "tentative" && (
              <p className="px-3 pb-2 pt-1 text-xs text-amber-300">
                {L("Fechas estimadas: se añadirá como «Por confirmar».", "Estimated dates: it will be added as 'TBC'.")}
              </p>
            )}
            {added && (
              <button
                type="button"
                className="block w-full rounded-xl px-3 py-2.5 text-left text-xs text-slate-400 hover:bg-white/10"
                onClick={() => {
                  unmarkCalendar(festival.slug);
                  setOpen(false);
                }}
              >
                {L("Quitar la marca «Exportado»", "Remove the 'Exported' mark")}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FlightsButton({ festival }: { festival: Festival }) {
  const { L } = useLang();
  const origin = usePassport((s) => s.origin);
  return (
    <Button asChild variant="outline" className="w-full px-2">
      <a href={flightsUrl(festival, origin)} target="_blank" rel="noopener noreferrer">
        <Plane /> {L("Buscar vuelos", "Find flights")}
      </a>
    </Button>
  );
}

export function WebButton({ festival }: { festival: Festival }) {
  const { L } = useLang();
  if (!festival.website) return null;
  return (
    <Button asChild className="w-full px-2">
      <a href={festival.website} target="_blank" rel="noopener noreferrer">
        <ExternalLink /> {L("Web del festival", "Festival website")}
      </a>
    </Button>
  );
}
