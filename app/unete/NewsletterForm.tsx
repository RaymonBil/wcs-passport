"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";
import { isSpanishPostalCode, provinceFromPostalCode } from "@/lib/postal";
import { cn } from "@/lib/utils";

const COUNTRIES = ["España", "Portugal", "Francia", "Italia", "Reino Unido", "Alemania", "Otro país"];

const PROFILES = [
  { id: "Recién llegado", es: "Acabo de empezar", en: "Just started" },
  { id: "Bailarín social", es: "Bailo en sociales", en: "Social dancer" },
  { id: "Competidor", es: "Compito o quiero competir", en: "I compete (or want to)" },
  { id: "Profesor", es: "Doy clases", en: "I teach" },
  { id: "Organizador", es: "Organizo eventos", en: "I organise events" },
];

type Status = "idle" | "sending" | "done" | "error";

/** Formulario de suscripción que envía directamente al formulario de Acumbamail configurado en data/site.ts. */
export function NewsletterForm() {
  const { L } = useLang();
  const cfg = site.newsletter;
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState("España");
  const [otherCountry, setOtherCountry] = useState("");
  const [cp, setCp] = useState("");
  const [profile, setProfile] = useState("");
  const [consent, setConsent] = useState(false);
  const [thirdParty, setThirdParty] = useState(false);
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);

  const inSpain = country === "España";
  const place = useMemo(() => (inSpain ? provinceFromPostalCode(cp) : null), [cp, inSpain]);
  const finalCountry = country === "Otro país" ? otherCountry.trim() : country;

  const errors = {
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
    cp: inSpain && !isSpanishPostalCode(cp.trim()),
    country: !finalCountry,
    consent: !consent,
  };
  const valid = !Object.values(errors).some(Boolean);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid || trap) return;
    if (!cfg.endpoint) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const f = cfg.fields;
    const data: Record<string, string> = {
      [f.email]: email.trim(),
      [f.name]: name.trim(),
      [f.country]: finalCountry,
      [f.postalCode]: inSpain ? cp.trim() : "",
      [f.province]: place?.province ?? "",
      [f.region]: inSpain ? (place?.region ?? "") : "Fuera de España",
      [f.profile]: profile,
      [f.thirdParty]: thirdParty ? "Sí" : "No",
      [f.source]: cfg.sourceValue,
      signup_form_id: String(cfg.formId ?? ""),
      signup_url: window.location.href,
      ok_redirect: "",
    };
    for (const h of cfg.honeypots) data[h] = "";
    delete data[""]; // campos sin configurar
    const body = new URLSearchParams(data);
    try {
      const res = await fetch(cfg.endpoint, { method: "POST", body });
      setStatus(res.ok ? "done" : "error");
    } catch {
      // Si el navegador no puede leer la respuesta (CORS), el envío igualmente llega a Acumbamail.
      try {
        await fetch(cfg.endpoint, { method: "POST", body, mode: "no-cors" });
        setStatus("done");
      } catch {
        setStatus("error");
      }
    }
  }

  const field = "w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-3 text-base text-white placeholder:text-slate-500 focus:border-neon-cyan focus:outline-none";
  const showErr = (k: keyof typeof errors) => touched && errors[k];

  return (
    <AnimatePresence mode="wait">
      {status === "done" ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-6 text-center sm:p-8" role="status">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
          <h3 className="mt-3 font-display text-2xl font-black">{L("¡Casi está!", "Almost there!")}</h3>
          <p className="mt-2 text-slate-300">
            {L(
              "Te hemos enviado un correo para confirmar la suscripción. Si no lo ves en unos minutos, mira en promociones o spam.",
              "We've sent you an email to confirm your subscription. If you can't see it in a few minutes, check promotions or spam."
            )}
          </p>
          <Button asChild className="mt-5">
            <Link href="/">{L("Abrir el Passport", "Open the Passport")}</Link>
          </Button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate className="glass space-y-4 rounded-3xl p-5 sm:p-8" aria-labelledby="form-title">
          <h3 id="form-title" className="flex items-center gap-2 font-display text-xl font-bold">
            <Mail className="h-5 w-5 text-neon-cyan" /> {L("Suscríbete a la newsletter de WCSL", "Subscribe to the WCSL newsletter")}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-200">Email *</span>
              <input type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} className={cn(field, "mt-1", showErr("email") && "border-rose-400")} aria-invalid={showErr("email") || undefined} />
              {showErr("email") && <span className="mt-1 block text-xs text-rose-400">{L("Escribe un email válido.", "Enter a valid email.")}</span>}
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-200">{L("Nombre", "Name")}</span>
              <input type="text" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} className={cn(field, "mt-1")} />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-200">{L("País *", "Country *")}</span>
              <select value={country} onChange={(e) => setCountry(e.target.value)} className={cn(field, "mt-1 bg-slate-900")}>
                {COUNTRIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            {inSpain ? (
              <label className="block">
                <span className="text-sm font-medium text-slate-200">{L("Código postal *", "Postcode *")}</span>
                <input type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={cp} onChange={(e) => setCp(e.target.value.replace(/\D/g, ""))} className={cn(field, "mt-1", showErr("cp") && "border-rose-400")} aria-invalid={showErr("cp") || undefined} />
                {place ? (
                  <span className="mt-1 flex items-center gap-1 text-xs text-emerald-400">
                    <MapPin className="h-3.5 w-3.5" /> {place.province} · {place.region}
                  </span>
                ) : (
                  <span className={cn("mt-1 block text-xs", showErr("cp") ? "text-rose-400" : "text-slate-500")}>
                    {L("Para avisarte de lo que pase cerca de ti.", "So we can tell you about things near you.")}
                  </span>
                )}
              </label>
            ) : (
              country === "Otro país" && (
                <label className="block">
                  <span className="text-sm font-medium text-slate-200">{L("¿Qué país? *", "Which country? *")}</span>
                  <input type="text" autoComplete="country-name" value={otherCountry} onChange={(e) => setOtherCountry(e.target.value)} className={cn(field, "mt-1", showErr("country") && "border-rose-400")} />
                </label>
              )
            )}
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-slate-200">{L("¿Qué te describe mejor?", "What describes you best?")}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {PROFILES.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setProfile(profile === p.id ? "" : p.id)}
                  aria-pressed={profile === p.id}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                    profile === p.id ? "border-transparent bg-gradient-to-r from-neon-cyan to-neon-magenta text-snow" : "border-white/15 text-slate-300 hover:text-white"
                  )}
                >
                  {L(p.es, p.en)}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Campo trampa para bots: invisible para personas. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />

          <div className="space-y-3 rounded-2xl bg-white/[0.03] p-4 text-sm">
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-fuchsia-500" />
              <span className={cn("text-slate-300", showErr("consent") && "text-rose-400")}>
                {L(
                  "Quiero recibir la newsletter de WCSL: contenido sobre West Coast Swing, novedades del Passport y actividades de Levante West Coast Swing. *",
                  "I want the WCSL newsletter: West Coast Swing content, Passport updates and Levante West Coast Swing activities. *"
                )}
              </span>
            </label>
            <label className="flex items-start gap-3">
              <input type="checkbox" checked={thirdParty} onChange={(e) => setThirdParty(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-fuchsia-500" />
              <span className="text-slate-400">
                {L(
                  "Opcional: también acepto recibir propuestas de festivales, escuelas y marcas de baile que colaboren con nosotros.",
                  "Optional: I also accept offers from festivals, schools and dance brands that work with us."
                )}
              </span>
            </label>
            <p className="text-xs text-slate-500">
              {L("Responsable: ", "Controller: ")}
              {site.legal.entity}. {L("Te puedes dar de baja con un clic en cualquier correo. ", "Unsubscribe with one click in any email. ")}
              <Link href="/privacidad/" className="underline hover:text-slate-300">
                {L("Política de privacidad", "Privacy policy")}
              </Link>
              .
            </p>
          </div>

          {status === "error" && (
            <p role="alert" className="rounded-xl border border-rose-400/40 bg-rose-400/10 p-3 text-sm text-rose-300">
              {cfg.endpoint
                ? L("No hemos podido enviar el formulario. Inténtalo de nuevo en un momento.", "We couldn't send the form. Please try again in a moment.")
                : L("El formulario aún no está activo. Vuelve en unos días.", "The form isn't active yet. Please come back in a few days.")}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
            {status === "sending" ? <Loader2 className="animate-spin" /> : <Send />} {L("Quiero las novedades", "Keep me posted")}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
