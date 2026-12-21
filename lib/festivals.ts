import espanaPortugal from "@/data/festivals/01-espana-portugal.json";
import francia from "@/data/festivals/02-francia.json";
import reinoUnido from "@/data/festivals/03-reino-unido-irlanda.json";
import centro from "@/data/festivals/04-centro-europa-italia.json";
import esteNordicos from "@/data/festivals/05-este-nordicos.json";
import citiesData from "@/data/cities.json";

export type WsdcType = "registry" | "trial" | "listed" | "none";
export type FestivalSize = "boutique" | "mediano" | "grande" | "masivo";

export interface PriceLine {
  label: string;
  value: string;
}

export interface Festival {
  slug: string;
  name: string;
  edition: string;
  region: "espana" | "europa";
  country: string;
  countryCode: string;
  cityId: string;
  /** Sede. Si no se conoce, se omite (la interfaz muestra «Por anunciar»). */
  venue?: string;
  coords: [number, number];
  start: string;
  end: string;
  dateStatus: "confirmed" | "tentative";
  dateNote?: string;
  wsdc: WsdcType;
  /** Valoraciones editoriales: solo en fichas revisadas a mano; en las demás se omiten. */
  size?: FestivalSize;
  tags: string[];
  beginner?: number;
  costLevel?: number;
  soldOut?: boolean;
  /** Edición de 2027 cancelada por la organización: la ficha se mantiene con el aviso, pero sale de la agenda y de «Próximos». */
  cancelled?: boolean;
  cancelNote?: string;
  prices: PriceLine[];
  priceYear: string;
  priceRefEUR?: number;
  priceNote?: string;
  website?: string;
  /** Organización o personas que organizan, tal y como lo publica el evento. Se omite si no consta. */
  organizer?: string;
  teachers?: string[];
  /** «confirmed»: equipo publicado para la edición de 2027. «unconfirmed»: lista de una edición anterior o sin año. */
  teachersStatus?: "confirmed" | "unconfirmed";
  teachersNote?: string;
  /** Fechas reales de la edición anterior cuando las de 2027 aún no se han publicado. */
  prevEdition?: string;
  summary: { es: string; en: string };
  description?: string;
  highlights?: string[];
  /** Consejo práctico (opcional). */
  levanteTip?: string;
  access?: string;
  sources: string[];
  verified: string;
}

export interface City {
  name: string;
  region: string;
  intro?: string;
  culture?: string[];
  food?: string[];
  climate?: string;
  airports: { code: string; name: string; distance?: string }[];
  train?: string;
  fromSpain?: { madrid?: string; barcelona?: string };
}

export const cities = citiesData as Record<string, City>;

export const festivals: Festival[] = (
  [...espanaPortugal, ...francia, ...reinoUnido, ...centro, ...esteNordicos] as Festival[]
).sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name));

export const getFestival = (slug: string) => festivals.find((f) => f.slug === slug);
export const getCity = (f: Festival) => cities[f.cityId];

/** ISO yyyy-mm-dd del día local. */
export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const isPast = (f: Festival, today: string) => f.end < today;
export const isOngoing = (f: Festival, today: string) => f.start <= today && f.end >= today;

export const upcoming = (today: string) => festivals.filter((f) => !f.cancelled && !isPast(f, today));
/** Festivales que se celebran (sin los cancelados). */
export const activeFestivals = festivals.filter((f) => !f.cancelled);

export const nights = (f: Festival) =>
  Math.max(1, Math.round((Date.parse(f.end) - Date.parse(f.start)) / 86_400_000));

// Conservamos la bandera escocesa en las fichas. Para el recuento, GB-SCT pertenece a GB.
export const countryCount = (items: Festival[]) =>
  new Set(items.map(f => f.countryCode.split("-")[0])).size;

export const countryName = (f: Festival) => f.countryCode === "GB-SCT" ? "Reino Unido" : f.country;
export const countries = Array.from(new Set(festivals.map(countryName))).sort((a, b) => a.localeCompare(b, "es"));

/** Emoji de bandera a partir del código ISO (con soporte para Escocia). */
export function flagEmoji(code: string) {
  if (code === "GB-SCT") return "🏴󠁧󠁢󠁳󠁣󠁴󠁿";
  return code
    .slice(0, 2)
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

export const wsdcLabel: Record<WsdcType, { es: string; en: string }> = {
  registry: { es: "WSDC Registry", en: "WSDC Registry" },
  trial: { es: "WSDC Trial", en: "WSDC Trial" },
  listed: { es: "WSDC", en: "WSDC" },
  none: { es: "WSDC sin verificar", en: "WSDC unverified" },
};

export const sizeLabel: Record<FestivalSize, { es: string; en: string }> = {
  boutique: { es: "Boutique", en: "Boutique" },
  mediano: { es: "Mediano", en: "Medium" },
  grande: { es: "Grande", en: "Large" },
  masivo: { es: "Masivo", en: "Huge" },
};

export const costSymbol = (level?: number) => (level ? "€".repeat(Math.min(3, Math.max(1, level))) : "—");

/** Degradado de portada determinista por festival, siempre dentro de la paleta de la marca. */
const POSTER_GRADIENTS = [
  "from-cyan-500 via-sky-600 to-fuchsia-600",
  "from-fuchsia-600 via-purple-600 to-cyan-500",
  "from-violet-600 via-fuchsia-500 to-amber-400",
  "from-emerald-500 via-cyan-600 to-indigo-600",
  "from-rose-500 via-fuchsia-600 to-indigo-700",
  "from-sky-500 via-indigo-600 to-fuchsia-500",
];

export function posterGradient(slug: string) {
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return POSTER_GRADIENTS[h % POSTER_GRADIENTS.length];
}
