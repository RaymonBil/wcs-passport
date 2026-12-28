// npm run build inserta la misma versión que ve la interfaz y sus ficheros estáticos.
const VERSION = "wcs-passport-v__RELEASE__";
const ASSETS = [/*ASSETS*/];
const BASE = new URL(self.registration.scope).pathname;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    const routes = await (await fetch(BASE + "precache.json", { cache: "no-store" })).json();
    // Una actualización incompleta no debe sustituir la copia que aún funciona.
    const save = path => cache.add(new Request(BASE + path, { cache: "reload" }));
    const essentials = ["", "acceso/", "agenda/", "explorar/", "pasaporte/", "guia/", ...ASSETS];
    for (let i = 0; i < essentials.length; i += 8) {
      await Promise.all(essentials.slice(i, i + 8).map(save));
    }
    const extras = [...routes.filter(path => !essentials.includes(path)), "guia-iphone.png", "icon.svg", "manifest.webmanifest", "calendario.ics"];
    for (let i = 0; i < extras.length; i += 8) {
      await Promise.allSettled(extras.slice(i, i + 8).map(save));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("wcs-passport-v") && k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  // Sin red no conocemos la última versión: nunca responder con la copia local.
  if (url.pathname === BASE + "version.json") return;

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    if (url.pathname.includes("/_next/static/")) {
      const hit = await cache.match(request);
      if (hit) return hit;
    }
    const page = request.mode === "navigate";
    try {
      const res = page ? await fetch(request, { cache: "no-store" }) : await fetch(request);
      if (res.ok && (!url.search || page)) {
        const key = page ? url.origin + url.pathname : request;
        await cache.put(key, res.clone()).catch(() => {});
      }
      return res;
    } catch {
      return (await cache.match(request, { ignoreSearch: page })) ||
        (page && await cache.match(BASE)) || Response.error();
    }
  })());
});
