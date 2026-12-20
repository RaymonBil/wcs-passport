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
  /**
   * Alta en la newsletter: el formulario de /unete envía a un webhook de Make (escenario 10373955,
   * «WCSL | Passport · Alta en la newsletter»), que da de alta en Acumbamail (lista maestra 1202529,
   * Fuente=passport) y manda el correo de bienvenida. Si endpoint es null, el formulario no envía nada.
   */
  newsletter: {
    endpoint: "https://hook.eu2.make.com/26yo4adn8a5jg89278hepdshbev6wgrq" as string | null,
    key: "wcs-passport-2027",
  },
  links: {
    web: "https://wcslevante.es",
    whatsapp: "https://chat.whatsapp.com/CEWS2XSNzgLJOCChcmEPNH",
    instagram: "https://www.instagram.com/levantewestcoastswing/",
  },
  cities: ["Cartagena", "Murcia", "Alicante", "Torrevieja"],
  dataVerified: "2026-12-01",
};
