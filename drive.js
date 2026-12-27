/* Archivos grandes en el Google Drive del club.
   La página nunca entra al Drive: le pide los archivos al programa del club (scripts/drive-club.gs),
   que revisa los permisos con la sesión de cada persona. En la base de datos queda solo una nota {drv, dh}. */
(function(){
 const VALE=u=>typeof u==='string'&&/^https:\/\/script\.google\.com\/macros\/s\/[\w-]{20,200}\/exec$/.test(u);
 const ERR={sesion:'tu sesión venció. Cierra sesión, vuelve a entrar y prueba otra vez.',permiso:'no tienes permiso para este archivo.',lecturas:'la página llegó a su límite de hoy. Vuelve a estar lista a las 3:00 a. m.',
  tamano:'el archivo pesa demasiado.',cupo:'subiste muchos archivos seguidos. Prueba otra vez en unas horas.',lleno:'el Drive del club está lleno. Avisa a la directiva.',nohay:'ese archivo ya no está en el Drive del club.',
  drive:'el Drive del club no respondió. Prueba otra vez en un momento.',red:'se cortó la conexión. Revisa tu internet y prueba otra vez.'};
 const falla=c=>Object.assign(new Error(ERR[c]||ERR.drive),{cod:c});
 const espera=ms=>new Promise(r=>setTimeout(r,ms));
 const b64=bl=>new Promise((r,j)=>{const x=new FileReader();x.onload=()=>r(x.result.slice(x.result.indexOf(',')+1));x.onerror=()=>j(falla('red'));x.readAsDataURL(bl)});
 const bytes=s=>{const x=atob(s),u=new Uint8Array(x.length);for(let i=0;i<x.length;i++)u[i]=x.charCodeAt(i);return u};
 /* cfg(): {url,on,max} o nada · token(nuevo): la sesión de quien usa la página */
 window.ClubDrive=({cfg,token,vale=VALE})=>{
  let C=null;const MEM=new Map();let peso=0;
  const conf=()=>C||(C=Promise.race([Promise.resolve().then(cfg),espera(6000).then(()=>{throw 0})]).then(c=>c&&vale(c.url)?c:null).catch(()=>{C=null;return null}));
  /* un pedido al programa; si falla la señal se repite, si venció la sesión se renueva una vez */
  async function pide(d,o={}){const url=o.url||((await conf())||{}).url;if(!vale(url))throw falla('drive');const veces=o.veces||3;let nuevo=false;
   for(let i=1;;i++){let r=null;const ct=new AbortController(),t=setTimeout(()=>ct.abort(),150000);
    try{const q=o.sin?d:{...d,tok:await token(nuevo)};r=await (await fetch(url,{method:'POST',body:JSON.stringify(q),signal:ct.signal,credentials:'omit',referrerPolicy:'no-referrer'})).json()}catch(e){r=null}finally{clearTimeout(t)}
    if(r&&r.ok)return r;const c=r?r.e:'red';
    if(c==='sesion'&&!nuevo&&!o.sin){nuevo=true;continue}
    if(i>=veces||!['red','drive'].includes(c))throw falla(c);await espera(900*i)}}
  /* sube un archivo por partes; devuelve la nota que se guarda en la base de datos */
  async function subir(file,p,avisa,o={}){const s=file.size,op={url:o.url},a=await pide({a:'ini',p,s,n:file.name||'archivo',ty:file.type||''},op),k={p,s,u:a.u,f:a.f};let i=0,mal=0;
   for(;;){avisa&&avisa(i/s);let r;
    try{r=await pide({a:'parte',...k,i,d:await b64(file.slice(i,i+a.tz))},{...op,sin:1,veces:1})}
    catch(e){if(++mal>4||!['red','drive'].includes(e.cod))throw e;await espera(1200*mal);r=await pide({a:'sigue',...k},{...op,sin:1})}
    if(r.id){avisa&&avisa(1);return{drv:r.id,dh:r.h}}
    if(r.va>i)mal=0;else if(++mal>4)throw falla('drive');i=r.va}}
  /* trae un archivo; lo ya visto queda en memoria mientras la página está abierta */
  async function leer(p,ty,avisa,o={}){if(MEM.has(p))return MEM.get(p);const op={url:o.url},x=await pide({a:'lee',p,i:0},op),n=Math.max(1,Math.ceil(x.tot/x.tz)),P=[bytes(x.d)];let sig=1,van=1;avisa&&n>1&&avisa(1/n);
   const obrero=async()=>{while(sig<n){const i=sig++;P[i]=bytes((await pide({a:'lee',p,i},op)).d);van++;avisa&&avisa(van/n)}};await Promise.all([obrero(),obrero(),obrero()]);
   const b=new Blob(P,{type:ty||'application/octet-stream'});if(b.size!==x.tot)throw falla('drive');
   if(b.size<60e6){MEM.set(p,b);peso+=b.size;while(peso>120e6){const [k,v]=MEM.entries().next().value;MEM.delete(k);peso-=v.size}}return b}
  return{vale,conf,olvida:()=>{C=null},
   /* cuántos MB acepta por archivo; 0 si no está conectado */
   tope:async()=>{const c=await conf();return c&&c.on?Math.min(200,Math.max(20,+c.max||50)):0},
   subir,leer,estado:url=>pide({a:'estado'},{url}),
   borrar:async(p,url)=>{if(MEM.has(p)){peso-=MEM.get(p).size;MEM.delete(p)}await pide({a:'borra',p},{url})},
   anular:(p,x,url)=>pide({a:'anula',p,id:x.drv,h:x.dh},{url})}};
})();
