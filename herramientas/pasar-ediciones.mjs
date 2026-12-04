// Propone la edición siguiente de los festivales ya celebrados (mismo fin de semana, fecha «por confirmar») en una carpeta nueva, sin tocar los datos. Uso: node herramientas/pasar-ediciones.mjs data [--hoy AAAA-MM-DD]
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { addDays, args, daysBetween, isISODate, loadData, newOutDir, printList, rel, todayISO, writeNew } from "./_comun.mjs";

const USAGE = `Propone la edición siguiente de los festivales que ya han terminado. No modifica los datos originales.

Uso:   node herramientas/pasar-ediciones.mjs <carpeta-data> [--hoy AAAA-MM-DD] [--incluir-cancelados]
       --hoy                 se pasan los festivales que terminaron antes de esta fecha (por defecto, hoy)
       --incluir-cancelados  pasa también los cancelados (la edición nueva sale sin la marca de cancelado)
Reglas: mismo fin de semana del año siguiente (+52 semanas, mismo día de la semana); los eventos de fin de año
        (de diciembre a enero) conservan las mismas fechas. La edición nueva queda «tentative» con prevEdition.
Resultado: salida/ediciones-AAAA-MM-DD/ con festivals/*.json (copias completas), cities.json y cambios.md.
Para aplicar: revisa cambios.md, valida esa carpeta y copia sus festivals/*.json sobre data/festivals/.`;

const { input, opts } = args({ hoy: { type: "string" }, "incluir-cancelados": { type: "boolean" } }, USAGE);
const today = opts.hoy ?? todayISO();
if (!isISODate(today)) {
  console.error("--hoy debe ser AAAA-MM-DD");
  process.exit(2);
}
const { festivals, files, festDir, parseErrors } = loadData(input);
if (parseErrors.length) {
  console.error(`✗ Hay archivos ilegibles: ${parseErrors.join("; ")}. Corre antes validar-festivales.`);
  process.exit(1);
}

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const parts = (iso) => ({ y: +iso.slice(0, 4), m: +iso.slice(5, 7) - 1, d: +iso.slice(8, 10) });

/** «9–12 jul 2026», «30 oct – 2 nov 2026», «30 dic 2026 – 3 ene 2027» (mismo formato que los datos). */
function rangeText(start, end) {
  const s = parts(start);
  const e = parts(end);
  if (s.y !== e.y) return `${s.d} ${MONTHS[s.m]} ${s.y} – ${e.d} ${MONTHS[e.m]} ${e.y}`;
  if (s.m !== e.m) return `${s.d} ${MONTHS[s.m]} – ${e.d} ${MONTHS[e.m]} ${e.y}`;
  return `${s.d}–${e.d} ${MONTHS[s.m]} ${s.y}`;
}

/** «2027» → «2028»; «2026–27» → «2027–28». */
function nextEdition(ed) {
  const m = /^(\d{4})(?:[–-](\d{2}))?$/.exec(ed);
  if (!m) return null;
  const y = +m[1] + 1;
  return m[2] ? `${y}–${String(y + 1).slice(2)}` : String(y);
}

const plusOneYear = (iso) => `${+iso.slice(0, 4) + 1}${iso.slice(4)}`;

const toRoll = festivals.filter((f) => f.end < today && (!f.cancelled || opts["incluir-cancelados"]));
const sameName = (a, b) => a.name.trim().toLowerCase() === b.name.trim().toLowerCase();
const alreadyThere = [];
const skippedCancelled = festivals.filter((f) => f.end < today && f.cancelled && !opts["incluir-cancelados"]);
const problems = [];
const changes = [];
const updated = new Map(); // slug → festival nuevo

for (const f of toRoll) {
  const edition = nextEdition(f.edition);
  if (!edition) {
    problems.push(`${f.slug}: no sé calcular la edición siguiente de «${f.edition}»`);
    continue;
  }
  const existing = festivals.find((o) => o !== f && sameName(o, f) && o.edition === edition);
  if (existing) {
    alreadyThere.push(`${f.name} ${f.edition} (${f.slug}): la edición ${edition} ya existe como «${existing.slug}»; la antigua se puede retirar`);
    continue;
  }
  const yearEnd = f.start.slice(0, 4) !== f.end.slice(0, 4);
  const start = yearEnd ? plusOneYear(f.start) : addDays(f.start, 364);
  const end = yearEnd ? plusOneYear(f.end) : addDays(start, daysBetween(f.start, f.end));
  const prevEdition = rangeText(f.start, f.end);

  const next = { ...f, edition, start, end, dateStatus: "tentative", prevEdition };
  next.dateNote = yearEnd
    ? `Fechas de la edición ${edition} sin publicar; mostramos las mismas fechas de fin de año que en ${f.edition}.`
    : `Fechas de ${edition} sin publicar; mostramos el mismo fin de semana que en la edición anterior.`;
  delete next.soldOut;
  if (next.cancelled) {
    delete next.cancelled;
    delete next.cancelNote;
  }
  if (f.teachersStatus === "confirmed") {
    next.teachersStatus = "unconfirmed";
    next.teachersNote = `Profesorado de la edición ${f.edition}; el de ${edition} aún no se ha publicado.`;
  }
  updated.set(f.slug, next);
  changes.push({ f, next, yearEnd });
}

if (changes.length === 0) {
  console.log(`Ediciones a ${today}: ningún festival terminado que pasar. No se ha creado ninguna carpeta.`);
  printList("Ya tienen la edición siguiente (retirar la antigua si quieres)", alreadyThere);
  printList("Cancelados no pasados (decide tú)", skippedCancelled.map((f) => `${f.name} (${f.slug})`));
  printList("✗ No se pudieron pasar", problems);
  process.exit(problems.length ? 1 : 0);
}

// Copias completas de los archivos en <salida>/festivals + cities.json: la carpeta se puede validar tal cual.
const dir = newOutDir(join(process.cwd(), "salida"), `ediciones-${today}`);
mkdirSync(join(dir, "festivals"));
copyFileSync(join(input, "cities.json"), join(dir, "cities.json"));
const touchedFiles = new Set(changes.map((c) => c.f._file));
for (const file of files) {
  const original = JSON.parse(readFileSync(join(festDir, file), "utf8"));
  const out = original.map((f) => updated.get(f.slug) ?? f);
  writeFileSync(join(dir, "festivals", file), `${JSON.stringify(out, null, 2)}\n`);
}

const report = [
  `# Propuesta de ediciones siguientes · ${today}`,
  "",
  `${changes.length} festivales terminados antes del ${today} pasan a su edición siguiente con fecha «por confirmar».`,
  "",
  "**Antes de aplicar**, comprueba en cada uno que el festival sigue existiendo y, si ya ha publicado la fecha nueva, ponla y cambia `dateStatus` a `confirmed`.",
  "",
  "| Festival | Edición | Antes | Propuesta | Regla |",
  "|---|---|---|---|---|",
  ...changes.map(({ f, next, yearEnd }) => `| ${f.name} (${f.slug}) | ${f.edition} → ${next.edition} | ${f.start} → ${f.end} | ${next.start} → ${next.end} | ${yearEnd ? "mismas fechas (fin de año)" : "mismo fin de semana"} |`),
  "",
  ...(alreadyThere.length ? ["## Ya tienen ficha de la edición siguiente (no se tocan)", "", ...alreadyThere.map((x) => `- ${x}`), ""] : []),
  ...(skippedCancelled.length ? ["## Cancelados que no se pasan", "", ...skippedCancelled.map((f) => `- ${f.name} (${f.slug}): decide si habrá edición siguiente; si sí, vuelve a correr con --incluir-cancelados`), ""] : []),
  "## Cómo aplicarlo",
  "",
  `1. Revisa esta tabla. 2. Comprueba la propuesta: \`node herramientas/validar-festivales.mjs ${rel(dir)}\`. 3. Copia los .json de \`${rel(dir)}/festivals/\` sobre \`data/festivals/\`. 4. Vuelve a validar con \`data\`.`,
  "",
];
const reportPath = writeNew(join(dir, "cambios.md"), report.join("\n"));

console.log(`Ediciones a ${today}: ${changes.length} festivales pasan a la edición siguiente (en ${touchedFiles.size} archivos).`);
printList("Propuestos", changes.map(({ f, next }) => `${f.name}: ${f.start} → ${next.start} (${next.edition})`), 12);
printList("Ya tienen la edición siguiente (retirar la antigua si quieres)", alreadyThere);
printList("Cancelados no pasados (decide tú)", skippedCancelled.map((f) => `${f.name} (${f.slug})`));
printList("✗ No se pudieron pasar", problems);
console.log(`\nPropuesta en ${rel(dir)}/ (festivals/ con los ${files.length} archivos + ${rel(reportPath).split(/[\\/]/).pop()}). Los datos originales no se han tocado.`);
console.log(`Siguiente paso: node herramientas/validar-festivales.mjs ${rel(dir)}`);
if (problems.length) process.exit(1);
