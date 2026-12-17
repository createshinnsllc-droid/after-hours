/* The Function — offline service worker */
const CACHE = "the-function-v63";
const CORE = [
  "./",
  "./index.html",
  "./styles.css?v=63",
  "./data.js?v=63",
  "./night.js?v=63",
  "./night.css?v=63",
  "./crew.css?v=63",
  "./crew.js?v=63",
  "./fx.js?v=63",
  "./app.js?v=63",
  "./vault.css?v=63",
  "./vault.js?v=63",
  "./heist.css?v=63",
  "./heist.js?v=63",
  "./hooks.css?v=63",
  "./hooks.js?v=63",
  "./arcade.css?v=63",
  "./arcade.js?v=63",
  "./web-store.json",
  "./sfx/announcer.json",
  "./sfx/announcer.mp3",
  "./manifest.webmanifest",
  "./fonts/anton.woff2",
  "./fonts/dm-sans-400.woff2",
  "./fonts/dm-sans-500.woff2",
  "./fonts/dm-sans-600.woff2",
  "./fonts/dm-sans-700.woff2",
  "./fonts/dm-sans-800.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./img/neon-city.jpg",
  "./img/neon-city-wide.jpg",
  "./img/offer-neon.jpg",
  "./img/pass-neon.jpg",
  "./img/packs/count.jpg",
  "./img/packs/kitchen.jpg",
  "./img/packs/after-hours.jpg",
  "./img/packs/signals.jpg",
  "./img/packs/job.jpg",
  "./sfx/tap.wav",
  "./sfx/call.wav",
  "./sfx/tick.wav",
  "./sfx/urgent.wav",
  "./sfx/miss.wav",
  "./sfx/heartbeat.wav",
  "./sfx/combo.wav",
  "./sfx/mark.wav",
  "./sfx/unmark.wav",
  "./sfx/line.wav",
  "./sfx/getaway.wav",
  "./sfx/blackout.wav",
  "./sfx/achievement.wav",
  "./sfx/level.wav",
  "./sfx/daily.wav",
  "./sfx/deal.wav",
  "./sfx/share.wav",
  "./sfx/coin.wav",
  "./sfx/spin.wav"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("the-function-v") && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((hit) => {
          if (hit) {
            return hit;
          }
          if (request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Offline", { status: 503, statusText: "Offline" });
        })
      )
  );
});
