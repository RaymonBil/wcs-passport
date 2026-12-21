import type { Metadata } from "next";
import { Community } from "./Community";

export const metadata: Metadata = {
  title: "Comunidad",
  description: "Manifiesto de WCS Levante, carta del editor y enlaces de la comunidad.",
};

export default function CommunityPage() {
  return <Community />;
}
