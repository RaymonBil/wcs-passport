"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";
import { withBase } from "@/lib/base-path";
import { post } from "@/lib/newsletter";

export function Access() {
  const { L } = useLang();
  const router = useRouter();
  const active = usePassport(s => s.activated);
  const activate = usePassport(s => s.activate);
  const [state, setState] = useState<"checking"|"ready"|"opening"|"invalid"|"failed">("checking");
  const started = useRef(false);
  const busy = useRef(false);
  const [via, setVia] = useState("directo");

  const confirmAccess = useCallback(async (token: string) => {
    if (busy.current) return;
    if (!/^[a-f0-9-]{36}$/i.test(token)) { setState("invalid"); return; }
    busy.current = true;
    setState("opening");
    const ok = await post({ accion: "confirmar", token }, "acceso");
    busy.current = false;
    if (ok) activate();
    else setState("failed");
  }, [activate]);

  useEffect(() => {
    if (active) { router.replace("/"); return; }
    if (started.current) return;
    started.current = true;
    const token = new URLSearchParams(location.hash.slice(1)).get("acceso");
    if (new URLSearchParams(location.search).get("origen") === "festival") setVia("festival");
    if (token === null) { setState("ready"); return; }
    history.replaceState(history.state, "", location.pathname + location.search);
    void confirmAccess(token);
  }, [active, confirmAccess, router]);

  function paste(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = String(new FormData(e.currentTarget).get("link") ?? "").trim();
    e.currentTarget.reset();
    let token = "";
    try {
      const url = new URL(raw);
      const path = url.pathname.replace(/\/$/, "");
      if (url.origin === location.origin && [withBase("/unete"), withBase("/acceso")].includes(path)) {
        token = new URLSearchParams(url.hash.slice(1)).get("acceso") ?? "";
      }
    } catch { /* Enlace incompleto o de otro sitio. */ }
    void confirmAccess(token);
  }

  return <section className="mx-auto max-w-md space-y-5 px-6 py-12">
    <p className="font-display font-bold text-neon-cyan">WCS Levante · Passport 2027</p>
    {active || state === "checking" || state === "opening" ?
      <p role="status">{L("Abriendo tu Passport…", "Opening your Passport…")}</p> :
      <>
        <h1 className="font-display text-3xl font-bold">{L("Entra en tu Passport", "Open your Passport")}</h1>
        {state === "invalid" && <p role="alert">{L("Falta parte del enlace. Copia el enlace completo del botón del correo.", "Part of the link is missing. Copy the full button link from your email.")}</p>}
        {state === "failed" && <p role="alert">{L("No se pudo validar el enlace. Comprueba tu conexión. Si han pasado 48 horas, pide otro con el mismo correo.", "We could not verify the link. Check your connection. If it’s over 48 hours old, request a new one with the same email.")}</p>}
        <p>{L("Si ya confirmaste tu correo en otra app, abre el mensaje de WCS Levante. Mantén pulsado «Confirmar y abrir mi Passport», elige «Copiar enlace» y pégalo aquí.", "If you confirmed in another app, open your WCS Levante email. Press and hold “Confirm and open my Passport”, choose “Copy link” and paste it here.")}</p>
        <form onSubmit={paste} className="space-y-4">
          <label className="block font-bold">{L("Enlace personal del correo", "Personal email link")}
            <input className="mt-2 block w-full min-w-0 rounded-xl border border-slate-500 bg-background p-3 text-base font-normal" type="url" name="link" required autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={1024}/>
          </label>
          <button className="min-h-12 w-full rounded-xl bg-[#6200de] p-3 font-bold text-snow">{L("Abrir mi Passport", "Open my Passport")}</button>
        </form>
        <p className="text-sm">{L("El enlace dura 48 horas. No lo compartas.", "The link lasts 48 hours. Keep it private.")}</p>
        <a className="block py-2 font-bold underline" href={withBase("/unete/?origen=" + via + "#suscribete")}>{L("Pedir un enlace nuevo o registrarme gratis", "Request a new link or sign up for free")}</a>
      </>}
  </section>;
}
