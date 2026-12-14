/* Club Emanuel: recibe los avisos (push) aunque la app esté cerrada y abre la app al tocarlos */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const VIB=[160,70,160,70,160,70,420,90,160,70,420];
/* contador sobre el ícono: la app guarda los no leídos y aquí se suma 1 por cada aviso nuevo */
async function sumaBadge(){try{const c=await caches.open('club-sw');const r=await c.match('badge');const n=(r?parseInt(await r.text(),10)||0:0)+1;await c.put('badge',new Response(String(n)));if(self.navigator.setAppBadge)await self.navigator.setAppBadge(n);return n}catch(e){return 0}}
self.addEventListener('push',e=>{let d={};try{const j=e.data?e.data.json():{};d=j.data||j.notification||j||{}}catch(x){d={body:e.data?e.data.text():''}}
 const title=d.title||'Club Emanuel',link=d.link||'#mensajes';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  /* si la app está abierta y a la vista, ella misma hace sonar el clarín */
  if(cs.some(c=>c.visibilityState==='visible'&&c.focused))return;
  return sumaBadge().then(()=>self.registration.showNotification(title,{body:d.body||'',icon:'img/app/icon-192.png',badge:'img/app/badge.png',tag:d.id||('club-'+Date.now()),renotify:true,vibrate:VIB,silent:false,requireInteraction:d.fijo==='1',data:{url:self.registration.scope+link}}));
 }))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.navigate&&c.navigate(url).catch(()=>{});return c.focus()}}return self.clients.openWindow(url)}))});
