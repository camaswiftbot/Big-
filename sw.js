const CACHE = 'bigs-beach-632c6f9c47';
const FILES = ["./","./ComicRelief-Bold-WYGJ2RVX.ttf","./app-IYHBFBLT.js","./app-RLNEPYJX.css","./bomb-VWHJNY7O.png","./bubble-377FIKQV.png","./celebrate-strip-PV5GIYUC.png","./chest-RGXH3MFY.png","./cloud-EXCCCQ2Z.png","./coconut-ATZUMYWT.png","./crate-5POWBGQA.png","./crate-cracked-W6YAH624.png","./curious-strip-5OFRDQLF.png","./flower-GAJZS3P5.png","./happy-strip-HVK4WU4P.png","./head-cry-strip-ZNG7OKCA.png","./head-joy-strip-YW3LOH4D.png","./head-love-strip-2KJBO2J3.png","./head-neutral-strip-F7256SJS.png","./head-wink-strip-CEW3PR76.png","./head-worry-strip-DV32FYHI.png","./heart-A3EXZWAY.png","./hibiscus-PT4S454H.png","./ic-check-OAX3KNYP.png","./ic-gear-BOMETHK7.png","./ic-home-YHWF72NU.png","./ic-lock-4GFQKTEQ.png","./ic-mute-UAQNSDUU.png","./ic-note-J3A5VNP2.png","./ic-pause-RS6FCWNM.png","./ic-paw-ZYQFFYWN.png","./ic-star-Y7TUWDNX.png","./ic-star-off-MVNJFFDY.png","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./index.html","./leaf-6BHIOJH7.png","./level1-OGSMJP5P.png","./level10-QPWR373P.png","./level11-ZOTQSLBI.png","./level12-26I4JO6A.png","./level13-UBGFXKNG.png","./level14-ZAUWJ7YG.png","./level15-NURHUOKA.png","./level16-IEOM5RKA.png","./level17-UFBR6XO7.png","./level18-44QIZGJZ.png","./level19-CQDNXSWI.png","./level2-43C3KFTY.png","./level20-6XAA6VRX.png","./level3-VOPQFIIV.png","./level4-GM4DRLMF.png","./level5-7HZJOYYG.png","./level6-RLYNABR4.png","./level7-7BE7MN7N.png","./level8-VBSY2DW4.png","./level9-2VQCKD67.png","./manifest.webmanifest","./map-RJSOS73L.png","./melon-RPSWBHZH.png","./menu-3LF4NRJL.png","./moon-S2VMUTIA.png","./net-UTQVKF7L.png","./pearl-T57RN6UR.png","./pineapple-SQ3DWCPE.png","./popsicle-6SUG64CZ.png","./rainbow-6QDVXHCB.png","./sad-strip-SWBLY3W6.png","./sand-Y6WJ2UQH.png","./shell-EVWWWOKB.png","./shell-lilac-RCMMM4VL.png","./shell-pink-OYZSXKSK.png","./sit-strip-3FJCWSSB.png","./sleep-strip-R6SZTBJ7.png","./stand-strip-XC3VFPCW.png","./star-D4OKFAHO.png","./starfish-PT4R7WP7.png","./stripe-h-WEMB6EDJ.png","./stripe-v-3ZW4PCYC.png","./walk-strip-ZIQ6M6RM.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('bigs-beach-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // a página vem sempre da internet quando houver sinal
    e.respondWith(fetch(e.request.url, { cache: 'no-cache' })
      .then((r) => (r.ok ? r : caches.match('./index.html')))
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
