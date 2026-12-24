/* staging build: network first, so a reload always shows the newest
   preview instead of a cached copy */
var CACHE='driving-3d-preview-v1';
var ASSETS=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS).catch(function(){})}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE})
      .map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(function(res){
    var copy=res.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,copy)}).catch(function(){});
    return res;
  }).catch(function(){return caches.match(e.request)}));
});
