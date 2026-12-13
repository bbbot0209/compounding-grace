/* Compounding Grace service worker: works offline, shows daily reminders. */
const VERSION = "cg-v1";
const SHELL = ["./", "index.html", "styles.css", "platform.js", "app.js", "config.js", "manifest.webmanifest",
  "vendor/jszip.min.js", "vendor/supabase.js", "icons/icon.svg", "icons/icon-192.png", "icons/apple-touch-icon.png"];
const FONTS = "cg-fonts-v1";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  if(url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com"){
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req); if(hit) return hit;
      const res = await fetch(req); if(res.ok || res.type === "opaque") c.put(req, res.clone()); return res;
    }));
    return;
  }
  if(url.origin !== location.origin) return;            // account traffic goes straight to the network
  const fresh = req.mode === "navigate" || url.pathname.endsWith("/config.js");
  if(fresh){
    // network first, so a new version or new settings arrive right away; the saved copy when offline
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); if(res.ok) caches.open(VERSION).then(c => c.put(req.mode === "navigate" ? "index.html" : req, copy)); return res; })
      .catch(() => caches.match(req.mode === "navigate" ? "index.html" : req, {ignoreSearch:true})));
    return;
  }
  // everything else: the saved copy right away, refreshed in the background
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(req, {ignoreSearch:true});
    const net = fetch(req).then(res => { if(res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch(err){ d = {body: e.data && e.data.text()}; }
  const title = d.title || "Compounding Grace";
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || "Time to pray. Grace upon grace.",
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: d.tag || "daily-prayer",
    data: {url: d.url || "./"}
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const target = new URL(e.notification.data && e.notification.data.url || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(list => {
    for(const c of list){ if(c.url.startsWith(self.registration.scope) && "focus" in c) return c.focus(); }
    return self.clients.openWindow(target);
  }));
});
