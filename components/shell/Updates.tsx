"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";
import { withBase } from "@/lib/base-path";
import { useLang } from "@/lib/i18n";

type Status = "idle" | "checking" | "current" | "failed" | "updating";

// No recargar a mitad de una descarga. El worker anterior sigue disponible
// hasta que el navegador haya activado la nueva copia local.
async function prepareUpdate() {
  if (!("serviceWorker" in navigator)) return;
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) return;
  if (!reg.installing && !reg.waiting) await reg.update();
  const worker = reg.installing ?? reg.waiting;
  if (!worker) return;
  await new Promise<void>((resolve, reject) => {
    const finish = () => {
      clearTimeout(timer);
      worker.removeEventListener("statechange", changed);
      if (worker.state === "activated") resolve();
      else reject(new Error("Update incomplete"));
    };
    const changed = () => {
      if (worker.state === "activated" || worker.state === "redundant") finish();
    };
    const timer = setTimeout(finish, 45000);
    worker.addEventListener("statechange", changed);
    changed();
  });
}
const Context = createContext({
  available: false, status: "idle" as Status, check: () => {}, apply: () => {},
});
export const useUpdates = () => useContext(Context);

export function UpdateProvider({ children }: { children: React.ReactNode }) {
  const [available, setAvailable] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const pending = useRef<Promise<boolean> | null>(null);
  const request = useCallback(() => {
    if (pending.current) return pending.current;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    pending.current = fetch(withBase("/version.json"), {
      cache: "no-store", signal: controller.signal, referrerPolicy: "no-referrer",
    }).then(async response => {
      if (!response.ok) throw new Error();
      const { version } = await response.json();
      if (typeof version !== "string" || !Number.isFinite(Date.parse(version))) throw new Error();
      const changed = version !== process.env.NEXT_PUBLIC_BUILD_DATE;
      setAvailable(changed);
      setStatus(previous => previous === "failed" || (changed && previous === "current") ? "idle" : previous);
      return changed;
    }).finally(() => {
      clearTimeout(timeout);
      pending.current = null;
    });
    return pending.current;
  }, []);

  useEffect(() => {
    const auto = () => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        request().catch(() => {}); // Una desconexión de fondo no interrumpe la guía.
      }
    };
    const restore = (e: PageTransitionEvent) => { if (e.persisted) auto(); };
    auto();
    document.addEventListener("visibilitychange", auto);
    window.addEventListener("online", auto);
    window.addEventListener("pageshow", restore);
    const timer = setInterval(auto, 30 * 60 * 1000);
    return () => {
      document.removeEventListener("visibilitychange", auto);
      window.removeEventListener("online", auto);
      window.removeEventListener("pageshow", restore);
      clearInterval(timer);
    };
  }, [request]);

  const check = (reload: boolean) => {
    if (status === "checking" || status === "updating") return;
    setStatus(reload ? "updating" : "checking");
    request().then(async changed => {
      if (changed && reload) {
        await prepareUpdate();
        if (!navigator.onLine) throw new Error("Offline");
        window.location.reload();
      } else setStatus(changed ? "idle" : "current");
    }).catch(() => setStatus("failed"));
  };
  return <Context.Provider value={{ available, status, check: () => check(false), apply: () => check(true) }}>
    {children}
  </Context.Provider>;
}

export function UpdateCheck() {
  const { L } = useLang();
  const { available, status, check, apply } = useUpdates();
  const checking = status === "checking" || status === "updating";
  return <section className="text-center text-sm">
    <button type="button" onClick={available ? apply : check} disabled={checking}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-bold text-neon-cyan">
      <RefreshCw className={checking ? "animate-spin" : ""} size={16} aria-hidden />
      {status === "updating" ? L("Actualizando…", "Updating…") : checking ? L("Comprobando…", "Checking…") : available
        ? L("Actualizar Passport", "Update Passport")
        : L("Buscar actualizaciones", "Check for updates")}
    </button>
    <p role="status" className="mt-1 text-slate-400">
      {status === "failed" ? L("Revisa tu conexión y vuelve a intentarlo.", "Check your connection and try again.")
        : available ? L("Hay una nueva versión. Al actualizar se recargará esta página.", "An update is available. Updating will reload this page.")
        : status === "current" ? L("Ya tienes la última versión.", "You’re up to date.") : null}
    </p>
  </section>;
}
