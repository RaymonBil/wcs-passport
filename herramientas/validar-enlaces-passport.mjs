// Comprobar la exportación de producción con node herramientas/validar-enlaces-passport.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
const read = file => readFileSync(file, "utf8");
const { origin } = JSON.parse(read("data/public-site.json"));
const base = "https://passport.wcslevante.es";
assert.equal(origin, base, "Revisar el dominio de producción");
const catalogue = JSON.parse(read("out/festivals.json"));
assert.equal(catalogue.source, base);
const dates = read("out/calendario.ics").replace(/\r?\n /g, "");
for (const festival of catalogue.festivals) {
  const url = base + "/festival/" + festival.slug + "/";
  assert.equal(festival.url, url);
  const event = read("out/ics/" + festival.slug + ".ics").replace(/\r?\n /g, "");
  assert.ok(event.includes("URL:" + url), festival.slug);
  if (!festival.cancelled) assert.ok(dates.includes("URL:" + url), festival.slug);
}
assert.ok(read("out/llms.txt").includes(base + "/festivals.json"));
for (const route of ["unete", "privacidad"]) {
  const html = read("out/" + route + "/index.html");
  assert.ok(html.includes('href="/_next/'), "La producción debe compilarse en la raíz");
}
let share = false;
for (const file of readdirSync("out", { recursive: true })) {
  if (!/\.(js|html|txt|ics|json)$/.test(file)) continue;
  const text = read(join("out", file));
  assert.ok(!/raymonbil\.github\.io|\/solo-prueba|demo-v3\.js/i.test(text), "Destino obsoleto o de prueba en " + file);
  if (text.includes(base) && text.includes("/unete/?origen=amigos")) share = true;
}
assert.ok(share, "No se encontró la invitación pública en el código generado");
console.log("Enlaces de producción correctos · " + catalogue.festivals.length + " fichas y calendarios");
