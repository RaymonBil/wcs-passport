import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { Hydrator } from "@/components/shell/Hydrator";
import { PassportShell } from "@/components/shell/PassportShell";
import { withBase } from "@/lib/base-path";
import "./globals.css";

// Space Grotesk del kit WCS Levante v1.0 (licencia OFL en app/fonts/OFL.txt)
const grotesk = localFont({
  src: [
    { path: "./fonts/SpaceGrotesk_400Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/SpaceGrotesk_700Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-grotesk",
  display: "swap",
});

const THEME_INIT = `try{if(localStorage.getItem("wcsl-theme")==="oscuro"){document.documentElement.classList.add("dark");var m=document.querySelectorAll('meta[name="theme-color"]');m.forEach(function(x){x.setAttribute("content","#130B20")})}}catch(e){}`;

export const metadata: Metadata = {
  title: { default: "West Coast Swing Passport 2027", template: "%s · WCS Passport" },
  description:
    "Calendario 2027 de West Coast Swing en España y Europa, de enero a diciembre: fechas, sedes, organización, profesorado confirmado, buscador, agenda y pasaporte. Edición Especial WCS Levante | LOBAILAO.",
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
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#FFFFFF" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={grotesk.variable} suppressHydrationWarning>
      <head>
        {/* Los primeros correos enlazaban al formulario. Conserva el fragmento privado sin enviarlo al servidor. */}
        <script dangerouslySetInnerHTML={{ __html: `if (/\\/unete\\/?$/.test(location.pathname) && location.hash.startsWith('#acceso=')) location.replace(location.pathname.replace(/unete\\/?$/, 'acceso/') + location.hash);` }} />
        {/* Tema: claro por defecto; oscuro solo si la persona lo eligió (misma clave que el resto de apps WCSL) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="overflow-x-hidden">
        <PassportShell>{children}</PassportShell>
        <Hydrator />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
