import type { Metadata } from "next";
import { Join } from "./Join";

export const metadata: Metadata = {
  title: "Únete: recibe las novedades del Passport",
  description:
    "El WCS Passport es gratis: festivales de West Coast Swing de España y Europa con ficha clara, buscador, mapa, agenda y pasaporte. Suscríbete a la newsletter de WCSL para recibir contenido sobre West y cada novedad de la app.",
};

export default function JoinPage() {
  return <Join />;
}
