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
  /* A new ?v= copy replaces the old ones of the same file, so the store does not grow with every change to a shared script. */
  function keep(res){if(res.status===200){var c=res.clone();caches.open(CACHE).then(function(x){return x.put(r,c).then(function(){if(!/[?&]v=/.test(u.search))return;return x.keys(r,{ignoreSearch:true}).then(function(ks){return Promise.all(ks.filter(function(k){return k.url!==r.url}).map(function(k){return x.delete(k)}))})})}).catch(function(){})}return res}
  if(page){e.respondWith(fetch(r).then(keep).catch(function(){return caches.match(r).then(function(m){return m||caches.match('/tracks.html')}).then(function(m){return m||new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline | TX Learns</title><body style="font:16px/1.6 system-ui,sans-serif;background:#050507;color:#f5f5f7;padding:12vh 24px;text-align:center"><h1>You are offline</h1><p>This page has not been opened on this device before, so there is no saved copy yet.</p><p lang="zh-Hans">你现在处于离线状态。这个页面还没在这台设备上打开过，所以没有保存的副本。</p>',{status:503,headers:{'content-type':'text/html; charset=utf-8'}})})}));return}
  if(!pinned){e.respondWith(fetch(r).then(keep).catch(function(){return caches.match(r).then(function(m){return m||Response.error()})}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(keep)}));
});
