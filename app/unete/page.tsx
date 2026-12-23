import type { Metadata } from "next";
import { Join } from "./Join";

export const metadata: Metadata = {
  title: "Recibe tu Passport 2027 gratis",
  description: "Recibe gratis el Passport 2027 al suscribirte a nuestra newsletter mensual de WCS Levante. Ideas para practicar West Coast Swing, baile social y festivales.",
  referrer: "no-referrer",
};

export default function JoinPage() {
  return <Join />;
}
