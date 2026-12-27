"use client";

import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CircleMarker, GeoJSON, MapContainer, Popup, Tooltip, useMapEvents } from "react-leaflet";
import type { MultiPolygon } from "geojson";
import { getCity, type Festival } from "@/lib/festivals";
import { formatRange } from "@/lib/format";
import { useLang } from "@/lib/i18n";
import { usePassport } from "@/lib/store";
import { origins } from "@/lib/geo";
// Natural Earth, dominio público. Países 1:50m, recortados y simplificados para el mapa regional.
// https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/
import europe from "@/data/europe.json";

function Places({ festivals }: { festivals: Festival[] }) {
  const { lang, L } = useLang();
  const favorites = usePassport((s) => s.favorites);
  const [labels, setLabels] = useState(false);
  const map = useMapEvents({ zoomend: () => setLabels(map.getZoom() >= 7) });
  const groups = useMemo(() => {
    const byLocation = new Map<string, Festival[]>();
    for (const f of festivals) {
      if (f.cancelled) continue;
      const key = f.coords.join(",");
      const group = byLocation.get(key) ?? [];
      group.push(f);
      byLocation.set(key, group);
    }
    return [...byLocation.values()];
  }, [festivals]);

  useEffect(() => {
    if (groups.length) map.fitBounds(groups.map(([f]) => f.coords), {
      padding: [24, 28], maxZoom: 7, animate: false,
    });
  }, [groups, map]);

  return groups.map((group) => {
    const first = group[0];
    const fav = group.some(f => favorites.includes(f.slug));
    return (
      <CircleMarker
        key={first.coords.join(",")}
        center={first.coords}
        radius={fav ? 11 : 8}
        pathOptions={{
          color: "#ffffff",
          weight: 1.5,
          fillColor: fav ? "#EB009B" : first.region === "espana" ? "#f59e0b" : "#6200DE",
          fillOpacity: 0.9,
        }}
      >
        <Tooltip key={String(labels)} permanent={labels} direction="top" offset={[0, -6]}>
          {getCity(first).name}
        </Tooltip>
        <Popup maxWidth={210} maxHeight={260}>
          <div className="space-y-3">
            {group.map(f => (
              <div key={f.slug} className="space-y-1">
                <strong className="block text-sm">{f.name}</strong>
                <span className="block text-xs">{getCity(f).name} · {formatRange(f, lang)}</span>
                <Link href={`/festival/${f.slug}/`} className="block text-xs font-semibold underline">
                  {L("Ver ficha", "View details")} →
                </Link>
              </div>
            ))}
          </div>
        </Popup>
      </CircleMarker>
    );
  });
}

export default function FestivalMap({ festivals, height }: { festivals: Festival[]; height?: number }) {
  const { L } = useLang();
  const origin = usePassport((s) => s.origin);
  return (
    <div className="wcs-map relative isolate z-0 overflow-hidden rounded-3xl border border-white/10" style={{ height: height ?? "clamp(280px, 100svh - 17rem, 520px)" }}>
      <MapContainer center={[48.5, 8]} zoom={4} minZoom={2.5} zoomSnap={0.25} maxZoom={9} maxBounds={[[8,-50],[80,83]]} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
        <GeoJSON data={europe as MultiPolygon} interactive={false}
          attribution='<a href="https://www.naturalearthdata.com/">Natural Earth</a>'
          style={{ className: "country", fillOpacity: 1, weight: 1 }} />
        <CircleMarker
          center={origins[origin].coords as [number, number]}
          radius={7}
          pathOptions={{ color: "#fff", weight: 2, fillColor: "#22c55e", fillOpacity: 1 }}
        >
          <Tooltip direction="top">{L("Tu punto de salida", "Your starting point")}: {origins[origin].name}</Tooltip>
        </CircleMarker>
        <Places festivals={festivals} />
      </MapContainer>
    </div>
  );
}
