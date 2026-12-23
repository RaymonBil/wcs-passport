// Comprueba que la web publicada tiene los mismos festivales y fechas que tus datos locales (no publica ni cambia nada). Uso: node herramientas/comprobar-web.mjs data [--web URL-o-archivo]
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { args, loadData, newOutDir, printList, rel, todayISO, writeNew } from "./_comun.mjs";

const { origin } = JSON.parse(readFileSync(new URL("../data/public-site.json", import.meta.url), "utf8"));
const PUBLISHED = new URL("/festivals.json", origin).href;
const USAGE = `Compara tus datos locales con los publicados en la web. No publica ni modifica nada.

Uso:   node herramientas/comprobar-web.mjs <carpeta-data> [--web <URL o archivo festivals.json>]
       --web  por defecto ${PUBLISHED}
Salida: código 0 si la web coincide, 1 si hay diferencias (recién subido, espera 2 minutos y repite).`;

const { input, opts } = args({ web: { type: "string" } }, USAGE);
const source = opts.web ?? PUBLISHED;
const { festivals, parseErrors } = loadData(input);
if (parseErrors.length) {
  console.error(`✗ Hay archivos locales ilegibles: ${parseErrors.join("; ")}. Corre antes validar-festivales.`);
  process.exit(1);
}

let published;
try {
  if (/^https?:\/\//.test(source)) {
    const res = await fetch(`${source}${source.includes("?") ? "&" : "?"}t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`la web respondió ${res.status}`);
    published = await res.json();
  } else {
    if (!existsSync(source)) throw new Error(`no existe el archivo ${source}`);
    published = JSON.parse(readFileSync(source, "utf8"));
  }
} catch (e) {
  console.error(`✗ No he podido leer los datos publicados (${source}): ${e.cause?.code ?? e.message}`);
  process.exit(2);
}
const remote = Array.isArray(published) ? published : published.festivals;
if (!Array.isArray(remote)) {
  console.error("✗ El archivo publicado no tiene la lista «festivals».");
  process.exit(2);
}

const FIELDS = ["name", "edition", "start", "end", "dateStatus", "wsdc", "venue", "cancelled", "website", "priceRefEUR"];
const local = new Map(festivals.map((f) => [f.slug, f]));
const web = new Map(remote.map((f) => [f.slug, f]));

const missing = [...local.keys()].filter((s) => !web.has(s)); // en local, aún no publicados
const extra = [...web.keys()].filter((s) => !local.has(s)); // publicados, ya no están en local
const changed = [];
for (const [slug, f] of local) {
  const w = web.get(slug);
  if (!w) continue;
  for (const k of FIELDS) {
    const a = f[k] ?? null;
    const b = w[k] ?? null;
    if (JSON.stringify(a) !== JSON.stringify(b)) changed.push(`${slug} · ${k}: web «${b ?? "—"}» → local «${a ?? "—"}»`);
  }
}

const total = missing.length + extra.length + changed.length;
const when = published.generated ? ` (publicado el ${published.generated.slice(0, 16).replace("T", " ")} UTC)` : "";
console.log(`Web: ${remote.length} festivales${when} · Local: ${festivals.length} festivales.`);
printList("Sin publicar todavía (están en local, no en la web)", missing);
printList("Solo en la web (ya no están en local)", extra);
printList("Datos distintos", changed);

if (total > 15) {
  const dir = newOutDir(join(process.cwd(), "salida"), `comprobar-web-${todayISO()}`);
  const p = writeNew(
    join(dir, "diferencias.md"),
    `# Web vs local · ${todayISO()}\n\nFuente: ${source}\n\n## Sin publicar\n${missing.map((s) => `- ${s}`).join("\n") || "Nada"}\n\n## Solo en la web\n${extra.map((s) => `- ${s}`).join("\n") || "Nada"}\n\n## Distintos\n${changed.map((s) => `- ${s}`).join("\n") || "Nada"}\n`
  );
  console.log(`\nInforme completo: ${rel(p)}`);
}

console.log(total ? `\n✗ ${total} diferencias: la web aún no refleja tus datos (si acabas de subir, espera 2 minutos y repite).` : "\n✓ La web publicada coincide con tus datos locales.");
process.exit(total ? 1 : 0);
