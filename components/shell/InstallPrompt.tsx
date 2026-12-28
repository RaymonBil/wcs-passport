"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AlignLeft, ChevronDown, Check, Download, PlusSquare, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { withBase } from "@/lib/base-path";
import publicSite from "@/data/public-site.json";
import { usePassport } from "@/lib/store";
import { useLang } from "@/lib/i18n";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type Device = "iPhone" | "Android" | "Windows" | "Mac";
const devices: Device[] = ["iPhone", "Android", "Windows", "Mac"];
type Platform = { device: Device; chromeIOS?: boolean; legacyIOS?: boolean };

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua) || (ua.includes("Mac") && navigator.maxTouchPoints > 1)) {
    const version = ua.match(/OS (\d+)[_.](\d+)/);
    const legacyIOS = !!version && (+version[1] < 16 || (+version[1] === 16 && +version[2] < 4));
    return { device: "iPhone", chromeIOS: !legacyIOS && /CriOS\//.test(ua), legacyIOS };
  }
  return { device: /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : "Windows" };
}

const Ctx = createContext<{
  platform: Platform | null;
  canInstall: boolean;
  install: (() => void) | null;
}>({ platform: null, canInstall: false, install: null });

const chromeURL = "googlechromes://" + new URL(publicSite.origin).host + "/";

export function InstallProvider({ children }: { children: React.ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [standalone, setStandalone] = useState(true);
  const notice = usePassport(s => s.installNotice);
  const setNotice = usePassport(s => s.setInstallNotice);

  useEffect(() => {
    setPlatform(detectPlatform());
    const display = window.matchMedia("(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)");
    const inApp = () => display.matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const onInstalled = () => {
      setDeferred(null);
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
    if (!deferred) return;
    setDeferred(null);
    // Si el navegador no abre el diálogo, las instrucciones siguen visibles.
    void deferred.prompt().catch(() => {});
  }, [deferred]);

  const canInstall = notice === "show" && !standalone && !!platform;
  return (
    <Ctx.Provider value={{ canInstall, platform, install: deferred && canInstall ? install : null }}>
      {children}
    </Ctx.Provider>
  );
}

export function InstallGuide({ reference = false }: { reference?: boolean }) {
  const { L } = useLang();
  const { canInstall, platform, install } = useContext(Ctx);
  const [selected, setSelected] = useState<Device | null>(null);
  const device = selected ?? platform?.device ?? "iPhone";
  if (!reference && !canInstall) return null;
  return (
    <details className="group/install text-sm">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-center gap-2 px-2 font-semibold text-slate-300 [&::-webkit-details-marker]:hidden">
        <Download size={17} aria-hidden />
        {reference ? L("Guía de instalación", "Installation guide") : L("Cómo instalar Passport", "How to install Passport")}
        <ChevronDown size={16} aria-hidden className="transition-transform group-open/install:rotate-180" />
      </summary>
      <div className="border-t px-3 py-3 sm:px-5">
        <div role="group" aria-label={L("Dispositivo", "Device")} className="mb-4 grid grid-cols-4 gap-1 rounded-xl bg-muted p-1">
          {devices.map(name => (
            <button type="button" key={name} onClick={() => setSelected(name)} aria-pressed={name === device}
              className="min-h-11 rounded-lg text-xs font-bold aria-pressed:bg-card aria-pressed:text-cyan-300 aria-pressed:shadow-sm sm:text-sm">
              {name}
            </button>
          ))}
        </div>
        {install && device === platform?.device && (
          <Button className="mb-4 w-full" onClick={install}><Download />{L("Instalar Passport", "Install Passport")}</Button>
        )}
        {device === "iPhone"
          ? <IOSSteps chrome={!!platform?.chromeIOS} legacy={!!platform?.legacyIOS} here={platform?.device === "iPhone"} />
          : <DeviceSteps device={device} />}
        {!reference && (
          <button type="button" className="mt-2 min-h-11 w-full text-sm text-slate-400 underline"
            onClick={() => usePassport.getState().setInstallNotice("dismissed")}>
            {L("Ya lo tengo en inicio · Ocultar aviso", "Already on my home screen · Hide this reminder")}
          </button>
        )}
      </div>
    </details>
  );
}

function DeviceSteps({ device }: { device: Exclude<Device, "iPhone"> }) {
  const { L } = useLang();
  const steps = {
    Android: [
      L("Abre Passport en Chrome y toca los tres puntos ⋮.", "Open Passport in Chrome and tap the three dots ⋮."),
      L("Elige «Añadir a pantalla de inicio» o «Instalar aplicación».", "Choose “Add to Home screen” or “Install app”."),
      L("Pulsa «Instalar» y confirma. Si solo aparece «Crear acceso directo», puedes usarlo para guardar el enlace.", "Tap “Install” and confirm. If you only see “Create shortcut”, use it to save the link."),
    ],
    Windows: [
      L("Abre Passport en Chrome o Microsoft Edge.", "Open Passport in Chrome or Microsoft Edge."),
      L("Pulsa el icono de instalación a la derecha de la barra de direcciones y confirma con «Instalar».", "Click the install icon on the right of the address bar, then “Install”."),
      L("Si falta el icono, en Chrome abre ⋮ → «Enviar, guardar y compartir» → «Instalar página como aplicación». En Edge busca «Aplicaciones» en el menú ⋯.", "If the icon is missing, in Chrome choose ⋮ → “Cast, save and share” → “Install page as app”. In Edge, look for “Apps” in the ⋯ menu."),
    ],
    Mac: [
      L("En macOS Sonoma 14 o posterior, abre Passport en Safari.", "On macOS Sonoma 14 or later, open Passport in Safari."),
      L("Elige «Archivo» → «Añadir al Dock» y pulsa «Añadir».", "Choose “File” → “Add to Dock”, then “Add”."),
      L("También puedes usar Chrome. Pulsa el icono de instalación en la barra de direcciones y confirma con «Instalar».", "You can also use Chrome. Click the install icon in the address bar and confirm with “Install”."),
    ],
  };
  return <ol className="ml-5 list-decimal space-y-3 leading-relaxed text-slate-300 marker:font-bold marker:text-cyan-300">
    {steps[device].map(step => <li key={step} className="pl-1">{step}</li>)}
  </ol>;
}

function IOSSteps({ chrome, legacy, here }: { chrome: boolean; legacy: boolean; here: boolean }) {
  const { L, lang } = useLang();
  const steps = [
    ...(!chrome ? [{
      Icon: AlignLeft,
      text: L("Toca las tres líneas junto a la dirección si «Compartir» está oculto.", "In Safari, tap the three lines beside the address. If you see Share, start there."),
    }] : []),
    { Icon: Share, text: chrome
      ? L("Toca Compartir en la barra de Chrome.", "Tap Share in the Chrome toolbar.")
      : L("Toca «Compartir».", "Tap “Share”.") },
    { Icon: ChevronDown, text: L("Toca «Ver más» si aparece.", "Tap “More” if shown at the end of the actions row.") },
    { Icon: PlusSquare, text: L("Desliza hacia arriba y toca «Añadir a pantalla de inicio».", "Swipe up and tap “Add to Home Screen”.") },
    { Icon: Check, text: L("Activa «Abrir como app web» si aparece y toca «Añadir».", "Turn on “Open as Web App” if shown and tap “Add”.") },
  ];
  return <>
    <h3 className="mb-2 font-bold">{chrome ? "Chrome" : "Safari"}</h3>
    <ol className="space-y-3 text-sm text-slate-300">
      {steps.map(({ Icon, text }, i) => <li key={i} className="flex items-start gap-3">
        <Icon className="h-5 w-5 shrink-0 text-neon-cyan" aria-hidden />
        <span><b>{i + 1}.</b> {text}</span>
      </li>)}
    </ol>
    <div className="mt-3 border-t text-sm text-slate-300">
      {!chrome && !legacy && <details>
        <summary className="min-h-11 cursor-pointer py-3 font-bold">{L("Usar Chrome en iPhone", "Use Chrome on iPhone")}</summary>
        <p>{L("En iOS 16.4 o posterior, toca el icono Compartir en la barra de Chrome. Continúa desde el paso 3.", "In iOS 16.4 or later, tap Share in the Chrome toolbar. Continue from step 3.")}</p>
      </details>}
      {lang === "es" && <a className="inline-flex min-h-11 items-center font-bold text-neon-cyan underline"
        href={withBase("/guia-iphone.png")} target="_blank" rel="noopener noreferrer">Ver guía visual de Safari</a>}
      <details>
        <summary className="min-h-11 cursor-pointer py-3 font-bold">{L("¿Falta «Añadir a pantalla de inicio»?", "Missing “Add to Home Screen”?")}</summary>
        <p>{L("Al final de la lista, toca «Editar acciones» y añade esa opción.", "At the bottom of the list, tap “Edit Actions” to add the option.")}</p>
        {!chrome && !legacy && here && <>
          <p className="mt-2">{L("Si sigue sin aparecer y tienes Chrome, prueba allí.", "If it’s still missing and Chrome is installed, try it there.")}</p>
          <Button asChild className="mt-3 w-full">
            <a href={chromeURL}>{L("Abrir en Chrome", "Open in Chrome")}</a>
          </Button>
        </>}
      </details>
    </div>
  </>;
}
