"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlignLeft, ChevronDown, Check, Download, PlusSquare, Share, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { withBase } from "@/lib/base-path";
import publicSite from "@/data/public-site.json";
import { usePassport } from "@/lib/store";
import { useLang } from "@/lib/i18n";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface InstallCtx {
  canInstall: boolean;
  isIOS: boolean;
  install: () => void;
}

const Ctx = createContext<InstallCtx>({ canInstall: false, isIOS: false, install: () => {} });
export const useInstall = () => useContext(Ctx);

// En iOS, el menú Compartir del navegador es el único que puede añadir la app.
// Para pasar a Chrome se usa la URL pública. Nunca se reenvía el enlace personal.
const chromeURL = "googlechromes://" + new URL(publicSite.origin).host + "/acceso/";

type Platform = "ios" | "ios-chrome" | "ios-legacy" | "android" | "other";

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua) || (ua.includes("Mac") && navigator.maxTouchPoints > 1)) {
    const version = ua.match(/OS (\d+)[_.](\d+)/);
    if (version && (+version[1] < 16 || (+version[1] === 16 && +version[2] < 4))) return "ios-legacy";
    return /CriOS\//.test(ua) ? "ios-chrome" : "ios";
  }
  return /Android/.test(ua) ? "android" : "other";
}

export function InstallProvider({ children }: { children: React.ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [platform, setPlatform] = useState<Platform>("other");
  const isIOS = platform.startsWith("ios");
  const [standalone, setStandalone] = useState(true);
  const notice = usePassport(s => s.installNotice);
  const setNotice = usePassport(s => s.setInstallNotice);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    setPlatform(detectPlatform());
    const display = window.matchMedia("(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)");
    const inApp = () => display.matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const onInstalled = () => {
      setDeferred(null);
      setSheet(false);
      if (usePassport.getState().installNotice === "show") setNotice("installed");
    };
    const syncMode = () => {
      const installed = inApp();
      setStandalone(installed);
      if (installed) onInstalled();
    };
    const onPrompt = (e: Event) => {
      e.preventDefault();
      if (inApp() || usePassport.getState().installNotice === "dismissed") return;
      // Chrome puede volver a ofrecer la instalación tras desinstalar la app.
      if (usePassport.getState().installNotice === "installed") setNotice("show");
      setDeferred(e as BeforeInstallPromptEvent);
    };
    syncMode();
    display.addEventListener?.("change", syncMode);
    window.addEventListener("pageshow", syncMode);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      display.removeEventListener?.("change", syncMode);
      window.removeEventListener("pageshow", syncMode);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [setNotice]);

  const install = useCallback(() => {
    if (deferred) {
      setDeferred(null);
      try {
        void deferred.prompt().then(() => deferred.userChoice).catch(() => setSheet(true));
      } catch {
        setSheet(true);
      }
    } else {
      setSheet(true);
    }
  }, [deferred]);

  const canInstall = notice === "show" && !standalone && (!!deferred || isIOS || platform === "android");

  return (
    <Ctx.Provider value={{ canInstall, isIOS, install }}>
      {children}
      <InstallSheet open={canInstall && sheet} onClose={() => setSheet(false)} platform={platform} />
    </Ctx.Provider>
  );
}

function InstallSheet({ open, onClose, platform }: { open: boolean; onClose: () => void; platform: Platform }) {
  const { L } = useLang();
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-title"
            className="glass max-h-[90svh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-slate-950/95 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:rounded-3xl"
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h2 id="install-title" className="font-display text-xl font-bold">
                {L("Añade Passport al inicio", "Add the Passport to your home screen")}
              </h2>
              <button onClick={onClose} aria-label={L("Cerrar", "Close")} className="rounded-full p-1 text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            {platform.startsWith("ios") ? (
              <IOSSteps platform={platform} />
            ) : (
              <p className="text-sm text-slate-300">
                {platform === "android"
                  ? L("En Chrome, toca ⋮ y elige «Añadir a pantalla de inicio». Después pulsa «Instalar» y confirma.", "In Chrome, tap ⋮ and choose “Add to Home screen”. Then tap “Install” and confirm.")
                  : L("Abre el menú del navegador y elige «Instalar aplicación».", "Open the browser menu and choose “Install app”.")}
              </p>
            )}
            <Button className="mt-3 w-full" onClick={onClose}>
              {platform.startsWith("ios") ? L("Volver a Passport", "Back to Passport") : L("Entendido", "Got it")}
            </Button>
            <button type="button" className="mt-1 min-h-11 w-full text-sm text-slate-400 underline"
              onClick={() => {
                onClose();
                usePassport.getState().setInstallNotice("dismissed");
              }}>
              {L("Ya lo tengo en inicio · Ocultar aviso", "Already on my home screen · Hide this reminder")}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function IOSSteps({ platform }: { platform: Platform }) {
  const { L, lang } = useLang();
  const chrome = platform === "ios-chrome";
  const steps = [
    ...(!chrome ? [{
      Icon: AlignLeft,
      text: L("En Safari, toca las tres líneas junto a la dirección. Si ves Compartir, empieza ahí.", "In Safari, tap the three lines beside the address. If you see Share, start there."),
    }] : []),
    { Icon: Share, text: chrome
      ? L("Toca Compartir en la barra de Chrome.", "Tap Share in the Chrome toolbar.")
      : L("Toca «Compartir».", "Tap “Share”.") },
    { Icon: ChevronDown, text: L("Toca «Ver más» si aparece al final de la fila de acciones.", "Tap “More” if shown at the end of the actions row.") },
    { Icon: PlusSquare, text: L("Desliza hacia arriba y toca «Añadir a pantalla de inicio».", "Swipe up and tap “Add to Home Screen”.") },
    { Icon: Check, text: L("Activa «Abrir como app web» si aparece y toca «Añadir».", "Turn on “Open as Web App” if shown and tap “Add”.") },
  ];
  return <>
    <ol className="space-y-3 text-sm text-slate-300">
      {steps.map(({ Icon, text }, i) => <li key={i} className="flex items-start gap-3">
        <Icon className="h-5 w-5 shrink-0 text-neon-cyan" aria-hidden />
        <span><b>{i + 1}.</b> {text}</span>
      </li>)}
    </ol>
    <div className="mt-4 border-t pt-3 text-sm text-slate-300">
      {!chrome && lang === "es" && <a className="mb-2 inline-block py-1 font-bold text-neon-cyan underline"
        href={withBase("/guia-iphone.png")} target="_blank" rel="noopener noreferrer">Ver guía visual de Safari</a>}
      <details>
        <summary className="cursor-pointer py-2 font-bold">{L("¿Falta «Añadir a pantalla de inicio»?", "Missing “Add to Home Screen”?")}</summary>
        <p>{L("Al final de la lista, toca «Editar acciones» y añade esa opción.", "At the bottom of the list, tap “Edit Actions” to add the option.")}</p>
        {platform === "ios" && <>
          <p className="mt-2">{L("Si sigue sin aparecer y tienes Chrome, prueba allí.", "If it’s still missing and Chrome is installed, try it there.")}</p>
          <Button asChild className="mt-3 w-full">
            <a href={chromeURL}>{L("Abrir en Chrome", "Open in Chrome")}</a>
          </Button>
        </>}
      </details>
    </div>
  </>;
}

export function InstallButton({ className }: { className?: string }) {
  const { canInstall, isIOS, install } = useInstall();
  const { L } = useLang();
  if (!canInstall) return null;
  return (
    <Button size="sm" variant="outline" onClick={install} className={className}>
      {isIOS ? L("Cómo instalar", "How to install") : <><Download /> {L("Instalar", "Install")}</>}
    </Button>
  );
}
