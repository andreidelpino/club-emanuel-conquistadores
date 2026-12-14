// Envía por push (Firebase Cloud Messaging) los avisos nuevos del club a los dispositivos que lo autorizaron.
// Lo ejecuta GitHub Actions cada ~5 minutos con una cuenta de servicio (sin claves guardadas: Workload Identity).
const P='club-emanuel',TOKEN=process.env.TOKEN;if(!TOKEN)throw new Error('Falta TOKEN');
const B=`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents`;
const H={Authorization:'Bearer '+TOKEN,'Content-Type':'application/json'};
const dec=v=>v==null?null:'stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'booleanValue'in v?v.booleanValue:'nullValue'in v?null:'arrayValue'in v?(v.arrayValue.values||[]).map(dec):'mapValue'in v?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,dec(x)])):v;
const doc=d=>({id:d.name.split('/').pop(),...Object.fromEntries(Object.entries(d.fields||{}).map(([k,v])=>[k,dec(v)]))});
async function j(url,opt={}){const r=await fetch(url,{...opt,headers:H});const t=await r.text();let b={};try{b=JSON.parse(t)}catch(e){}return {ok:r.ok,status:r.status,b}}
const now=Date.now();
const est=await j(`${B}/push/estado`);let last=est.ok?+(doc(est.b).t||0):0;
if(!last){await j(`${B}/push/estado`,{method:'PATCH',body:JSON.stringify({fields:{t:{integerValue:String(now)}}})});console.log('Primera ejecución: se empieza desde ahora.');process.exit(0)}
const q=await j(`${B}:runQuery`,{method:'POST',body:JSON.stringify({structuredQuery:{from:[{collectionId:'avisos'}],where:{fieldFilter:{field:{fieldPath:'t'},op:'GREATER_THAN',value:{integerValue:String(last)}}},orderBy:[{field:{fieldPath:'t'},direction:'ASCENDING'}],limit:300}})});
if(!q.ok)throw new Error('runQuery '+q.status+' '+JSON.stringify(q.b).slice(0,300));
const avisos=(q.b||[]).filter(x=>x.document).map(x=>doc(x.document));
if(!avisos.length){console.log('Sin avisos nuevos.');process.exit(0)}
let toks=[],pt='';do{const r=await j(`${B}/pushtok?pageSize=300${pt?'&pageToken='+pt:''}`);(r.b.documents||[]).forEach(d=>toks.push(doc(d)));pt=r.b.nextPageToken}while(pt);
const porK={};toks.forEach(t=>{if(t.k&&t.tok)(porK[t.k]=porK[t.k]||[]).push(t)});
const malos=new Set();let env=0,fal=0;
for(const a of avisos){if(now-(+a.t||0)>6*3600e3)continue;
 const dest=[...new Set(a.para||[])].flatMap(k=>porK[k]||[]);
 for(const t of dest){if(malos.has(t.id))continue;
  const r=await j(`https://fcm.googleapis.com/v1/projects/${P}/messages:send`,{method:'POST',body:JSON.stringify({message:{token:t.tok,data:{title:String(a.titulo||'Aviso del club').slice(0,120),body:String(a.texto||'').slice(0,400),link:String(a.link||'#mensajes').slice(0,80),id:a.id},webpush:{headers:{Urgency:'high',TTL:'86400'}}}})});
  if(r.ok)env++;else{fal++;const code=JSON.stringify(r.b);if(r.status===404||/UNREGISTERED|registration-token-not-registered|INVALID_ARGUMENT/.test(code)){malos.add(t.id);await j(`${B}/pushtok/${t.id}`,{method:'DELETE'})}else console.warn('FCM',r.status,code.slice(0,200))}}}
const mx=Math.max(last,...avisos.map(a=>+a.t||0));
await j(`${B}/push/estado`,{method:'PATCH',body:JSON.stringify({fields:{t:{integerValue:String(mx)}}})});
console.log(`Avisos: ${avisos.length}. Enviados: ${env}. Fallidos: ${fal}. Tokens borrados: ${malos.size}.`);
