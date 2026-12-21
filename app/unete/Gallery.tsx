"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ZoomIn, X } from "lucide-react";
import { withBase } from "@/lib/base-path";
import { useLang } from "@/lib/i18n";
import s from "./Join.module.css";

export function Phone({ screen, alt, cover = false }: { screen: string; alt: string; cover?: boolean }) {
  const { lang } = useLang();
  return <span className={s.phone}>
    <img width={624} height={1200} src={withBase(`/vistas/${lang}-${screen}.webp`)}
      alt={alt} loading={cover ? "eager" : "lazy"} draggable={false} />
  </span>;
}

export function Gallery() {
  const { lang, L } = useLang();
  const viewer = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [last, setLast] = useState(0);
  const slides = [
    ["mapa", L("Elige destino", "Choose a destination"), L("Localiza los festivales en el mapa y descubre cuáles te quedan cerca.", "Find festivals on the map and see which ones are close to you.")],
    ["festival", L("Consulta el cartel", "Check the line-up"), L("Consulta las fechas, el profesorado anunciado y la web del festival cuando estén disponibles.", "Check dates, announced teachers and the festival website where available.")],
    ["presupuesto", L("Haz cuentas", "Work out the cost"), L("Suma el pase, el viaje, las noches de hotel y hasta las cenas.", "Add up your pass, travel, hotel nights and even your meals.")],
    ["agenda", L("Reserva el finde", "Save the weekend"), L("Añade las citas a tu calendario y distingue las fechas provisionales.", "Add events to your calendar and spot tentative dates.")],
    ["favoritos", L("Guarda tus favoritos", "Save your favourites"), L("Reúne tus planes y consulta cuánto te costaría toda la temporada.", "Keep your plans together and check your budget for the season.")],
    ["guia", L("¿Tu primer Jack & Jill?", "Your first Jack & Jill?"), L("Entiende las divisiones, los puntos WSDC y cómo competir por primera vez.", "Learn about divisions, WSDC points and how to enter your first competition.")],
  ];

  useEffect(() => {
    const row = track.current!;
    const update = () => {
      const width = row.firstElementChild!.getBoundingClientRect().width;
      setIndex(Math.round(row.scrollLeft / width));
      setLast(Math.round((row.scrollWidth - row.clientWidth) / width));
    };
    const observer = new ResizeObserver(update);
    observer.observe(row);
    observer.observe(row.firstElementChild!);
    row.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); row.removeEventListener("scroll", update); };
  }, []);

  useEffect(() => {
    if (detail !== null) viewer.current?.showModal();
  }, [detail]);

  function go(to: number) {
    const row = track.current!;
    row.scrollTo({ left: to * row.firstElementChild!.getBoundingClientRect().width });
  }

  return <section id="descubre" aria-labelledby="gallery-title" className={s.gallery}>
    <div className={s.wrap}>
      <div className={s.galleryTitle}>
        <div>
          <p className={s.label}>{L("Dentro del Passport", "Inside the Passport")}</p>
          <h2 id="gallery-title">{L("Del «¿vamos?» a la pista", "From “shall we?” to the dance floor")}</h2>
        </div>
        <div className={s.controls}>
          <button onClick={() => go(index - 1)} disabled={index === 0} aria-label={L("Anterior","Previous")}><ArrowLeft/></button>
          <div className={s.dots}>
            {Array.from({ length: last + 1 }, (_, i) => <button key={i} aria-current={index === i}
              aria-label={slides[i][1]} onClick={() => go(i)}/>)}
          </div>
          <button onClick={() => go(index + 1)} disabled={index >= last} aria-label={L("Siguiente","Next")}><ArrowRight/></button>
        </div>
      </div>
      <div ref={track} className={s.track} tabIndex={0} aria-labelledby="gallery-title">
        {slides.map(([screen, title, body], i) => <figure key={screen} data-current={i === index}>
          <button className={s.screen} aria-label={L("Ampliar ", "Enlarge ") + title} onClick={() => setDetail(i)}>
            <Phone screen={screen} alt={title}/>
            <span className={s.zoom}><ZoomIn size={17}/></span>
          </button>
          <figcaption>
            <h3>{title}</h3>
            <p>{body}</p>
            {screen === "mapa" && <a className="text-xs underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap</a>}
          </figcaption>
        </figure>)}
      </div>
    </div>
    <dialog className={s.viewer} ref={viewer} aria-labelledby="detail-title"
      onClose={() => setDetail(null)} onClick={e => { if (e.target === e.currentTarget) viewer.current?.close(); }}>
      {detail !== null && <>
        <div>
          <strong id="detail-title">{slides[detail][1]}</strong>
          <button aria-label={L("Cerrar", "Close")} onClick={() => viewer.current?.close()}><X size={20}/></button>
        </div>
        <img src={withBase(`/vistas/${lang}-${slides[detail][0]}.webp`)} width={624} height={1200} alt={slides[detail][1]}/>
      </>}
    </dialog>
  </section>;
}
