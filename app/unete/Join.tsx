"use client";

import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Wallet, Gift, Stamp } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";
import { activeFestivals } from "@/lib/festivals";
import { withBase } from "@/lib/base-path";
import { ThemeToggle } from "@/components/shell/ThemeToggle";
import { NewsletterForm } from "./NewsletterForm";

const count = activeFestivals.length;
const countries = new Set(activeFestivals.map(f => f.country)).size;

export function Join() {
  const { lang, L } = useLang();
  const setLang = usePassport(s => s.setLang);
  const [christmas,setChristmas] = useState(false);
  useEffect(() => {
    const day = new Date().toISOString().slice(0,10);
    setChristmas(day >= "2026-12-19" && day <= "2027-01-06");
  }, []);
  const benefits = [
    [MapPin, L("Elige dónde bailar","Pick a destination"), L("Busca por ciudad, mes o país y comprueba qué fechas están confirmadas.","Search by city, month or country and check which dates are confirmed.")],
    [CalendarDays, L("Guarda el fin de semana","Save the weekend"), L("Marca favoritos y añade la cita a tu calendario. Consulta las fichas también sin conexión.","Save favourites and add dates to your calendar. Read festival profiles offline too.")],
    [Wallet, L("Haz cuentas antes de reservar","Budget before booking"), L("Suma el pase, el viaje, la habitación y tus propios gastos. Compara el total de la temporada.","Add your pass, travel, room and personal expenses. See your season total.")],
  ] as const;
  return <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
    <header className="flex items-center gap-3 border-b py-4">
      <Stamp size={22} className="text-cyan-300"/>
      <span className="mr-auto text-sm font-bold tracking-wider">PASSPORT 2027</span>
      <ThemeToggle/>
      <button className="rounded-full border px-3 py-1 text-sm font-bold" onClick={()=>setLang(lang==="es"?"en":"es")}>{lang==="es"?"EN":"ES"}</button>
    </header>
    <div className="grid items-center gap-6 py-7 md:grid-cols-[1.15fr_1fr] md:gap-12 md:py-16">
      <section>
        <p className="flex items-center gap-2 text-sm font-bold text-cyan-300"><Gift size={18}/>{christmas ? L("Regalo de Navidad de WCS Levante","A Christmas gift from WCS Levante") : L("Un regalo de WCS Levante","A gift from WCS Levante")}</p>
        <h1 className="mt-4 text-[clamp(2.4rem,5.5vw,4.6rem)] font-bold leading-[1.02] tracking-tight">{L("¿Dónde vas a bailar en 2027?","Where will you dance in 2027?")}</h1>
        <p className="mt-4 max-w-md text-lg leading-snug text-slate-300">{L("Tu West Coast Swing Passport reúne los festivales de Europa. Compara fechas y calcula el viaje antes de comprar el pase.","Use your West Coast Swing Passport to compare festivals, save dates and plan your travel budget.")}</p>
        <p className="mt-4 font-bold">{count} {L("festivales","festivals")} <span className="px-1 text-cyan-300">/</span> {countries} {L("países","countries")} <span className="px-1 text-cyan-300">/</span> {L("Gratis","Free")}</p>
      </section>
      <div id="suscribete" className="rounded-3xl border bg-card p-5 shadow-[0_12px_60px_#6200de12] sm:p-7">
        <NewsletterForm/>
      </div>
    </div>
    <section className="mb-10 border-t pt-9" aria-labelledby="boletin">
      <p className="mb-2 text-sm font-bold text-cyan-300">{L("Newsletter mensual de WCS Levante","The WCS Levante monthly newsletter")}</p>
      <h2 id="boletin" className="text-3xl font-bold">{L("¿Abren inscripciones? ¿Sube el precio del pase?","Registration opening? Pass price going up?")}</h2>
      <p className="mt-3 max-w-2xl text-slate-300">{L("Revisamos las webs de los festivales y reunimos los cambios que te ayudan a decidir. Cada noticia incluye el enlace oficial para que puedas comprobarla y reservar.","We check festival websites for changes that help you decide. Each update includes an official link so you can check the details and book.")}</p>
      <div className="my-6 grid gap-5 md:grid-cols-3">
        {[
          [L("Inscripciones y early bird","Registration and early birds"), L("Cuándo se abre el registro, cuánto cuesta el pase y hasta qué día puedes ahorrar, si el festival lo ha publicado.","Opening dates, pass prices and savings deadlines when the organisers publish them.")],
          [L("Profes y talleres","Teachers and workshops"), L("Quién se suma al cartel y qué talleres se han anunciado para elegir dónde formarte.","See who has joined the line-up and which workshops have been announced.")],
          [L("Próximas citas","Coming up"), L("Fechas confirmadas y cambios de sede para que sepas qué fin de semana reservar y adónde viajar.","Confirmed dates and venue changes so you can plan the right weekend and destination.")],
        ].map(([title,body])=><div key={title} className="border-l-2 border-violet-400 pl-4"><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-slate-300">{body}</p></div>)}
      </div>
      <a className="font-bold text-cyan-300 underline" href="#suscribete">{L("Recibir las novedades y mi Passport","Get the news and my Passport")}</a>
    </section>
    <section className="grid items-center gap-8 rounded-3xl bg-muted px-5 py-9 md:grid-cols-2 md:p-12">
      <div>
        <h2 className="text-3xl font-bold">{L("Del «¿vamos?» a la pista","From “shall we?” to the dance floor")}</h2>
        {benefits.map(([Icon,title,body])=><div key={title} className="mt-6 flex gap-3"><Icon className="shrink-0 text-cyan-300"/><div><h3 className="font-bold">{title}</h3><p className="text-sm text-slate-300">{body}</p></div></div>)}
      </div>
      <div className="flex items-start justify-center gap-3">
        {["festival","agenda"].map((item,i)=><img key={item} src={withBase("/vistas/"+item+".png")} alt={i?L("Agenda del Passport","Passport calendar"):L("Ficha del Arousa Westie Fest","Arousa Westie Fest details")} className={"w-[46%] max-w-[190px] rounded-2xl border-4 border-[#130b20] shadow-lg "+(i?"mt-8":"")} width={390} height={750}/>)}
      </div>
    </section>
    <footer className="mx-auto mt-10 max-w-xl space-y-4 text-center">
      <p className="text-xl font-bold">{L("Nació en el Levante. Hoy lo compartimos con toda la comunidad westie.","Born in Levante. Now shared with every westie.")}</p>
      <p>{L("Instálalo en tu móvil o úsalo en el navegador. Si cambias de dispositivo, solicita otro enlace con tu correo.","Install it on your phone or use your browser. Request a new link on another device.")}</p>
      <a className="inline-block font-bold text-cyan-300 underline" href="#suscribete">{L("Quiero mi Passport","Get my Passport")}</a>
      <p className="text-sm">{L("¿Falta tu festival? ","Festival missing? ")}<a className="underline" href="mailto:info@wcslevante.es">info@wcslevante.es</a></p>
      <div className="logo-wcs mx-auto w-fit">
        <img className="logo-claro" src={withBase("/brand/wcs-levante-claro.png")} alt="WCS Levante" width={240} height={160}/>
        <img className="logo-oscuro" src={withBase("/brand/wcs-levante-negro.png")} alt="WCS Levante" width={240} height={160}/>
      </div>
      <p className="text-sm">Asociación Cultural LOBAILAO</p>
    </footer>
  </div>;
}
