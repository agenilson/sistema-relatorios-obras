// O app da M4 mudou para /m4-obras/. Esta versão só desliga a antiga.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()));
