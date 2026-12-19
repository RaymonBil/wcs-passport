/**
 * Configuración editable del sitio.
 * Para activar el botón de donaciones, pon aquí el enlace (Ko-fi, PayPal.me, Bizum de la asociación, etc.).
 */
export const site = {
  name: "West Coast Swing Passport 2027",
  shortName: "WCS Passport",
  editor: "Raymon Bilbao",
  community: "Levante West Coast Swing",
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
   * Formulario de Acumbamail de la lista «LWCS | Lista maestra · Comunidad» (id 1202529).
   * endpoint: URL «newform/js/subscribe/...» del formulario; fields: nombre interno de cada campo en ese formulario.
   * Mientras endpoint sea null, la landing muestra el formulario pero no lo envía.
   */
  newsletter: {
    endpoint: null as string | null,
    formId: null as number | null,
    fields: {
      email: "email_1",
      name: "",
      country: "",
      postalCode: "",
      province: "",
      region: "",
      profile: "",
      thirdParty: "",
      source: "",
    },
    /** Campos trampa anti-bots del formulario (deben ir vacíos). */
    honeypots: [] as string[],
    sourceValue: "passport",
  },
  links: {
    web: "https://wcslevante.es",
    whatsapp: "https://chat.whatsapp.com/CEWS2XSNzgLJOCChcmEPNH",
    instagram: "https://www.instagram.com/alicantewestcoastswing/",
  },
  cities: ["Cartagena", "Murcia", "Alicante", "Torrevieja"],
  dataVerified: "2026-12-01",
};
