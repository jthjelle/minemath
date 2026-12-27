// Gjør at spillet kan startes uten nett.
// index.html hentes alltid fra nettet når det går, så nye versjoner kommer av seg selv.
// Øk VERSION når noen av filene i FILES endres.
const VERSION = 'minemath-app-1';
const FILES = [
  'vendor/three/build/three.module.min.js',
  'vendor/three/examples/jsm/postprocessing/OutputPass.js',
  'vendor/three/examples/jsm/shaders/OutputShader.js',
  'vendor/three/examples/jsm/postprocessing/Pass.js',
  'vendor/three/examples/jsm/postprocessing/UnrealBloomPass.js',
  'vendor/three/examples/jsm/shaders/LuminosityHighPassShader.js',
  'vendor/three/examples/jsm/shaders/CopyShader.js',
  'vendor/three/examples/jsm/postprocessing/RenderPass.js',
  'vendor/three/examples/jsm/postprocessing/EffectComposer.js',
  'vendor/three/examples/jsm/postprocessing/MaskPass.js',
  'vendor/three/examples/jsm/postprocessing/ShaderPass.js',
  'fonts/pixelify-sans-latin-500-normal.woff2',
  'fonts/pixelify-sans-latin-700-normal.woff2',
  'fonts/rubik-latin-400-normal.woff2',
  'fonts/rubik-latin-500-normal.woff2',
  'fonts/rubik-latin-700-normal.woff2',
  'manifest.webmanifest',
  'icons/icon-192.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(['./', ...FILES].map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('minemath-app-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Ny versjon hvis nettet svarer innen fire sekunder, ellers den som er lagret
async function page(e) {
  const c = await caches.open(VERSION);
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(async r => { if (r.ok) await c.put('./', r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  const saved = await c.match('./');
  if (!saved) return net;
  const late = new Promise(r => setTimeout(r, 4000, saved));
  return Promise.race([net.then(r => r.ok ? r : saved, () => saved), late]);
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(page(e));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
