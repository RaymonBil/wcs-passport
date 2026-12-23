# Operación del Passport 2027

El punto de entrada es `https://passport.wcslevante.es/unete/`. Antes del despliegue no se deben difundir enlaces ni usar los archivos históricos como campaña. Las piezas vigentes se revisan fuera del repositorio público.

La persona pide expresamente la newsletter mensual, acepta la política y proporciona el correo y su código postal español o país. El enlace por correo dura 48 horas. Solo la confirmación da paso a la solicitud de alta en Acumbamail. No se sobrescriben contactos anteriores. El acceso básico de la PWA queda guardado en cada navegador. No protege los datos públicos del catálogo.

Para cada boletín:

1. Ejecuta `node herramientas/vigilar-festivales.mjs data`. Selecciona el mes en curso, el siguiente, los meses a tres y seis meses vista y plazos conocidos que venzan en 45 días. Registra hitos públicos confirmados en `marketing/plazos.json` con slug, fecha AAAA-MM-DD, fuente y detalle. La lectura automática de portadas solo señala cambios. Compara los enlaces de inscripción, horarios y profesores con los partes previos.
2. Confirma la edición, condiciones y fecha de cada novedad en fuentes oficiales. Un registro abierto no implica plazas disponibles ni apertura reciente. Incluye solo contenido que ayude a elegir, ahorrar, organizar un viaje o evitar un error.
3. Cruza por email las confirmaciones de Make con los activos en Acumbamail. Excluye pruebas, bajas y duplicados. Comprueba el idioma, las bajas manuales y el enlace de baja. No dependas solo de la etiqueta de origen porque no se cambia a los contactos anteriores.
4. Presenta el asunto, preencabezado, cuerpo ES y EN, destinatarios agregados y fuentes a Ray. Espera su aprobación de esa edición. Si no hay suficiente valor, plantea omitirla.
