# Operación del Passport 2027

El punto de entrada es `https://passport.wcslevante.es/unete/`. Antes del despliegue no se deben difundir enlaces ni usar los archivos históricos como campaña. Las piezas vigentes se revisan fuera del repositorio público.

La persona pide expresamente la newsletter mensual de WCS Levante, acepta la política y proporciona el correo y su código postal español o país. El enlace por correo dura 48 horas. Solo la confirmación da paso a la solicitud de alta en Acumbamail. No se sobrescriben contactos anteriores. El acceso básico de la PWA queda guardado en cada navegador. No protege los datos públicos del catálogo.

El Passport es el regalo de bienvenida a la newsletter de WCS Levante. En cada edición ofrece una idea práctica de West Coast Swing que pueda usar quien no viaja, por ejemplo un ejercicio de musicalidad, conexión o baile social. La agenda de festivales es una sección del mismo correo. Evita duplicar el envío a quienes ya están suscritos.

Para cada boletín:

1. Ejecuta `node herramientas/vigilar-festivales.mjs data`. Selecciona el mes en curso, el siguiente, los meses a tres y seis meses vista y plazos conocidos que venzan en 45 días. Registra hitos públicos confirmados en `marketing/plazos.json` con slug, fecha AAAA-MM-DD, fuente y detalle. La lectura automática de portadas solo señala cambios. Compara los enlaces de inscripción, horarios y profesores con los partes previos.
2. Confirma la edición, condiciones y fecha de cada novedad en fuentes oficiales. Un registro abierto no implica plazas disponibles ni apertura reciente. Incluye solo contenido que ayude a elegir, ahorrar, organizar un viaje o evitar un error.
3. Cruza por email las confirmaciones de Make con los activos en Acumbamail. Excluye pruebas, bajas y duplicados. Comprueba el idioma, las bajas manuales y el enlace de baja. No dependas solo de la etiqueta de origen porque no se cambia a los contactos anteriores.
4. Presenta el asunto, preencabezado, cuerpo ES y EN, destinatarios agregados y fuentes a Ray. Espera su aprobación de esa edición. Si no hay suficiente valor, plantea omitirla.

## Lanzamiento nacional orgánico

Una sola salida en toda España, sin primicia territorial, pago ni anuncios. Mantener el acceso y las actualizaciones gratuitos. La web y las historias enlazan directamente con la entrada. En Instagram, usar el enlace de la bio como alternativa permanente al mensaje privado. En WhatsApp, enviar la entrada pública con permiso del grupo, sin reenviar enlaces personales. Distinguir canales mediante `?origen=instagram`, `?origen=manychat`, `?origen=web` y `?origen=whatsapp`. Un comentario de Instagram no es un alta.

La confirmación de acceso la envía Make. El webhook de Acumbamail registra el contacto después del clic con la bienvenida desactivada. No acredita la entrega de una newsletter ni el estado de un contacto existente. El segmento descarta tanto el origen de control `prueba` como los ensayos y el buzón de control de la asociación. En Acumbamail, excluir también las pruebas, comprobar el enlace de baja con una previsualización y no enviar a la lista completa. No programar ni enviar campañas sin aprobación de Ray para esa edición concreta.
