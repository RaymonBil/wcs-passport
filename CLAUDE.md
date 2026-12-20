@AGENTS.md

## Herramientas

Están en `herramientas/` (Node.js, sin dependencias; funcionan igual en Windows). No hace falta leer su código: córrelas desde la raíz del proyecto y lee solo lo que imprimen. Nunca modifican los datos originales; lo que generan va a `salida/` (ignorada por git).

- Después de cambiar cualquier dato de `data/` (festivales o ciudades), y antes de compilar o subir, corre `node herramientas/validar-festivales.mjs data` y no sigas hasta que diga «Sin errores» (código 0). Con `--informe` guarda la lista completa.
- Antes de decidir a mano qué festivales investigar o actualizar, corre `node herramientas/lista-revision.mjs data` y trabaja sobre el informe que deja en `salida/revision-AAAA-MM-DD/revision.md` (empieza por la sección «Urgente»).
- Antes de pasar a mano un festival ya celebrado a su edición siguiente, corre `node herramientas/pasar-ediciones.mjs data`: deja la propuesta en `salida/ediciones-AAAA-MM-DD/`. Valídala con `node herramientas/validar-festivales.mjs salida/ediciones-AAAA-MM-DD`, enseña `cambios.md` al usuario y solo con su visto bueno copia `festivals/*.json` sobre `data/festivals/`. Confirmar que el festival sigue existiendo es decisión del usuario.
- Después de subir cambios a `main`, en vez de comprobar la web a mano corre `node herramientas/comprobar-web.mjs data` (espera unos 2 minutos al despliegue). Si la web no es accesible desde el entorno, descarga el publicado con `gh api "repos/RaymonBil/wcs-passport/contents/festivals.json?ref=gh-pages" -H "Accept: application/vnd.github.raw" > <archivo>` y pásalo con `--web <archivo>`.

Cada herramienta muestra su ayuda con `--ayuda`.

- Antes de buscar novedades del Passport a mano, corre `node herramientas/vigilar-festivales.mjs data`. Lee el informe y verifica las noticias en las webs oficiales antes de redactar.
- Antes de seleccionar destinatarios a mano, corre `node herramientas/segmento-passport.mjs make.json --lista estados.json` con datos actuales y revisa el resultado privado. No se envía nada.
