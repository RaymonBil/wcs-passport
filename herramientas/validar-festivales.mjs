// Revisa los datos de festivales y ciudades (campos, slugs, fechas, ciudades, valores permitidos) sin tocarlos. Uso: node herramientas/validar-festivales.mjs data
import { join } from "node:path";
import { ISO, args, isISODate, loadData, newOutDir, printList, rel, todayISO, writeNew } from "./_comun.mjs";

const USAGE = `Revisa los JSON de festivales y ciudades. No modifica nada.

Uso:   node herramientas/validar-festivales.mjs <carpeta-data> [--informe]
       --informe   guarda también la lista completa en salida/validacion-AAAA-MM-DD/
Salida: código 0 si no hay errores, 1 si hay errores (los avisos no bloquean).`;

const { input, opts } = args({ informe: { type: "boolean" } }, USAGE);
const { festivals, cities, files, parseErrors } = loadData(input);
const today = todayISO();

const errors = [...parseErrors];
const warnings = [];
const err = (f, msg) => errors.push(`${f.slug ?? `#${f._index}`} (${f._file}): ${msg}`);
const warn = (f, msg) => warnings.push(`${f.slug ?? `#${f._index}`} (${f._file}): ${msg}`);

const ENUMS = {
  region: ["espana", "europa"],
  dateStatus: ["confirmed", "tentative"],
  wsdc: ["registry", "trial", "listed", "none"],
  size: ["boutique", "mediano", "grande", "masivo"],
  teachersStatus: ["confirmed", "unconfirmed"],
};
const REQUIRED = ["slug", "name", "edition", "region", "country", "countryCode", "cityId", "coords", "start", "end", "dateStatus", "wsdc", "tags", "prices", "priceYear", "summary", "sources", "verified"];
const KNOWN = new Set([
  ...REQUIRED,
  "venue", "dateNote", "size", "beginner", "costLevel", "soldOut", "cancelled", "cancelNote", "priceRefEUR", "priceNote", "website",
  "organizer", "teachers", "teachersStatus", "teachersNote", "prevEdition", "description", "highlights", "levanteTip", "access", "_file", "_index",
]);
const isUrl = (s) => typeof s === "string" && /^https?:\/\/[^\s]+\.[^\s]+/.test(s);
const nonEmpty = (s) => typeof s === "string" && s.trim().length > 0;

const seenSlugs = new Map();
const seenNames = new Map();

for (const f of festivals) {
  for (const k of REQUIRED) if (f[k] === undefined || f[k] === null || f[k] === "") err(f, `falta el campo obligatorio «${k}»`);
  for (const k of Object.keys(f)) if (!KNOWN.has(k)) warn(f, `campo desconocido «${k}» (¿errata?)`);

  // Identidad
  if (f.slug !== undefined) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug)) err(f, `slug con formato no válido «${f.slug}» (solo minúsculas, números y guiones)`);
    if (seenSlugs.has(f.slug)) err(f, `slug duplicado (también en ${seenSlugs.get(f.slug)})`);
    seenSlugs.set(f.slug, f._file);
  }
  const nameKey = `${(f.name ?? "").toLowerCase().trim()}|${f.edition}`;
  if (seenNames.has(nameKey)) warn(f, `mismo nombre y edición que ${seenNames.get(nameKey)}: ¿festival repetido?`);
  seenNames.set(nameKey, f.slug);

  // Valores permitidos
  for (const [k, allowed] of Object.entries(ENUMS)) if (f[k] !== undefined && !allowed.includes(f[k])) err(f, `«${k}» = «${f[k]}» no es válido (${allowed.join(", ")})`);
  if (f.beginner !== undefined && !(Number.isInteger(f.beginner) && f.beginner >= 1 && f.beginner <= 5)) err(f, "«beginner» debe ser un entero de 1 a 5");
  if (f.costLevel !== undefined && !(Number.isInteger(f.costLevel) && f.costLevel >= 1 && f.costLevel <= 3)) err(f, "«costLevel» debe ser un entero de 1 a 3");
  if (f.countryCode !== undefined && !/^[A-Z]{2}(-[A-Z]{3})?$/.test(f.countryCode)) err(f, `«countryCode» «${f.countryCode}» no es un código ISO (p. ej. ES, GB-SCT)`);

  // Ciudad y mapa
  if (f.cityId !== undefined && !cities[f.cityId]) err(f, `«cityId» «${f.cityId}» no existe en cities.json`);
  if (f.coords !== undefined) {
    const [lat, lng] = Array.isArray(f.coords) ? f.coords : [];
    if (!(typeof lat === "number" && typeof lng === "number")) err(f, "«coords» debe ser [latitud, longitud] numéricos");
    else if (lat < 27 || lat > 72 || lng < -32 || lng > 60) err(f, `«coords» [${lat}, ${lng}] queda fuera de Europa (¿latitud y longitud al revés?)`);
  }

  // Fechas
  for (const k of ["start", "end", "verified"]) if (f[k] !== undefined && !isISODate(f[k])) err(f, `«${k}» «${f[k]}» no es una fecha AAAA-MM-DD`);
  if (isISODate(f.start) && isISODate(f.end)) {
    if (f.end < f.start) err(f, `termina (${f.end}) antes de empezar (${f.start})`);
    else if ((Date.parse(f.end) - Date.parse(f.start)) / 86_400_000 > 10) warn(f, `dura más de 10 días (${f.start} → ${f.end}): ¿fecha mal escrita?`);
    if (typeof f.edition === "string" && !f.edition.includes(f.start.slice(0, 4)) && !f.edition.includes(f.start.slice(2, 4)))
      warn(f, `la edición «${f.edition}» no coincide con el año de inicio ${f.start.slice(0, 4)}`);
    if (f.end < today && !f.cancelled) warn(f, `ya terminó (${f.end}): toca pasarlo a la edición siguiente`);
  }
  if (isISODate(f.verified) && f.verified > today) err(f, `«verified» (${f.verified}) es una fecha futura`);
  if (f.dateStatus === "tentative") {
    if (!nonEmpty(f.prevEdition)) err(f, "fecha estimada sin «prevEdition» (fechas reales de la edición anterior)");
    if (!nonEmpty(f.dateNote)) warn(f, "fecha estimada sin «dateNote» que explique de dónde sale");
  }
  if (f.dateStatus === "confirmed" && f.prevEdition) warn(f, "fecha confirmada pero conserva «prevEdition»: ¿sobra?");

  // Cancelación
  if (f.cancelled !== undefined && typeof f.cancelled !== "boolean") err(f, "«cancelled» debe ser true o false");
  if (f.cancelled && !nonEmpty(f.cancelNote)) err(f, "cancelado sin «cancelNote» que lo explique");
  if (!f.cancelled && f.cancelNote) warn(f, "tiene «cancelNote» pero no está marcado como cancelado");

  // Profesorado
  if (f.teachers !== undefined) {
    if (!Array.isArray(f.teachers) || !f.teachers.every(nonEmpty)) err(f, "«teachers» debe ser una lista de nombres");
    if (!f.teachersStatus) err(f, "hay «teachers» sin «teachersStatus» (confirmed / unconfirmed)");
    if (f.teachersStatus === "unconfirmed" && !nonEmpty(f.teachersNote)) warn(f, "profesorado sin confirmar y sin «teachersNote» que diga de qué edición es");
  } else if (f.teachersStatus) err(f, "«teachersStatus» sin lista de «teachers»");

  // Textos, precios y fuentes
  if (f.summary !== undefined && !(nonEmpty(f.summary?.es) && nonEmpty(f.summary?.en))) err(f, "«summary» necesita texto en «es» y «en»");
  if (f.prices !== undefined) {
    if (!Array.isArray(f.prices) || f.prices.length === 0) err(f, "«prices» debe ser una lista con al menos una línea (usa «Desconocido» si no hay dato)");
    else f.prices.forEach((p, i) => (!nonEmpty(p?.label) || !nonEmpty(p?.value)) && err(f, `precio n.º ${i + 1} sin «label» o «value»`));
  }
  if (f.priceRefEUR !== undefined && !(typeof f.priceRefEUR === "number" && f.priceRefEUR > 0 && f.priceRefEUR < 2000))
    err(f, `«priceRefEUR» (${f.priceRefEUR}) debe ser un número en euros`);
  if (f.website !== undefined && !isUrl(f.website)) err(f, `«website» no es una URL: «${f.website}»`);
  if (f.sources !== undefined) {
    if (!Array.isArray(f.sources) || f.sources.length === 0) err(f, "«sources» está vacío: añade al menos una URL consultada");
    else f.sources.forEach((s) => !isUrl(s) && err(f, `fuente que no es una URL: «${s}»`));
  }
  if (f.tags !== undefined && !Array.isArray(f.tags)) err(f, "«tags» debe ser una lista");
  if (f.highlights !== undefined && !Array.isArray(f.highlights)) err(f, "«highlights» debe ser una lista");
}

// Ciudades
const usedCities = new Set(festivals.map((f) => f.cityId));
for (const [id, c] of Object.entries(cities)) {
  if (!nonEmpty(c?.name) || !nonEmpty(c?.region)) errors.push(`ciudad ${id}: falta «name» o «region»`);
  if (!Array.isArray(c?.airports) || c.airports.some((a) => !/^[A-Z]{3}$/.test(a?.code ?? "") || !nonEmpty(a?.name)))
    errors.push(`ciudad ${id}: «airports» debe ser una lista con código IATA de 3 letras y nombre`);
  if (!usedCities.has(id)) warnings.push(`ciudad ${id}: no la usa ningún festival`);
}

// Resumen
const cancelled = festivals.filter((f) => f.cancelled).length;
const tentative = festivals.filter((f) => f.dateStatus === "tentative").length;
console.log(`Validación de ${rel(input)}: ${festivals.length} festivales en ${files.length} archivos, ${Object.keys(cities).length} ciudades.`);
console.log(`  ${festivals.length - tentative} con fecha confirmada · ${tentative} estimadas · ${cancelled} cancelados`);
printList("✗ ERRORES (hay que corregirlos)", errors);
printList("⚠ Avisos (revisar)", warnings, 10);

if (opts.informe && (errors.length || warnings.length)) {
  const dir = newOutDir(join(process.cwd(), "salida"), `validacion-${today}`);
  const p = writeNew(join(dir, "validacion.md"), `# Validación ${today}\n\n## Errores (${errors.length})\n\n${errors.map((e) => `- ${e}`).join("\n") || "Ninguno"}\n\n## Avisos (${warnings.length})\n\n${warnings.map((w) => `- ${w}`).join("\n") || "Ninguno"}\n`);
  console.log(`\nInforme completo: ${rel(p)}`);
}

console.log(`\n${errors.length ? `✗ ${errors.length} errores` : "✓ Sin errores"} · ${warnings.length} avisos`);
process.exit(errors.length ? 1 : 0);
