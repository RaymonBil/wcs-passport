import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo trata ${site.legal.entity} los datos de la newsletter de Levante West Coast Swing y del WCS Passport.`,
};

const UPDATED = "18 de diciembre de 2026";

export default function PrivacyPage() {
  const { legal } = site;
  const h2 = "mt-8 font-display text-xl font-bold";
  return (
    <article className="mx-auto max-w-3xl px-4 pt-8 text-[15px] leading-relaxed text-slate-300">
      <h1 className="font-display text-3xl font-black text-white sm:text-4xl">Política de privacidad</h1>
      <p className="mt-2 text-sm text-slate-500">Última actualización: {UPDATED}</p>

      <h2 className={h2}>Quién es el responsable</h2>
      <p className="mt-2">
        {legal.entity}, CIF {legal.cif}, inscrita en el {legal.registry}, con domicilio en {legal.address}. Contacto:{" "}
        <a className="text-neon-cyan underline" href={`mailto:${legal.email}`}>
          {legal.email}
        </a>
        . La asociación impulsa el proyecto {site.community} y el {site.shortName}.
      </p>

      <h2 className={h2}>Qué datos tratamos</h2>
      <p className="mt-2">
        Si te suscribes: tu email y, si los indicas, tu nombre, país, código postal (y la provincia y comunidad autónoma que se deducen de él) y tu perfil
        de baile. También el origen de la suscripción, la fecha y las interacciones con nuestros correos (aperturas y clics).
      </p>
      <p className="mt-2">
        Usar la app no requiere ningún dato personal. Los favoritos, sellos, presupuestos y preferencias se guardan solo en tu dispositivo y no nos llegan.
      </p>

      <h2 className={h2}>Para qué los usamos</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Enviarte la newsletter de WCSL: contenido sobre West Coast Swing, novedades del Passport y actividades de {site.community} y la asociación (clases, talleres, eventos).</li>
        <li>Adaptar los envíos a tu zona y perfil (por ejemplo, avisar de actividades cerca de ti).</li>
        <li>Solo si marcaste la casilla correspondiente: enviarte propuestas de festivales, escuelas y marcas relacionadas con el baile que colaboren con nosotros. Nunca les cedemos tus datos: el envío lo hacemos nosotros.</li>
      </ul>

      <h2 className={h2}>Base legal</h2>
      <p className="mt-2">
        Tu consentimiento, que das al marcar las casillas del formulario. Puedes retirarlo cuando
        quieras sin que afecte a lo enviado antes.
      </p>

      <h2 className={h2}>Quién más los trata</h2>
      <p className="mt-2">
        Usamos Acumbamail (Acumbamail S.L., España) para gestionar la lista y enviar la newsletter, y Make (make.com) para recibir el formulario y
        enviarte el correo de bienvenida. Los dos actúan como encargados del tratamiento y alojan los datos en la Unión Europea. No vendemos ni cedemos tus
        datos a terceros.
      </p>

      <h2 className={h2}>Cuánto tiempo los guardamos</h2>
      <p className="mt-2">Mientras sigas suscrito. Si te das de baja, dejamos de enviarte correos y eliminamos o bloqueamos tus datos según la ley.</p>

      <h2 className={h2}>Tus derechos</h2>
      <p className="mt-2">
        Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a{" "}
        <a className="text-neon-cyan underline" href={`mailto:${legal.email}`}>
          {legal.email}
        </a>
        . Para darte de baja basta con el enlace que aparece al final de cada newsletter o con responder «BAJA» a cualquier correo nuestro. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la
        Agencia Española de Protección de Datos (aepd.es).
      </p>
    </article>
  );
}
