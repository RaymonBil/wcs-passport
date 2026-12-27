import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo trata ${site.legal.entity} los datos de la newsletter de WCS Levante y del WCS Passport.`,
};

const UPDATED = "27 de diciembre de 2026";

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
        Para solicitar el Passport recogemos tu correo, idioma y código postal en España (del que deducimos provincia y comunidad) o tu país si vives fuera. Registramos el canal de llegada, la fecha de solicitud, la versión del formulario y la confirmación del enlace. Acumbamail puede registrar aperturas y clics.
      </p>
      <p className="mt-2">
        Guardamos en este dispositivo la activación del Passport para que puedas volver sin contraseña. Una cookie técnica propia (wcs_passport_activated, hasta un año) indica que ya activaste la guía y facilita el acceso al instalarla. No contiene tu correo ni tu enlace personal. Tus favoritos, sellos, presupuestos y preferencias se guardan localmente.
      </p>

      <h2 className={h2}>Para qué los usamos</h2>
      <p className="mt-2">
        Te enviamos un enlace personal de 48 horas. Al abrirlo confirmas la suscripción mensual a WCS Levante y recibes acceso a la guía. Te enviaremos nuestra newsletter con consejos para practicar West Coast Swing y disfrutar del baile social, información de festivales y viajes, novedades del Passport y actividades de la asociación en tu zona. No cedemos tu dirección a anunciantes.
      </p>

      <h2 className={h2}>Base legal</h2>
      <p className="mt-2">
        Tu consentimiento al solicitar la suscripción y confirmarla por correo. Puedes retirarlo en cualquier momento sin que afecte al tratamiento anterior ni desactive el Passport en este dispositivo.
      </p>

      <h2 className={h2}>Quién más los trata</h2>
      <p className="mt-2">
        Usamos Acumbamail (Acumbamail S.L., España) para gestionar la lista y enviar la newsletter, y Make (make.com) para recibir el formulario y
        enviar y verificar el enlace de acceso y conservar constancia de la solicitud y su confirmación. No vendemos ni cedemos tus
        datos a terceros.
      </p>

      <h2 className={h2}>Cuánto tiempo los guardamos</h2>
      <p className="mt-2">Conservamos los datos de suscripción mientras sigas suscrito. Las solicitudes sin confirmar se revisan para su eliminación mensual al caducar. Si te das de baja, dejamos de enviarte correos y eliminamos o bloqueamos tus datos según la ley.</p>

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
