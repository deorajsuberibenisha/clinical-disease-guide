/* Clinical Disease Guide service worker: makes the app installable, fast and usable offline.
   - Page (navigation): the saved copy opens at once; a fresh copy is fetched in the background for next time
     (no more waiting for a slow network before anything shows). First visit: network.
   - App files (css/js/icons, versioned with ?v=): cache first.
   - "precache" message from the app: chapters and monographs are saved in the background (not run) for offline use.
   - An address with ?v= always holds the same content: at an update, saved files whose address did not change are moved to the new
     version instead of being downloaded again (not the lists that are made again at every publish: js/catalog.js and its like). A new version, or a newer page, is used only after the files of its first screen are saved.
   - Fonts and Wikimedia images: served from cache, refreshed in the background. Fonts stay through updates.
   - Content-stamped files (?v=h<hash>, chapters and monographs) live in FILES, which survives updates: a file is only
     downloaded again when its content changed. FILES is pruned to the current file list on each precache.
   Change VERSION to drop old caches (FILES is kept). Only cdg-* caches are ever deleted: Clinical Reference and
   Aexyron Notes live on the same web address and keep their own caches. */
const VERSION = "cdg-20270102nxr294c";
const FILES = "cdg-files", FONTS = "cdg-fonts";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

// lists made again at every publish, under an address that may stay the same: never carried over from an older version, always downloaded again
const remade = u => /\/js\/(catalog|catalog-uses|search-text)\.js(\?|$)/.test("/" + u);
const stamped = u => /[?&]v=h[0-9a-f]+/.test(u) && !remade(u);
const get = (u, o) => fetch(u, remade(u) ? { ...o, cache: "reload" } : o);
// the files of the first screen, read from the page itself (what stands inside <template> is loaded later, when it is needed)
const startFiles = html => [...new Set([...html.replace(/<template[\s\S]*?<\/template>/g, "").matchAll(/<(?:script|link)\b[^>]*?\s(?:src|href)="((?:js|css)\/[^"]+)"/g)].map(m => m[1]))];
async function saveStart(html) {   // fails when a file cannot be fetched: then the version already on the device stays in use
  const c = await caches.open(VERSION), f = await caches.open(FILES);
  await Promise.all(startFiles(html).map(async u => { const to = stamped(u) ? f : c, url = new URL(u, self.registration.scope).href;
    if (await to.match(url)) return; const r = await get(url); if (r.ok) await to.put(url, r); else if (r.status !== 404) throw new Error(u + " " + r.status); }));
}
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE.map(u => new Request(u, { cache: "reload" })));
    const html = await (await c.match("index.html")).text(), app = (html.match(/js\/app\.js\?v=([^"]+)"/) || [])[1], root = self.registration.scope.length;
    for (const k of await caches.keys()) { if (!/^cdg-\d/.test(k) || k === VERSION || k === VERSION + "-ext") continue;
      const old = await caches.open(k), ext = k.endsWith("-ext"), to = ext ? await caches.open(FONTS) : c;
      for (const r of await old.keys()) { if (remade(r.url)) continue; const mark = r.url.split("?v=")[1];
        if (ext ? !/fonts\.(googleapis|gstatic)\.com/.test(r.url) : !(mark && (mark === app || html.includes(r.url.slice(root) + '"')))) continue;
        try { if (!(await to.match(r.url))) await to.put(r.url, await old.match(r.url)); } catch (err) {} } }
    await saveStart(html);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("cdg-") && ![VERSION, VERSION + "-ext", FILES, FONTS].includes(k)).map(k => caches.delete(k)))).then(async () => {
    const f = await caches.open(FILES); for (const r of await f.keys()) if (remade(r.url)) await f.delete(r);   // older copies kept there by earlier versions
    await self.clients.claim(); }));
});
// files the reader is waiting for right now: background saving stops until they have arrived
let inUse = 0;
const wanted = req => { inUse++; const p = fetch(req); const done = () => { inUse--; }; p.then(done, done); return p; };
const pause = ms => new Promise(r => setTimeout(r, ms));
self.addEventListener("message", e => {
  const d = e.data || {};
  if (d.type !== "precache" || !Array.isArray(d.urls)) return;
  e.waitUntil(Promise.all([caches.open(VERSION), caches.open(FILES)]).then(async ([cv, cf]) => {
    const want = new Set(d.urls.map(u => new URL(u, self.registration.scope).href));
    for (const r of await cf.keys()) if (!want.has(r.url)) await cf.delete(r);   // drop files no longer used
    const todo = [];
    for (const url of want) { const c = stamped(url) ? cf : cv; if (!(await c.match(url))) todo.push([url, c]); }
    // shared files first, then OPD, then chapters, monographs and the rest
    const turn = u => /js\/opd-/.test(u) ? 1 : /js\/(pages\/|fdb-)/.test(u) ? 2 : /js\/(game-|search-text)|pdf/i.test(u) ? 3 : 0;
    todo.sort((a, b) => turn(a[0]) - turn(b[0]));
    let i = 0;
    const worker = async () => { while (i < todo.length) { while (inUse) await pause(200); if (i >= todo.length) return; const [url, c] = todo[i++]; try { if (await c.match(url)) continue; const r = await get(url, { priority: "low" }); if (r.ok) await c.put(url, r); } catch (err) { return; } } };
    await Promise.all([worker(), worker(), worker()]);   // gentle: three at a time
  }));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (req.mode === "navigate") {
    const own = url.origin === location.origin && /^(index\.html)?$/.test(url.pathname.slice(new URL(self.registration.scope).pathname.length));
    if (!own && /\.\w+$/.test(url.pathname)) return;   // another file opened by its own address
    e.respondWith(caches.open(VERSION).then(c => c.match("index.html").then(hit => {
      const net = fetch(req).then(r => { if (r.ok && own) { const copy = r.clone(); e.waitUntil(copy.text().then(async html => { await saveStart(html); await c.put("index.html", new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })); }).catch(() => {})); } return r; });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net.catch(() => caches.match("./"));
    })));
    return;
  }
  if (url.origin === location.origin) {
    const store = stamped(url.href) ? FILES : VERSION;
    e.respondWith(caches.match(req).then(hit => hit || wanted(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(store).then(c => c.put(req, copy)); } return r; })));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com|upload\.wikimedia\.org/.test(url.host)) {
    e.respondWith(caches.open(/fonts\./.test(url.host) ? FONTS : VERSION + "-ext").then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
  }
});
