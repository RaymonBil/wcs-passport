"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MailCheck, LoaderCircle } from "lucide-react";
import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";
import { countries } from "@/lib/countries";
import { provinceFromPostalCode } from "@/lib/postal";
import { withBase } from "@/lib/base-path";
import { usePassport } from "@/lib/store";

async function post(data: Record<string, string>, expected: "solicitado" | "acceso") {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(site.newsletter.endpoint, {
      method: "POST", body: new URLSearchParams(data), signal: controller.signal,
      credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
    });
    return res.ok && (await res.json())?.[expected] === true;
  } catch { return false; }
  finally { clearTimeout(timer); }
}

export function NewsletterForm() {
  const { L, lang } = useLang();
  const router = useRouter();
  const activate = usePassport(s => s.activate);
  const active = usePassport(s => s.activated);
  const [foreign, setForeign] = useState(false);
  const [cp, setCp] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState<"form"|"sending"|"sent"|"error"|"opening"|"invalid">("form");
  const [lastEmail, setLastEmail] = useState("");
  const [email, setEmail] = useState("");
  const cooldown = Boolean(lastEmail && lastEmail === email.trim().toLowerCase());
  const busy = useRef(false);
  const options = useMemo(() => countries(lang), [lang]);
  const place = provinceFromPostalCode(cp);

  useEffect(() => {
    const token = new URLSearchParams(location.hash.slice(1)).get("acceso");
    if (token === null || busy.current) return;
    history.replaceState(history.state, "", location.pathname + location.search);
    if (!/^[a-f0-9-]{36}$/i.test(token)) { setState("invalid"); return; }
    busy.current = true;
    setState("opening");
    post({accion:"confirmar", token}, "acceso").then(ok => {
      busy.current = false;
      if (!ok) { setState("invalid"); return; }
      activate();
      router.replace("/");
    });
  }, [activate, router]);

  useEffect(() => {
    if (state === "opening" || state === "invalid" || state === "sent") {
      document.getElementById("suscribete")?.scrollIntoView({ behavior: "instant", block: "center" });
    }
  }, [state]);

  useEffect(() => {
    if (!lastEmail) return;
    const id = setTimeout(() => setLastEmail(""), 300000);
    return () => clearTimeout(id);
  }, [lastEmail]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (busy.current || cooldown || form.get("web") || !form.get("privacidad") ||
        (foreign ? !options.some(o => o.value === country) : !place)) return;
    busy.current = true;
    setState("sending");
    const via = new URLSearchParams(location.search).get("origen") || "";
    const ok = await post({
      accion:"solicitar", email:String(form.get("email")).trim(), idioma:lang,
      pais:foreign ? country : "España", cp:foreign ? "" : cp,
      provincia:foreign ? "" : place!.province, comunidad:foreign ? "Fuera de España" : place!.region,
      privacidad:"si", newsletter:"si", version:site.newsletter.version,
      origen:/^(levante|whatsapp|instagram|manychat|web|facebook|profes|escuelas|email|amigos|festival|directo|qr)$/.test(via) ? via : "directo",
    }, "solicitado");
    busy.current = false;
    if (ok) setLastEmail(String(form.get("email")).trim().toLowerCase());
    setState(ok ? "sent" : "error");
  }

  const field = "mt-1 block w-full min-w-0 rounded-xl border border-slate-600/60 bg-background px-3 py-3 text-base font-normal focus:outline-neon-cyan";
  const action = "flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6200de] px-3 py-3 font-bold text-snow hover:bg-[#4800ab] disabled:opacity-60";
  if (state === "opening") return <p role="status">{L("Abriendo tu Passport…","Opening your Passport…")}</p>;
  if (active) return <button className={action} onClick={() => router.push("/")}>{L("Abrir mi Passport","Open my Passport")} <ArrowRight size={18}/></button>;
  if (state === "sent") return <div role="status" className="space-y-4">
    <MailCheck size={36} className="text-cyan-300"/>
    <h2 className="text-2xl font-bold">{L("Mira tu correo","Check your inbox")}</h2>
    <p>{L("Abre el enlace de WCS Levante en este dispositivo para confirmar y entrar. Dura 48 horas. Si tarda, revisa Promociones y spam.","Open the WCS Levante link on this device to confirm and enter. It lasts 48 hours. Check Promotions and spam if needed.")}</p>
    <button className="underline" onClick={()=>setState("form")}>{L("Corregir el correo o volver a solicitarlo","Correct my email or request another link")}</button>
  </div>;
  return <form onSubmit={submit} className="space-y-4 text-sm">
    {state === "invalid" && <p role="alert" className="text-rose-300">{L("No se pudo validar el enlace. Comprueba tu conexión y vuelve a abrir el correo o solicita otro enlace.","Check your connection and reopen the email, or request a new link.")}</p>}
    <label className="block font-bold">{L("Correo electrónico","Email")}
      <input className={field} type="email" name="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="westie@example.com" maxLength={254} pattern=".+@.+\..+" />
    </label>
    <input type="text" name="web" hidden autoComplete="off" tabIndex={-1} aria-hidden="true"/>
    {foreign ? <label className="block font-bold">{L("País de residencia","Country of residence")}
      <select className={field} required value={country} onChange={e=>setCountry(e.target.value)}>
        <option value="">{L("Selecciona tu país","Select your country")}</option>
        {options.map(o=><option key={o.code} value={o.value}>{o.name}</option>)}
      </select>
    </label> : <label className="block font-bold">{L("Código postal","Spanish postcode")} <span className="font-normal text-slate-400" aria-live="polite">{place?.province}</span>
      <input className={field} inputMode="numeric" autoComplete="postal-code" placeholder="03001" required maxLength={5} pattern="(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}" title={L("Cinco cifras, del 01 al 52 al inicio","Five digits starting with 01 to 52")} value={cp} onChange={e=>setCp(e.target.value)}/>
    </label>}
    <label className="flex items-center gap-2"><input className="h-5 w-5 accent-[#6200de]" type="checkbox" checked={foreign} onChange={e=>setForeign(e.target.checked)}/>{L("Vivo fuera de España","I live outside Spain")}</label>
    <p className="text-slate-300">{L("Recibirás ideas para practicar West Coast Swing, consejos para el baile social y novedades de festivales. Puedes darte de baja cuando quieras.","You’ll get West Coast Swing practice ideas, social dancing tips and festival news. Unsubscribe anytime.")}</p>
    <label className="flex items-center gap-2"><input className="h-5 w-5 accent-[#6200de]" type="checkbox" required name="privacidad"/><span>{L("Acepto la ","I accept the ")}<a className="font-bold underline" target="_blank" rel="noopener" href={withBase("/privacidad/")}>{L("política de privacidad","privacy policy")}</a></span></label>
    <button className={action} disabled={state==="sending" || cooldown}>{state==="sending" ? <LoaderCircle aria-label="…" className="animate-spin"/> : <>{L("Suscribirme y recibir mi Passport","Subscribe and get my Passport")} <ArrowRight size={18}/></>}</button>
    {cooldown && <p role="status">{L("Espera cinco minutos para solicitar otro enlace al mismo correo.","Wait five minutes before requesting a link at the same address.")}</p>}
    {state==="error" && <p role="alert" className="text-rose-300">{L("Revisa tu bandeja de entrada. Si no llega el correo, inténtalo en cinco minutos o escribe a info@wcslevante.es.","We couldn't confirm delivery. Check your inbox before trying again.")}</p>}
    <p className="text-center text-xs text-slate-400">{L("Gratis · Sin contraseña · Un clic en tu correo","Free · No password · One click in your inbox")}</p>
  </form>;
}
