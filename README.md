# West Coast Swing Passport 2027

Revista digital interactiva y app web instalable (PWA) con los festivales de West Coast Swing de España y Europa.
Edición Especial Levante West Coast Swing · Asociación Cultural LOBAILAO.

**Web publicada:** https://raymonbil.github.io/wcs-passport/

## Qué incluye

- **99 festivales de enero a diciembre de 2027**: fechas (confirmadas o, si aún no hay, las de la edición anterior), sede, organización, profesorado (confirmado o pendiente), tipo WSDC, precios cuando constan, distancia aproximada desde Madrid o Barcelona y fuentes.
- **Explorar:** buscador tolerante a erratas, filtros (país, mes, tipo, confirmados…), orden por fecha/distancia/precio y vista en **cuadrícula, lista o mapa**.
- **Agenda** mes a mes y **calendario suscribible** (`calendario.ics`) que se actualiza solo; botón «Al calendario» en cada festival (Google Calendar o `.ics`).
- **Mi Pasaporte:** favoritos, sellos de festivales asistidos (con estadísticas), checklist de maleta y presupuesto de temporada. Se guarda en el dispositivo.
- **Guía** para principiantes: WSDC, divisiones y puntos, primer Jack & Jill, ahorro, glosario.
- **Comunidad:** manifiesto, carta del editor, QR de redes y apoyo al proyecto.
- Español / inglés, compartir, QR por festival, instalable en el móvil y **funciona sin conexión**.
- **Datos abiertos** para otras apps e IAs: [`festivals.json`](https://raymonbil.github.io/wcs-passport/festivals.json) y [`llms.txt`](https://raymonbil.github.io/wcs-passport/llms.txt). Instrucciones para asistentes de código en [`AGENTS.md`](AGENTS.md).

## Editar los datos (sin tocar el diseño)

| Qué | Dónde |
|---|---|
| Festivales | `data/festivals/*.json` (un archivo por zona) |
| Guías de ciudad | `data/cities.json` (`cityId` de cada festival) |
| Enlaces, donaciones, email | `data/site.ts` (`donationUrl`, `contactEmail`) |
| Checklist de maleta | `data/checklist.ts` |

Cada festival tiene `dateStatus`: `confirmed` o `tentative` (fecha estimada; se muestra «Por confirmar»).
Al hacer push a `main`, la web se reconstruye y publica sola.

## Herramientas

| Herramienta | Para qué |
|---|---|
| `node herramientas/validar-festivales.mjs data` | Revisa los datos tras cada cambio |
| `node herramientas/lista-revision.mjs data` | Lista de fichas que conviene actualizar |
| `node herramientas/pasar-ediciones.mjs data` | Propone la edición siguiente de los festivales ya celebrados |
| `node herramientas/comprobar-web.mjs data` | Comprueba que la web publicada tiene tus datos |

Ninguna modifica los datos originales: los resultados van a `salida/`. Detalles en `CLAUDE.md`.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera ics/, calendario.ics, precache.json y el export estático en out/
```

## Estructura

```
app/
  page.tsx · Home.tsx        Inicio
  agenda/                    Agenda + suscripción al calendario
  explorar/                  Buscador, filtros y vistas
  festival/[slug]/           Ficha de cada festival (una página estática por festival)
  pasaporte/                 Favoritos, sellos, maleta, presupuesto
  guia/                      Guía para principiantes
  comunidad/                 Manifiesto, redes, apoyo
components/
  shell/                     Barra superior, navegación inferior, instalación PWA
  festival/                  Tarjetas, portada, mapa, acciones, presupuesto
  ui/                        shadcn/ui
lib/                         Tipos y datos, fechas, distancias, calendario, estado (zustand), idioma
scripts/generate-static.mjs  Genera los .ics y la lista de páginas para uso sin conexión
public/sw.js                 Service worker (modo offline)
```
