"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";
import { withBase } from "@/lib/base-path";
import { post } from "@/lib/newsletter";

/** La portada ya está visible mientras Make confirma el boletín. */
export function Access() {
  const { L } = useLang();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    function confirmEmail() {
      const token = new URLSearchParams(location.hash.slice(1)).get("acceso");
      if (token === null) return;
      // Retirar el enlace personal antes de compartir, recargar o instalar la app.
      history.replaceState(history.state, "", location.pathname + location.search);
      if (!/^[a-f0-9-]{36}$/i.test(token)) { setFailed(true); return; }
      // Incluso si este navegador ya confirmó otro correo, procesar el enlace nuevo.
      void post({ accion: "confirmar", token }, "acceso").then(ok => {
        if (ok) usePassport.getState().activate();
        setFailed(!ok);
      });
    }
    confirmEmail();
    window.addEventListener("hashchange", confirmEmail);
    return () => window.removeEventListener("hashchange", confirmEmail);
  }, []);

  if (!failed) return null;
  return <p role="status" className="mx-auto max-w-xl px-4 pt-3 text-center text-sm">
    {L("El Passport ya está abierto. No pudimos confirmar la newsletter.", "Passport is open. We couldn’t confirm your newsletter subscription.")}{" "}
    <a className="font-bold underline" href={withBase("/unete/?origen=email#suscribete")}>
      {L("Pedir otro correo", "Request a new email")}
    </a>
  </p>;
}
