import type { Metadata } from "next";
import { Guide } from "./Guide";

export const metadata: Metadata = {
  title: "Guía del competidor principiante",
  description: "Cómo consultar las reglas del WSDC, preparar tu primer Jack & Jill y organizar el viaje. Incluye un glosario de West Coast Swing.",
};

export default function GuidePage() {
  return <Guide />;
}
