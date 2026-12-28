import type { Metadata } from "next";
import { Home } from "../Home";
import { Access } from "./Access";

export const metadata: Metadata = {
  title: "Accede a tu Passport 2027",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default function AccessPage() {
  return <><Access /><Home /></>;
}
