const CACHE = 'bigs-beach-590e66953a';
const FILES = ["./","./ComicRelief-Bold-WYGJ2RVX.ttf","./alien-ZDYGJYWQ.png","./app-JLTB3CKZ.css","./app-KXGCHKVN.js","./asteroid-DEOTSMLC.png","./asteroid-cracked-W7FJJCMI.png","./astro-celebrate-strip-TBY6I5N2.png","./astro-curious-strip-MB2JEBSC.png","./astro-happy-strip-AZ44GBU4.png","./astro-sad-strip-ID27VH2L.png","./astro-sit-strip-LBRBBMR2.png","./astro-sleep-strip-54KTXBEV.png","./astro-stand-strip-EU3AMC3G.png","./astro-walk-strip-HGDAY6PB.png","./bighouse-3CW2I63Q.png","./bomb-VWHJNY7O.png","./bone-CYXJ4YVF.png","./bubble-377FIKQV.png","./celebrate-strip-PV5GIYUC.png","./chest-RGXH3MFY.png","./cloud-EXCCCQ2Z.png","./coconut-ATZUMYWT.png","./comet-LPER2IGJ.png","./crate-5POWBGQA.png","./crate-cracked-W6YAH624.png","./crescent-2JOSOA7P.png","./crystal-7KUN42PS.png","./curious-strip-5OFRDQLF.png","./dome-ZBEJVOSR.png","./dust-6RMDEVFN.png","./field-ETWT7KZT.png","./flag-IALD5LHW.png","./flame-NFUA7O6M.png","./flower-GAJZS3P5.png","./galaxy-3VTG5Q6G.png","./happy-strip-HVK4WU4P.png","./head-cry-strip-ZNG7OKCA.png","./head-joy-strip-YW3LOH4D.png","./head-love-strip-2KJBO2J3.png","./head-neutral-strip-F7256SJS.png","./head-wink-strip-CEW3PR76.png","./head-worry-strip-DV32FYHI.png","./heart-A3EXZWAY.png","./hibiscus-PT4S454H.png","./ic-check-OAX3KNYP.png","./ic-gear-BOMETHK7.png","./ic-home-YHWF72NU.png","./ic-lock-4GFQKTEQ.png","./ic-mute-UAQNSDUU.png","./ic-note-J3A5VNP2.png","./ic-pause-RS6FCWNM.png","./ic-paw-ZYQFFYWN.png","./ic-star-Y7TUWDNX.png","./ic-star-off-MVNJFFDY.png","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./index.html","./leaf-6BHIOJH7.png","./level1-OGSMJP5P.png","./level10-QPWR373P.png","./level11-ZOTQSLBI.png","./level12-26I4JO6A.png","./level13-UBGFXKNG.png","./level14-ZAUWJ7YG.png","./level15-NURHUOKA.png","./level16-IEOM5RKA.png","./level17-UFBR6XO7.png","./level18-44QIZGJZ.png","./level19-CQDNXSWI.png","./level2-43C3KFTY.png","./level20-6XAA6VRX.png","./level21-JLO5DS7U.png","./level22-DHSFLBVQ.png","./level23-577XEL5O.png","./level24-NDMS7EGA.png","./level25-OMBLFD7X.png","./level26-76R4MPAV.png","./level27-GJVUAJJT.png","./level28-XO4PUIHL.png","./level29-FY6P7T6Z.png","./level3-VOPQFIIV.png","./level30-GJSBZZSU.png","./level4-GM4DRLMF.png","./level5-7HZJOYYG.png","./level6-RLYNABR4.png","./level7-7BE7MN7N.png","./level8-VBSY2DW4.png","./level9-2VQCKD67.png","./manifest.webmanifest","./map-RJSOS73L.png","./melon-RPSWBHZH.png","./menu-3LF4NRJL.png","./moon-S2VMUTIA.png","./net-UTQVKF7L.png","./pearl-T57RN6UR.png","./pineapple-SQ3DWCPE.png","./planet-CAFIJAT7.png","./popsicle-6SUG64CZ.png","./rainbow-6QDVXHCB.png","./rocket-STJIDI3M.png","./sad-strip-SWBLY3W6.png","./sand-Y6WJ2UQH.png","./satellite-EKYUXND3.png","./saturn-POSWU5RA.png","./shell-EVWWWOKB.png","./shell-lilac-RCMMM4VL.png","./shell-pink-OYZSXKSK.png","./sit-strip-3FJCWSSB.png","./sleep-strip-R6SZTBJ7.png","./space-VX7KYY7O.png","./spacemap-UYX5XJK3.png","./stand-strip-XC3VFPCW.png","./star-D4OKFAHO.png","./starfish-PT4R7WP7.png","./story-HRNLLQQH.png","./stripe-h-WEMB6EDJ.png","./stripe-v-3ZW4PCYC.png","./ufo-AHKX4WTU.png","./walk-strip-ZIQ6M6RM.png"];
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
