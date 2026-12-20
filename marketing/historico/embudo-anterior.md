# Embudo «West Coast Swing Passport 2027 · Regalo de Navidad»

Última actualización: 20 de diciembre de 2026.

## Cómo funciona

1. **Entrada**: redes, WhatsApp, la campaña a la lista y los avisos dentro de la app llevan a la landing
   👉 https://raymonbil.github.io/wcs-passport/unete/
2. **Formulario** (landing «Únete»): email, nombre, país, código postal (solo España; detecta provincia y comunidad), perfil, consentimiento newsletter (obligatorio) y consentimiento terceros (opcional). Lleva una trampa anti-bots.
3. **Make** – escenario «WCSL | Passport · Alta en la newsletter (regalo de Navidad)» (id 10373955):
   - comprueba clave, trampa, email y consentimiento;
   - da de alta en Acumbamail, en la lista **LWCS | Lista maestra · Comunidad** (1202529). **No modifica a quien ya estaba en la lista**;
   - responde a la web («¡Ya eres parte!»);
   - envía el **correo de bienvenida** desde info@wcslevante.es: «🎄 Tu regalo de Navidad: el West Coast Swing Passport 2027» (en inglés si la persona usaba la app en inglés).
4. **Después**: la persona recibe la newsletter de WCSL de siempre más los avisos de novedades del Passport.

Probado de punta a punta el 20-dic-2026 con un correo de prueba (alta, campos y bienvenida en ES y EN). El contacto de prueba se borró.

### Dónde queda cada dato en Acumbamail

El webhook de entrada de Acumbamail solo rellena los campos que tenía la lista cuando se creó, así que los datos del Passport van en estos:

| Dato del formulario | Campo en Acumbamail |
|---|---|
| Fuente | **-Fuente** = `passport` |
| Origen | **-Actividad** = `Passport 2027` |
| Provincia (España) o país (fuera) | **Ciudad** |
| Código postal | **C.P.** (número: 03001 se guarda como 3001) |
| Perfil (Recién llegado, Bailarín social, Competidor, Profesor, Organizador) | **-Rol** |
| Acepta terceros | **-Estado** = `Lead Passport · acepta terceros` (o `Lead Passport` si no) |

Los campos País, Provincia, Comunidad, Perfil y Terceros que se crearon el 18-dic quedan vacíos y se pueden borrar desde Acumbamail.

## Segmentos para futuras campañas

Créalos en Acumbamail › Listas › LWCS | Lista maestra › Segmentos (la API no permite crearlos):

| Segmento | Condición |
|---|---|
| Passport · Todos | -Fuente es igual a `passport` |
| Passport · Levante | -Fuente = passport **y** C.P. entre 3000 y 3999 (Alicante), 30000–30999 (Murcia) o 46000–46999 (Valencia) |
| Passport · Madrid | C.P. entre 28000 y 28999 |
| Passport · Cataluña | C.P. entre 8000–8999, 17000–17999, 25000–25999, 43000–43999 |
| Passport · Andalucía | C.P. entre 4000–4999, 11000–11999, 14000–14999, 18000–18999, 21000–21999, 23000–23999, 29000–29999, 41000–41999 |
| Passport · Fuera de España | -Fuente = passport **y** C.P. vacío |
| Profesores y organizadores | -Rol es `Profesor` o `Organizador` |
| Competidores | -Rol es `Competidor` |
| Recién llegados | -Rol es `Recién llegado` |
| Acepta publicidad de terceros | -Estado contiene `acepta terceros` |

Usos previstos: vender publicidad (solo a «Acepta terceros»), anunciar otras apps (Passport · Todos), mini-festival en Levante (Passport · Levante + alumnos).

## Campaña a toda la base

- Archivo: `marketing/campana-navidad.html` (captura en `campana-navidad.png`).
- Lista: LWCS | Lista maestra · Comunidad (337 activos a 20-dic-2026).
- Remitente: Ray | Levante West Coast Swing <info@wcslevante.es>
- Asunto: **🎄 Nuestro regalo de Navidad para ti (y para todos los westies)**
- Se envía solo con el visto bueno de Ray.

## Textos para redes

### Instagram / Facebook · carrusel o reel (lanzamiento)

> 🎄 Nuestro regalo de Navidad para toda la comunidad westie
>
> Lo hicimos para el Levante y ahora es de todos: el **West Coast Swing Passport 2027**.
>
> ✦ Un centenar de festivales de WCS en España y Europa
> ✦ Fechas, puntos WSDC, sede y profesorado cuando están publicados
> ✦ Agenda que se sincroniza con tu calendario
> ✦ Tu pasaporte: sellos y calculadora de presupuesto
> ✦ Se instala en el móvil y funciona sin conexión
>
> Gratis y sin registro. No es un calendario más: iremos sumando funciones.
>
> 👉 Enlace en la bio
> Apúntate a la newsletter y te contamos cada novedad.
>
> ¿Organizas un festival y no aparece? Escríbenos y lo publicamos.
>
> #westcoastswing #wcs #westie #westcoastswingspain #wcsfestival #jackandjill #wsdc #bailesocial #regalodenavidad

**Diapositivas del carrusel (texto en pantalla):**
1. 🎄 Nuestro regalo de Navidad para todos los westies
2. Un centenar de festivales de WCS · España y Europa
3. Fechas, puntos WSDC, sede y profes en una ficha clara
4. Tu agenda 2027 en tu calendario, actualizada sola
5. Tu pasaporte: sellos + presupuesto de cada viaje
6. Gratis · sin registro · se instala en el móvil
7. Enlace en la bio 👉 Únete y recibe las novedades

### Historias (3 pantallas)

1. «Os hemos preparado un regalo de Navidad 🎁» (sticker cuenta atrás o encuesta: «¿Cuántos festivales vas a ir en 2027? 1 · 2-3 · 4+»)
2. Vídeo de pantalla navegando por la app: «Un centenar de festivales de West en España y Europa, en el móvil».
3. Sticker de enlace → `https://raymonbil.github.io/wcs-passport/unete/` · «Gratis. Pídelo aquí 👇»

### Recordatorio (2-3 días después)

> ¿Ya tienes tu Passport? 🎄
> Más de 100 westies ya planifican su 2027 con él. *(cambia la cifra por la real antes de publicar)*
> Busca tu próximo festival, mira cuánto te costaría ir y añádelo a tu calendario en un toque.
> 👉 Enlace en la bio · Gratis y sin registro

### WhatsApp (grupos de alumnos y comunidad)

> 🎄 ¡Regalo de Navidad para los westies!
> Hemos creado el **West Coast Swing Passport 2027**: todos los festivales de WCS de España y Europa en una app gratis para el móvil, con agenda, mapa y calculadora de presupuesto.
> Ábrelo aquí: https://raymonbil.github.io/wcs-passport/
> Y si quieres recibir las novedades: https://raymonbil.github.io/wcs-passport/unete/
> ¡Pásalo a quien baile West! 💃🕺

### Mensaje para profesores y organizadores (privado)

> ¡Hola! Por Navidad hemos abierto a toda la comunidad el **West Coast Swing Passport 2027**, una app gratuita con los festivales de West Coast Swing de España y Europa.
> Si te parece útil para tus alumnos, compártela: https://raymonbil.github.io/wcs-passport/unete/
> Y si organizas un evento y falta algún dato (fechas, precios, profesorado), respóndenos y lo actualizamos. ¡Felices fiestas!

### Texto corto para la bio

> 🎄 Regalo de Navidad: WCS Passport 2027 gratis 👇
