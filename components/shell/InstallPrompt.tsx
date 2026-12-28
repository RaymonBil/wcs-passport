"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, PlusSquare, Share, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import publicSite from "@/data/public-site.json";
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
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    setPlatform(detectPlatform());
    setStandalone(
      window.matchMedia("(display-mode: standalone)").matches ||
        (navigator as Navigator & { standalone?: boolean }).standalone === true
    );
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferred(null);
      setSheet(false);
      setStandalone(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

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

  const canInstall = !standalone && (!!deferred || isIOS || platform === "android");

  return (
    <Ctx.Provider value={{ canInstall, isIOS, install }}>
      {children}
      <InstallSheet open={sheet} onClose={() => setSheet(false)} platform={platform} />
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
              <>
                <ol className="space-y-4 text-sm text-slate-300">
                  <li className="flex items-center gap-3">
                    <Share className="h-6 w-6 shrink-0 text-neon-cyan" aria-hidden />
                    <span>{platform === "ios-chrome"
                      ? L("1. Toca Compartir en la barra de Chrome.", "1. Tap Share in the Chrome toolbar.")
                      : platform === "ios-legacy"
                      ? L("1. En esta versión de iOS, abre Passport en Safari y toca Compartir.", "1. On this iOS version, open Passport in Safari and tap Share.")
                      : L("1. Toca Compartir en la barra del navegador. Es el cuadrado con la flecha hacia arriba.", "1. Tap Share in the browser toolbar. Look for the square with the upward arrow.")}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <PlusSquare className="h-6 w-6 shrink-0 text-neon-magenta" aria-hidden />
                    <span>{L("2. Baja por el menú y toca «Añadir a pantalla de inicio».", "2. Scroll down and tap “Add to Home Screen”.")}</span>
                  </li>
                  <li className="pl-9">{L("3. Si ves «Abrir como app web», déjalo activado. Pulsa «Añadir».", "3. If you see “Open as Web App”, keep it on. Tap “Add”.")}</li>
                </ol>
                <div className="mt-4 border-t pt-3 text-sm text-slate-300">
                  <p>{L("¿No aparece la opción? Busca «Editar acciones» al final del menú.", "Option missing? Look for “Edit Actions” at the bottom of the menu.")}</p>
                  {platform === "ios" && <>
                    <p className="mt-2">{L("Si sigue sin aparecer y tienes Chrome, prueba allí.", "If it’s still missing and Chrome is installed, try it there.")}</p>
                    <Button asChild className="mt-3 w-full">
                      <a href={chromeURL}>{L("Abrir en Chrome", "Open in Chrome")}</a>
                    </Button>
                  </>}
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-300">
                {platform === "android"
                  ? L("En Chrome, toca ⋮ y elige «Añadir a pantalla de inicio». Después pulsa «Instalar» y confirma.", "In Chrome, tap ⋮ and choose “Add to Home screen”. Then tap “Install” and confirm.")
                  : L("Abre el menú del navegador y elige «Instalar aplicación».", "Open the browser menu and choose “Install app”.")}
              </p>
            )}
            <Button variant={platform === "ios" ? "ghost" : "default"} className="mt-3 w-full" onClick={onClose}>
              {L("Entendido", "Got it")}
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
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
