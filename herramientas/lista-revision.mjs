// Informe de qué fichas de festivales conviene revisar (fechas estimadas, precios o profesorado sin confirmar, datos antiguos). Uso: node herramientas/lista-revision.mjs data [--dias 60] [--hoy AAAA-MM-DD]
import { join } from "node:path";
import { args, daysBetween, isISODate, loadData, newOutDir, printList, rel, todayISO, writeNew } from "./_comun.mjs";

const USAGE = `Genera la lista de fichas que conviene revisar. No modifica los datos.

Uso:   node herramientas/lista-revision.mjs <carpeta-data> [--dias 60] [--hoy AAAA-MM-DD] [--proximos 120]
       --dias      verificaciones más antiguas que esto se consideran caducadas (por defecto 60)
       --proximos  ventana en días para marcar como urgente lo que se celebra pronto (por defecto 120)
       --hoy       fecha de referencia (por defecto, hoy)
Resultado: salida/revision-AAAA-MM-DD/revision.md (lista completa, lista para pegar a una IA).`;

const { input, opts } = args({ dias: { type: "string" }, proximos: { type: "string" }, hoy: { type: "string" } }, USAGE);
const today = opts.hoy ?? todayISO();
if (!isISODate(today)) {
  console.error("--hoy debe ser AAAA-MM-DD");
  process.exit(2);
}
const staleDays = Number(opts.dias ?? 60);
const soonDays = Number(opts.proximos ?? 120);
const { festivals, parseErrors } = loadData(input);
if (parseErrors.length) {
  console.error(`✗ Hay archivos ilegibles: ${parseErrors.join("; ")}. Corre antes validar-festivales.`);
  process.exit(1);
}

const unknownPrice = (f) => f.priceRefEUR === undefined && f.prices.some((p) => /desconocid|unknown|precios por anunciar/i.test(p.value));
const active = festivals.filter((f) => !f.cancelled);

const checks = [
  { id: "pasado", title: "Ya celebrados: pasar a la edición siguiente (herramientas/pasar-ediciones.mjs)", test: (f) => f.end < today },
  { id: "fecha", title: "Fecha estimada: buscar la fecha oficial", test: (f) => f.dateStatus === "tentative" && f.end >= today },
  { id: "precio", title: "Precio desconocido", test: (f) => unknownPrice(f) && f.end >= today },
  { id: "profes", title: "Profesorado sin confirmar para esta edición", test: (f) => f.teachersStatus === "unconfirmed" && f.end >= today },
  { id: "sede", title: "Sin sede", test: (f) => !f.venue && f.end >= today },
  { id: "web", title: "Sin web oficial", test: (f) => !f.website },
  { id: "caducado", title: `Verificado hace más de ${staleDays} días`, test: (f) => daysBetween(f.verified, today) > staleDays && f.end >= today },
];

const byCheck = Object.fromEntries(checks.map((c) => [c.id, active.filter(c.test)]));
const pending = (f) => checks.filter((c) => c.test(f)).map((c) => c.id);

// Urgente: se celebra pronto y aún le falta la fecha, el precio o la sede.
const urgent = active
  .filter((f) => f.start >= today && daysBetween(today, f.start) <= soonDays)
  .filter((f) => pending(f).some((p) => ["fecha", "precio", "sede"].includes(p)))
  .sort((a, b) => a.start.localeCompare(b.start));

const line = (f) => `${f.name} ${f.edition} (${f.slug}) · ${f.start} · ${pending(f).join(", ")}`;

// Informe completo
const sections = [
  `# Lista de revisión · ${today}`,
  "",
  `${active.length} festivales activos (${festivals.length - active.length} cancelados no se revisan).`,
  "",
  `## Urgente: se celebran en los próximos ${soonDays} días y les falta información (${urgent.length})`,
  "",
  ...(urgent.length ? urgent.map((f) => `- ${line(f)}${f.website ? ` — ${f.website}` : ""}`) : ["Nada urgente."]),
  "",
  ...checks.flatMap((c) => [
    `## ${c.title} (${byCheck[c.id].length})`,
    "",
    ...(byCheck[c.id].length ? byCheck[c.id].map((f) => `- ${f.name} ${f.edition} (${f.slug}) · ${f.start}${f.website ? ` — ${f.website}` : ""}`) : ["Nada."]),
    "",
  ]),
  "## Cómo usar esta lista",
  "",
  "Pásale una sección a la IA con esta instrucción: «Busca en la web oficial de cada festival los datos que faltan; actualiza solo lo que encuentres publicado, con su fuente en `sources` y `verified` de hoy; lo que no encuentres, déjalo como está». Después corre `node herramientas/validar-festivales.mjs data`.",
  "",
];
const dir = newOutDir(join(process.cwd(), "salida"), `revision-${today}`);
const path = writeNew(join(dir, "revision.md"), sections.join("\n"));

// Resumen corto
console.log(`Revisión a ${today}: ${active.length} festivales activos.`);
for (const c of checks) console.log(`  ${String(byCheck[c.id].length).padStart(3)} · ${c.title}`);
printList(`Urgente (próximos ${soonDays} días con datos pendientes)`, urgent.map(line), 10);
console.log(`\nInforme completo: ${rel(path)}`);
