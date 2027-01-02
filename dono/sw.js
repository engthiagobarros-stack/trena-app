// Trena: notificações e abertura sem internet. Não guarda dados de treino aqui.
const C='trena-gestao-1',RAIZ=new URL('./',self.location).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// sempre tenta a versão nova; sem internet, usa a última que abriu
self.addEventListener('fetch',e=>{const u=e.request.url.split(/[?#]/)[0];if(e.request.mode!=='navigate'||(u!==RAIZ&&u!==RAIZ+'index.html'))return;
 e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request,{signal:AbortSignal.timeout(8000)});if(r.ok)e.waitUntil(c.put(RAIZ,r.clone()));return r}catch(x){const g=await c.match(RAIZ);if(g)return g;throw x}})())});
self.addEventListener('push',e=>{let n={};try{n=e.data.json().notification||{}}catch(x){}e.waitUntil(self.registration.showNotification(n.title||'Trena',{body:n.body||'',icon:'../icone-192.png',badge:'../icone-aviso.png',lang:'pt-BR',data:{u:typeof n.navigate==='string'&&n.navigate.startsWith(RAIZ)?n.navigate:RAIZ}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data&&e.notification.data.u||RAIZ;e.waitUntil((async()=>{const l=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>{const q=c.url.split(/[?#]/)[0];return q===RAIZ||q===RAIZ+'index.html'});if(l[0]){await l[0].focus();l[0].postMessage({u});return}await self.clients.openWindow(u)})())});
