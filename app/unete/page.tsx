import type { Metadata } from "next";
import { Join } from "./Join";

export const metadata: Metadata = {
  title: "Recibe tu Passport 2027 gratis",
  description: "Inscripciones, pases early bird, profes y fechas de festivales europeos. Suscríbete a la newsletter mensual de WCS Levante y recibe tu Passport por correo.",
  referrer: "no-referrer",
};

export default function JoinPage() {
  return <Join />;
}
