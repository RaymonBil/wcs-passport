# Passport · Nota histórica del 20 de diciembre de 2026

> Esta nota documenta la versión anterior. Para el acceso por confirmación, el segmento y el boletín, consulta [la operativa vigente](embudo-passport-navidad.md). El dominio oficial es https://passport.wcslevante.es/.

## Qué está hecho y publicado
- Landing `/unete` (app/unete/Join.tsx + NewsletterForm.tsx) con el mensaje de regalo de Navidad.
- Formulario → webhook de Make (escenario 10373955 «WCSL | Passport · Alta en la newsletter») → Acumbamail, lista maestra 1202529, y bienvenida ES/EN desde info@wcslevante.es. Probado de principio a fin.
- Calculadora con gastos personalizados ilimitados, marca «Añadido a tu calendario», filtros solo Todos/España/Europa/Favoritos.
- `marketing/campana-navidad.html` (mail a la base) y `marketing/embudo-passport-navidad.md` (segmentos y textos de redes).
- **La campaña a la base NO se ha enviado.**

## Cambio de estrategia pedido (sin hacer)
Ray quiere un lead magnet de verdad: **el regalo se da a cambio del email**, no un enlace abierto.
- Página de «venta» (`/unete`) cuyo único objetivo es captar el dato. Fricción mínima.
- Campos: email, nombre, código postal, perfil (y poco más). Una casilla «Acepto la Política de privacidad». Fuera lo demás (país/provincia/comunidad/terceros, o reducirlo al mínimo).
- El acceso al Passport llega en el email de bienvenida (enlace a la app + cómo instalarla).
- Todos los CTA (campaña, redes, WhatsApp, CTA de Inicio) deben apuntar a `/unete`, no a la app.
- Decidir si la app sigue abierta para quien llegue por otro lado (recomendado: sí, la puerta está en la promoción, no en la app) o si se protege.

## Qué tocar para aplicarlo
1. `app/unete/Join.tsx` y `NewsletterForm.tsx`: reescribir como página de captación (titular, 3 beneficios, formulario arriba, botón «Quiero mi Passport»).
2. Make 10373955: el correo de bienvenida pasa a ser la entrega del regalo (botón «Abrir mi Passport» + instalar en el móvil). Ajustar el mapeo si cambian los campos.
3. `marketing/campana-navidad.html`: el CTA principal enlaza a `/unete`.
4. `marketing/embudo-passport-navidad.md`: cambiar los enlaces de los textos de redes a `/unete`.
5. Compilar (`NEXT_PUBLIC_BASE_PATH=/wcs-passport npm run build`), probar a 390 px y subir a `main`.
