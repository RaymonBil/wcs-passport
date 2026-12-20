/**
 * Configuración editable del sitio.
 * Para activar el botón de donaciones, pon aquí el enlace (Ko-fi, PayPal.me, Bizum de la asociación, etc.).
 */
export const site = {
  name: "West Coast Swing Passport 2027",
  shortName: "WCS Passport",
  editor: "Raymon Bilbao",
  community: "WCS Levante",
  association: "Asociación Cultural LOBAILAO",
  donationUrl: null as string | null,
  /** Email público: organizadores, correcciones y privacidad. */
  contactEmail: "info@wcslevante.es" as string | null,
  /** Responsable del tratamiento de datos (política de privacidad y formulario). */
  legal: {
    entity: "Asociación Cultural LOBAILAO",
    cif: "G70978119",
    registry: "Registro Nacional de Asociaciones, Sección 1.ª, n.º 627795",
    address: "Calle María de Molina 14, Barrio de Peral, 30300 Cartagena (Murcia), España",
    email: "info@wcslevante.es",
  },
  // Webhook público. No contiene credenciales de Acumbamail.
  newsletter: {
    endpoint: "https://hook.eu2.make.com/kresnxsqlb0st5tl8v4geqbn2nry5vde",
    version: "passport-2026-12",
  },
  links: {
    web: "https://wcslevante.es",
    whatsapp: "https://chat.whatsapp.com/CEWS2XSNzgLJOCChcmEPNH",
    instagram: "https://www.instagram.com/levantewestcoastswing/",
  },
  cities: ["Cartagena", "Murcia", "Alicante", "Torrevieja"],
  dataVerified: "2026-12-01",
};
