# West Coast Swing Passport 2027

Revista digital interactiva y app web instalable (PWA) con los festivales de West Coast Swing de España y Europa.
Edición Especial Levante West Coast Swing · Asociación Cultural LOBAILAO.

**Web publicada:** https://passport.wcslevante.es/

## Qué incluye

- **101 ediciones no canceladas en 20 países para la temporada 2027**: fechas confirmadas o estimadas a partir de la edición anterior, sede, organización, profesorado (confirmado o pendiente), tipo WSDC, precios cuando constan, distancia aproximada desde Madrid o Barcelona y fuentes.
- **Explorar:** buscador tolerante a erratas, filtros (país, mes, tipo, confirmados…), orden por fecha/distancia/precio y vista en **cuadrícula, lista o mapa**.
- **Agenda** mes a mes y **calendario suscribible** (`calendario.ics`) que se actualiza cuando la aplicación lo sincroniza. Botón «Al calendario» en las ediciones no canceladas (Google Calendar o `.ics`).
- **Mi Pasaporte:** favoritos, sellos de festivales asistidos (con estadísticas), checklist de maleta y presupuesto de temporada. Se guarda en el dispositivo.
- **Guía** para principiantes: WSDC, divisiones y puntos, primer Jack & Jill, ahorro, glosario.
- **Comunidad:** manifiesto y carta del editor, también disponibles en Inicio, y códigos QR de la comunidad.
- Español / inglés, compartir, QR por festival, instalable en el móvil y **funciona sin conexión**.
- **Datos abiertos** para otras apps e IAs: [`festivals.json`](https://passport.wcslevante.es/festivals.json) y [`llms.txt`](https://passport.wcslevante.es/llms.txt). Instrucciones para asistentes de código en [`AGENTS.md`](AGENTS.md).

## Editar los datos (sin tocar el diseño)

| Qué | Dónde |
|---|---|
| Festivales | `data/festivals/*.json` (un archivo por zona) |
| Guías de ciudad | `data/cities.json` (`cityId` de cada festival) |
| Enlaces y contacto | `data/site.ts` (`links`, `contactEmail`) |
| Checklist de maleta | `data/checklist.ts` |

Cada festival tiene `dateStatus`: `confirmed` o `tentative` (fecha estimada; se muestra «Por confirmar»).
Cloudflare Pages publica desde `main` en la raíz del dominio, con `npm run build` y la carpeta `out/`. Deja `NEXT_PUBLIC_BASE_PATH` vacío en producción. La URL pública para compartir, calendarios y catálogo se define en `data/public-site.json`.

## Herramientas

| Herramienta | Para qué |
|---|---|
| `node herramientas/validar-festivales.mjs data` | Revisa los datos tras cada cambio |
| `node herramientas/lista-revision.mjs data` | Lista de fichas que conviene actualizar |
| `node herramientas/pasar-ediciones.mjs data` | Propone la edición siguiente de los festivales ya celebrados |
| `node herramientas/comprobar-web.mjs data` | Comprueba que la web publicada tiene tus datos |
| `node herramientas/validar-enlaces-passport.mjs` | Tras compilar en la raíz, verifica los enlaces de WhatsApp, las fichas y los calendarios |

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


## Captación y acceso

`/unete/` recibe solicitudes y enlaces personales y `/privacidad/` es pública. Make valida el enlace durante 48 horas. La guía vuelve a abrirse en el navegador activado mediante el estado local de Zustand. El acceso es una medida de captación. El repositorio, el catálogo público y los archivos estáticos de Cloudflare Pages son abiertos. Para confidencialidad o revocación por usuario haría falta servir el contenido desde un origen autenticado.

El funcionamiento y el criterio de revisión están en [marketing](marketing/embudo-passport-navidad.md). El contenido de `marketing/historico` se conserva solo como referencia.

- `node herramientas/vigilar-festivales.mjs data --plan` muestra la selección mensual. Sin `--plan` lee las webs públicas. En entornos con proxy usa Node 24 con `--use-env-proxy`. Conserva la carpeta local salida para comparar ejecuciones.
- `node herramientas/segmento-passport.mjs make.json --lista estados.json` cruza dos listas JSON en local. La primera contiene registros de Make (datos directos o bajo data). La segunda requiere email y estado actual activo/active, con baja y rebote booleanos opcionales. Cualquier estado contradictorio excluye al contacto. Incluye las bajas manuales por correo antes de cruzar. Guarda entradas y resultados solo en una ubicación privada, jamás en Git. No reimportes contactos dados de baja. Confirma la supresión también en Acumbamail justo antes de cada envío.


## Cómo se actualiza una instalación

Publica los cambios en `main` y mantén `npm run build` como comando de despliegue. El prebuild genera `version.json` y el postbuild prepara `out/sw.js` con el mismo identificador y los recursos de la nueva versión. No hay que editar la versión a mano.

Passport comprueba la versión al abrirse, al volver a primer plano, al recuperar la conexión y cada 30 minutos mientras está visible. «Buscar actualizaciones» está al final de Inicio. Si se detecta una versión diferente, «Actualizar» recarga la página a petición de la persona. Las preferencias, favoritos y presupuestos se conservan en el almacenamiento local de esa instalación. Con la app cerrada no hay comprobaciones programadas.

Tras publicar, comprueba que la versión de `/version.json` coincide con la de `/sw.js` y que al recargar la app se muestra «Ya tienes la última versión» en la comprobación manual.
