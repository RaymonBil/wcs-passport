# AGENTS.md — guía para asistentes de IA

West Coast Swing Passport 2027: app web estática (PWA) con los festivales de West Coast Swing de España y Europa, para la comunidad Levante West Coast Swing y la Asociación Cultural LOBAILAO. Interfaz en español (con traducción al inglés).

- Web publicada: https://passport.wcslevante.es/
- Datos abiertos (JSON): https://passport.wcslevante.es/festivals.json
- Resumen para LLMs: https://passport.wcslevante.es/llms.txt

## Stack

Next.js 15 (App Router, `output: "export"`), React 19, TypeScript 5, Tailwind CSS 3, shadcn/ui, Framer Motion, lucide-react, zustand (estado guardado en localStorage), Fuse.js (buscador), Leaflet/react-leaflet (mapa local de Natural Earth), react-qr-code. Sin backend.

## Comandos

```bash
npm install
npm run dev                                         # http://localhost:3000
npm run build   # export estático en out/, igual que en producción
```

`prebuild`/`predev` ejecutan `scripts/generate-static.mjs`, que genera en `public/` los archivos derivados de los datos (no se versionan): `ics/<slug>.ics`, `calendario.ics`, `precache.json`, `festivals.json` y `llms.txt`.

No hay suite de tests: verifica con el build y abriendo las páginas a 390 px de ancho (sin scroll horizontal).

Hay herramientas de línea de comandos en `herramientas/` para validar los datos, listar qué revisar, pasar ediciones al año siguiente y comprobar la web publicada: la sección «Herramientas» de `CLAUDE.md` dice cuándo y cómo correr cada una.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Festivales (fuente de verdad) | `data/festivals/*.json`, un archivo por zona |
| Guías de ciudad | `data/cities.json` (cada festival apunta con `cityId`) |
| Tipos y helpers de datos | `lib/festivals.ts` |
| Configuración (enlaces, donaciones) | `data/site.ts` |
| Páginas | `app/` (inicio, `agenda`, `explorar`, `festival/[slug]`, `pasaporte`, `guia`, `comunidad`, `unete` (captación de newsletter), `privacidad`) |
| Componentes | `components/shell` (navegación, PWA), `components/festival`, `components/ui` (shadcn) |
| Newsletter | `data/site.ts` → `newsletter` · Make 10378212. El enlace personal confirma la suscripción antes del alta en Acumbamail. La campaña requiere aprobación de Ray. |
| Service worker | `public/sw.js` |
| Despliegue | Cloudflare Pages publica `main` en la raíz del dominio. La rama `gh-pages` es histórica. |

## Reglas para editar datos de festivales

- Cada festival necesita un `slug` único y un `cityId` que exista en `data/cities.json`.
- `dateStatus`: `"confirmed"` solo si la fecha está publicada por el organizador o la WSDC; si no, usa `"tentative"`, pon en `prevEdition` las fechas reales de la edición anterior y sitúa la de 2027 en el mismo fin de semana.
- `cancelled` + `cancelNote`: edición de 2027 cancelada oficialmente por la organización. La ficha se mantiene, pero sale de la agenda, de «Próximos» y del calendario suscrito (como CANCELLED).
- `organizer`: solo si el evento lo publica. Si no consta, se omite.
- `teachers` + `teachersStatus`: `"confirmed"` solo si el equipo está publicado para 2027; si es de una edición anterior o sin año, `"unconfirmed"` y explícalo en `teachersNote`. Escribe los nombres tal y como los publica el evento.
- `size`, `beginner`, `costLevel`, `description`, `highlights`, `levanteTip` y `access` son opcionales: no los rellenes sin una fuente.
- `wsdc`: `"registry"`, `"trial"`, `"listed"` (aparece en el calendario WSDC sin indicar el tipo) o `"none"`. Solo eventos de West Coast Swing (no Lindy Hop, Balboa, etc.) y solo Europa.
- Precios: indica el año en `priceYear`. Si no hay dato, escribe «Desconocido»; nunca inventes cifras. `priceRefEUR` es el Full Pass aproximado en euros, para la calculadora.
- Añade las URLs consultadas en `sources` y actualiza `verified` (AAAA-MM-DD).
- Las rutas aéreas cambian por temporada: usa formulaciones prudentes («directo según temporada»).

## Convenciones de código

- Textos de la interfaz con `L("español", "english")` de `useLang()` (`lib/i18n.ts`).
- Estado persistente solo a través de `usePassport` (`lib/store.ts`); el acceso a localStorage va envuelto en try/catch.
- Rutas a archivos de `public/` con `withBase()` (`lib/base-path.ts`), para admitir vistas previas en subrutas. Para compartir enlaces públicos usa el dominio de `data/public-site.json`.
- Las clases de Tailwind pueden estar en `app`, `components`, `lib` y `data` (ver `tailwind.config.ts`).
- Mobile first: usa `grid-cols-1` explícito en las cuadrículas responsive para evitar desbordes en móvil.

## WCS Levante
Identidad visual vigente desde el 19 dic 2026: **WCS Levante v1.0**. El kit vive en el repo privado `RaymonBil/wcsl-cerebro`, carpeta `marca/WCS_Levante_v1/`.

«Antes de crear, editar o exportar cualquier diseño, lee íntegramente marca/WCS_Levante_v1/AGENTS.md, IDENTIDAD.md, CONTROL.md y MANIFIESTO.md de esa misma carpeta (en wcsl-cerebro). Abre y compara visualmente el PNG autorizado de 01_Logos. Si no puedes acceder a él, solicita el kit antes de diseñar. Aplica CONTROL.md al terminar.»

- Logo del Pack A, siempre el PNG original: WCS domina, LEVANTE pequeño abajo a la derecha, una sola onda magenta a violeta. Sin L añadida, sin texto central, eslogan ni ciudades dentro. No deduzcas la geometría de mockups ni acabados.
- Aplicado en la app (19 dic 2026): paleta WCS Levante en `app/globals.css` (variables `--c-*` para claro y oscuro), Space Grotesk local del kit en `app/fonts/` (OFL), logo PNG en el pie de inicio (`public/brand/`, copias 480×320 de 01_Claro y 02_Negro a 240 px sobre su mismo fondo, clase `.logo-wcs`). El icono de la app (PASSPORT 2027) es propio del Passport; no escribas las siglas WCS con una fuente imitando el logo.


## Criterio editorial y de producto
El valor real para quien baila guía cada decisión y fideliza. Una noticia debe permitir elegir una fecha, ahorrar dinero, descubrir un profesor o evitar un error de viaje. Consulta las fuentes del organizador, comprueba el año y explica qué cambia, para quién y hasta cuándo. Nunca presentes una primera lectura como novedad, ni una oferta vencida como actual. Omite las secciones vacías. Si no hay nada útil, propón saltar la edición. Distingue siempre publicidad y selección editorial. No prometas personalización por favoritos locales ni descuentos sin acuerdo.

Antes de preparar la newsletter, ejecuta `node herramientas/vigilar-festivales.mjs data`. Revisa a mano los cambios, errores y plazos, y consulta el criterio de marketing/embudo-passport-navidad.md. Ray revisa cada campaña antes de difundirla.

Fuente oficial de marca de WCS Levante aprobada el 19/12/2026: https://drive.google.com/drive/folders/108-PMw0J36hNhhPch_XP69mzQ3BwvL7Y. Contrasta los documentos y originales de 01_Logos con esta carpeta antes de diseñar. Conserva íntegros los PNG.
