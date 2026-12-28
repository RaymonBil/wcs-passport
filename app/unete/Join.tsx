"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Gift, Mail, Plus, Stamp, Ticket, Users, Music } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";
import { activeFestivals, countryCount } from "@/lib/festivals";
import { withBase } from "@/lib/base-path";
import { ThemeToggle } from "@/components/shell/ThemeToggle";
import { NewsletterForm } from "./NewsletterForm";
import { Gallery, Phone } from "./Gallery";
import s from "./Join.module.css";

const count = activeFestivals.length;
const countries = countryCount(activeFestivals);

function Bulletin() {
  const { L } = useLang();
  const topics = [
    [Music, L("Ejercicios de musicalidad para probar con tus canciones favoritas.", "Musicality exercises to try with your favourite songs.")],
    [Users, L("Ideas para practicar en pareja y disfrutar más del baile social.", "Ideas for practising with a partner and enjoying social dancing.")],
    [Ticket, L("Festivales, aperturas de inscripción y tarifas early bird con enlaces oficiales.", "Festivals, registration dates and early bird offers with official links.")],
  ] as const;
  return <section className={s.news} id="boletin">
    <div className={s.split}>
      <div>
        <p className={s.label}><Mail size={18}/>{L("Newsletter mensual de WCS Levante","WCS Levante’s monthly newsletter")}</p>
        <h2>{L("¿Qué vas a probar en tu próximo baile?", "What will you try in your next dance?")}</h2>
        <p className={s.body}>{L("Cada mes te damos ideas para disfrutar del West Coast Swing, tanto si viajas a un festival como si bailas en el social de tu ciudad.", "Each month we share practical West Coast Swing ideas, whether you’re heading to a festival or dancing at your local social.")}</p>
        <ul>{topics.map(([Icon, body]) => <li key={body}><Icon size={21}/>{body}</li>)}</ul>
      </div>
      <article className={s.letter}>
        <div className={s.edition}>{L("Ejemplo de boletín", "Sample newsletter")} <span>{L("Enero", "January")} 2027</span></div>
        <h3>{L("Una canción, dos escuchas", "One song, two listens")}</h3>
        <p>{L("Elige una canción que conozcas. Primero escucha dónde se corta la música. Vuelve a ponerla y prueba a marcar esa pausa con un gesto pequeño, sin perder el pulso.", "Choose a song you know. Listen for a break in the music. Play it again and try marking the break with a small gesture while keeping the beat.")}</p>
        <p><strong>{L("¿París o Edimburgo?", "Paris or Edinburgh?")}</strong> {L("Coinciden del 22 al 24 de enero.", "They overlap from 22 to 24 January.")}</p>
        {[
          ["Swing Resolution", L("Edimburgo · Reino Unido", "Edinburgh · UK"), "21–25", "https://swingresolution.com/"],
          ["Swing In Paris", L("París · Francia","Paris · France"), "22–24", "https://swing-in-paris.com/en"],
        ].map(([event,city,day,url]) => <a href={url} key={event} target="_blank" rel="noopener noreferrer">
          <span className={s.date}>{day}<small>{L("ENE","JAN")}</small></span>
          <span><strong>{event}</strong>{city}</span>
          <ArrowUpRight size={20} aria-hidden/>
        </a>)}
        <p className={s.tip}>{L("El festival de Edimburgo va de jueves a lunes. París concentra el festival de viernes a domingo.", "Edinburgh runs from Thursday to Monday. Paris fits into Friday through Sunday.")}</p>
      </article>
    </div>
  </section>;
}

function Questions() {
  const { L } = useLang();
  const questions = [
    [L("¿Es gratis?", "Is it free?"), L("Sí. Al suscribirte a la newsletter mensual de WCS Levante recibes el Passport gratis. Los pases de los festivales se compran aparte a cada organizador.", "Yes. Subscribe to WCS Levante’s monthly newsletter to get your free Passport. Festival passes are sold separately by each organiser.")],
    [L("¿Tengo que instalar algo?", "Do I need to install anything?"), L("Puedes usarlo en el navegador. En Safari, abre el menú junto a la dirección. Toca «Compartir», «Ver más» si aparece, «Añadir a pantalla de inicio» y «Añadir». En Chrome para iPhone, empieza en «Compartir» (iOS 16.4 o posterior). En Android, abre el menú ⋮ de Chrome y pulsa «Añadir a pantalla de inicio».", "Use it in your browser. In Safari, open the menu next to the address. Tap “Share”, “More” if shown, “Add to Home Screen”, then “Add”. In Chrome on iPhone, start with “Share” (iOS 16.4 or later). On Android, open Chrome’s ⋮ menu and tap “Add to Home screen”.")],
    [L("¿Funciona en iPhone y Android?", "Does it work on iPhone and Android?"), L("Sí, y también en el ordenador. Abre el enlace en el navegador donde quieras usarlo. Tus favoritos y presupuestos se guardan en ese navegador. Puedes abrir el Passport en otro dispositivo, aunque tus datos se quedan en el primero.", "Yes, and on desktop too. Open your link in the browser you want to use. It stores your favourites and budgets locally. You can open Passport on another device, but saved data stays on the first one.")],
    [L("¿Cómo sé si las fechas están confirmadas?", "How do I know if dates are confirmed?"), L("Actualizamos las fichas al verificar los anuncios. Marcamos las fechas provisionales y citamos las fuentes de cada ficha. Confirma los datos con la organización antes de reservar el viaje.", "We update listings as announcements are verified. We mark tentative dates and cite sources for each listing. Check with the organisers before booking travel.")],
    [L("¿Qué correos recibiré?", "What emails will I get?"), L("Primero, un enlace para confirmar tu correo y entrar. Después, nuestra newsletter mensual de WCS Levante con ideas para practicar, consejos para el baile social y novedades de festivales. Puedes darte de baja desde el propio boletín.", "First, a link to confirm your email and open the app. Then WCS Levante’s monthly newsletter with practice ideas, social dancing tips and festival news. You can unsubscribe from any issue.")],
    [L("¿Puedo proponer un festival?", "Can I suggest a festival?"), <>{L("Envíanos el nombre, la ciudad y la web oficial para que podamos comprobar las fechas. Escríbenos a ", "Send us the name, city and official website so we can verify the dates. Email ")}<a className="underline" href="mailto:info@wcslevante.es">info@wcslevante.es</a>.</>],
  ] as const;
  return <section className={s.faq} id="preguntas">
    <h2>{L("Preguntas frecuentes","Frequently asked questions")}</h2>
    {questions.map(([question, answer]) => <details key={question}>
      <summary>{question}<Plus size={21} aria-hidden/></summary>
      <p>{answer}</p>
    </details>)}
  </section>;
}

export function Join() {
  const { lang, L } = useLang();
  const setLang = usePassport(s => s.setLang);
  const active = usePassport(s => s.activated);
  const [christmas,setChristmas] = useState(false);
  const [sticky,setSticky] = useState(false);
  const heroLink = useRef<HTMLAnchorElement>(null);
  const signup = useRef<HTMLElement>(null);

  useEffect(() => {
    const day = new Intl.DateTimeFormat("sv-SE", {timeZone:"Europe/Madrid"}).format(new Date());
    setChristmas(day >= "2026-12-19" && day <= "2027-01-06");
    const update = () => {
      if (!signup.current || !heroLink.current) return;
      const rect = signup.current.getBoundingClientRect();
      setSticky(heroLink.current.getBoundingClientRect().bottom < 0 && (rect.top > window.innerHeight || rect.bottom < 0));
    };
    const observer = new IntersectionObserver(update);
    observer.observe(heroLink.current!);
    observer.observe(signup.current!);
    return () => observer.disconnect();
  }, []);

  const cta = active ? L("Abrir mi Passport", "Open my Passport") : L("Quiero mi Passport gratis","Get my free Passport");
  const target = active ? withBase("/") : "#suscribete";
  return <div className={s.landing} lang={lang}>
    <div className={s.hero + " theme-dark"}>
      <img className={s.photo} src={withBase("/vistas/baile.webp")} alt="" fetchPriority="high" width={2560} height={1438}/>
      <header className={s.header}>
        <div className={s.brand}><span><Stamp size={19}/></span>Passport 2027</div>
        <nav>
          <a href="#descubre">{L("La app","The app")}</a>
          <a href="#boletin">{L("Newsletter","Newsletter")}</a>
          <a href="#preguntas">{L("Preguntas","FAQ")}</a>
        </nav>
        <ThemeToggle/>
        <button className={s.language} lang={L("en","es")} onClick={()=>setLang(lang==="es"?"en":"es")}>{L("EN","ES")}</button>
      </header>
      <div className={s.cover}>
        <div className={s.device}><Phone screen="festival" cover alt={L("Ficha de Arousa Westie Fest en el Passport","Arousa Westie Fest in the Passport")}/></div>
        <div className={s.copy}>
          <p className={s.gift}><Gift size={18}/>{christmas ? L("El regalo de Navidad de WCS Levante","A Christmas gift from WCS Levante") : L("Un regalo de WCS Levante","A gift from WCS Levante")}</p>
          <h1>{L("¿Dónde vas a","Where will you")}<br/>{L("bailar en ","dance in ")}<span>2027?</span></h1>
          <p className={s.intro}>{L("El West Coast Swing europeo en tu bolsillo.", "Europe’s West Coast Swing scene in your pocket.")}</p>
          <p className={s.stats}>{count} {L("festivales","festivals")} <i/> {countries} {L("países","countries")} <i/> {L("Una sola app","One app")}</p>
          <a ref={heroLink} className={s.primary} href={target}>{cta}<ArrowRight size={21}/></a>
          {!active && <a className="mt-4 block text-sm font-bold underline" href={withBase("/acceso/")}>{L("Ya tengo el Passport", "I already have Passport")}</a>}
          <a href="#descubre" className={s.more}><ArrowDown size={17}/>{L("Descubre todo lo que incluye","See what’s inside")}</a>
        </div>
      </div>
    </div>
    <Gallery/>
    <Bulletin/>
    <section className={s.split + " " + s.community}>
      <img src={withBase("/vistas/social.webp")} width={1280} height={720} loading="lazy" alt={L("Parejas bailando en un social de West Coast Swing","Couples at a West Coast Swing social")}/>
      <div>
        <div className="logo-wcs w-fit">
          <img className="logo-claro" src={withBase("/brand/wcs-levante-claro.png")} alt="WCS Levante" width={240} height={160}/>
          <img className="logo-oscuro" src={withBase("/brand/wcs-levante-negro.png")} alt="WCS Levante" width={240} height={160}/>
        </div>
        <h2>{L("Creado por westies, para westies.","Made by westies, for westies.")}</h2>
        <p className={s.body}>{L("Alguien propone un festival en el grupo de WhatsApp y empiezan las preguntas. ¿Qué finde es? ¿Cuánto sale el viaje? En WCS Levante hemos reunido las respuestas en el Passport.", "Someone suggests a festival in the group chat. Which weekend is it? How much will the trip cost? At WCS Levante we built the Passport to help you answer those questions.")}</p>
        <p className={s.body}>{L("Nació en el Levante y lo compartimos con toda la comunidad westie.", "Born in Levante and shared with the whole westie community.")}</p>
      </div>
    </section>
    <section className={s.signup} id="suscribete" tabIndex={-1} ref={signup}>
      <div className={s.split}>
        <div className={s.pitch}>
          <p className={s.label}><Gift size={18}/>Passport 2027</p>
          <h2>{active ? cta : L("Tu próxima aventura empieza aquí", "Your next adventure starts here")}</h2>
          {!active && <p>{L("Suscríbete gratis a nuestra newsletter mensual de WCS Levante. Te enviamos un enlace para confirmar tu correo y abrir la app.", "Subscribe to WCS Levante’s free monthly newsletter. We’ll send you a link to confirm your email and open the app.")}</p>}
        </div>
        <div className={s.form}><NewsletterForm/></div>
      </div>
    </section>
    <Questions/>
    <footer className={s.footer}>
      <span>WCS Levante · Asociación Cultural LOBAILAO</span>
      <a href={withBase("/privacidad/")}>{L("Política de privacidad","Privacy policy")}</a>
    </footer>
    {sticky && !active && <div className={s.sticky}><a className={s.primary} href="#suscribete">{cta}<ArrowRight size={18}/></a></div>}
  </div>;
}
