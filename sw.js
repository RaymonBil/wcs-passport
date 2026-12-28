// npm run build inserta la misma versión que ve la interfaz y sus ficheros estáticos.
const VERSION = "wcs-passport-v2026-12-28T08:18:37.476Z";
const ASSETS = ["_next/static/-9SuZ-RuibHRy0odko_bZ/_buildManifest.js","_next/static/-9SuZ-RuibHRy0odko_bZ/_ssgManifest.js","_next/static/chunks/163-3b5d78d509cd8b90.js","_next/static/chunks/176-63638283cfbbbd6b.js","_next/static/chunks/206-1b6e2751cd72cd8f.js","_next/static/chunks/255-a3145e97c7629677.js","_next/static/chunks/300-aa84dd43e8cb9f47.js","_next/static/chunks/421-9071e33f6d3067e1.js","_next/static/chunks/498-ea3ac6754101a124.js","_next/static/chunks/4bd1b696-c023c6e3521b1417.js","_next/static/chunks/619-ba102abea3e3d0e4.js","_next/static/chunks/662.c7c40b0ef107244e.js","_next/static/chunks/700-4f31e4659a400660.js","_next/static/chunks/722-9947d040d39add1f.js","_next/static/chunks/741-bf5949e62d273a4e.js","_next/static/chunks/76-4e5d6d4d2db1be47.js","_next/static/chunks/90-f9d9ef1ae00dfa7f.js","_next/static/chunks/927-0277b2b5abf8d86a.js","_next/static/chunks/d0deef33.cac6acee3fffe7af.js","_next/static/chunks/framework-28b60818f5cffd83.js","_next/static/chunks/main-0a5b206f3dbb2f65.js","_next/static/chunks/main-app-c618d60fe04f4ecf.js","_next/static/chunks/polyfills-42372ed130431b0a.js","_next/static/chunks/webpack-6aee620559340de9.js","_next/static/css/152e9875a3b13cd4.css","_next/static/css/7f19b88f5c62cc44.css","_next/static/css/99ddbcab673bf84a.css","_next/static/media/2ab3fcec878b4c6e-s.p.ttf","_next/static/media/670f6daed4787a60-s.p.ttf","_next/static/chunks/app/layout-fb00e0079e04af94.js","_next/static/chunks/app/page-dbc04d84dfea4237.js","_next/static/chunks/app/_not-found/page-ff2065ff62b53ca0.js","_next/static/chunks/app/acceso/page-4f6bba2e4f2fd340.js","_next/static/chunks/app/agenda/page-72cc709b242f1fbc.js","_next/static/chunks/app/comunidad/page-70f2b7992e29426a.js","_next/static/chunks/app/explorar/page-1f07f3aefff9ed62.js","_next/static/chunks/app/guia/page-100af1078050ffe8.js","_next/static/chunks/app/manifest.webmanifest/route-1311ebe7ac508b31.js","_next/static/chunks/app/pasaporte/page-2cf92721d1059b14.js","_next/static/chunks/app/privacidad/page-1311ebe7ac508b31.js","_next/static/chunks/app/unete/page-b28d1c224d1a0d25.js","_next/static/chunks/app/festival/%5Bslug%5D/page-6cf367a27eb12d22.js"];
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
    const extras = [...routes.filter(path => !essentials.includes(path)), "icon.svg", "manifest.webmanifest", "calendario.ics"];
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
