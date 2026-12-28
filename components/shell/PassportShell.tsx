"use client";

import { usePathname } from "next/navigation";
import { UpdateProvider } from "./Updates";
import { InstallProvider } from "./InstallPrompt";
import { BottomNav } from "./BottomNav";
import { TopBar } from "./TopBar";

export function PassportShell({ children }: { children: React.ReactNode }) {
  const path = usePathname().replace(/\/$/, "");
  if (path === "/unete" || path === "/privacidad") return <main>{children}</main>;

  // La guía se abre incluso en un navegador nuevo o con el almacenamiento bloqueado.
  // La confirmación del boletín se procesa aparte, únicamente desde el enlace del correo.
  return <UpdateProvider><InstallProvider>
    <TopBar />
    <main className="min-h-[100svh] pb-[calc(5rem+env(safe-area-inset-bottom))]">{children}</main>
    <BottomNav />
  </InstallProvider></UpdateProvider>;
}
