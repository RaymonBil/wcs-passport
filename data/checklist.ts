/** Checklist del viajero. Los 5 primeros son los del Passport original. */
export const checklist = [
  {
    id: "ropa",
    es: "Calzado y ropa",
    en: "Shoes & clothes",
    items: [
      { id: "suelas", es: "Calzado de baile apto para la pista", en: "Dance shoes suitable for the floor" },
      { id: "mudas", es: "Ropa de recambio", en: "Changes of clothes" },
      { id: "clases", es: "Ropa cómoda para las clases", en: "Comfortable clothes for workshops" },
      { id: "tematica", es: "Ropa para la fiesta temática, si la hay", en: "Outfit for a themed party, if applicable" },
      { id: "banador", es: "Bañador (si hay spa o piscina)", en: "Swimsuit (if there's a spa or pool)" },
    ],
  },
  {
    id: "salud",
    es: "Salud y bienestar",
    en: "Health & wellbeing",
    items: [
      { id: "botiquin", es: "Botiquín personal", en: "Personal first-aid kit" },
      { id: "tapones", es: "Tapones para los oídos", en: "Earplugs" },
      { id: "desodorante", es: "Desodorante y toallitas", en: "Deodorant and wipes" },
      { id: "mentas", es: "Caramelos de menta o chicles", en: "Mints or chewing gum" },
      { id: "agua", es: "Botella de agua reutilizable", en: "Reusable water bottle" },
    ],
  },
  {
    id: "competicion",
    es: "Competición",
    en: "Competition",
    items: [
      { id: "wsdc", es: "Número WSDC, si ya lo tienes", en: "WSDC number, if you have one" },
      { id: "imperdibles", es: "Imperdibles para el dorsal", en: "Safety pins for your bib" },
      { id: "reglas", es: "Reglas del evento leídas", en: "Event rules read" },
    ],
  },
  {
    id: "viaje",
    es: "Documentación y viaje",
    en: "Documents & travel",
    items: [
      { id: "documento", es: "Documentos y permisos de entrada para tu viaje", en: "Travel documents and entry permits for your trip" },
      { id: "tse", es: "Tarjeta Sanitaria Europea, si procede", en: "European Health Insurance Card, if applicable" },
      { id: "seguro", es: "Seguro de viaje", en: "Travel insurance" },
      { id: "offline", es: "Entradas y reservas guardadas sin conexión", en: "Tickets and bookings saved offline" },
      { id: "cargador", es: "Cargador, batería externa y adaptador (UK/Suiza)", en: "Charger, power bank and adapter (UK/Switzerland)" },
    ],
  },
] as const;

export const checklistCount = checklist.reduce((n, g) => n + g.items.length, 0);
