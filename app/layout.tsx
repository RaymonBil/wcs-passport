import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { BottomNav } from "@/components/shell/BottomNav";
import { Hydrator } from "@/components/shell/Hydrator";
import { InstallProvider } from "@/components/shell/InstallPrompt";
import { TopBar } from "@/components/shell/TopBar";
import { withBase } from "@/lib/base-path";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["600", "700", "800", "900"], display: "swap" });

const THEME_INIT = `try{if(localStorage.getItem("wcsl-theme")==="oscuro"){document.documentElement.classList.add("dark");var m=document.querySelectorAll('meta[name="theme-color"]');m.forEach(function(x){x.setAttribute("content","#020617")})}}catch(e){}`;

export const metadata: Metadata = {
  title: { default: "West Coast Swing Passport 2027", template: "%s · WCS Passport" },
  description:
    "Calendario 2027 de West Coast Swing en España y Europa, de enero a diciembre: fechas, sedes, organización, profesorado confirmado, buscador, agenda y pasaporte. Edición Especial Levante West Coast Swing | LOBAILAO.",
  applicationName: "WCS Passport",
  appleWebApp: { capable: true, title: "WCS Passport", statusBarStyle: "default" },
  manifest: withBase("/manifest.webmanifest"),
  icons: {
    icon: [
      { url: withBase("/icon.svg"), type: "image/svg+xml" },
      { url: withBase("/icon-192.png"), sizes: "192x192", type: "image/png" },
    ],
    apple: { url: withBase("/apple-touch-icon.png"), sizes: "180x180" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F5F2" },
    { media: "(prefers-color-scheme: dark)", color: "#F7F5F2" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* Tema: claro por defecto; oscuro solo si la persona lo eligió (misma clave que el resto de apps WCSL) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="overflow-x-hidden">
        <InstallProvider>
          <TopBar />
          <main className="min-h-[100svh] pb-[calc(5rem+env(safe-area-inset-bottom))]">{children}</main>
          <BottomNav />
        </InstallProvider>
        <Hydrator />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
