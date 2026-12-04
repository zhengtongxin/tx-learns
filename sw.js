/* Offline reading: pages are fetched fresh when online and kept for when the network is gone. Nothing else is stored, and /api/ is never touched. */
var CACHE='txl-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/api/')===0||u.pathname==='/sw.js')return;
  var page=r.mode==='navigate'||/\.html?$/.test(u.pathname)||u.pathname==='/';
  /* Only a file whose address changes with its content is answered from the cache first: ?v=<hash>, or a vendor file with the version in its name. Everything else is fetched fresh, like pages, so a new page never runs an old script. */
  var pinned=/[?&]v=[0-9a-f]{6,}/.test(u.search)||u.pathname.indexOf('/coach/vendor/')===0;
  function keep(res){if(res.status===200){var c=res.clone();caches.open(CACHE).then(function(x){return x.put(r,c)}).catch(function(){})}return res}
  if(page){e.respondWith(fetch(r).then(keep).catch(function(){return caches.match(r).then(function(m){return m||caches.match('/tracks.html')})}));return}
  if(!pinned){e.respondWith(fetch(r).then(keep).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(keep)}));
});
