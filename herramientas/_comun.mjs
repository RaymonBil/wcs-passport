// Funciones compartidas por las herramientas (no se ejecuta sola): leer datos, fechas y escribir resultados sin sobrescribir.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, extname, join, resolve } from "node:path";
import { parseArgs } from "node:util";

/** Lee argumentos: el primero sin guion es la entrada; el resto, opciones. */
export function args(options, usage) {
  try {
    const { values, positionals } = parseArgs({ options: { ...options, ayuda: { type: "boolean", short: "h" } }, allowPositionals: true });
    if (values.ayuda || positionals.length === 0) {
      console.log(usage);
      process.exit(values.ayuda ? 0 : 2);
    }
    return { input: resolve(positionals[0]), opts: values };
  } catch (e) {
    console.error(`Argumentos no válidos: ${e.message}\n\n${usage}`);
    process.exit(2);
  }
}

/** Carga la carpeta de datos (la que contiene festivals/ y cities.json). Nunca modifica nada. */
export function loadData(dataDir) {
  if (!existsSync(dataDir) || !statSync(dataDir).isDirectory()) fail(`No existe la carpeta de datos: ${dataDir}`);
  const festDir = join(dataDir, "festivals");
  if (!existsSync(festDir)) fail(`No encuentro ${festDir}. Pasa la carpeta «data» del proyecto.`);
  const files = readdirSync(festDir).filter((f) => extname(f) === ".json").sort();
  const festivals = [];
  const parseErrors = [];
  for (const file of files) {
    try {
      const list = JSON.parse(readFileSync(join(festDir, file), "utf8"));
      if (!Array.isArray(list)) throw new Error("el archivo no contiene una lista");
      list.forEach((f, i) => festivals.push({ ...f, _file: file, _index: i }));
    } catch (e) {
      parseErrors.push(`${file}: JSON no válido (${e.message})`);
    }
  }
  let cities = {};
  const citiesPath = join(dataDir, "cities.json");
  try {
    cities = JSON.parse(readFileSync(citiesPath, "utf8"));
  } catch (e) {
    parseErrors.push(`cities.json: ${existsSync(citiesPath) ? `JSON no válido (${e.message})` : "no existe"}`);
  }
  return { festivals, cities, files, festDir, parseErrors };
}

export function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exit(2);
}

export const ISO = /^\d{4}-\d{2}-\d{2}$/;
export const isISODate = (s) => typeof s === "string" && ISO.test(s) && !Number.isNaN(Date.parse(`${s}T12:00:00Z`));

export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function addDays(iso, days) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const daysBetween = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86_400_000);

/** Crea una carpeta de salida nueva; si ya existe, añade un sufijo (-2, -3…) para no sobrescribir nada. */
export function newOutDir(base, name) {
  mkdirSync(base, { recursive: true });
  let dir = join(base, name);
  for (let n = 2; existsSync(dir); n++) dir = join(base, `${name}-${n}`);
  mkdirSync(dir, { recursive: true });
  return dir;
}

/** Escribe un archivo nuevo; nunca reemplaza uno existente. */
export function writeNew(path, content) {
  let p = path;
  for (let n = 2; existsSync(p); n++) p = path.replace(/(\.[^.]+)$/, `-${n}$1`);
  writeFileSync(p, content);
  return p;
}

/** Quita los campos internos (_file, _index) antes de guardar. */
export const clean = ({ _file, _index, ...f }) => f;

/** Muestra como mucho `max` líneas y resume el resto. */
export function printList(title, items, max = 15) {
  if (!items.length) return;
  console.log(`\n${title} (${items.length}):`);
  items.slice(0, max).forEach((x) => console.log(`  - ${x}`));
  if (items.length > max) console.log(`  … y ${items.length - max} más (ver el informe completo)`);
}

export const rel = (p) => {
  const r = p.replace(process.cwd(), "").replace(/^[\\/]/, "");
  return r || basename(p);
};
