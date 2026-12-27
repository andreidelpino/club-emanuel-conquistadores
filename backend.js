/* Conector del Club Emanuel con Google Firebase (Firestore + Authentication).
   Expone window.club con la misma forma que usa app.js: use('db'|'user'|'assets'). */
(function(){
 const cfg=window.FIREBASE_CONFIG;
 if(!cfg||!cfg.apiKey||!window.firebase)return;
 const DOM='club-emanuel.app';                 // dominio interno para los usuarios del club (no es un correo real)
 const toEmail=u=>(u=String(u).trim().toLowerCase()).includes('@')?u:u+'@'+DOM;
 const app=firebase.initializeApp(cfg);
 const auth=firebase.auth();
 const fs=firebase.firestore();
 try{fs.settings({ignoreUndefinedProperties:true,merge:true})}catch(e){}
 try{fs.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}

 const ready=new Promise(r=>{const off=auth.onAuthStateChanged(u=>{off();r(u)})});

 const wrapDoc=p=>{const d=fs.doc(p);return{
  onSnapshot:(a,b)=>d.onSnapshot(a,b),
  _r:d,get:o=>o?d.get(o):d.get(),
  set:(x,o)=>o?d.set(x,o):d.set(x),         // respeta {merge:true}
  update:x=>d.set(x,{merge:true}),          // mezcla profunda, igual que antes
  delete:()=>d.delete()}};
 const db={collection:c=>fs.collection(c),doc:wrapDoc};
 const R=x=>x&&x._r?x._r:x;   // acepta el envoltorio de doc o la referencia real
 db.batch=()=>{const b=fs.batch();return{set:(r,x,op)=>{op?b.set(R(r),x,op):b.set(R(r),x)},update:(r,x)=>{b.update(R(r),x)},delete:r=>{b.delete(R(r))},commit:()=>b.commit()}};
 db.runTransaction=fn=>fs.runTransaction(t=>fn({get:r=>t.get(R(r)),set:(r,x,op)=>op?t.set(R(r),x,op):t.set(R(r),x),update:(r,x)=>t.update(R(r),x),delete:r=>t.delete(R(r))}));

 const isClub=u=>!!u&&!!u.email&&u.email.endsWith('@'+DOM);
 const user={
  canEdit:async()=>{const u=await ready;return !!u&&!isClub(u)},
  isOwner:async()=>{const u=await ready;return !!u&&!isClub(u)},
  id:async()=>{const u=await ready;return u?u.uid:null},
  me:async()=>{const u=await ready;return{name:u&&!isClub(u)?(u.displayName||'Director'):''}},
  profiles:async()=>({})};

 /* Archivos: las fotos se guardan comprimidas dentro de la base de datos;
    los documentos (PDF, Word…) en la colección "blobs" y se abren con #blob/<id>.
    Con el Google Drive del club conectado, los archivos pesados van al Drive (drive.js). */
 const readURL=f=>new Promise((r,j)=>{const x=new FileReader();x.onload=()=>r(x.result);x.onerror=j;x.readAsDataURL(f)});
 async function imgURL(file,max){const bm=await createImageBitmap(file);let k=Math.min(1,max/Math.max(bm.width,bm.height));
  const cv=document.createElement('canvas');let q=.72,out='';
  for(let i=0;i<6;i++){cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);
   out=cv.toDataURL('image/jpeg',q);if(out.length<180000)break;k*=.8;q=Math.max(.5,q-.06)}
  return out}
 /* archivos grandes (audios, videos, PPT): se parten en trozos de 700 KB, hasta 20 MB */
 const CH=700000,MAXF=20*1024*1024;
 const b64=f=>readURL(f).then(u=>u.slice(u.indexOf(',')+1));
 /* Google Drive del club: los archivos que no son fotos pequeñas van ahí si está conectado; aquí queda la nota */
 const drive=window.ClubDrive?window.ClubDrive({cfg:async()=>{const s=await fs.doc('drvcfg/a').get();return s.exists?s.data():null},
  token:async nuevo=>{await ready;if(!auth.currentUser)throw 0;return auth.currentUser.getIdToken(!!nuevo)}}):null;
 const avisa=(q,n)=>p=>{if(window.clubAvisa)window.clubAvisa(q,n,p)};
 async function enDrive(file){const ref=fs.collection('blobs').doc(),p='blobs/'+ref.id,x=await drive.subir(file,p,avisa('Subiendo',file.name));
  try{await ref.set({n:file.name||'archivo',type:file.type||'',size:file.size,...x,t:Date.now()})}catch(e){drive.anular(p,x).catch(()=>{});throw e}return{url:'#blob/'+ref.id}}
 const assets={grande:enDrive,upload:async file=>{
  if(/^image\/(jpeg|png|webp|gif|bmp)/.test(file.type))return{url:await imgURL(file,900)};
  const tope=drive&&file.size>200000?await drive.tope():0;
  if(tope){if(file.size>tope*1048576)throw new Error('el archivo pesa más de '+tope+' MB. Redúcelo o pega un enlace de YouTube.');
   try{return await enDrive(file)}catch(e){if(file.size>MAXF||!['red','drive','lleno','cupo'].includes(e.cod))throw e;console.warn('Drive',e)}}   // si Drive falla, se guarda como antes
  if(file.size<=650000){const r=await fs.collection('blobs').add({d:await readURL(file),n:file.name||'archivo',type:file.type||'',t:Date.now()});return{url:'#blob/'+r.id}}
  if(file.size>MAXF)throw new Error('el archivo pesa más de 20 MB. Redúcelo o pega un enlace de YouTube o Drive.');
  const ref=fs.collection('blobs').doc(),parts=Math.ceil(file.size/CH);
  for(let k=0;k<parts;k++)await fs.doc('blobs/'+ref.id+'_'+k).set({c:await b64(file.slice(k*CH,(k+1)*CH)),t:Date.now()});
  await ref.set({n:file.name||'archivo',type:file.type||'',size:file.size,parts,t:Date.now()});
  return{url:'#blob/'+ref.id}}};
 async function blobOf(id){const s=await fs.doc('blobs/'+id).get();if(!s.exists)throw 0;const d=s.data();
  if(d.drv){if(!drive)throw 0;return{blob:await drive.leer('blobs/'+id,d.type,avisa('Cargando',d.n)),n:d.n}}
  if(!d.parts)return{blob:await (await fetch(d.d)).blob(),n:d.n};
  const arr=[];for(let k=0;k<d.parts;k++){const x=await fs.doc('blobs/'+id+'_'+k).get();const bin=atob(x.data().c);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);arr.push(u)}
  return{blob:new Blob(arr,{type:d.type||'application/octet-stream'}),n:d.n}}
 const blobURL=async id=>URL.createObjectURL((await blobOf(id)).blob);

 document.addEventListener('click',async e=>{const a=e.target.closest&&e.target.closest('a[href^="#blob/"]');if(!a)return;e.preventDefault();
  /* descarga directa al equipo o celular, sin abrir otra página */
  try{const r=await blobOf(a.getAttribute('href').slice(6));const u=URL.createObjectURL(r.blob);const l=document.createElement('a');l.href=u;l.download=r.n||a.getAttribute('download')||'archivo';
   document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}catch(x){alert('No se pudo descargar el archivo. Inicia sesión para descargar.')}});

 /* Cuentas: inicio de sesión real con Firebase. */
 async function login(u,p){await auth.signInWithEmailAndPassword(toEmail(u),p);return auth.currentUser}
 async function loginGoogle(){const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await auth.signInWithPopup(p);return auth.currentUser}
 async function logout(){await auth.signOut()}
 async function signupVisitor(u,p){const r=await auth.createUserWithEmailAndPassword(toEmail(u),p);return r.user.uid}
 async function deleteSelf(){try{await auth.currentUser.delete()}catch(e){}}
 let sec=null;
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function createAccount(u,clave,old){        // crea o actualiza la cuenta de un conquistador o líder sin cerrar la sesión del director
  sec=sec||firebase.initializeApp(cfg,'altas');const a=sec.auth();const em=toEmail(u);
  for(let i=0;;i++){try{
   let r;try{r=await a.createUserWithEmailAndPassword(em,clave)}
   catch(e){if(e.code!=='auth/email-already-in-use')throw e;
    let ok=null;for(const k of [old,clave].filter(Boolean)){try{ok=await a.signInWithEmailAndPassword(em,k);break}catch(x){}}
    if(!ok)throw new Error('La cuenta '+u+' ya existe con otra contraseña. Bórrala en Firebase › Authentication y vuelve a generarla.');
    if(ok.user&&old&&old!==clave)await ok.user.updatePassword(clave);r=ok}
   const uid=r.user.uid;await a.signOut();return uid}
  catch(e){if(e.code==='auth/too-many-requests'&&i<4){await wait(4000*(i+1));continue}throw e}}}

 window.club={firebase:true,domain:DOM,ready,login,loginGoogle,logout,signupVisitor,deleteSelf,createAccount,blobURL,drive,
  use:async k=>{await ready;return k==='db'?db:k==='user'?(auth.currentUser?user:null):k==='assets'?(auth.currentUser?assets:null):null}};
})();
