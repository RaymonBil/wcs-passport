"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePassport } from "@/lib/store";
import { withBase } from "@/lib/base-path";
import { InstallProvider } from "./InstallPrompt";
import { BottomNav } from "./BottomNav";
import { TopBar } from "./TopBar";

// Desde iOS 17.2, al instalar se copian las cookies, pero no localStorage.
// Esta marca local conserva solo la activación, nunca el correo ni el enlace.
const accessFlag = "wcs_passport_activated=1";

export function PassportShell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/\/$/, "");
  const isPublic = path === "/acceso" || path === "/unete" || path === "/privacidad";
  const active = usePassport(s => s.activated);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const hydrated = () => {
      const current = usePassport.getState();
      try {
        if (!current.activated && document.cookie.split(/;\s*/).includes(accessFlag)) current.activate();
      } catch { /* Cookies deshabilitadas: se mantiene el almacenamiento local. */ }
      setReady(true);
    };
    const off = usePassport.persist.onFinishHydration(hydrated);
    if (usePassport.persist.hasHydrated()) hydrated();
    return off;
  }, []);
  useEffect(() => {
    if (ready && active) {
      try {
        if (!document.cookie.split(/;\s*/).includes(accessFlag)) {
          document.cookie = `${accessFlag}; Path=${withBase("/")}; Max-Age=31536000; SameSite=Lax; Secure`;
        }
      } catch { /* El acceso local sigue funcionando. */ }
    }
    if (ready && !active && !isPublic) {
      const via = path.startsWith("/festival/") ? "festival" : "directo";
      window.location.replace(withBase("/acceso/?origen=" + via));
    }
  }, [ready, active, isPublic, path]);

  if (isPublic) return <main>{children}</main>;
  if (!ready || !active) return <main className="p-8 text-center"><a href={withBase("/unete/")}>Passport 2027</a></main>;
  return <InstallProvider>
    <TopBar />
    <main className="min-h-[100svh] pb-[calc(5rem+env(safe-area-inset-bottom))]">{children}</main>
    <BottomNav />
  </InstallProvider>;
}
