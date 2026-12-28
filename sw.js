// npm run build inserta la misma versión que ve la interfaz y sus ficheros estáticos.
const VERSION = "wcs-passport-v2026-12-28T16:51:45.255Z";
const ASSETS = ["_next/static/chunks/136-2cd15edebb6eb6fd.js","_next/static/chunks/255-a3145e97c7629677.js","_next/static/chunks/300-506012a9ef6c5d67.js","_next/static/chunks/405-a22d4c12200a88b4.js","_next/static/chunks/415-ffa741ea20471f79.js","_next/static/chunks/421-743fe0f36ff3c6c6.js","_next/static/chunks/498-ea3ac6754101a124.js","_next/static/chunks/4bd1b696-c023c6e3521b1417.js","_next/static/chunks/662.c7c40b0ef107244e.js","_next/static/chunks/722-9947d040d39add1f.js","_next/static/chunks/754-2a8daaa21ff2ff83.js","_next/static/chunks/782-5a20b636493a03c1.js","_next/static/chunks/90-78d4f27af2e73b99.js","_next/static/chunks/933-81b143b8d130212e.js","_next/static/chunks/961-6a525792bfbce57e.js","_next/static/chunks/d0deef33.cac6acee3fffe7af.js","_next/static/chunks/framework-28b60818f5cffd83.js","_next/static/chunks/main-0a5b206f3dbb2f65.js","_next/static/chunks/main-app-c618d60fe04f4ecf.js","_next/static/chunks/polyfills-42372ed130431b0a.js","_next/static/chunks/webpack-6aee620559340de9.js","_next/static/css/152e9875a3b13cd4.css","_next/static/css/7f19b88f5c62cc44.css","_next/static/css/d8ea9b70ec6a588c.css","_next/static/media/2ab3fcec878b4c6e-s.p.ttf","_next/static/media/670f6daed4787a60-s.p.ttf","_next/static/nKlEBC6LuE05BrUlH3uQ2/_buildManifest.js","_next/static/nKlEBC6LuE05BrUlH3uQ2/_ssgManifest.js","_next/static/chunks/app/layout-325b31c9788e3af2.js","_next/static/chunks/app/page-003ce540c7d96bd9.js","_next/static/chunks/app/_not-found/page-ff2065ff62b53ca0.js","_next/static/chunks/app/acceso/page-432947ca3e2ef8e8.js","_next/static/chunks/app/agenda/page-a75418b7aa56c19e.js","_next/static/chunks/app/comunidad/page-003ce540c7d96bd9.js","_next/static/chunks/app/explorar/page-d034a6c58ec19236.js","_next/static/chunks/app/guia/page-59f5257fe8ddc09c.js","_next/static/chunks/app/manifest.webmanifest/route-1311ebe7ac508b31.js","_next/static/chunks/app/pasaporte/page-ba8a5358e4b93fb6.js","_next/static/chunks/app/privacidad/page-1311ebe7ac508b31.js","_next/static/chunks/app/unete/page-be69aa406c312eec.js","_next/static/chunks/app/festival/%5Bslug%5D/page-3a46c22fba18718a.js"];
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
