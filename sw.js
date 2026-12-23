/* Clinical Disease Guide service worker: makes the app installable, fast and usable offline.
   - Page (navigation): the saved copy opens at once; a fresh copy is fetched in the background for next time
     (no more waiting for a slow network before anything shows). First visit: network.
   - App files (css/js/icons, versioned with ?v=): cache first.
   - "precache" message from the app: chapters and monographs are saved in the background (not run) for offline use.
   - Fonts and Wikimedia images: served from cache, refreshed in the background.
   - Content-stamped files (?v=h<hash>, chapters and monographs) live in FILES, which survives updates: a file is only
     downloaded again when its content changed. FILES is pruned to the current file list on each precache.
   Change VERSION to drop old caches (FILES is kept). Only cdg-* caches are ever deleted: Clinical Reference and
   Aexyron Notes live on the same web address and keep their own caches. */
const VERSION = "cdg-20261231ilqqq447";
const FILES = "cdg-files";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("cdg-") && k !== VERSION && k !== VERSION + "-ext" && k !== FILES).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", e => {
  const d = e.data || {};
  if (d.type !== "precache" || !Array.isArray(d.urls)) return;
  const stamped = u => /[?&]v=h[0-9a-f]+/.test(u);
  e.waitUntil(Promise.all([caches.open(VERSION), caches.open(FILES)]).then(async ([cv, cf]) => {
    const want = new Set(d.urls.map(u => new URL(u, self.registration.scope).href));
    for (const r of await cf.keys()) if (!want.has(r.url)) await cf.delete(r);   // drop files no longer used
    const todo = [];
    for (const url of want) { const c = stamped(url) ? cf : cv; if (!(await c.match(url))) todo.push([url, c]); }
    let i = 0;
    const worker = async () => { while (i < todo.length) { const [url, c] = todo[i++]; try { const r = await fetch(url); if (r.ok) await c.put(url, r); } catch (err) { return; } } };
    await Promise.all([worker(), worker(), worker()]);   // gentle: three at a time
  }));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (req.mode === "navigate") {
    e.respondWith(caches.open(VERSION).then(c => c.match("index.html").then(hit => {
      const net = fetch(req).then(r => { if (r.ok && url.origin === location.origin) c.put("index.html", r.clone()); return r; });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net.catch(() => caches.match("./"));
    })));
    return;
  }
  if (url.origin === location.origin) {
    const store = /[?&]v=h[0-9a-f]+/.test(url.search) ? FILES : VERSION;
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(store).then(c => c.put(req, copy)); } return r; })));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com|upload\.wikimedia\.org/.test(url.host)) {
    e.respondWith(caches.open(VERSION + "-ext").then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
