// Cada exportación publica un worker distinto. También se incluyen los recursos
// de la nueva interfaz para que pueda arrancar sin conexión tras la actualización.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = new URL("../out/", import.meta.url).pathname;
const { version } = JSON.parse(readFileSync(join(out, "version.json"), "utf8"));
const template = readFileSync(join(out, "sw.js"), "utf8");
const assets = readdirSync(join(out, "_next/static"), { recursive: true })
  .filter(name => /\.(js|css|woff2?|ttf)$/.test(name) && !name.startsWith("chunks/pages/"))
  .map(name => "_next/static/" + name.split(/[\\/]/).map(encodeURIComponent).join("/"));

if (!version || !assets.length || !template.includes("__RELEASE__") || !template.includes("/*ASSETS*/")) {
  throw new Error("No se pudo preparar la actualización del Passport");
}
writeFileSync(join(out, "sw.js"), template
  .replace("__RELEASE__", version)
  .replace("[/*ASSETS*/]", JSON.stringify(assets)));
console.log("Passport", version, "·", assets.length, "recursos de interfaz");
