{
const $=s=>document.querySelector(s);
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okUrl=u=>typeof u==='string'&&(u.startsWith('/_blob/')||u.startsWith('https://')||u.startsWith('data:image/')||u.startsWith('#blob/'));
const BK=window.club||window.claude;const FB=!!(window.club&&window.club.firebase);
const BILLS=[1000,500,200,100,50,20,10,5],BTN=[10,20,50,100,200,500,1000];
const BC={5:'#6f9e5c',10:'#2f7fa3',20:'#d9822b',50:'#b8324a',100:'#b8860b',200:'#6b4fa0',500:'#1f7a6b',1000:'#2b2d3a'};
const bcf=v=>(S.config&&S.config.billetes&&S.config.billetes[v])||{};const bcol=v=>/^#[0-9a-f]{3,8}$/i.test(bcf(v).c||'')?bcf(v).c:BC[v];
const VV=['inicio','club','ranking','plan','planesp','asistencia','actividades','tesoreria','archivos','clasebiblica','especialidades'];
const VX=['archivos','asdia','asform','cumples','astarea'];
const CLASES=['Amigo','Compañero','Explorador','Pionero','Excursionista','Guía','Agrupada'];
const SLUG={'Amigo':'amigo','Compañero':'companero','Explorador':'explorador','Pionero':'pionero','Excursionista':'excursionista','Guía':'guia','Agrupada':'agrupada'};
const UNIDADES0=['Gaviotas','Tigres','Lobos','Cisnes','Leopardos','Panteras','Pumas'];let UNIDADES=UNIDADES0.slice();
const CC={'Amigo':'#1f6fd1','Compañero':'#c8102e','Explorador':'#1f8a4c','Pionero':'#7d8590','Excursionista':'#7b3fa0','Guía':'#e2b100','Agrupada':'#0f5c6e'};
const ccT=c=>c==='Guía'?'#2a2100':'#fff';
const invMax=(m,per)=>Math.max(-1,...(S.investidura||[]).filter(i=>i.mid===m.id&&i.estado==='Investido'&&(!per||String(perOf(i))<String(per))).map(i=>CLASES.indexOf(i.clase)));
const nextCl=(m,c,per)=>{if(c==='Agrupada')return c;const nac=((S.privados||[]).find(x=>x.id===m.id)||{}).nac;if(nac&&(+per-(+String(nac).slice(0,4)))>=16)return 'Agrupada';const k=Math.max(CLASES.indexOf(c),invMax(m,per));return k>=0&&k<5?CLASES[k+1]:k>=5?CLASES[5]:c};
const pin=c=>`<i class="pin" style="--cc:${CC[c]||'var(--mut)'}" aria-hidden="true"></i>`;
const RU=['Capitán','Secretario','Tesorero','Capellán','Primeros auxilios'];
const RESP={'Capitán':'Dirige la unidad junto al consejero, da el ejemplo, cuida que todos lleguen a tiempo y forma a la unidad.','Secretario':'Toma la asistencia, lleva el libro de la unidad y anota los puntos ganados cada domingo.','Tesorero':'Recoge y anota las cuotas y ofrendas de la unidad y rinde cuentas al tesorero del club.','Capellán':'Dirige la oración y la meditación, anima a leer la Biblia y organiza el momento espiritual.','Primeros auxilios':'Lleva el botiquín de la unidad, conoce las alergias de sus compañeros y avisa al consejero ante cualquier lesión.'};
const slugU=u=>String(u||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'');
const AREAS=['Actividades misioneras y comunitarias','Actividades profesionales','Actividades agropecuarias','Ciencia y salud','Estudio de la naturaleza','Habilidades domésticas','Artes y habilidades manuales','Actividades recreativas','ADRA'];
const BASE='2026';
const COLS=['miembros','movimientos','tienda','pedidos','eventos','tarjetas','avance','archivos','entregas','preguntas','buzon','informes','lideres','info','unidades','especialidades','subasta','pujas','investidura','elecciones','votos','solicitudes','cuotas','pagos','cuentas','sesiones','comentarios','reqinfo','asistencia','clasebiblica','participa','respuestas','quiz','faq','espcat','planes','planesp','espcarp','espeval','libros','capitulos','libprog','retos','espexam','espfichas','uplan','uretoev','contactos','planclub','programa','cumples','asdia','asdir','aspermiso','asform','astarea','multas','lectura','libest','asconducta','progav','reqapr','reqopo','cprog','copo','bilreg','bilhist','fotoperf','bilped','albcfg','albm','concursos','concins'];
const ADMCOLS=['registro','credenciales','privados','comprobantes','apoderados','salud','cfic','cfex'];
const S={config:{}};[...COLS,...ADMCOLS].forEach(c=>S[c]=[]);
let db=null,assets=null,user=null,admin=false,owner=false,myId=null,myName='',yo='',P=BASE;
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
yo=ls('club-yo');const ssg=k=>{try{return sessionStorage.getItem(k)||''}catch(e){return ''}},sss=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};try{localStorage.removeItem('club-per');localStorage.removeItem('club-per-y')}catch(e){}
let perChosen=!!ssg('club-per');P=perChosen?ssg('club-per'):BASE;
const st={tiCat:'Todo',tiMode:'t',arCat:'Todo',qTema:'Todo',rqClase:'',rqM:'',unSel:'',esU:'Todas',esK:'Todas',bkSign:1,bkAmt:0,as:null,cb:null,asH:'Todas'};
let ses=null;try{ses=JSON.parse(ls('club-ses')||'null')}catch(e){ses=null}

const pad=n=>String(n).padStart(2,'0');
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const pd=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]):null};
const edadDe=nac=>{const b=pd(nac);if(!b)return '';const t=new Date();let e=t.getFullYear()-b.getFullYear();if(t.getMonth()<b.getMonth()||(t.getMonth()===b.getMonth()&&t.getDate()<b.getDate()))e--;return e>0&&e<100?e:''};
const fD=(s,o={day:'numeric',month:'short',year:'numeric'})=>{const d=pd(s);return d?d.toLocaleDateString('es-PE',o):''};
const fT=t=>t?new Date(t).toLocaleDateString('es-PE',{day:'numeric',month:'short'}):'';
const yearOf=t=>t?String(new Date(t).getFullYear()):'';
const n0=v=>Number(v)||0;
const perOf=x=>x.per||(x.fecha?String(x.fecha).slice(0,4):yearOf(x.t))||BASE;
const inP=x=>perOf(x)===P;
const periodos=()=>{const p=String(S.config.periodos||'2026, 2027').split(/[,\s]+/).filter(Boolean);return p.length?p:[BASE]};
/* el periodo vigente es el del año en curso; los anteriores quedan cerrados (solo se miran); antes de la apertura, los conquistadores solo usan lo habilitado */
const yEf=()=>{const d=new Date();return String(d.getFullYear()+(d.getMonth()===11?1:0))};
const perAct=()=>{const y=yEf(),ps=periodos();if(S.config.periodoActivo&&ps.includes(String(S.config.periodoActivo)))return String(S.config.periodoActivo);return ps.includes(y)?y:(S.config.periodo&&ps.includes(S.config.periodo)?S.config.periodo:ps[ps.length-1])};
const perPasado=()=>String(P)<perAct();
const habCl=()=>String((S.config||{}).habClases||'').split(',').map(x=>x.trim()).includes(String(P));
const soloLector=()=>perPasado()&&!(owner||admin||myLider())&&!(habCl()&&location.hash==='#requisitos');
const aperturaF=()=>String((S.config||{}).apertura||'');
const preApertura=()=>{const f=aperturaF();return !!f&&hoy()<f&&String(P)===perAct()&&f.slice(0,4)===String(P)};
/* preLibres: conquistadores que ya pueden usar asistencia, banca y tienda antes de la apertura (por ejemplo, para pruebas) */
const bloqPre=()=>{const m=sesM();return preApertura()&&!!m&&!((S.config&&S.config.preLibres)||[]).includes(m.id)};
/* per-period member fields */
const pv=(m,k)=>pvAt(m,k,P);
const pvAt=(m,k,per)=>{const o=m&&m.p&&m.p[per];if(o&&o[k]!==undefined&&o[k]!==null&&o[k]!=='')return o[k];if(k==='unidad')return m.unidad||'';
 if(k==='clase'&&per!==BASE&&+per>+BASE){const pr=pvAt(m,'clase',String(+per-1));if(pr==='Agrupada')return pr;const i=Math.max(CLASES.indexOf(pr),invMax(m,per));return i<0?pr:i>=5?CLASES[5]:CLASES[i+1]}if(per===BASE)return k==='saldo'?n0(m.saldo):(m[k]||'');return k==='saldo'?0:''};
let BON={},GEX={};
const base=m=>n0(pv(m,'saldo'));
const sal=m=>base(m)+(BON[m.id]||0);
/* dos cuentas distintas: sal = lo que le queda para usar; rec = todo lo que recolectó en el año, aunque ya lo haya gastado (con esto se hacen los rankings).
   Lo gastado se guarda en su ficha (p[per].gas) y lo que sale de extras() marcado con g va en GEX. p[per].ini = saldo que trajo del año anterior, que no cuenta como recolectado.
   Las faltas y los descuentos no son gastos: bajan las dos cuentas */
const gasB=m=>n0(pv(m,'gas'));
const gasto=m=>gasB(m)+(GEX[m.id]||0);
const rec=m=>sal(m)+gasto(m)-n0(pv(m,'ini'));
/* físico: billetes registrados a su nombre que todavía no cobró; digital: el resto de su saldo (lo que puede gastar en la página) */
const bilDe=m=>(S.bilreg||[]).filter(r=>r.mid===m.id&&!r.cob&&r.per===P);
const fis=m=>bilDe(m).reduce((s,r)=>s+n0(r.v),0);
const dig=m=>sal(m)-fis(m);
const pedBil=m=>(S.bilped||[]).filter(p=>p.mid===m.id&&p.per===P).sort((a,b)=>n0(b.t)-n0(a.t));
/* pioneros earned by attendance, Bible class, activities and daily questions */
function extras(per){const out=[];const add=(mid,monto,motivo,fecha,src,g)=>{monto=n0(monto);if(mid&&monto){const d=pd(fecha);out.push({mid,monto,motivo,fecha,src,t:d?d.getTime()+43200000:0,...(g?{g:1}:{})})}};
 asExtras(per,add);
 (S.copo||[]).filter(o=>perOf(o)===per).forEach(o=>add(o.mid,-Math.abs(n0(o.monto)),'Intento extra de examen'+(o.txt?': '+o.txt:''),o.fecha,'co',1));
 (S.reqopo||[]).filter(o=>perOf(o)===per).forEach(o=>add(o.mid,-Math.abs(n0(o.monto)),'Oportunidad para un requisito vencido'+(o.txt?': '+o.txt:''),o.fecha,'ro',1));
 S.clasebiblica.filter(c=>perOf(c)===per).forEach(c=>Object.entries(c.regs||{}).forEach(([mid,r])=>add(mid,cbPts(c,r)+n0(r&&r.x),'Clase bíblica'+(c.tema?': '+c.tema:''),c.fecha,'cb')));
 S.participa.filter(p=>perOf(p)===per).forEach(p=>Object.entries(p.part||{}).forEach(([mid,v])=>add(mid,v,'Actividad: '+(p.titulo||''),p.fecha,'ev')));
 S.respuestas.filter(r=>perOf(r)===per&&r.ok).forEach(r=>add(r.mid,r.pts,'Pregunta del día',r.fecha,'q'));
 (S.retos||[]).filter(r=>perOf(r)===per&&r.estado==='aprobado').forEach(r=>add(r.mid,r.pts==null?10:n0(r.pts),'Reto del día',r.fecha,'rt'));
 (S.espeval||[]).filter(e=>perOf(e)===per).forEach(e=>Object.entries(e.premios||{}).forEach(([mid,v])=>add(mid,v,'Especialidad: '+(e.nombre||''),e.fecha,'es')));
 {const F=espFin(per);for(const k in F)F[k].forEach(o=>{if((S.espeval||[]).some(e=>perOf(e)===per&&norm(e.nombre)===norm(o.x.nombre)&&(e.premios||{})[o.mid]))return;add(o.mid,o.pts,'Especialidad completa: '+(o.x.nombre||'')+' ('+o.pos+'.º puesto)',isoD(new Date(o.t)),'es')})}
 (S.concursos||[]).filter(c=>perOf(c)===per&&c.cerrado).forEach(c=>Object.entries(c.premios||{}).forEach(([mid,v])=>add(mid,v,'Concurso: '+(c.titulo||''),c.cerF||c.fin,'cc')));
 {const vis={};(S.fotoperf||[]).filter(f=>f.estado==='ok').sort((a,b)=>n0(a.okT)-n0(b.okT)).forEach(f=>{const k=f.mid+'|'+f.tipo;if(vis[k])return;vis[k]=1;if(f.okPer===per)add(f.mid,30,'Foto de perfil aprobada ('+(FPT[f.tipo]||f.tipo)+')',f.okF,'foto')})}
 [...(S.bilreg||[]),...(S.bilhist||[])].forEach(r=>{if(r.per===per&&!r.ret)add(r.mid,n0(r.v),'Billete '+(r.s||'N.º '+r.n)+' registrado',r.f,'bq');if(r.cob&&r.cob.per===per&&!r.cob.dep)add(r.mid,-n0(r.v),'Billete '+(r.s||'N.º '+r.n)+' cobrado'+(r.cob.porN?' por '+r.cob.porN:'')+(r.cob.mot?': '+r.cob.mot:''),r.cob.f,'bq',1)});
 (S.albm||[]).forEach(a=>{const g=(a.g||{})[per];if(g&&g.m)add(a.mid,-n0(g.m),'Álbum del club: '+[n0(g.s)?g.s+(g.s===1?' sobre':' sobres'):'',n0(g.u)?g.u+(g.u===1?' figurita elegida':' figuritas elegidas'):''].filter(Boolean).join(' y '),g.f,'alb',1)});
 return out}
const bonusOf=per=>{const b={};extras(per).forEach(x=>b[x.mid]=(b[x.mid]||0)+x.monto);return b};
const updM=(id,o)=>db.doc('miembros/'+id).update({p:{[P]:o}});

const desglose=n=>{let r=Math.max(0,Math.floor(n0(n)/5)*5);const out=[];for(const b of BILLS){const c=Math.floor(r/b);if(c){out.push([b,c]);r-=c*b}}return out};
const bill=v=>{const col=bcol(v),im=bcf(v).img,pic=typeof okUrl==='function'&&okUrl(im);if(!pic&&BTN.includes(v))return `<svg class="bill" viewBox="0 0 120 56" aria-label="Billete de ${v} pioneros"><defs><clipPath id="bcp${v}"><rect x="0" y="0" width="120" height="56" rx="4"/></clipPath></defs><image href="img/bill/${v}.jpg" x="0" y="0" width="120" height="56" preserveAspectRatio="xMidYMid slice" clip-path="url(#bcp${v})"/></svg>`;return `<svg class="bill" viewBox="0 0 120 56" aria-label="Billete de ${v}"><defs><clipPath id="bcp${v}"><rect x="1" y="1" width="118" height="54" rx="7"/></clipPath></defs><rect x="1" y="1" width="118" height="54" rx="7" fill="${col}"/>${pic?`<image href="${h(im)}" x="1" y="1" width="118" height="54" preserveAspectRatio="xMidYMid slice" clip-path="url(#bcp${v})"/><rect x="${v>=1000?58:v>=100?66:78}" y="26" width="${v>=1000?58:v>=100?50:38}" height="26" rx="5" fill="#000a"/>`:`<circle cx="32" cy="28" r="16" fill="#ffffff26"/><path d="M32 16 44 37H20Z" fill="#fffffff0"/><path d="M32 16 37 25 32 23 27 25Z" fill="${col}"/>`}<rect x="6" y="6" width="108" height="44" rx="4" fill="none" stroke="#ffffff88" stroke-dasharray="2 3"/><text x="110" y="34" text-anchor="end" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="24" fill="#fff">${v}</text><text x="110" y="45" text-anchor="end" font-family="Nunito Sans,sans-serif" font-size="8" font-weight="700" fill="#ffffffd8">pioneros</text></svg>`};
const chipsOf=n=>desglose(n).map(([b,c])=>`<span class="chip"><i style="background:${bcol(b)}"></i>${c}×${b}</span>`).join('')||'<span class="note">Sin billetes</span>';
const me=()=>S.miembros.find(m=>m.id===yo);
const mById=id=>S.miembros.find(m=>m.id===id);const mAny=id=>mById(id)||(S.miembrosInh||[]).find(m=>m.id===id);
const byName=(a,b)=>String(a.nombre||'').localeCompare(String(b.nombre||''),'es');
const unidades=()=>[...new Set([...UNIDADES,...S.miembros.map(m=>pv(m,'unidad')).filter(Boolean)])];
const short=n=>nombreCorto(n);
/* un nombre y un apellido: "Iván Emmanuel Del Pino Gallegos" → "Iván Del Pino" */
const PART=new Set(['de','del','la','las','los','y','da','do','dos','san','santa','van','von','mc']);
function nombreCorto(n){const s=String(n||'').replace(/\(.*?\)/g,' ').replace(/\s+/g,' ').trim();if(!s)return '';const w=s.split(' '),t=[];
 for(let i=0;i<w.length;i++){if(PART.has(w[i].toLowerCase())&&i<w.length-1){const g=[];let j=i;while(j<w.length-1&&PART.has(w[j].toLowerCase()))g.push(w[j++]);g.push(w[j]);t.push(g.join(' '));i=j}else t.push(w[i])}
 if(t.length<=2)return t.join(' ');if(t.length===3)return t[0]+' '+t[1];return t[0]+' '+t[t.length-2]}
const fullN=x=>(x&&(x.full||x.nombre))||'';
/* mensajes emergentes con el personaje del aviso o del logro */
const TAV=[[/^ficha enviada/i,'A18'],[/reto enviado|foto enviada/i,'A31'],[/comprobante enviado/i,'A33'],[/ya respondiste/i,'A30'],[/ya usaste tus/i,'A14'],[/primero lee el cap/i,'A11'],[/aprueba el examen/i,'A12'],[/primero elige (si har|el modo)/i,'A10'],[/no alcanzan/i,'A27'],[/solo puedes ofrecer|no puedes ofrecer m/i,'A29'],[/^pedido enviado/i,'A28'],[/no abri. la asistencia|primero abre la asistencia/i,'A20'],[/solo puedes registrar el mismo domingo|hora l.mite/i,'A23'],[/ya pas. la hora/i,'A21'],[/permiso/i,'A25'],[/^(entra|inicia sesi.n) con tu/i,'A36'],[/entra con tu cuenta para votar/i,'A36'],[/llegada (registrada|marcada)/i,'A24'],[/revisa tu conexi.n|sin conexi.n/i,'64'],[/intento comprado/i,'A14'],[/oportunidad comprada/i,'A05'],[/devuelto al instructor/i,'A04'],[/^mensaje enviado|^pregunta enviada|^comentario enviado/i,'56'],[/oferta registrada/i,'43'],[/ficha aprobada|especialidad registrada/i,'L04'],[/^pago registrado/i,'L05'],[/reto aprobado/i,'L07'],[/^aprobado\. los pioneros|aprobado a tiempo|requisitos? aprobados?/i,'L01'],[/asistencia guardada\. falta/i,'A22'],[/^solicitud enviada/i,'66'],[/^voto|votaste/i,'A32']];
const toast=t=>{const e=$('#toast'),t0=String(t).replace(/^[¡¿!\s]+/,''),av=(TAV.find(x=>x[0].test(t0))||[])[1],ok=av&&window.AVD&&AVD[av];e.textContent='';if(ok){const im=new Image();im.src='img/av/'+av+'.webp';im.alt='';e.appendChild(im)}const sp=document.createElement('span');sp.textContent=t;e.appendChild(sp);e.classList.toggle('av',!!ok);/* por encima de cualquier ventana abierta */try{if(e.showPopover){e.popover='manual';if(e.matches(':popover-open'))e.hidePopover();e.showPopover()}}catch(x){}e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3400+Math.min(2600,Math.max(0,t.length-60)*30))};
const fail=e=>toast(e&&e.code==='invalid_argument'?'No tienes permiso para guardar aquí. Pide acceso de Colaborador al director.':'No se pudo guardar: '+(e&&e.message||e));
async function act(fn){if(!db){toast('Entra con tu cuenta de claude.ai para guardar.');return false}if(esVis()){toast('Con este acceso solo puedes mirar.');return false}if(soloLector()){toast('El periodo '+P+' ya cerró: solo puedes mirarlo. Cambia al periodo '+perAct()+' para participar.');return false}try{await fn();return true}catch(e){fail(e);return false}}
const EXT={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif","application/pdf":"pdf"};
const dlName=(url,n)=>{n=String(n||"archivo").replace(/[\\\/:*?"<>|]+/g," ").trim()||"archivo";if(/\.[a-z0-9]{2,4}$/i.test(n))return n;const m=/^data:([^;,]+)/.exec(url||"");return m&&EXT[m[1]]?n+"."+EXT[m[1]]:n};
/* enlace que descarga el archivo directamente (sin abrir otra página) */
const dlA=(url,n,cls="btn sm",inner)=>`<a class="${cls}" href="${h(url)}" download="${h(dlName(url,n))}">${inner??(fileIc+h(n))}</a>`;
const empty=t=>`<div class="empty">${h(t)}</div>`;
const fileIc=`<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M10 4h17l9 9v27H10Z" fill="var(--tint)" stroke="var(--pine2)" stroke-width="2"/><path d="M27 4v9h9" fill="none" stroke="var(--pine2)" stroke-width="2"/><rect x="14" y="22" width="18" height="3" rx="1.5" fill="var(--red)"/><rect x="14" y="28" width="14" height="3" rx="1.5" fill="var(--pine2)"/></svg>`;
const size=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
const ini=n=>String(n||'?').replace(/\(.*?\)/g,'').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase();
const av=(m,cls='')=>okUrl(m&&m.img)?`<img class="av ${cls}" src="${h(m.img)}" alt="">`:`<span class="av ${cls}" aria-hidden="true">${h(ini(m&&m.nombre))}</span>`;
const soles=v=>'S/ '+(Number(v)||0).toFixed(2).replace(/\.00$/,'');
const opts=(arr,sel)=>arr.map(x=>`<option${x===sel?' selected':''}>${h(x)}</option>`).join('');

/* roles */
const myLider=()=>{if(ses&&ses.tipo==='l')return S.lideres.find(l=>l.id===ses.id)||null;return myId?S.lideres.find(l=>l.uid===myId)||null:null};
const perms=()=>{const l=myLider();return l&&Array.isArray(l.permisos)?l.permisos:[]};
const can=p=>admin||perms().includes(p);const can0=p=>can(p);
const isInst=()=>{const l=myLider();return !!l&&perms().includes('requisitos')};
const canQuit=clase=>canMark(clase)||can('director');
const canMark=clase=>{if(owner)return true;const l=myLider();if(!isInst())return false;return !l.clase||l.clase===clase};
const canCB=()=>admin||can('secretaria')||isInst();
const sesM=()=>ses&&ses.tipo==='m'?mById(ses.id):null;
const PERM={director:'Director (registra y edita, sin borrar)',tesoreria:'Tesorería',secretaria:'Secretaría (unidad, actividades, tienda, asistencia, clase bíblica, especialidades)',requisitos:'Instructor de clase (requisitos)',consejero:'Consejero (solo su unidad en Tu unidad)'};
const PERML={director:'Director',tesoreria:'Tesorería',secretaria:'Secretaría',requisitos:'Instructor',consejero:'Consejero'};
const PTS={'Fácil':10,'Media':20,'Difícil':30};
const asV=()=>{const c=S.config,g=(k,d)=>c[k]===undefined||c[k]===null||c[k]===''?d:n0(c[k]);return {te:g('asTe',15),ta:g('asTa',5),b:g('asB',5),po:g('asPo',5),cu:g('asCu',5),am:g('asAm',10),uc:g('asUc',5),tar:g('asTar',15),am3:g('asAm3',100),cp:g('asCp',5),cfh:g('asCfh',-5),cf:g('asCf',-10),fe:g('asFe',15),fr:g('asFr',5),fm:g('asFm',-10),cd:g('asCd',-20)}};
/* clase bíblica (sábado) y reto del día: los pone el director; cada clase guarda sus propios valores, así lo ya registrado no cambia */
const PCF={cbPa:10,cbBi:5,cbIn:10,cbMx:100,qPts:10,rPts:10,es1:150,es2:120,es3:100,es4:80,ruS:50,ruA:100,ruN:50};
const pcf=k=>{const v=S.config&&S.config[k];return v===undefined||v===null||v===''?PCF[k]:Math.max(0,n0(v))};
const cbPts=(c,r)=>r?(r.a?n0(c.pa):0)+(r.b?n0(c.pb):0)+(r.i?n0(c.pi):0):0;
const asCond=(f,mid)=>S.asconducta.find(x=>x.id===f+'_'+mid);const asCondOK=()=>admin||can('secretaria')||can('director');
const ulogo=u=>{const i=S.unidades.find(x=>x.nombre===u)||{};if(okUrl(i.img))return i.img;if(i.img==='none')return '';return UNIDADES0.includes(u)?'img/'+slugU(u)+'.png':''};
const domingo=()=>{const d=new Date();d.setDate(d.getDate()-d.getDay());return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const sabado=()=>{const d=new Date();d.setDate(d.getDate()-((d.getDay()+1)%7));return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
function sha256js(str){const K=[],H=[];let n=2,c=0;const fr=x=>(x-Math.floor(x))*4294967296|0;while(c<64){let p=1;for(let i=2;i*i<=n;i++)if(n%i===0){p=0;break}if(p){if(c<8)H[c]=fr(Math.pow(n,1/2));K[c++]=fr(Math.cbrt(n))}n++}
 const b=[...new TextEncoder().encode(str)],l=b.length*8;b.push(0x80);while(b.length%64!==56)b.push(0);for(let i=7;i>=0;i--)b.push(i>3?0:(l>>>(i*8))&255);
 const r=(x,k)=>(x>>>k)|(x<<(32-k)),W=new Array(64);
 for(let o=0;o<b.length;o+=64){for(let i=0;i<16;i++)W[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
  for(let i=16;i<64;i++){const s0=r(W[i-15],7)^r(W[i-15],18)^(W[i-15]>>>3),s1=r(W[i-2],17)^r(W[i-2],19)^(W[i-2]>>>10);W[i]=(W[i-16]+s0+W[i-7]+s1)|0}
  let [a,bb,cc,d,e,f,g,hh]=H;
  for(let i=0;i<64;i++){const t1=(hh+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+K[i]+W[i])|0,t2=((r(a,2)^r(a,13)^r(a,22))+((a&bb)^(a&cc)^(bb&cc)))|0;hh=g;g=f;f=e;e=(d+t1)|0;d=cc;cc=bb;bb=a;a=(t1+t2)|0}
  H[0]=(H[0]+a)|0;H[1]=(H[1]+bb)|0;H[2]=(H[2]+cc)|0;H[3]=(H[3]+d)|0;H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+hh)|0}
 return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
async function sha(s){try{if(crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}return sha256js(s)}

/* ---------- editor ---------- */
const SCH={
 miembros:{t:'Miembro',f:[['nombre','Nombre completo'],['unidad','Unidad (este periodo)','list'],['clase','Clase (este periodo)','sel',['',...CLASES]],['cargo','Cargo (opcional)'],['saldo','Saldo base en pioneros (sin contar asistencia, clase bíblica, actividades ni preguntas)','num'],['nota','Notas','area']]},
 quiz:{t:'Pregunta del día',f:[['q','Pregunta','area'],['a','Opción A'],['b','Opción B'],['c','Opción C'],['d','Opción D'],['ok','Respuesta correcta','sel',['A','B','C','D']],['dif','Dificultad (Fácil 10, Media 20, Difícil 30 pioneros)','sel',['Fácil','Media','Difícil']],['tema','Tema']]},
 faq:{t:'Duda frecuente',f:[['p','Pregunta'],['r','Respuesta','area'],['orden','Orden','num']]},
 tienda:{t:'Artículo',f:[['nombre','Nombre'],['precio','Precio en pioneros','num'],['stock','Stock (vacío = sin límite)','num'],['cat','Categoría','sel',['Uniforme','Insignias','Útiles','Snacks','Premios','Actividades','Álbum','Sobres','Otros']],['desc','Descripción','area']]},
 subasta:{t:'Subasta',per:1,f:[['titulo','Qué se subasta'],['base','Precio base en pioneros','num'],['cierre','Fecha de cierre','date'],['desc','Descripción','area']]},
 eventos:{t:'Actividad',f:[['titulo','Título'],['fecha','Fecha','date'],['hora','Hora'],['lugar','Lugar'],['tipo','Tipo de actividad','sel',['General','Importante']],['premio','Pioneros por participar (ej. 50 general, 100 o 150 importante)','num'],['desc','Descripción y qué llevar','area']]},
 investidura:{t:'Investidura',per:1,f:[['mid','Conquistador','mem'],['clase','Clase','sel',CLASES],['tipo','Tipo','sel',['Regular','Avanzada']],['estado','Estado','sel',['Candidato','Aprobado','Investido']]]},
 preguntas:{t:'Pregunta',f:[['tema','Tema'],['pregunta','Pregunta','area'],['respuesta','Respuesta','area'],['puntos','Pioneros de premio','num']]},
 informes:{t:'Informe',f:[['titulo','Título'],['fecha','Fecha','date'],['tipo','Tipo','sel',['Mensual','Actividad','Tesorería','Clases','Directiva','Otro']],['contenido','Contenido','area']]},
 buzon:{t:'Respuesta',f:[['respuesta','Respuesta del director','area']]},
 pagos:{t:'Pago',per:1,f:[['mid','Conquistador','mem'],['concepto','Concepto','cuota'],['monto','Monto en soles','num'],['fecha','Fecha','date'],['metodo','Medio','sel',['Yape','Efectivo','Transferencia','Padrino']],['estado','Estado','sel',['Pagado','Pendiente','Exonerado']],['nota','Nota']]},
 cuotas:{t:'Concepto de pago',per:1,f:[['concepto','Concepto (ej. Cuota de marzo)'],['monto','Monto en soles','num'],['vence','Fecha límite','date'],['desc','Detalle','area']]},
 registro:{t:'Ficha de inscripción',f:[['nombre','Nombre del conquistador'],['nac','Fecha de nacimiento','date'],['apoderado','Padre, madre o apoderado'],['telefono','Teléfono del apoderado'],['unidad','Unidad','list'],['clase','Clase','sel',['',...CLASES]],['salud','Alergias o condición de salud','area'],['seguro','Seguro','sel',['Pendiente','Inscrito']],['inscripcion','Inscripción','sel',['Pendiente','Pagada','Exonerada']],['plan','Tipo de inscripción','sel',['Regular','Plus']],['correo','Correo del apoderado'],['estado','Estado de la ficha','sel',['Nueva','Aprobada','Rechazada','Revisada','Archivada']],['nota','Notas de la directiva','area']]},
 lideres:{t:'Líder',f:[['nombre','Nombre completo'],['cargo','Cargo (ej. Director asociado, instructor)'],['rol','Permisos','sel',['consejero','instructor','directiva']],['unidad','Unidad que acompaña','list'],['clase','Clase que enseña','sel',['',...CLASES]],['bio','Breve resumen (se ve en la pestaña Clases)','area'],['orden','Orden','num']]},
 info:{t:'Sección',f:[['titulo','Título'],['contenido','Contenido','area'],['orden','Orden','num']]},
 unidades:{t:'Unidad',f:[['nombre','Nombre'],['lema','Lema'],['versiculo','Versículo'],['cancion','Canción'],['cancionUrl','Enlace de la canción en YouTube (opcional)'],['letra','Letra de la canción (opcional)','area'],['versiculoT','Texto del versículo (opcional)','area'],['edad','Edades (ej. 10 a 11 años)'],['genero','Género','sel',['','Femenino','Masculino','Mixto']],['capitan','Capitán(a)'],['clases','Clases'],['grito','Grito o canto','area'],['desc','Descripción','area']]},
 especialidades:{t:'Especialidad',per:1,f:[['mid','Conquistador','mem'],['nombre','Especialidad'],['area','Área','sel',AREAS],['fecha','Fecha','date']]},
 elecciones:{t:'Elección',per:1,f:[['titulo','Título'],['desc','Descripción','area'],['opciones','Opciones (una por línea)','area'],['abierta','Votación abierta','sel',['Sí','No']],['para','¿Quiénes la ven y votan?','sel',['Todos','Solo la directiva']]]},
 config:{t:'Datos del club',f:[['nombre','Nombre del club'],['sub','Iglesia y ciudad'],['about','Quiénes somos','area'],['direccion','Dirección'],['horario','Horario de reuniones'],['mapa','Enlace de Google Maps (https://…)'],['facebook','Enlace de Facebook (https://…)'],['telefonos','Teléfonos'],['tesorero','Tesorero(a) que recibe Yape'],['yape','Número de Yape'],['insReg','Inscripción regular (S/)','num'],['insPlus','Inscripción plus (S/)','num'],['pagosNota','Nota de pagos','area'],['aviso','Aviso en portada','area'],['periodos','Periodos (separados por coma)'],['periodo','Periodo por defecto'],['apertura','Fecha de apertura del club (los conquistadores esperan hasta ese día)','date'],['notaA','Nota mínima para aprobar: Amigo, Compañero y Explorador (13.5 si lo dejas vacío)','num'],['notaB','Nota mínima para aprobar: Pionero, Excursionista y Guía (15.5 si lo dejas vacío)','num'],['asTe','Asistencia: llegó temprano','num'],['asTa','Asistencia: llegó tarde','num'],['asB','Asistencia: trajo Biblia','num'],['asPo','Asistencia: polo o uniforme','num'],['asCu','Asistencia: cuadernillo y materiales','num'],['asAm','Asistencia: invitó a un amigo','num'],['asUc','Asistencia: unidad completa (a cada uno)','num']]}
};
function openEd(col,id,pre={}){
 const sc=SCH[col];if(!sc)return;
 let cur=col==='config'?S.config:(S[col].find(x=>x.id===id)||pre);
 if(col==='miembros'&&id)cur={...cur,unidad:pv(cur,'unidad'),clase:pv(cur,'clase'),saldo:base(cur)};
 if(cur.full)cur={...cur,nombre:cur.full};
 const f=$('#edf');
 f.innerHTML=`<h3>${id?'Editar':'Nuevo'}: ${h(sc.t)}</h3>`+(col==='buzon'?`<p class="q">${h(cur.texto)}</p>`:'')+sc.f.map(([k,l,t,o])=>{
  const v=cur[k]??(k==='fecha'?hoy():'');const fid='f_'+k;
  if(t==='area')return `<label for="${fid}">${h(l)}<textarea id="${fid}" name="${k}">${h(v)}</textarea></label>`;
  if(t==='sel')return `<label for="${fid}">${h(l)}<select id="${fid}" name="${k}">${opts(o,v)}</select></label>`;
  if(t==='mem')return `<label for="${fid}">${h(l)}<select id="${fid}" name="${k}">${memberOpts('<option value="">Elige</option>')}</select></label>`;
  if(t==='cuota')return `<label for="${fid}">${h(l)}<input id="${fid}" name="${k}" list="dl_${k}" value="${h(v)}"><datalist id="dl_${k}">${S.cuotas.filter(inP).map(c=>`<option>${h(c.concepto)}</option>`).join('')}<option>Inscripción</option><option>Seguro</option></datalist></label>`;
  if(t==='list')return `<label for="${fid}">${h(l)}<input id="${fid}" name="${k}" list="dl_${k}" value="${h(v)}"><datalist id="dl_${k}">${unidades().map(u=>`<option>${h(u)}</option>`).join('')}</datalist></label>`;
  return `<label for="${fid}">${h(l)}<input id="${fid}" name="${k}" type="${t==='num'?'number':t==='date'?'date':'text'}" value="${h(v)}"></label>`;
 }).join('')+`<div class="acts" style="justify-content:space-between;margin-top:6px"><span>${id&&col!=='config'&&owner?'<button type="button" class="dan" id="edDel">Eliminar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 sc.f.forEach(([k,,t])=>{if(t==='mem')f.elements[k].value=cur[k]||''});
 f.onsubmit=async ev=>{ev.preventDefault();const d={};
  for(const [k,,t] of sc.f){let v=f.elements[k].value.trim();if(t==='num')v=v===''?null:Number(v);d[k]=v}
  if(sc.f.some(x=>x[2]==='mem')&&!d.mid){toast('Elige un conquistador.');return}
  if(col==='pagos'&&!d.monto){const c=S.cuotas.find(x=>inP(x)&&x.concepto===d.concepto);if(c)d.monto=n0(c.monto)}
  if(d.mid){const m=mById(d.mid);d.nombreM=m?m.nombre:''}
  if(col==='miembros'&&d.unidad!==(id?cur.unidad:'')&&uLlena(d.unidad,P,id)){toast(uLlenaT(d.unidad));return}
  if(col==='lideres'&&d.unidad!==(id?cur.unidad||'':'')&&uLidLlena(d.unidad,id)){toast(uLidT(d.unidad));return}
  const ok=await act(async()=>{
   if(col==='config')await db.doc('club/config').set({...S.config,...d});
   else if(col==='miembros'){const per={unidad:d.unidad,clase:d.clase,saldo:n0(d.saldo)};
    if(id)await db.doc('miembros/'+id).update({nombre:d.nombre,cargo:d.cargo,nota:d.nota,p:{[P]:per}});
    else await db.collection('miembros').add({nombre:d.nombre,cargo:d.cargo,nota:d.nota,unidad:d.unidad,t:Date.now(),p:{[P]:per}})}
   else if(id)await db.doc(col+'/'+id).update(d);
   else{d.t=Date.now();if(sc.per)d.per=P;if(col==='subasta')d.estado='abierta';const ref=await db.collection(col).add(d);if(col==='lideres'&&owner&&ref&&ref.id){try{const c=await genCred('l',ref.id,{...d,id:ref.id});if(c)setTimeout(()=>showCred(d.nombre,c),400)}catch(e){console.warn(e)}}}
  });
  if(ok){$('#ed').close();toast('Guardado')}};
 $('#edX').onclick=()=>$('#ed').close();
 const del=$('#edDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Toca otra vez';return}if(await act(()=>db.doc(col+'/'+id).delete())){$('#ed').close();toast('Eliminado')}};
 $('#ed').showModal();
}
function memberOpts(first,list){const g={};(list||S.miembros).slice().sort(byName).forEach(m=>{const u=pv(m,'unidad')||'Sin unidad';(g[u]=g[u]||[]).push(m)});
 return first+Object.keys(g).sort().map(u=>`<optgroup label="${h(u)}">${g[u].map(m=>`<option value="${h(m.id)}">${h(m.nombre)}</option>`).join('')}</optgroup>`).join('')}
function fillSelect(el,html){const v=el.value;el.innerHTML=html;if([...el.options].some(o=>o.value===v))el.value=v}

/* ---------- banca ---------- */
/* gas = true: es una compra o un gasto (baja lo que le queda, no lo que recolectó) */
async function ajustar(mid,monto,motivo,gas){
 const m=mAny(mid);if(!m)return;
 await updM(mid,{saldo:base(m)+monto,...(gas?{gas:gasB(m)-monto}:{})});
 await db.collection('movimientos').add({mid,nombre:m.nombre||'',unidad:pv(m,'unidad'),monto,motivo:motivo||'',per:P,t:Date.now(),...(gas?{g:1}:{})});
}
$('#bkBills').innerHTML=BTN.map(v=>`<button type="button" data-v="${v}" aria-label="Sumar ${v}">${bill(v)}</button>`).join('');
const showAmt=()=>{const e=$('#bkAmt');e.textContent=(st.bkSign>0?'+':'−')+st.bkAmt;e.className='amt '+(st.bkSign>0?'pos':'neg')};
$('#bkBills').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;st.bkAmt+=+b.dataset.v;showAmt()};
$('#bkClr').onclick=()=>{st.bkAmt=0;showAmt()};
$('#bkAb').onclick=()=>{st.bkSign=1;$('#bkAb').classList.add('on');$('#bkCo').classList.remove('on');$('#bkTipoL').hidden=true;showAmt()};
$('#bkCo').onclick=()=>{st.bkSign=-1;$('#bkCo').classList.add('on');$('#bkAb').classList.remove('on');$('#bkTipoL').hidden=false;showAmt()};
$('#bkMot').addEventListener('change',e=>{const t=e.target.value;if(/descuento|falta|sanci|correc/i.test(t))$('#bkTipo').value='d';else if(/compra|gasto|tienda/i.test(t))$('#bkTipo').value='g'});
/* varios miembros a la vez (por ejemplo, los ganadores de un juego) */
const bkMulT=()=>{const mu=$('#bkMul');if(!mu)return;mu.hidden=$('#bkM').value!=='multi';if(mu.hidden||mu.dataset.on)return;mu.dataset.on=1;const g={};S.miembros.slice().sort(byName).forEach(m=>{const u=pv(m,'unidad')||'Sin unidad';(g[u]=g[u]||[]).push(m)});
 mu.innerHTML='<p class="note" style="margin:0 0 6px">Marca a los que ganan (por ejemplo, el equipo ganador del juego).</p>'+Object.keys(g).sort().map(u=>`<fieldset class="fl"><legend>${h(u)}</legend>${g[u].map(m=>`<label class="ck"><input type="checkbox" value="${h(m.id)}">${h(short(m.nombre))}</label>`).join('')}</fieldset>`).join('')};
$('#bkM').addEventListener('change',bkMulT);
$('#bkGo').onclick=async()=>{
 const to=$('#bkM').value,amt=st.bkSign*st.bkAmt,mot=$('#bkMot').value.trim()||(st.bkSign>0?'Abono':'Cobro');
 if(!to||!amt){toast('Elige a quién y toca los billetes.');return}
 const ids=to==='multi'?[...document.querySelectorAll('#bkMul input:checked')].map(x=>x.value):to.startsWith('g:')?S.miembros.filter(m=>pv(m,'unidad')&&UGEN(pv(m,'unidad'))===to.slice(2)).map(m=>m.id):to.startsWith('u:')?S.miembros.filter(m=>pv(m,'unidad')===to.slice(2)).map(m=>m.id):[to];
 if(!ids.length){toast('Marca al menos un miembro.');return}
 const btn=$('#bkGo');btn.disabled=true;
 const ok=await act(async()=>{for(const id of ids)await ajustar(id,amt,mot,amt<0&&$('#bkTipo').value==='g')});
 btn.disabled=false;if(ok){const mu=$('#bkMul');if(mu)mu.querySelectorAll('input:checked').forEach(x=>x.checked=false);toast(`Registrado ${amt>0?'+':''}${amt} a ${ids.length} ${ids.length>1?'miembros':'miembro'}`);st.bkAmt=0;showAmt();$('#bkMot').value=''}
};
$('#bkQ').oninput=()=>render();$('#bkU').onchange=()=>render();

/* ---------- invitado, inscripción y fondo ---------- */
let authReady=false,tmOpen=false;
const isGuest=()=>authReady&&!admin&&!ses&&!myLider()&&!(myId&&S.miembros.find(m=>m.uid===myId));
const INS_REG=['Cuadernillo de clase','Pin de clase','Cuadernillo de especialidades','Cuadernillo del libro del año','Cuadernillo de lectura bíblica','Cuadernillo de clase bíblica','Materiales','Seguro'];
function renderInsc(c){const r=n0(c.insReg)||25,p=n0(c.insPlus)||50;
 $('#tsPlanes').innerHTML=`<h3>Inscripción</h3><p class="note">Elige tu tipo de inscripción y paga con Yape al tesorero.</p><div class="planes">
 <div class="plan"><b>Inscripción regular</b><div class="precio">S/ ${r}</div><ul>${INS_REG.map(x=>`<li>${h(x)}</li>`).join('')}</ul></div>
 <div class="plan pplus"><b>Inscripción plus</b><span class="tag ok">Con polo</span><div class="precio">S/ ${p}</div><ul><li>Todo lo de la inscripción regular</li><li><b>Polo del club</b></li></ul></div></div>`}
const TEMAS=[['Verde del club','#1f4d3a','#2b6a50'],['Bosque','#14532d','#3f7d20'],['Azul noche','#0f2a4a','#1f5f99'],['Rojo conquistador','#8b0f1f','#c8102e'],['Dorado','#7a5a00','#c99a12'],['Morado','#3d1f5c','#7b3fa0'],['Cielo','#0e5a8a','#38a3d1'],['Atardecer','#8a2b0e','#e07b1f']];
const okCol=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
function applyTema(t){const hd=document.querySelector('header.top');if(!hd)return;t=t||{};let bg='';
 if(t.estilo==='solido'&&okCol(t.c1))bg=t.c1;
 else if(t.estilo==='degradado'&&okCol(t.c1)&&okCol(t.c2))bg=`linear-gradient(135deg,${t.c1},${t.c2})`;
 else if(t.estilo==='imagen'&&okUrl(t.img)&&!t.img.startsWith('#'))bg=`linear-gradient(#0008,#0006),url("${t.img.replace(/"/g,'')}") center/cover`;
 hd.style.background=bg;hd.classList.toggle('nohills',t.cerros===false||t.estilo==='imagen');
 const tb=$('#tabbar');if(tb){tb.style.background=okCol(t.tb)?t.tb:'';tb.classList.toggle('tbc',okCol(t.tb))}
 const rs=document.documentElement.style;if(okCol(t.pg)){rs.setProperty('--bg',t.pg);rs.setProperty('color-scheme','light')}else{rs.removeProperty('--bg');rs.removeProperty('color-scheme')}
 let css='';if(okCol(t.lh))css+='header.top,header.top h1,header.top p,header.top .who label{color:'+t.lh+'}';if(okCol(t.lp))css+='#tabs a:not(.on){color:'+t.lp+'}';
 if(okCol(t.lt))css+='main h2,main h3,main h4{color:'+t.lt+'}';if(okCol(t.lx))css+='main{color:'+t.lx+'}main .note,main .head p{color:'+t.lx+';opacity:.8}';
 let st=document.getElementById('tmCss');if(!st){st=document.createElement('style');st.id='tmCss';document.head.appendChild(st)}st.textContent=css}
const LETRAS=[['lh','Letra de la parte de arriba (nombre del club)','#ffffff'],['lp','Letra de las pestañas','#ffffff'],['lt','Títulos de cada página','#14211b'],['lx','Texto de las páginas','#14211b']];
function openTema(){if(!owner)return;const c=S.config||{};const t0={estilo:'',c1:'#1f4d3a',c2:'#2b6a50',cerros:true,...(c.tema||{})};const T={...t0};const f=$('#edf');
 f.innerHTML=`<h3>Fondo de la parte de arriba</h3><p class="note">Solo el director ve esta opción. Los cambios se ven al momento; pulsa Guardar para que todos los vean.</p>
 <label for="tmE">Tipo de fondo<select id="tmE"><option value="">Original del club</option><option value="solido">Un color</option><option value="degradado">Degradado de dos colores</option><option value="imagen">Foto o imagen</option></select></label>
 <div id="tmCol"><p class="note" style="margin:8px 0 0">Colores listos:</p><div class="swatches">${TEMAS.map(([n,a,b],i)=>`<button type="button" data-i="${i}" title="${h(n)}" aria-label="${h(n)}" style="background:linear-gradient(135deg,${a},${b})"></button>`).join('')}</div>
 <div class="cols"><label for="tmC1">Color 1<input id="tmC1" type="color"></label><label for="tmC2">Color 2<input id="tmC2" type="color"></label></div>
 <label class="ck"><input type="checkbox" id="tmH">Mostrar las montañas</label></div>
 <div id="tmImg"><label for="tmF">Elegir foto<input id="tmF" type="file" accept="image/*"></label><p class="note" id="tmFm"></p></div>
 <h4>Barra de pestañas (Tu club, Ranking, Tu unidad…)</h4><label class="ck"><input type="checkbox" id="tmTbOn">Ponerle un color propio</label><label for="tmTb">Color de la barra<input id="tmTb" type="color"></label>
 <h4>Color de la letra</h4><p class="note">Marca solo lo que quieras cambiar.</p>${LETRAS.map(([k,l])=>`<div class="cols lt"><label class="ck"><input type="checkbox" data-lon="${k}">${h(l)}</label><input type="color" data-lc="${k}" aria-label="${h(l)}"></div>`).join('')}
 <h4>Fondo de la página</h4><label class="ck"><input type="checkbox" id="tmPgOn">Cambiar el color de fondo (usa un color claro)</label><div class="swatches" id="tmPgS">${['#f6f1e4','#ffffff','#eef5ee','#eaf2fb','#fbefe9','#f3eefa'].map(c=>`<button type="button" data-pg="${c}" aria-label="Fondo ${c}" style="background:${c}"></button>`).join('')}</div><label for="tmPg">Color del fondo<input id="tmPg" type="color"></label>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 const sync=()=>{$('#tmE').value=T.estilo||'';$('#tmC1').value=okCol(T.c1)?T.c1:'#1f4d3a';$('#tmC2').value=okCol(T.c2)?T.c2:'#2b6a50';$('#tmH').checked=T.cerros!==false;
  $('#tmCol').hidden=!(T.estilo==='solido'||T.estilo==='degradado');$('#tmC2').closest('label').hidden=T.estilo!=='degradado';$('#tmImg').hidden=T.estilo!=='imagen';$('#tmFm').textContent=T.img&&okUrl(T.img)?'Ya hay una foto elegida.':'';
  $('#tmTbOn').checked=okCol(T.tb);$('#tmTb').value=okCol(T.tb)?T.tb:'#173d2e';$('#tmTb').closest('label').hidden=!okCol(T.tb);
  LETRAS.forEach(([k,,d])=>{const on=f.querySelector(`[data-lon="${k}"]`),c=f.querySelector(`[data-lc="${k}"]`);on.checked=okCol(T[k]);c.value=okCol(T[k])?T[k]:d;c.hidden=!okCol(T[k])});
  $('#tmPgOn').checked=okCol(T.pg);$('#tmPg').value=okCol(T.pg)?T.pg:'#f6f1e4';$('#tmPg').closest('label').hidden=$('#tmPgS').hidden=!okCol(T.pg);applyTema(T)};
 $('#tmTbOn').onchange=e=>{T.tb=e.target.checked?$('#tmTb').value:'';sync()};$('#tmTb').oninput=e=>{T.tb=e.target.value;applyTema(T)};
 $('#tmPgOn').onchange=e=>{T.pg=e.target.checked?$('#tmPg').value:'';sync()};$('#tmPg').oninput=e=>{T.pg=e.target.value;applyTema(T)};
 f.querySelectorAll('[data-lon]').forEach(x=>x.onchange=()=>{const k=x.dataset.lon;T[k]=x.checked?f.querySelector(`[data-lc="${k}"]`).value:'';sync()});
 f.querySelectorAll('[data-lc]').forEach(x=>x.oninput=()=>{T[x.dataset.lc]=x.value;applyTema(T)});
 $('#tmPgS').onclick=e=>{const b=e.target.closest('[data-pg]');if(b){T.pg=b.dataset.pg;sync()}};
 $('#tmE').onchange=e=>{T.estilo=e.target.value;sync()};$('#tmC1').oninput=e=>{T.c1=e.target.value;applyTema(T)};$('#tmC2').oninput=e=>{T.c2=e.target.value;applyTema(T)};$('#tmH').onchange=e=>{T.cerros=e.target.checked;applyTema(T)};
 f.querySelectorAll('.swatches button').forEach(b=>b.onclick=()=>{const[,a,c2]=TEMAS[+b.dataset.i];T.c1=a;T.c2=c2;if(T.estilo!=='solido')T.estilo='degradado';sync()});
 $('#tmF').onchange=async e=>{const fl=e.target.files[0];if(!fl)return;$('#tmFm').textContent='Subiendo foto…';const u=await up(await shrink(fl,1600));if(u){T.img=u;sync()}else $('#tmFm').textContent=''};
 let saved=false;tmOpen=true;$('#ed').addEventListener('close',()=>{tmOpen=false;if(!saved)applyTema((S.config||{}).tema)},{once:true});
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const out={estilo:T.estilo||'',c1:okCol(T.c1)?T.c1:'',c2:okCol(T.c2)?T.c2:'',cerros:T.cerros!==false,img:T.estilo==='imagen'&&T.img?T.img:'',tb:okCol(T.tb)?T.tb:'',pg:okCol(T.pg)?T.pg:''};LETRAS.forEach(([k])=>out[k]=okCol(T[k])?T[k]:'');
  if(T.estilo==='imagen'&&!out.img){toast('Elige una foto primero.');return}
  if(await act(()=>db.doc('club/config').update({tema:out}))){saved=true;$('#ed').close();toast('Fondo guardado.')}};
 sync();$('#ed').showModal()}

/* ---------- render ---------- */
let onCol=null;const admSub={};
function subAdm(){if(!db||!onCol)return;if((admin||can('tesoreria'))&&!owner&&!admSub.credA){admSub.credA=1;onCol('credenciales',db.collection('credenciales').where('tipo','==','a'))}
 const want={registro:admin||can('tesoreria'),apoderados:admin||can('tesoreria'),credenciales:owner,privados:admin||can('tesoreria')||can('secretaria'),comprobantes:admin||can('tesoreria'),asqr:admin||can('secretaria'),salud:canSalud()};for(const c in want)if(want[c]&&!admSub[c]){admSub[c]=1;onCol(c,db.collection(c))}
 const lc=lfClase();if(lc&&admSub.cfic!==lc){admSub.cfic=lc;for(const x of ['cfic','cfex'])onCol(x,lc==='*'?db.collection(x):db.collection(x).where('clase','==',lc))}
 const cu=admin||can('tesoreria')||can('secretaria')?'*':consU();if(cu&&admSub.contactosm!==cu){admSub.contactosm=cu;onCol('contactosm',cu==='*'?db.collection('contactosm'):db.collection('contactosm').where('u','==',cu))}}
function renderHead(){
 admin=owner||perms().includes('director');document.body.classList.toggle('admin',admin);document.body.classList.toggle('owner',owner);subAdm();
 if(Array.isArray(S.config.unidadesList)&&S.config.unidadesList.length)UNIDADES=S.config.unidadesList.slice();
 const c=S.config;$('#clubName').textContent=c.nombre||'Club Emanuel';$('#clubSub').textContent=c.sub||'Club de Conquistadores';
 fillSelect($('#per'),periodos().map(p=>`<option>${h(p)}</option>`).join(''));$('#per').value=P;
 const linked=(myId&&S.miembros.find(m=>m.uid===myId))||sesM();if(linked&&yo!==linked.id){yo=linked.id}if(esApo()){const ks=apoKids();if(!ks.some(k=>k.id===yo))yo=ks.length?ks[0].id:''}document.body.classList.toggle('apo',esApo());
 document.querySelectorAll('#tabs a').forEach(a=>{const v=a.getAttribute('href').slice(1);if(GV.includes(v))a.classList.add('gst')});
 const guest=isGuest();document.body.classList.toggle('guest',guest);if(guest&&yo){yo=''}
 if(guest){fillSelect($('#yo'),'<option value="">Elegir…</option>');$('#yo').value='';$('#yo').disabled=true;if(!GV.includes(location.hash.slice(1)||'inicio'))route()}
 else{fillSelect($('#yo'),memberOpts('<option value="">Elegir…</option>'));$('#yo').value=yo;$('#yo').disabled=!!linked}
 if(!tmOpen)applyTema(c.tema);
 const a=$('#aviso');a.hidden=!c.aviso;a.textContent=c.aviso||'';
 const l=myLider(),r=$('#roleTag');const role=owner?'Director':l?(l.cargo||l.rol||'Líder'):linked?'Conquistador':esApo()?'Apoderado':'';r.hidden=!role;r.textContent=role;
 $('#loginBtn').textContent=ses?'Salir ('+short(ses.n||'')+')':'Iniciar sesión';
 document.body.classList.toggle('inst',isInst());
 document.body.classList.toggle('p-tes',can('tesoreria'));
 document.body.classList.toggle('p-sec',can('secretaria'));
 document.body.classList.toggle('p-cb',canCB());renderPort();
}
function renderInicio(){
 const m=me();const w=$('#wallet');
 const total=S.miembros.reduce((s,x)=>s+sal(x),0);
 const sv=m?sal(m):total;
 const list=[];desglose(sv).forEach(([b,c])=>{for(let i=0;i<c;i++)list.push(b)});
 const show=list.slice(0,8),k=show.length;
 const fan=show.map((b,i)=>`<div class="bill" style="transform:translateX(-50%) rotate(${(i-(k-1)/2)*(k>1?Math.min(9,48/k):0)}deg)">${bill(b)}</div>`).join('')+(list.length>8?`<span class="chip" style="position:absolute;right:0;top:0">+${list.length-8} billetes</span>`:'');
 const movs=m?[...S.movimientos.filter(x=>x.mid===m.id&&inP(x)),...extras(P).filter(x=>x.mid===m.id)].sort((a,b)=>n0(b.t)-n0(a.t)).slice(0,5):[];
 w.innerHTML=`<div><div class="nm">${m?h(m.nombre):'Banca del club'}</div><div class="meta">${m?h([pv(m,'unidad')&&'Unidad '+pv(m,'unidad'),pv(m,'clase'),m.cargo,'periodo '+P].filter(Boolean).join(', ')):(isGuest()?'Inicia sesión para ver tu billetera.':'Elige tu nombre arriba para ver tu billetera.')+' Periodo '+h(P)}</div></div>
 <div class="fan">${fan||'<p class="meta" style="padding-top:70px;text-align:center">Aún no hay pioneros aquí</p>'}</div>
 <div><div class="bal"><b>${sv}</b><span>pioneros ${m?'para usar':'en circulación'}</span></div>${m?`<p class="balr">&#127942; Recolectaste <b>${rec(m)}</b> en ${h(P)}${gasto(m)>0?` y gastaste <b>${gasto(m)}</b>`:''}</p>`:''}<div class="chips" style="margin-top:8px">${chipsOf(sv)}</div>
 ${m?`<ul class="wmov">${movs.map(x=>`<li><span>${h(fT(x.t))} ${h(x.motivo)}</span><b class="num">${x.monto>0?'+':''}${h(x.monto)}</b></li>`).join('')||'<li><span>Sin movimientos en este periodo</span></li>'}</ul>`:''}</div>`;
 const prox=S.eventos.filter(e=>(e.fecha||'')>=hoy()).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||'')).slice(0,5);
 $('#proxList').innerHTML=prox.map(e=>{const d=pd(e.fecha);return `<li><div class="dd"><b>${d?d.getDate():''}</b><small>${h(d?d.toLocaleDateString('es-PE',{month:'short'}):'')}</small></div><div><strong>${h(e.titulo)}</strong><p>${h([e.hora,e.lugar].filter(Boolean).join(', '))}</p>${e.premio?`<span class="tag p">+${h(e.premio)} pioneros</span>`:''}</div></li>`}).join('')||'<li class="nopro">'+empty('No hay actividades programadas por ahora. Cuando la directiva agregue una, aparecerá aquí.')+'</li>';
 const ur=unitTotals(),mx=Math.max(1,...ur.map(x=>x[1]));
 $('#unitRows').innerHTML=ur.map(([k,v],i)=>{const ms=S.miembros.filter(x=>(pv(x,'unidad')||'Sin unidad')===k).sort((a,b)=>rec(b)-rec(a));
  return `<details class="ur"${i===0?' open':''}><summary class="row"><span class="who2"><b class="pos">${i+1}°</b>${ulogo(k)?`<img class="ulg s" src="${h(ulogo(k))}" alt="">`:''}${h(k)} <small class="note">${ms.length}</small></span><div class="track"><i style="width:${v/mx*100}%"></i></div><span class="num">${v}</span></summary><ol class="urm">${ms.map(x=>`<li>${av(x,'s')}<span title="${h(x.nombre)}">${h(short(x.nombre))}</span><span class="note">${h(pv(x,'clase'))}</span><b class="num">${rec(x)}</b></li>`).join('')}</ol></details>`}).join('')||empty('Agrega miembros para ver el ranking.');
 const top=S.miembros.slice().sort((a,b)=>rec(b)-rec(a)).slice(0,10),mt=Math.max(1,...top.map(rec));
 $('#topRows').innerHTML=top.map((x,i)=>`<div class="row"><span title="${h(x.nombre)}" class="who2"><b class="pos">${i+1}°</b>${av(x,'s')}${h(short(x.nombre))}</span><div class="track"><i style="width:${rec(x)/mt*100}%"></i></div><span class="num">${rec(x)}</span></div>`).join('')||empty('Sin miembros.');
}
const unitTotals=()=>{const u={};S.miembros.forEach(x=>{const k=pv(x,'unidad')||'Sin unidad';u[k]=(u[k]||0)+rec(x)});return Object.entries(u).sort((a,b)=>b[1]-a[1])};
const FBCLUB='https://www.facebook.com/profile.php?id=100064883672956';
const FBPOST='https://www.facebook.com/permalink.php?story_fbid=1353974316775345&id=100064883672956';
const REDES=[['facebook','Facebook','#1877f2'],['instagram','Instagram','#c13584'],['tiktok','TikTok','#111'],['youtube','YouTube','#c4302b']];
const redU=k=>{const u=String((S.config||{})[k]||'').trim();return /^https:\/\//i.test(u)?u:k==='facebook'?FBCLUB:''};
function renderRedes(){const el=$('#clRedes');if(!el)return;const on=$('#v-club').classList.contains('on'),fb=redU('facebook'),ed=owner||admin||can('director'),ps=String((S.config||{}).fbPost||'').trim()||FBPOST,post=/^https:\/\/(www\.|m\.|web\.)?facebook\.com\//i.test(ps)?ps:'';
 $('#clRedB').innerHTML=REDES.filter(([k])=>redU(k)).map(([k,l,c])=>`<a class="btn redb" style="background:${c}" href="${h(redU(k))}" target="_blank" rel="noopener">${l}</a>`).join('')+(ed?'<button type="button" class="sm" data-act="redcfg">Editar redes</button>':'');
 if(!on)return;const w=Math.max(280,Math.min(500,Math.floor(el.clientWidth)||320)),src=post?'https://www.facebook.com/plugins/post.php?href='+encodeURIComponent(post)+'&show_text=true&width='+w:'https://www.facebook.com/plugins/page.php?href='+encodeURIComponent(fb)+'&tabs=timeline&width='+w+'&height=620&small_header=true&adapt_container_width=true&hide_cover=true&locale=es_LA';
 if(el.dataset.src!==src){el.dataset.src=src;el.innerHTML=`<iframe src="${h(src)}" width="${w}" height="620" title="Publicaciones del club en Facebook" loading="lazy" scrolling="${post?'auto':'no'}" allow="encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin"></iframe>`}}
function openRedCfg(){if(!(owner||admin||can('director')))return;const c=S.config||{},f=$('#edf');
 f.innerHTML=`<h3>Redes del club</h3>${REDES.map(([k,l])=>`<label for="rd_${k}">${l} (enlace)<input id="rd_${k}" type="url" placeholder="https://…" value="${h(k==='facebook'?redU(k):c[k]||'')}"></label>`).join('')}<label for="rd_fbPost">Última publicación de Facebook (enlace)<input id="rd_fbPost" type="url" placeholder="https://www.facebook.com/…" value="${h(c.fbPost||FBPOST)}"></label><p class="note">Cuando publiquen algo nuevo: en Facebook toca la fecha de la publicación, copia el enlace y pégalo aquí. La publicación tiene que ser pública.</p><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const d={};[...REDES.map(r=>r[0]),'fbPost'].forEach(k=>{d[k]=$('#rd_'+k).value.trim()});if(await act(()=>db.doc('club/config').set(d,{merge:true}))){$('#ed').close();toast('Redes guardadas.')}};
 dlgClean(f);$('#ed').showModal()}
window.addEventListener('hashchange',()=>{if(location.hash==='#club')setTimeout(renderRedes,60)});
function renderClub(){renderRedes();
 const c=S.config;$('#clName').textContent=c.nombre||'Club Emanuel';$('#clAbout').textContent=c.about||'Club de Conquistadores de la Iglesia Adventista del Séptimo Día. Formamos líderes jóvenes con Biblia, naturaleza, servicio y amistad.';
 const tel=String(c.telefonos||'').split(/[,/]+/).map(s=>s.trim()).filter(Boolean);
 $('#clDonde').innerHTML=`<dt>Dirección</dt><dd>${h(c.direccion||'Por definir')}</dd><dt>Reuniones</dt><dd>${h(c.horario||'Por definir')}</dd>${tel.length?`<dt>Teléfonos</dt><dd>${tel.map(t=>`<a href="tel:${h(t.replace(/\s/g,''))}">${h(t)}</a>`).join(', ')}</dd>`:''}${okUrl(c.mapa)?`<dt>Mapa</dt><dd><a class="btn sm pri" href="${h(c.mapa)}" target="_blank" rel="noopener">Abrir en Google Maps</a></dd>`:''}`;
 {const mq=String(c.mapaQ||'-18.0346092,-70.2460178').trim(),mb=$('#clMapa');if(mb&&mb.dataset.q!==mq){mb.dataset.q=mq;mb.innerHTML=`<iframe class="gmap" src="https://maps.google.com/maps?q=${encodeURIComponent(mq)}&z=17&hl=es&output=embed" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" title="Mapa: cómo llegar al club"></iframe><p class="note">Mueve el mapa o acércalo con los dedos para ver cómo llegar.</p>`}}
 const g={};S.lideres.slice().sort((a,b)=>n0(a.orden)-n0(b.orden)||byName(a,b)).forEach(l=>{const k=l.rol==='directiva'?'Directiva':l.rol==='instructor'?'Instructores':'Consejeros';(g[k]=g[k]||[]).push(l)});
 $('#clLid').innerHTML=['Directiva','Instructores','Consejeros'].filter(k=>g[k]).map(k=>`<h4>${k}</h4><ul class="ppl">${g[k].map(l=>`<li><span><b>${h(l.nombre)}</b> <span class="note">${h([l.cargo,l.clase,l.unidad&&'Unidad '+l.unidad].filter(Boolean).join(', '))}</span></span><span class="acts">${l.uid?'<span class="tag ok">con cuenta</span>':''}<button class="adm sm" data-act="edit" data-col="lideres" data-id="${h(l.id)}">Editar</button>${canInh()?`<button class="sm" data-act="linh" data-id="${h(l.id)}">Inactivar</button>`:''}</span></li>`).join('')}</ul>`).join('')||empty('Aún no hay líderes registrados.');
 const li=(S.lideresInh||[]).slice().sort(byName);if(li.length&&canInh())$('#clLid').insertAdjacentHTML('beforeend',`<h4>Inactivos</h4><ul class="ppl">${li.map(l=>`<li><span><b>${h(l.nombre)}</b> <span class="note">${h(l.cargo||'')}</span></span><button class="sm pri" data-act="lhab" data-id="${h(l.id)}">Activar</button></li>`).join('')}</ul>`);
 const sinC=S.miembros.filter(x=>pv(x,'unidad')&&!pv(x,'clase')).sort(byName);
 $('#clClases').innerHTML=CLASES.map(c=>{const ms=S.miembros.filter(x=>pv(x,'clase')===c).sort(byName);
  return `<div class="panel cl" style="--cc:${CC[c]}"><div class="price"><h3>${h(c)}</h3><span class="tag">${ms.length}</span></div>${ms.length?`<ul class="clm">${ms.map(x=>`<li>${av(x,'s')}<span>${h(x.nombre)}</span><span class="note">${h(pv(x,'unidad'))}</span></li>`).join('')}</ul>`:'<p class="note">Sin conquistadores en '+h(P)+'.</p>'}</div>`}).join('')+(sinC.length?`<div class="panel cl" style="--cc:var(--mut)"><div class="price"><h3>Sin clase asignada</h3><span class="tag">${sinC.length}</span></div><ul class="clm">${sinC.map(x=>`<li>${av(x,'s')}<span>${h(x.nombre)}</span><span class="note">${h(pv(x,'unidad'))}</span>${admin?`<button class="sm" data-act="edit" data-col="miembros" data-id="${h(x.id)}">Asignar</button>`:''}</li>`).join('')}</ul></div>`:'');
 $('#clInfo').innerHTML=S.info.slice().sort((a,b)=>n0(a.orden)-n0(b.orden)).map(i=>`<div class="item"><h3>${h(i.titulo)}</h3><p>${h(i.contenido)}</p><div class="adm"><button class="sm" data-act="edit" data-col="info" data-id="${h(i.id)}">Editar</button></div></div>`).join('')||empty('Agrega secciones: historia, misión, uniforme, requisitos de inscripción…');
}
function encHtml(){if(!pcSigned())return '';const f=proxDom(),nc=sinClub(f);if(nc.length)return `<div class="panel mt"><h2>&#128197; ${h(fD(f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}</h2><p><b>No hay actividades del club:</b> ${nc.map(a=>h(a.t)).join(' · ')}</p></div>`;
 const p=progGet(f),rs=p.filas.filter(r=>r.nom&&!/^todos$|^instructores$/i.test(r.nom));
 return `<div class="panel mt"><div class="head"><div><span class="grk">Programa del domingo</span><h2>&#128227; ¿Quién está a cargo el ${h(fD(f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}?</h2></div><a class="btn sm" href="#plan" data-act="plv" data-v="prog">Ver programa</a></div><ul class="ppl">${rs.map(r=>`<li><span>${r.a?'<span class="note">'+h(r.a)+'</span> ':''}<b>${h(r.desc)}</b></span><span>${h(r.nom)}${progYt(r)?` <a class="ytl" href="${h(ytU(progYt(r)))}" target="_blank" rel="noopener">&#9654;</a>`:''}</span></li>`).join('')}</ul></div>`}
function unTocaHtml(u){if(!pcSigned()||!u)return '';const f=proxDom(),nc=sinClub(f);if(nc.length)return `<div class="toca nc"><span class="grk">Este domingo ${h(fD(f,{day:'numeric',month:'long'}))}</span><h2>&#128683; No hay actividades del club</h2><p>${nc.map(a=>h(a.t)).join(' · ')}</p></div>`;
 const p=progGet(f),xs=p.filas.filter(r=>norm(r.nom||'')===norm(u));return xs.length?`<div class="toca"><span class="grk">Este domingo ${h(fD(f,{day:'numeric',month:'long'}))}</span><h2>&#128227; ¡A la unidad ${h(u)} le toca!</h2><ul>${xs.map(r=>`<li><b>${h(r.desc)}</b>${r.a?' · '+h(r.a+' a '+r.b):''}</li>`).join('')}</ul></div>`:''}
/* formación del club: el orden de la columna es capitán, secretario, tesorero, capellán y primeros auxilios; los textos los edita la directiva */
const FOR0={intro:'Cómo se forma cada domingo (09:00 y al cierre, 11:35). Cada unidad forma en columna frente al oficial del día.',
 ubic:['Capitán: primero de la columna, con el banderín de la unidad en la mano derecha. Presenta la unidad al oficial del día.','Secretario: detrás del capitán. Lleva la asistencia de la unidad y reemplaza al capitán si falta.','Tesorero: detrás del secretario. Cuida los aportes y las cuentas de la unidad.','Capellán: detrás del tesorero. Dirige la oración y cuida el espíritu de la unidad.','Primeros auxilios: detrás del capellán. Lleva el botiquín y avisa al consejero ante cualquier lesión.','Integrantes: detrás, del más bajo al más alto, a un brazo de distancia del de adelante.','Consejero: al costado derecho de su unidad, a la altura del capitán. Revisa uniforme, Biblia y cuadernillo.','Unidades: una al lado de la otra, alineadas por los capitanes, con un paso de separación entre columnas.'],
 trab:['08:45 a 09:00: llegar, ordenarse en la unidad y revisar materiales (Biblia, polo o uniforme, cuadernillo).','«¡Club, atención!»: todos en firmes, en silencio y mirando al frente.','Presentación: cada capitán da un paso al frente, saluda y dice: «Unidad ___, presente con ___ conquistadores». Vuelve a su lugar.','Izamiento e ideales: la unidad del día iza la bandera; todos dicen el voto, la ley, el himno y la oración.','Voces de mando: «Atención», «Descanso», «A discreción», «Vista a la derecha… ¡Ya!», «Al frente… ¡Ya!», «Saludo», «Rompan filas».','Al cierre (11:35): formación, arriamiento, anuncios y despedida. Nadie rompe filas hasta la voz «Rompan filas».'],
 nota:'La formación excelente suma pioneros a la unidad (en Asistencia, «Formación»).'};
const forDe=()=>{const f=(S.config||{}).formacion||{},l=x=>Array.isArray(x)&&x.length?x:null;return {intro:f.intro||FOR0.intro,ubic:l(f.ubic)||FOR0.ubic,trab:l(f.trab)||FOR0.trab,nota:f.nota!==undefined?f.nota:FOR0.nota}};
const forLi=s=>{const i=s.indexOf(':');return i>0&&i<40?`<li><b>${h(s.slice(0,i))}:</b>${h(s.slice(i+1))}</li>`:`<li>${h(s)}</li>`};
function formHtml(){const us=unidAct(),F=forDe(),ed=admin||can('director');const cU=u=>S.lideres.filter(l=>l.unidad===u&&/consejer/i.test((l.cargo||'')+' '+(l.rol||''))).map(l=>short(l.nombre));
 const col=u=>{const ms=asMs(u,P).slice().sort(byName),rest=ms.filter(m=>!RU.includes(cargoU(m)));
  const pos=RU.map((c,i)=>{const k=i===0?'cap':i===1?'sec':'car',l=ms.filter(m=>cargoU(m)===c);return l.map(m=>`<div class="fp ${k}">${i===0?'&#9873; ':''}${h(short(m.nombre))}<i>${h(c)}</i></div>`).join('')||`<div class="fp ${k} vac">${h(c)}</div>`}).join('');
  return `<div class="fcol"><div class="fban">${ulogo(u)?`<img src="${h(ulogo(u))}" alt="">`:'&#9873;'}<b>${h(u)}</b></div>${pos}${rest.map(m=>`<div class="fp">${h(short(m.nombre))}</div>`).join('')}<div class="fcons">${cU(u).map(n=>'&#128100; '+h(n)).join('<br>')||'Consejero'}</div></div>`};
 return `<div class="panel mt formp"><div class="head"><div><span class="grk">Orden cerrado</span><h2>&#129517; Formación del club</h2><p>${h(F.intro)}</p></div>${ed?'<button class="sm" data-act="formedit">Editar formación</button>':''}</div>
 <div class="fgrid"><div class="ffront">&#127988; Bandera y banderín del club · Oficial del día · Directiva (de frente al club)</div><div class="fcols">${us.map(col).join('')||'<p class="note">Aún no hay unidades con integrantes.</p>'}</div></div>
 <div class="grid2 mt"><div><h3>Ubicación en la columna</h3><ol class="tkl">${F.ubic.map(forLi).join('')}</ol></div>
 <div><h3>Cómo se trabaja</h3><ol class="tkl">${F.trab.map(forLi).join('')}</ol>
 ${F.nota?`<p class="note">${h(F.nota)}</p>`:''}</div></div></div>`}
function openForm(){if(!(admin||can('director')))return;const F=forDe(),f=$('#edf');
 f.innerHTML=`<h3>Editar formación del club</h3><p class="note">Una línea por punto. Si pones «Título: texto», el título sale en negrita. El orden de los cargos en cada columna es siempre capitán, secretario, tesorero, capellán y primeros auxilios.</p>
 <label for="foI">Texto de arriba<textarea id="foI">${h(F.intro)}</textarea></label><label for="foU">Ubicación en la columna<textarea id="foU" style="min-height:190px">${h(F.ubic.join('\n'))}</textarea></label>
 <label for="foT">Cómo se trabaja<textarea id="foT" style="min-height:190px">${h(F.trab.join('\n'))}</textarea></label><label for="foN">Nota final<textarea id="foN">${h(F.nota)}</textarea></label>
 <div class="acts" style="justify-content:space-between"><button type="button" id="foR">Volver a los textos de siempre</button><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 const ls_=id=>$(id).value.split('\n').map(s=>s.trim()).filter(Boolean);$('#edX').onclick=()=>$('#ed').close();
 $('#foR').onclick=async()=>{if(await act(()=>db.doc('club/config').update({formacion:firebase.firestore.FieldValue.delete()}))){$('#ed').close();toast('Se restauraron los textos de siempre.')}};
 f.onsubmit=async e=>{e.preventDefault();if(await act(()=>db.doc('club/config').update({formacion:{intro:$('#foI').value.trim(),ubic:ls_('#foU'),trab:ls_('#foT'),nota:$('#foN').value.trim()}}))){$('#ed').close();toast('Formación guardada.')}};
 dlgClean(f);$('#ed').showModal()}
function renderUnidad(){
 const us=unidades();const m=me();
 if(!st.unSel||(st.unSel!=='__gen'&&!us.includes(st.unSel)))st.unSel='__gen';
 $('#unPills').innerHTML=`<button class="${st.unSel==='__gen'?'on':''}" data-act="unsel" data-v="__gen">&#127942; General</button>`+us.map(u=>`<button class="${u===st.unSel?'on':''}${u===myUnit()?' mine':''}" data-act="unsel" data-v="${h(u)}">${ulogo(u)?`<img class="plg" src="${h(ulogo(u))}" alt="">`:''}${h(u)}</button>`).join('');
 const gen=st.unSel==='__gen';$('#unGen').hidden=!gen;$('#unOne').hidden=gen;const uf=$('#unForm');if(uf){uf.hidden=!gen;if(gen)uf.innerHTML=encHtml()+formHtml()}const ut=$('#unToca');if(ut)ut.innerHTML=gen?'':unTocaHtml(st.unSel);if(gen){renderUGen();return}
 const u=st.unSel,info=S.unidades.find(x=>x.nombre===u)||{};const ue=canUnit(u);document.body.classList.toggle('p-ucons',ue&&!admin);
 const ms=S.miembros.filter(x=>pv(x,'unidad')===u).sort((a,b)=>rec(b)-rec(a));
 const tot=ms.reduce((s,x)=>s+rec(x),0),rank=unitTotals().findIndex(x=>x[0]===u)+1;
 const cons=S.lideres.filter(l=>l.unidad===u);
 const esp=S.especialidades.filter(e=>inP(e)&&ms.some(x=>x.id===e.mid)).length;
 const lg=ulogo(u);
 $('#unCard').innerHTML=`<div class="ulhead">${lg?`<img class="ulg" src="${h(lg)}" alt="Logo de la unidad ${h(u)}">`:''}<div><h2>Unidad ${h(u)}</h2><div class="acts adm ulogo-ed" style="margin-top:6px"><label class="btn sm">${lg?'Cambiar logo':'Subir logo'}<input type="file" accept="image/*" data-ulogo="${h(u)}" hidden></label>${lg?`<button class="sm" data-act="ulogodel" data-v="${h(u)}">Quitar logo</button>`:(info.img==='none'&&UNIDADES0.includes(u)?`<button class="sm" data-act="ulogores" data-v="${h(u)}">Usar mascota</button>`:'')}</div></div></div>${consHtml(u)}${ms.length<uMin()&&(canUnit(u)||myUnit()===u)?`<div class="aviso" style="margin:10px 0">&#9888; La unidad tiene ${ms.length} ${ms.length===1?'integrante':'integrantes'}; el mínimo es ${uMin()}. Inviten a nuevos conquistadores: si no llegan al mínimo ${uPlazo()?'hasta el '+h(fD(uPlazo(),{day:'numeric',month:'long',year:'numeric'})):'en el plazo que fije la directiva'}, la unidad se unirá a otra del mismo género.</div>`:''}${info.lema?`<p><b>Lema:</b> ${h(info.lema)}</p>`:''}${uFicha(u,info,ms)}${info.desc?`<p style="white-space:pre-wrap">${h(info.desc)}</p>`:''}${info.grito?`<div class="aviso" style="margin:12px 0">${h(info.grito)}</div>`:''}
 <div class="stats" style="margin:14px 0"><div><b>${ms.length}</b><span>integrantes</span></div><div><b>${tot}</b><span>pioneros recolectados</span></div><div><b>${rank||'-'}°</b><span>en el ranking</span></div><div><b>${esp}</b><span>especialidades</span></div></div>
 
 <div class="acts"><button class="adm sm" data-act="${info.id?'edit':'newunit'}" data-col="unidades" data-id="${h(info.id||'')}" data-v="${h(u)}">Editar unidad</button><button class="own sm" data-act="unadd">Añadir unidad</button><button class="own sm dan" data-act="unrem" data-v="${h(u)}">Quitar esta unidad</button></div>`;
 const mx=Math.max(1,...ms.map(rec));
 $('#unRows').innerHTML=ms.map((x,i)=>`<div class="row"><span title="${h(x.nombre)}" class="who2"><b class="pos">${i+1}°</b>${h(short(x.nombre))}${cdaIds()[1].includes(x.id)?' <span title="Conquistador del año">&#11088;</span>':''}${pv(x,'cargoU')?`<span class="cu">${h(pv(x,'cargoU'))}</span>`:''}</span><div class="track"><i style="width:${rec(x)/mx*100}%"></i></div><span class="num">${rec(x)}</span></div>`).join('')||empty('Esta unidad no tiene integrantes en el periodo.');
 $('#unPos').textContent=ms.length?`Clases: ${[...new Set(ms.map(x=>pv(x,'clase')).filter(Boolean))].join(', ')||'sin asignar'}`:'';
 $('#unMemT').textContent='Integrantes de '+u;
 const csU=consDe(u),csH=csU.length?`<h4 class="memh">${csU.length===1?'Consejero(a)':'Consejeros'}</h4>${csU.map(l=>`<div class="mem cons">${av(l,'l')}<b>${h(fullN(l))}</b><span class="tag consj">Consejero(a)</span><span class="note">${/^consejer/i.test(l.cargo||'consejero')?'Unidad '+h(u):h(l.cargo)}</span>${unifSee()?`<button type="button" class="sm" data-act="unif" data-id="${h(l.id)}">&#128085; Uniforme y banda</button>`:''}</div>`).join('')}<h4 class="memh">Conquistadores</h4>`:'';
 $('#unMems').innerHTML=csH+(ms.slice().sort(byName).map(x=>{const ne=S.especialidades.filter(e=>inP(e)&&e.mid===x.id).length;const c=pv(x,'clase');
  const cu=pv(x,'cargoU');
  return `<div class="mem">${av(x,'l')}<b>${h(x.nombre)}</b>${insTag(x.id)}${cdaB(x.id)}${cumChip(x.id)}${cu?`<span class="cu">${h(cu)}</span>`:''}<span class="tag" style="${c?`background:${CC[c]};color:${ccT(c)}`:''}">${c?pin(c):''}${h(c||'Sin clase')}</span><span class="note">${rec(x)} recolectados${ne?`, ${ne} esp.`:''}</span>${fpCan()?`<button type="button" class="sm" data-fp="dlg" data-mid="${h(x.id)}">&#128247; Foto</button>`:''}${unifSee()?`<button type="button" class="sm" data-act="unif" data-id="${h(x.id)}">&#128085; Uniforme y banda</button>`:''}${contHtml(x.id)}<label class="adm" style="width:100%">Cargo en la unidad<select data-cargou="${h(x.id)}">${opts(['',...RU],cu)}</select></label><div class="acts adm" style="justify-content:center"><label class="btn sm">${okUrl(x.img)?'Cambiar foto':'Subir foto'}<input type="file" accept="image/*" data-img="miembros/${h(x.id)}" hidden></label><button class="sm" data-act="memcons" data-id="${h(x.id)}">Editar</button></div></div>`}).join('')||empty('Sin integrantes en '+P+'.'));
 $('#unCargos').innerHTML=RU.map(r=>{const who=ms.filter(x=>pv(x,'cargoU')===r);return `<div class="item"><div class="price"><h3>${h(r)}</h3>${who.length?who.map(x=>`<span class="cu">${h(short(x.nombre))}</span>`).join(''):'<span class="tag">Sin asignar</span>'}</div><p>${h(RESP[r])}</p></div>`}).join('');
 renderUAct(u);renderRin(u);renderRetos(u);
}
function renderBanca(){
 fillSelect($('#bkM'),memberOpts('<option value="">Elige un miembro o unidad</option><option value="multi">Varios miembros (marcar)…</option><option value="g:M">Todos los varones</option><option value="g:F">Todas las damas</option>'+unidades().map(u=>`<option value="u:${h(u)}">Toda la unidad ${h(u)}</option>`).join('')));
 fillSelect($('#bkU'),'<option value="">Todas las unidades</option>'+unidades().map(u=>`<option>${h(u)}</option>`).join(''));
 const q=$('#bkQ').value.toLowerCase(),uf=$('#bkU').value;
 const ms=S.miembros.filter(m=>(!uf||pv(m,'unidad')===uf)&&String(m.nombre||'').toLowerCase().includes(q)).sort((a,b)=>sal(b)-sal(a));
 $('#bkTb').innerHTML=ms.map(m=>`<tr><td><b>${h(m.nombre)}</b></td><td>${h(pv(m,'unidad'))}</td><td>${h(pv(m,'clase'))}</td><td class="r num">${rec(m)}</td><td class="r num"><b>${sal(m)}</b></td><td><div class="chips">${chipsOf(sal(m))}</div></td><td class="adm r"><button class="sm" data-act="edit" data-col="miembros" data-id="${h(m.id)}">Editar</button></td></tr>`).join('')||`<tr><td colspan="7">${empty('Sin miembros.')}</td></tr>`;
 const ex=extras(P);
 const mes=hoy().slice(0,7),gan={};
 [...S.movimientos.filter(x=>inP(x)&&x.monto>0&&!x.g&&x.t&&new Date(x.t).toISOString().slice(0,7)===mes),...ex.filter(x=>!x.g&&String(x.fecha||'').slice(0,7)===mes)].forEach(x=>gan[x.mid]=(gan[x.mid]||0)+n0(x.monto));
 const g5=Object.entries(gan).map(([k,v])=>[mById(k),v]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]).slice(0,5),gm=Math.max(1,...g5.map(x=>x[1]));
 $('#bkMes').textContent=new Date().toLocaleDateString('es-PE',{month:'long',year:'numeric'});
 $('#bkChart').innerHTML=g5.map(([m,v],i)=>`<div class="vb"><span class="num">+${v}</span><i style="height:${Math.max(6,v/gm*100)}%;${i===0?'background:var(--gold)':''}"></i>${av(m,'s')}<small title="${h(m.nombre)}">${h(short(m.nombre))}</small></div>`).join('')||empty('Aún nadie ganó pioneros este mes.');
 const mv=[...S.movimientos.filter(inP),...ex.map(x=>({...x,nombre:(mById(x.mid)||{}).nombre||'',auto:1}))].sort((a,b)=>n0(b.t)-n0(a.t));
 $('#movTb').innerHTML=mv.slice(0,100).map(x=>`<tr><td>${h(fT(x.t))}</td><td>${h(x.nombre)}</td><td>${h(x.motivo)}${x.auto?' <span class="tag">automático</span>':''}${x.g?' <span class="tag">gasto</span>':''}</td><td class="r num ${x.monto>0?'plus':'minus'}">${x.monto>0?'+':''}${h(x.monto)}</td><td class="adm r">${x.auto?'':`<button class="sm" data-act="undo" data-id="${h(x.id)}">Revertir</button>`}</td></tr>`).join('')||`<tr><td colspan="5">${empty('Aún no hay movimientos en este periodo.')}</td></tr>`;
 const pend=S.pedidos.filter(p=>p.estado==='pendiente');
 $('#pedAdm').innerHTML=pend.map(p=>{const m=mById(p.mid);const okS=m&&dig(m)>=n0(p.precio);return `<div class="file n"><div><strong>${h(p.art)}</strong><small>${h(p.nombre)}, ${h(p.precio)} pioneros${m?`, tiene ${dig(m)} digitales`:''}${okS?'':' (saldo insuficiente)'}</small></div><div class="acts"><button class="sm pri" data-act="aprobar" data-id="${h(p.id)}"${okS?'':' disabled'}>Aprobar</button><button class="sm" data-act="rechazar" data-id="${h(p.id)}">Rechazar</button></div></div>`}).join('')||empty('No hay pedidos pendientes.');
 const mine=S.pedidos.filter(p=>p.mid===yo).slice(0,8);
 $('#misPed').innerHTML=`<h3>Mis pedidos</h3><div class="list" style="margin-top:10px">${yo?(mine.map(p=>`<div class="file n"><div><strong>${h(p.art)}</strong><small>${h(fT(p.t))}, ${h(p.precio)} pioneros</small></div><span class="tag ${p.estado==='entregado'?'ok':p.estado==='rechazado'?'no':'p'}">${h(p.estado)}</span></div>`).join('')||empty('Todavía no pediste nada en la tienda.')):empty('Elige tu nombre arriba para ver tus pedidos.')}</div>`;
}
function renderTienda(){
 const auc=st.tiMode==='s';$('#tiShop').hidden=auc;$('#tiAuc').hidden=!auc;
 $('#tiModeT').classList.toggle('on',!auc);$('#tiModeS').classList.toggle('on',auc);
 $('#tiTitle').textContent=auc?'Subasta':'Tienda del club';
 $('#tiSub').textContent=auc?'Puja con tus pioneros. Gana la oferta más alta al cierre. No puedes ofrecer más pioneros de los que tienes: lo que vas ganando en otras subastas queda reservado.':'Pide con tus pioneros. El director aprueba y descuenta de tu billetera.';
 $('#tiNew').textContent=auc?'Nueva subasta':'Nuevo artículo';
 const m=me(),sm=sesM();
 $('#tiLog').innerHTML=sm?`<span>Comprando como <b>${h(sm.nombre)}</b>: tienes <b class="num">${dig(sm)}</b> pioneros digitales${fis(sm)?` (y ${fis(sm)} en billetes físicos)`:''}${comprom(sm)?`, <b class="num">${comprom(sm)}</b> comprometidos en pujas o pedidos; disponibles <b class="num">${dispo(sm)}</b>`:''}.</span><button class="sm" data-act="logout">Salir</button>`:ses?`<span>Entraste como <b>${h(ses.n)}</b> (líder).</span>`:`<span>Para pedir o pujar, entra con tu usuario y contraseña.</span><button class="pri" data-act="login">Entra a la tienda y compra</button>`;
 const cats=['Todo',...new Set(S.tienda.map(t=>t.cat).filter(Boolean))];
 $('#tiCats').innerHTML=cats.map(c=>`<button class="${c===st.tiCat?'on':''}" data-act="ticat" data-v="${h(c)}">${h(c)}</button>`).join('');
 const it=S.tienda.filter(t=>st.tiCat==='Todo'||t.cat===st.tiCat).sort((a,b)=>n0(a.precio)-n0(b.precio));
 const pic=(img,p)=>okUrl(img)?`<img src="${h(img)}" alt="Foto del artículo" class="zoomable" title="Toca para agrandar">`:`<div class="chips" style="justify-content:center">${desglose(p).map(([b,c])=>Array(Math.min(c,3)).fill(`<span style="width:70px;display:inline-block">${bill(b)}</span>`).join('')).join('')}</div>`;
 $('#tiList').innerHTML=it.map(t=>{const agot=t.stock!=null&&t.stock!==''&&n0(t.stock)<=0;const falta=m?n0(t.precio)-dig(m):0;
  return `<div class="item"><div class="ic">${pic(t.img,t.precio)}</div>
  <div class="price"><h3>${h(t.nombre)}</h3>${t.cat?`<span class="tag">${h(t.cat)}</span>`:''}</div><p>${h(t.desc)}</p>
  <div class="price"><b>${n0(t.precio)} <small style="font-size:15px">pioneros</small></b>${t.stock!=null&&t.stock!==''?`<span class="tag">${agot?'Agotado':'Quedan '+h(t.stock)}</span>`:''}</div>
  <div class="acts"><button class="pri" data-act="pedir" data-id="${h(t.id)}"${agot?' disabled':''}>${m&&falta>0?'Te faltan '+falta:'Pedir'}</button><button class="adm sm" data-act="edit" data-col="tienda" data-id="${h(t.id)}">Editar</button><label class="adm btn sm">Foto<input type="file" accept="image/*" data-img="tienda/${h(t.id)}" hidden></label></div></div>`}).join('')||empty('La tienda está vacía por ahora.');
 renderSF(pic);
 const su=S.subasta.filter(x=>inP(x)&&x.tipo!=='fisica').sort((a,b)=>(a.estado==='cerrada')-(b.estado==='cerrada')||(a.cierre||'').localeCompare(b.cierre||''));
 $('#suList').innerHTML=su.map(s=>{const pj=S.pujas.filter(p=>p.sid===s.id).sort((a,b)=>n0(b.monto)-n0(a.monto));const top=pj[0];const min=top?n0(top.monto)+5:n0(s.base);const cerr=s.estado==='cerrada';
  return `<div class="item"><div class="ic">${pic(s.img,s.base)}</div><div class="price"><h3>${h(s.titulo)}</h3><span class="tag ${cerr?'no':'ok'}">${cerr?'Cerrada':'Abierta'}</span></div><p>${h(s.desc)}</p>
  <div class="price"><b>${top?n0(top.monto):n0(s.base)} <small style="font-size:15px">${top?'oferta actual':'base'}</small></b>${s.cierre?`<span class="tag">Cierra ${h(fD(s.cierre,{day:'numeric',month:'short'}))}</span>`:''}</div>
  <p>${cerr?(s.ganador?`Ganó <b>${h(s.ganador)}</b> con ${h(s.monto)} pioneros`:'Sin ganador'):top?`Va ganando <b>${h(short(top.nombre))}</b>, ${pj.length} ${pj.length>1?'ofertas':'oferta'}`:'Sé el primero en pujar'}</p>
  ${cerr?'':(()=>{const d=m?dispo(m,s.id):null,lead=top&&m&&top.mid===m.id;if(d!==null&&d<min)return `<div class="acts"><button class="pri" disabled>${lead?'Vas ganando':`Te faltan ${min-d} pioneros`}</button></div><p class="note" style="margin:4px 0 0">${lead?'Tu oferta es la más alta por ahora.':`Puedes ofrecer hasta ${d} pioneros.`}</p>`;return `<div class="acts"><input type="number" min="${min}"${d!==null?` max="${d}"`:''} step="5" value="${min}" id="pj_${h(s.id)}" style="max-width:120px" aria-label="Tu oferta"><button class="pri" data-act="pujar" data-id="${h(s.id)}">Pujar</button></div>${d!==null?`<p class="note" style="margin:4px 0 0">Puedes ofrecer hasta <b>${d}</b> pioneros${lead?' (ya vas ganando)':''}.</p>`:''}`})()}
  <div class="acts adm">${cerr?'':`<button class="sm" data-act="cerrar" data-id="${h(s.id)}">Cerrar y cobrar</button>`}<button class="sm" data-act="edit" data-col="subasta" data-id="${h(s.id)}">Editar</button><label class="btn sm">Foto<input type="file" accept="image/*" data-img="subasta/${h(s.id)}" hidden></label></div></div>`}).join('')||empty('No hay subastas en este periodo.');
}
function evCard(e){const pa=S.participa.find(p=>p.id===e.id),np=pa?Object.keys(pa.part||{}).length:0;
 return `<div class="item${e.tipo==='Importante'?' imp':''}"><div class="price"><span class="tag p">${h(fD(e.fecha,{weekday:'short',day:'numeric',month:'short'}))}${e.hora?' '+h(e.hora):''}</span><span class="acts">${e.tipo==='Importante'?'<span class="tag no">Importante</span>':''}${e.premio?`<span class="tag ok">+${h(e.premio)} pioneros</span>`:''}</span></div><h3>${h(e.titulo)}</h3>${e.lugar?`<p><b>Lugar:</b> ${h(e.lugar)}</p>`:''}<p>${h(e.desc)}</p>${(e.fotos||[]).filter(okUrl).length?`<div class="photos">${e.fotos.filter(okUrl).map(u=>`<img src="${h(u)}" alt="Foto de la actividad" class="zoomable" title="Toca para agrandar">`).join('')}</div>`:''}${!esApo()&&!document.body.classList.contains('guest')&&okFiles(e.vids).length?`<div class="evv">${okFiles(e.vids).map(v=>`<div class="evvi"><b>&#127909; ${h(v.n)}</b><span class="acts"><button type="button" class="sm" data-act="play" data-v="${h(v.url.replace('#blob/',''))}" data-n="${h(v.n)}">&#9654; Reproducir</button>${admin||can('secretaria')?`<button type="button" class="sm" data-act="evvdel" data-id="${h(e.id)}" data-v="${h(v.url)}">Quitar</button>`:''}</span></div>`).join('')}</div>`:''}
 ${np?`<details class="pa"><summary>${np} ${np===1?'participante':'participantes'}</summary><p>${Object.keys(pa.part).map(id=>mById(id)).filter(Boolean).sort(byName).map(m=>h(short(m.nombre))).join(', ')}</p></details>`:''}
 <div class="acts"><button class="sm sec" data-act="part" data-id="${h(e.id)}">Participantes</button><button class="sm adm" data-act="edit" data-col="eventos" data-id="${h(e.id)}">Editar</button><button class="sm adm" data-act="foto" data-id="${h(e.id)}">Añadir foto o video</button></div></div>`}
function renderActividades(){
 const t=hoy(),ev=S.eventos.filter(inP);
 $('#evProx').innerHTML=ev.filter(e=>(e.fecha||'')>=t).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||'')).map(evCard).join('')||empty('No hay actividades próximas en '+P+'.');
 $('#evPast').innerHTML=ev.filter(e=>(e.fecha||'')<t).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).map(evCard).join('')||empty('Aún no hay actividades realizadas en '+P+'.');
 const inv=S.investidura.filter(inP);
 $('#invList').innerHTML=CLASES.map(c=>{const r=inv.filter(i=>i.clase===c);if(!r.length)return '';return `<div class="panel"><h3>${h(c)}</h3><ul class="ppl" style="margin-top:10px">${r.map(i=>{const m=mById(i.mid);return `<li><span><b>${h(m?m.nombre:i.nombreM)}</b> <span class="note">${h(i.tipo)}</span></span><span class="acts"><span class="tag ${i.estado==='Investido'?'ok':'p'}">${h(i.estado)}</span><button class="adm sm" data-act="edit" data-col="investidura" data-id="${h(i.id)}">Editar</button></span></li>`}).join('')}</ul></div>`}).join('')||empty('Aún no hay conquistadores en la lista de investidura de '+P+'.');
 const ready0=S.miembros.filter(m=>{const c=pv(m,'clase');if(!c||inv.some(i=>i.mid===m.id&&i.clase===c))return false;const pr=progreso(m,c);return pr.reg>0&&pr.regD===pr.reg}),ready=ready0.filter(invHab),noHab=ready0.filter(m=>!invHab(m));
 $('#invSug').innerHTML=`<h3>Listos para investir</h3><p class="note">Completaron todos los requisitos regulares de su clase en ${h(P)}.</p><div class="list" style="margin-top:10px">${ready.map(m=>`<div class="file n"><div><strong>${h(m.nombre)}</strong><small>${h(pv(m,'clase'))}</small></div><button class="sm pri" data-act="invadd" data-id="${h(m.id)}">Añadir</button></div>`).join('')||empty('Nadie completó todavía su tarjeta.')}</div>${noHab.length?`<h4 style="margin-top:14px">No habilitados para investirse</h4><p class="note">Completaron sus requisitos pero no llegan al 70% de asistencia. Que hablen con su director asociado.</p><div class="list">${noHab.map(m=>{const r=asPorc(m,P);return `<div class="file n"><div><strong>${h(m.nombre)}</strong><small>${h(pv(m,'clase'))} · asistió a ${r.ok} de ${r.tot} reuniones (${Math.round(r.p*100)}%)</small></div><span class="tag no">No habilitado</span></div>`}).join('')}</div>`:''}`;
}
/* requisitos */
const tarjeta=c=>{const t=S.tarjetas.find(x=>x.id===SLUG[c]);return t&&Array.isArray(t.items)?t.items:[]};
const LECT={"Amigo":["Génesis 1","Génesis 2","Génesis 3","Génesis 4:1-16","Génesis 6:11-22","Génesis 7","Génesis 8","Génesis 9:1-19","Génesis 11:1-9","Génesis 12:1-10","Génesis 13","Génesis 14:18-24","Génesis 15","Génesis 17:1-8; 15-22","Génesis 18:1-15","Génesis 18:16-33","Génesis 19:1-29","Génesis 21:1-21","Génesis 22:1-19","Génesis 23","Génesis 24:1-46,48","Génesis 24:52-67","Génesis 27","Génesis 28","Génesis 29","Génesis 30:25-31; 31:2-3, 17-18","Génesis 32","Génesis 33","Génesis 37","Génesis 39","Génesis 40","Génesis 41","Génesis 42","Génesis 43","Génesis 44","Génesis 45","Génesis 47","Génesis 50","Éxodo 1","Éxodo 2","Éxodo 3","Éxodo 4:1-17; 27-31","Éxodo 5","Éxodo 7","Éxodo 8","Éxodo 9","Éxodo 10, 11","Éxodo 12","Éxodo 13:17-22; 14","Éxodo 15:22-27; 16","Éxodo 17","Éxodo 18","Éxodo 19","Éxodo 20","Éxodo 24","Éxodo 32","Éxodo 33","Éxodo 34:1-14; 29-35","Éxodo 35:4-29 y 40"],"Compañero":["Levítico 11","Números 9:15-23","Números 11","Números 12","Números 13","Números 14:1-38","Números 16","Números 17","Números 20:1-13; 22-29","Números 21:4-9","Números 22","Números 23; 24:1-10","Deuteronomio 1:1-17; 4:1-8","Deuteronomio 32:1-43","Deuteronomio 33","Deuteronomio 34","Josué 1","Josué 2","Josué 3","Josué 4","Josué 5:10; 6","Josué 7","Josué 9","Josué 24:1-15; 29","Jueces 6","Jueces 7","Jueces 13:1-18; 14","Jueces 15","Jueces 16","Rut 1","Rut 2, 3","Rut 4","1 Samuel 1","1 Samuel 2","1 Samuel 3","1 Samuel 4","1 Samuel 5","1 Samuel 6","1 Samuel 8","1 Samuel 9","1 Samuel 10; 11:12-15","1 Samuel 12","1 Samuel 13","1 Samuel 15","1 Samuel 16","1 Samuel 17","1 Samuel 18:1-19","1 Samuel 20","1 Samuel 21:1-7; 22","1 Samuel 24","1 Samuel 25","1 Samuel 26","1 Samuel 31","2 Samuel 1","2 Samuel 5","2 Samuel 6","2 Samuel 7","2 Samuel 9","2 Samuel 11; 12:1-25","2 Samuel 15","2 Samuel 18"],"Explorador":["1 Reyes 1:28-53","1 Reyes 3","1 Reyes 4:20-34","1 Reyes 5, 6","1 Reyes 8:12-60","1 Reyes 10","1 Reyes 11:6-43","1 Reyes 12","1 Reyes 16:29-33; 17:1-7","1 Reyes 17:8-24","1 Reyes 18","1 Reyes 19","1 Reyes 21","2 Reyes 2","2 Reyes 4:1-7","2 Reyes 4:8-41","2 Reyes 5","2 Reyes 6:1-23","2 Reyes 6:24-33; 7","2 Reyes 20","2 Reyes 22","2 Reyes 23:36-37; 24; 25:1-7","2 Crónicas 24:1-14","2 Crónicas 36","Esdras 1","Esdras 3; 6:14-15","Nehemías 1","Nehemías 2","Nehemías 4","Nehemías 8","Ester 1","Ester 2","Ester 3","Ester 4","Ester 5","Ester 6","Ester 7, 8","Job 1","Job 2","Job 42","Salmos 1, 15, 19","Salmos 23, 24, 27","Salmos 37","Salmos 39","Salmos 42","Salmos 46","Salmos 67","Salmos 90, 91","Salmos 92, 97","Salmos 98, 100, 117","Salmos 119:1-80","Salmos 119:81-176","Salmos 121, 125, 150","Proverbios 1","Proverbios 3","Proverbios 4","Proverbios 10","Proverbios 15","Proverbios 20","Proverbios 25","Eclesiastés 1"],"Pionero":["Eclesiastés 3","Eclesiastés 5","Eclesiastés 7","Eclesiastés 11 y 12","Isaías 5","Isaías 11","Isaías 26:1-12; 35","Isaías 40","Isaías 43","Isaías 52:13-15; 53","Isaías 58","Isaías 60","Isaías 61","Jeremías 9:23-26; 10:1-16","Jeremías 18:1-6","Jeremías 26","Jeremías 36","Jeremías 52:1-11","Daniel 1","Daniel 2","Daniel 3","Daniel 4","Daniel 5","Daniel 6","Daniel 7","Daniel 8","Daniel 9","Daniel 10","Daniel 11","Daniel 12","Joel 2:12-31","Amós 7:10-16; 8:4-11","Jonás 1","Jonás 2","Jonás 3 y 4","Miqueas 4","Hageo 2","Zacarías 4","Malaquías 3 y 4","Mateo 1","Mateo 2","Mateo 3","Mateo 4","Mateo 5","Mateo 6","Mateo 7","Mateo 8","Mateo 9","Mateo 10","Mateo 11","Mateo 12","Mateo 13","Mateo 14","Mateo 15","Mateo 16","Mateo 17","Mateo 18","Mateo 19","Mateo 20","Mateo 21","Mateo 22","Mateo 23"],"Excursionista":["Mateo 24","Mateo 25","Mateo 26:1-35","Mateo 26:36-75","Mateo 27:1-31","Mateo 27:32-56","Mateo 27:57-66; 28","Marcos 7","Marcos 9","Marcos 10","Marcos 11","Marcos 12","Marcos 16","Lucas 1:5-25","Lucas 1:26-66","Lucas 2:21-38","Lucas 2:39-52","Lucas 7:18-28","Lucas 8","Lucas 10:1-37","Lucas 10:38-42; 11:1-13","Lucas 12","Lucas 13","Lucas 14","Lucas 15","Lucas 16:1-17","Lucas 17","Lucas 18","Lucas 19","Lucas 21","Lucas 22","Lucas 23","Lucas 24","Juan 1","Juan 2","Juan 3","Juan 4","Juan 5","Juan 6:1-21","Juan 6:22-71","Juan 8:1-38","Juan 9","Juan 10","Juan 11:1-46","Juan 12","Juan 13","Juan 14","Juan 15","Juan 17","Juan 18","Juan 19","Juan 20","Juan 21","Hechos 1","Hechos 2","Hechos 3","Hechos 4","Hechos 5","Hechos 6","Hechos 7","Hechos 8"],"Guía":["Hechos 9:1-31","Hechos 9:32-43","Hechos 10","Hechos 11","Hechos 12","Hechos 13","Hechos 14","Hechos 16","Hechos 17:1-15","Hechos 17:16-34","Hechos 18","Hechos 19:1-22","Hechos 19:23-41","Hechos 20","Hechos 21:17-40; 22:1-16","Hechos 23","Hechos 24","Hechos 25","Hechos 26","Hechos 27","Hechos 28","Romanos 12","Romanos 13, 14","1 Corintios 13","2 Corintios 5:11-21","2 Corintios 11:16-33; 12:1-10","Gálatas 5:16-26; 6:1-10","Efesios 5:1-21","Efesios 6","Filipenses 4","Colosenses 3","1 Tesalonicenses 4:13-18","1 Tesalonicenses 5","2 Tesalonicenses 2, 3","1 Timoteo 4:6-16","1 Timoteo 5:1-16; 6:11-21","2 Timoteo 2","2 Timoteo 3","Filemón","Hebreos 11","Santiago 1","Santiago 3","Santiago 5:7-20","1 Pedro 1","1 Pedro 5:1-11","2 Pedro 3","1 Juan 2","1 Juan 3","1 Juan 4","1 Juan 5","Judas 1:17-25","Apocalipsis 1","Apocalipsis 2","Apocalipsis 3","Apocalipsis 7:9-17","Apocalipsis 12","Apocalipsis 13","Apocalipsis 14","Apocalipsis 19","Apocalipsis 20","Apocalipsis 21"]};
const hechosRaw=mid=>{const a=S.avance.find(x=>x.id===mid+'_'+P);return new Set(a&&Array.isArray(a.hechos)?a.hechos:[])};
const BKREQ=i=>/^Leer (el|un) libro del (curso|club) de lectura/i.test(i.t||'')?'anio':/^Leer (el|un) libro/i.test(i.t||'')?'clase':'';
const isLect=i=>/^Lectura b[ií]blica/i.test(i.t||'');
let bkSrc=null,bkMemo=[];const bkItems=()=>{if(bkSrc!==S.tarjetas){bkSrc=S.tarjetas;bkMemo=[];CLASES.forEach(c=>tarjeta(c).forEach(i=>{const t=BKREQ(i);if(t)bkMemo.push([i.id,t,c])}))}return bkMemo};
const libEst=(mid,lid)=>S.libest.find(x=>x.id===mid+'_'+lid)||{};
function libDone(m,tipo,c){const id=libId(tipo,c),e=libEst(m.id,id);if(e.fin)return true;if(tipo==='clase'&&typeof comicDone==='function'&&comicDone(m,c))return true;const caps=capsOf(id);return caps.length>0&&caps.every(cap=>capDone(cap,m))}
/* aprobación de requisitos: el instructor marca (avance.mk[rid]=fecha) y la directiva aprueba (reqapr/{mid}_{per}.a[rid]) */
const RQPTS=()=>{const v=S.config&&S.config.rqPts;return v===undefined||v===null||v===''?20:n0(v)};
const rqCut=(t,n)=>{t=String(t||'');return t.length>n?t.slice(0,n-1)+'…':t};
const avOf=mid=>S.avance.find(x=>x.id===mid+'_'+P)||{};
const mkOf=(mid,rid)=>(avOf(mid).mk||{})[rid]||'';
const aprOf=(mid,rid)=>((((S.reqapr||[]).find(x=>x.id===mid+'_'+P))||{}).a||{})[rid]||null;
const rqPend=(mid,rid)=>!!mkOf(mid,rid)&&!aprOf(mid,rid)&&hechosRaw(mid).has(rid);
/* fecha del plan de clase: clase del domingo (suma pioneros si se cumple ese día) o tarea (se entrega el domingo siguiente, sin pioneros); luego una semana extra */
function rqVent(c,rid){const dom=planOf(c).dom||{},fs=Object.keys(dom).sort();let f=fs.find(k=>(dom[k].items||[]).includes(rid)),ti='cl';if(!f){f=fs.find(k=>(dom[k].tarea||[]).includes(rid));ti='ta'}if(!f)return null;const lim=ti==='cl'?f:addD(f,7);return {f,ti,lim,gr:addD(lim,7)}}
const OPO=()=>{const v=S.config&&S.config.rqOpo;return v===undefined||v===null||v===''?150:n0(v)};
const opoOf=(mid,rid)=>(S.reqopo||[]).filter(o=>o.mid===mid&&o.rid===rid&&String(o.per)===String(P)).sort((a,b)=>n0(b.t)-n0(a.t))[0]||null;
const opoAb=(mid,rid)=>{const o=opoOf(mid,rid);return o&&hoy()<=addD(o.fecha,7)?addD(o.fecha,7):''};
/* ¿se puede marcar? pasada la semana extra, solo si compró la oportunidad (7 días) */
const rqAbierto=(mid,c,rid)=>{const v=rqVent(c,rid);return !v||hoy()<=v.gr||!!opoAb(mid,rid)};
const rqPts=(c,rid,mk)=>{const v=rqVent(c,rid);return v&&v.ti==='cl'&&mk&&mk<=v.f?RQPTS():0};
/* quién aprueba: el director (ambos), la directora asociada (damas) y el director asociado (varones) */
function canAprM(m){if(!m)return false;if(owner)return true;const l=myLider();if(!l||!can('director'))return false;const cg=String(l.cargo||'').trim();if(!/asociad/i.test(cg))return /^director\b/i.test(cg);const g=UGEN(pv(m,'unidad'));return /directora/i.test(cg)?g!=='M':g!=='F'}
const hechos=mid=>{const s=hechosRaw(mid),m=mById(mid);Object.keys(avOf(mid).mk||{}).forEach(r=>{if(!aprOf(mid,r))s.delete(r)});if(m){bkItems().forEach(([id,t,c])=>{if(!s.has(id)&&libDone(m,t,c))s.add(id)});const c=pv(m,'clase');if(c&&LECT[c]&&lecN(m.id,c)>=LECT[c].length)tarjeta(c).forEach(i=>{if(isLect(i))s.add(i.id)});
 const mine=new Set(S.especialidades.filter(e=>e.mid===mid&&!e.av).map(e=>slugU(e.nombre||e.esp||'')));if(mine.size&&c)tarjeta(c).forEach(i=>{if(s.has(i.id))return;const nm=espFijo(c,i);if(nm&&nm.some(n=>mine.has(slugU(n))))s.add(i.id)})}return s};
const EPM=new Map();const espFijo=(c,i)=>{const k=c+'|'+i.id;if(!EPM.has(k)){const e=typeof espInfo==='function'?espInfo(c,i):null;EPM.set(k,e&&e.names.length&&!e.areas.length?e.names:null)}return EPM.get(k)};
const lectOf=mid=>{const d=S.lectura.find(x=>x.id===mid+'_'+P);return (d&&d.r)||{}};
const canGuia=()=>admin||isInst()||can('secretaria')||can('director')||(()=>{const l=myLider();return !!l&&(l.rol==='directiva'||l.rol==='instructor')})();
function libFisH(tipo,c,id){const ed=canBook(tipo,c),aso=asDirOK();if(!ed&&!aso)return '';const ms=S.miembros.filter(x=>tipo==='anio'||pv(x,'clase')===c).sort(byName);if(!ms.length)return '';
 return `<details class="tks" style="margin:10px 0"><summary><b>Lectura en físico</b> (libro impreso y cuadernillo)</summary><p class="note">El instructor marca «Listo para evaluación» y el sistema le habilita los exámenes. Cuando termina el libro y su cuadernillo, un director asociado marca «Completado» y el requisito de la tarjeta se marca solo.</p><ul class="ppl">${ms.map(x=>{const e=libEst(x.id,id),ok=libDone(x,tipo,c);return `<li><span class="who2">${av(x,'s')}${h(short(x.nombre))}</span><span class="acts">${ok?'<span class="tag ok">Completado</span>':''}${ed?`<button class="sm${e.eval?' pri':''}" data-act="libeval" data-id="${h(x.id+'|'+id)}">${e.eval?'✓ Listo para evaluación':'Listo para evaluación'}</button>`:''}${aso?`<button class="sm${e.fin?' pri':''}" data-act="libfin" data-id="${h(x.id+'|'+id)}">${e.fin?'✓ Completado':'Marcar completado'}</button>`:''}</span></li>`}).join('')}</ul></details>`}
const progreso=(m,c)=>{const it=tarjeta(c),d=hechos(m.id);const reg=it.filter(i=>!/^Avanzada/.test(i.s)),adv=it.filter(i=>/^Avanzada/.test(i.s));return {reg:reg.length,regD:reg.filter(i=>d.has(i.id)).length,adv:adv.length,advD:adv.filter(i=>d.has(i.id)).length}};
function ring(p){const r=50,c=2*Math.PI*r;return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--tint)" stroke-width="14"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--pine2)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${c*p} ${c}" transform="rotate(-90 60 60)"/><text x="60" y="68" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="28" fill="currentColor">${Math.round(p*100)}%</text>`}
function canLec(x){if(!x)return false;if(admin||can('secretaria'))return true;if(isInst()&&canMark(pv(x,'clase')||st.rqClase))return true;const u=consU();return !!u&&pv(x,'unidad')===u}
const lecN=(mid,c)=>{const r=lectOf(mid)[c]||[];let k=0;while(r.includes(k))k++;return k};
const lecImg=(c,j)=>'lectura/'+SLUG[c]+'/'+String(j+1).padStart(2,'0')+'.jpg';
function lectHtml(c,sel){const L=LECT[c]||[];if(!L.length)return '';const k=sel?lecN(sel.id,c):0,ed=canLec(sel),pgs=k>=L.length?Math.ceil(L.length/6):Math.floor(k/6);
 return `<details class="lect" data-fold="lect"${st.asFold&&st.asFold.lect?' open':''}><summary>&#128214; Álbum de lectura bíblica: ${sel?`<b>${k} de ${L.length}</b> leídas`:L.length+' lecturas'}</summary>
 ${sel?`<div class="lbar"><i style="width:${k/L.length*100}%"></i></div>`:'<p class="note">Elige a un conquistador para ver y marcar su avance.</p>'}
 ${ed&&k<L.length?`<div class="acts"><button type="button" class="sm pri" data-act="lecnext" data-id="${h(sel.id+'|'+c)}">&#10003; Leyó ${h(L[k])}</button>${k?`<button type="button" class="sm" data-act="lecundo" data-id="${h(sel.id+'|'+c)}">Deshacer la última</button>`:''}</div>`:''}
 ${sel&&pgs?`<div class="acts"><span class="note">Figuritas para imprimir:</span>${[...Array(pgs)].map((_,j)=>`<button type="button" class="sm" data-act="lecprint" data-id="${h(sel.id+'|'+c+'|'+j)}">&#128424; Página ${j+1} (${j*6+1} a ${Math.min(j*6+6,L.length)})</button>`).join('')}</div>`:''}
 <p class="note">Se lee en orden. El consejero de la unidad (o el instructor) marca cada lectura. Cada 6 lecturas se desbloquea una página de figuritas para imprimir y pegar en el control.</p>
 <div class="lalb">${L.map((x,j)=>`<figure class="lfig${sel&&j<k?' ok':''}${sel&&j===k?' next':''}"><img src="${lecImg(c,j)}" loading="lazy" alt=""><figcaption>${sel&&j<k?'&#10003; ':''}${h(x)}</figcaption></figure>`).join('')}</div></details>`}
function lecPrint(mid,c,j){const L=LECT[c]||[],m=mById(mid),w=window.open('','_blank');if(!w){toast('Permite las ventanas emergentes para imprimir.');return}const base=location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'');
 const ids=[...Array(6)].map((_,i)=>j*6+i).filter(i=>i<L.length);
 w.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Figuritas ${h(c)} ${j+1}</title><style>body{font-family:system-ui,sans-serif;margin:14mm}h1{font-size:16pt;margin:0}p{margin:2px 0 12px;color:#555}.g{display:grid;grid-template-columns:repeat(3,52mm);gap:8mm}.f{border:1px dashed #999;padding:2mm;text-align:center;font-size:9pt}.f img{width:100%;display:block}@media print{button{display:none}}</style></head><body><h1>Lectura bíblica ${h(c)}: figuritas ${ids[0]+1} a ${ids[ids.length-1]+1}</h1><p>${h(m?m.nombre:'')} · Recorta cada figurita y pégala en su lugar del control de lectura.</p><div class="g">${ids.map(i=>`<div class="f"><img src="${base+lecImg(c,i)}"><div>${h(L[i])}</div></div>`).join('')}</div><p><button onclick="print()">Imprimir</button></p><script>window.onload=()=>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close()}
const GPAG={'Amigo':56,'Compañero':48,'Explorador':36,'Pionero':36,'Excursionista':36,'Guía':44,'Agrupada':36};
async function openGuiaAll(c,tipo){if(!canGuia())return;const sl=SLUG[c],n=tipo==='t'?2:GPAG[c]||0,f=$('#edf');
 f.innerHTML=`<h3>${tipo==='t'?'Tarjeta de clase':'Guía del instructor'}: ${h(c)}</h3><p class="note">${tipo==='t'?'Tarjeta oficial DSA, frente y reverso.':'GI RE 0250, todas las páginas.'} Toca una página para agrandarla. Solo instructores y directiva.</p><div id="gImgs" class="gimgs"></div><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="edX">Cerrar</button></div>`;$('#edX').onclick=()=>$('#ed').close();f.onsubmit=e=>e.preventDefault();$('#ed').showModal();
 for(let i=1;i<=n;i++){let im='';try{const x=await db.doc('guiapag/'+(tipo==='t'?'tar_'+sl+'_'+i:sl+'_'+i)).get();im=x.exists?x.data().img:''}catch(e){}const box=$('#gImgs');if(!box||!$('#ed').open)return;if(im&&/^data:image\/jpeg;base64,/.test(im))box.insertAdjacentHTML('beforeend',`<img src="${im}" alt="Página ${i}" loading="lazy" class="zoomable" title="Toca para agrandar">`)}}
async function openGuia(id){const it=CLASES.flatMap(c=>tarjeta(c)).find(i=>i.id===id);if(!it||!canGuia())return;const f=$('#edf');f.innerHTML=`<h3>Guía del instructor</h3><p style="margin:0 0 6px"><b>${h(it.t)}</b></p><div id="gTxt" class="note">Cargando…</div><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="edX">Cerrar</button></div>`;$("#edX").onclick=()=>$("#ed").close();f.onsubmit=e=>e.preventDefault();$("#ed").showModal();
 let d=null;try{const x=await db.doc('reqguia/'+id).get();d=x.exists?x.data():null}catch(e){}
 const ps=(d&&d.pags)||[];if(!ps.length){$('#gTxt').outerHTML='<p class="note">Este requisito no tiene página en la guía.</p>';return}
 $('#gTxt').outerHTML='<div id="gImgs" class="gimgs"></div><p class="note">Guía del instructor (GI RE 0250). Solo la ven los instructores y la directiva.</p>';
 for(const p of ps){let im='';try{const x=await db.doc('guiapag/'+p).get();im=x.exists?x.data().img:''}catch(e){}const box=$('#gImgs');if(!box)return;if(im&&/^data:image\/jpeg;base64,/.test(im))box.insertAdjacentHTML('beforeend',`<img src="${im}" alt="Página de la guía" loading="lazy" class="zoomable" title="Toca para agrandar">`)}}
function renderReq(){
 const m=me(),l=myLider();
 const cp=(m&&pv(m,'clase'))||myCl();if(!st.rqClase||(!st.rqSel&&cp))st.rqClase=cp||CLASES[0];
 $('#rqClases').innerHTML=CLASES.map(c=>`<button class="${c===st.rqClase?'on':''}${c===myCl()?' mine':''}" data-act="rqc" data-v="${h(c)}" style="--cc:${CC[c]}">${pin(c)}${h(c)}</button>`).join('');
 const enClase=S.miembros.filter(x=>pv(x,'clase')===st.rqClase);
 const cu=!admin&&!isInst()?consU():'';const soloCl=!cu;/* solo los conquistadores de esta clase (el consejero ve a los de su unidad) */
 fillSelect($('#rqM'),soloCl&&!enClase.length?'<option value="">No hay miembros registrados todavía en '+(st.rqClase===myCl()?'tu clase':'la clase '+h(st.rqClase))+'</option>':memberOpts('<option value="">Nadie (solo ver)</option>',cu?S.miembros.filter(x=>pv(x,'unidad')===cu):enClase));
 if(soloCl&&st.rqM&&!enClase.some(x=>x.id===st.rqM))st.rqM='';
 if(st.rqM)$('#rqM').value=st.rqM;
 const pli=planListo(st.rqClase),mark=canMark(st.rqClase)&&(owner||admin||pli.ok);
 const rqBl=$('#rqBloq');if(rqBl)rqBl.innerHTML=canMark(st.rqClase)&&!pli.ok&&!(owner||admin)?`<div class="aviso">&#128274; Para marcar requisitos primero completa el plan de <b>los domingos que quedan del ${h(pli.tri)}</b> en Planes de trabajo. Faltan: ${pli.faltan.map(f=>h(fD(f,{day:'numeric',month:'short'}))).join(', ')} <a href="#plan" data-act="plv" data-v="clase">Ir al plan</a></div>`:'';
 const gb=$('#rqGuiaBtns');if(gb)gb.innerHTML=canGuia()?`<button type="button" class="sm" data-act="tarjview" data-v="${h(st.rqClase)}">&#128450; Tarjeta de ${h(st.rqClase)}</button><button type="button" class="sm" data-act="guiaall" data-v="${h(st.rqClase)}">&#128216; Guía completa de ${h(st.rqClase)}</button>`:'';
 const sel=(admin||isInst()||consU())?mById($('#rqM').value):m;
 const it=tarjeta(st.rqClase),done=sel?hechos(sel.id):new Set(),raw=sel?hechosRaw(sel.id):new Set(),canA=sel&&canAprM(sel),dirX=owner||admin||asDirOK(),hy=hoy();
 const pr=sel?progreso(sel,st.rqClase):{reg:0,regD:0,adv:0,advD:0};
 $('#rqRing').innerHTML=ring(pr.reg?pr.regD/pr.reg:0);
 $('#rqWho').textContent=sel?sel.nombre:'Tarjeta de '+st.rqClase;
 $('#rqTxt').textContent=sel?`${pr.regD} de ${pr.reg} regulares, ${pr.advD} de ${pr.adv} de la avanzada (${P})`:((admin||isInst())?'Elige a quién revisar para marcar requisitos.':'Elige tu nombre arriba para ver tu avance.');
 const secs=[];it.forEach(i=>{let g=secs.find(s=>s.s===i.s);if(!g){g={s:i.s,a:[]};secs.push(g)}g.a.push(i)});
 st.rqOpen=st.rqOpen||{};
 $('#rqList').innerHTML=(secs.length>1?`<div class="rqtg"><span class="note">Toca una sección para ver sus requisitos.</span><span class="acts"><button type="button" class="sm" data-act="rqall" data-v="1">Abrir todas</button><button type="button" class="sm" data-act="rqall" data-v="0">Cerrar todas</button></span></div>`:'')+secs.map(g=>{const k=st.rqClase+'|'+g.s,dn=g.a.filter(i=>done.has(i.id)).length,n=g.a.length;
  return `<details class="rqs${sel&&dn===n?' full':''}" data-rqs="${h(k)}"${st.rqOpen[k]?' open':''}><summary><span class="rqsn">${h(g.s)}</span><span class="rqsc">${sel?`<i class="rqsb"><i style="width:${n?dn/n*100:0}%"></i></i><b class="num">${dn}/${n}</b>`:`<span class="note">${n} ${n===1?'requisito':'requisitos'}</span>`}</span></summary><ul class="req">${g.a.map(i=>{const bk=BKREQ(i),ap=sel&&!bk?aprOf(sel.id,i.id):null,pe=sel&&!bk&&!ap&&rqPend(sel.id,i.id),v=bk?null:rqVent(st.rqClase,i.id),hasR=raw.has(i.id),opH=sel&&v&&!hasR?opoAb(sel.id,i.id):'',venc=v&&hy>v.gr&&!hasR&&!opH,lockI=!hasR&&((!dirX&&!v)||venc),mkd=pe?mkOf(sel.id,i.id):'',ptsP=pe?rqPts(st.rqClase,i.id,mkd):0,yo_=sesM(),buy=sel&&venc&&((yo_&&yo_.id===sel.id)||owner||can('secretaria'));const stH=(ap?`<span class="tag ok" title="Aprobó ${h(ap.porN||'')} el ${h(fD(isoD(new Date(n0(ap.t)))))}">&#10004; Requis. Aprobado${ap.pts?' · +'+ap.pts+' pioneros':''}</span>${canA?`<button class="sm" data-act="rqan" data-id="${h(sel.id)}" data-v="${h(i.id)}">Anular</button>`:''}`:'')+(pe?`<span class="tag p">Por aprobar · ${ptsP?'a tiempo (+'+ptsP+')':'sin pioneros'}</span>${canA?`<button class="sm pri" data-act="rqap" data-id="${h(sel.id)}" data-v="${h(i.id)}">Aprobar</button><button class="sm" data-act="rqdev" data-id="${h(sel.id)}" data-v="${h(i.id)}">Devolver</button>`:''}`:'')+(sel&&venc?`<span class="tag no">Ya realizado</span><span class="note rqpl">La clase lo trabajó el ${h(fD(v.f,{day:'numeric',month:'short'}))} y se pasó la fecha. Para que lo evalúen, hay que comprar una oportunidad de ${OPO()} pioneros.</span>${buy?`<button class="sm pri" data-act="rqopo" data-id="${h(sel.id)}" data-v="${h(i.id)}">Comprar oportunidad · ${OPO()} pioneros</button>`:''}`:'')+(opH?`<span class="tag gold">Oportunidad comprada · hasta el ${h(fD(opH,{day:'numeric',month:'short'}))}, sin pioneros</span>`:'')+(!bk&&!ap&&!pe&&!(sel&&venc)&&!opH&&(mark||canA)?(v?`<span class="note rqpl">Plan: ${v.ti==='ta'?'tarea del ':''}${h(fD(v.f,{day:'numeric',month:'short'}))}${hy>v.gr&&!hasR?' · se pasó la fecha':hy>v.lim&&!hasR?' · semana extra, sin pioneros':''}</span>`:`<span class="note rqpl">No está en el plan de clase</span>`):'');return `<li class="${done.has(i.id)?'done':pe?'pend':sel&&venc?'venc':''}"><input type="checkbox" id="rq_${h(i.id)}" data-rq="${h(i.id)}" ${done.has(i.id)||hasR?'checked':''} ${mark&&sel&&!bk&&!ap&&!lockI?'':'disabled'}><label for="rq_${h(i.id)}">${h(i.t)}</label>${bk?`<span class="tag" title="Se marca solo al aprobar el libro">Automático: ${bk==='anio'?'Libro del año':'libro de la clase'}</span>`:''}${mark&&!bk?`<button class="sm" data-act="rqedit" data-id="${h(i.id)}">Editar</button>`:''}${canGuia()?`<button class="sm" data-act="rqguia" data-id="${h(i.id)}">&#128216; Guía</button>`:''}${isLect(i)?lectHtml(st.rqClase,sel):''}${espHint(st.rqClase,i)}${stH?`<div class="rqst">${stH}</div>`:''}${rqDet(i,mark)}</li>`}).join('')}</ul></details>`}).join('')||empty('Esta tarjeta aún no tiene requisitos.');
 $('#rqAdd').hidden=!mark;
 renderSes(mark);renderRqApr();
 const advN=(it.find(i=>/^Avanzada/.test(i.s))||{}).s;const advT=advN?advN.replace(/^Avanzada:?\s*/,''):'';
 const prs=enClase.map(x=>({x,p:progreso(x,st.rqClase)}));
 const bars=(k,kd)=>prs.map(o=>[o.x,o.p[k]?o.p[kd]/o.p[k]:0]).sort((a,b)=>b[1]-a[1]||byName(a[0],b[0])).map(([x,v])=>`<div class="row"><span title="${h(x.nombre)}" class="who2">${av(x,'s')}${h(short(x.nombre))}</span><div class="track"><i style="width:${v*100}%"></i></div><span class="num">${Math.round(v*100)}%</span></div>`).join('');
 const avg=(k,kd)=>prs.length?Math.round(prs.reduce((s,o)=>s+(o.p[k]?o.p[kd]/o.p[k]:0),0)/prs.length*100):0;
 $('#rqProg').innerHTML=prs.length?`<div class="rqav"><div class="rqavh"><b>Avance de clase regular</b><span class="tag ok">${avg('reg','regD')}% en promedio</span></div><p class="note">${h(st.rqClase)} · ${pr0(it,false)} requisitos</p><div class="rows">${bars('reg','regD')}</div></div>
  ${advT?`<div class="rqav adv"><div class="rqavh"><b>Avance de clase avanzada</b><span class="tag p">${avg('adv','advD')}% en promedio</span></div><p class="note">${h(advT)} · ${pr0(it,true)} ${pr0(it,true)===1?'requisito':'requisitos'}</p><div class="rows">${bars('adv','advD')}</div></div>`:''}`:empty(`Asigna la clase ${st.rqClase} a los conquistadores (en Banca, Editar) para ver su avance.`);
 renderClaseEsp(sel);
 renderGrad(advT);
}
const pr0=(it,adv)=>it.filter(i=>/^Avanzada/.test(i.s)===adv).length;
/* graduados: los investidos en la clase elegida (de todos los años) */
function renderGrad(advT){const el=$('#rqGrad');if(!el)return;const c=st.rqClase;
 const gs=S.investidura.filter(i=>i.clase===c&&i.estado==='Investido').map(i=>({i,m:mById(i.mid)})).filter(o=>o.m||o.i.nombreM).sort((a,b)=>String(perOf(b.i)).localeCompare(String(perOf(a.i)))||String((a.m||{}).nombre||a.i.nombreM).localeCompare(String((b.m||{}).nombre||b.i.nombreM),'es'));
 const old=gs.filter(o=>perOf(o.i)&&String(perOf(o.i))<String(P)),gsC=gs.filter(o=>!old.includes(o));
 const reg=gsC.filter(o=>o.i.tipo!=='Avanzada'),adv=gsC.filter(o=>o.i.tipo==='Avanzada');
 const oldH=old.length?`<details class="gold0"${gsC.length?'':' open'}><summary>Graduados de años anteriores (${old.length})</summary><div class="grdo">${old.map(o=>{const m=o.m||{nombre:o.i.nombreM};return `<span class="grdc">${av(m,'s')}${h(short(m.nombre))}<small>${h(perOf(o.i))}${o.i.tipo==='Avanzada'?' · avanzada':''}</small></span>`}).join('')}</div></details>`:'';
 const card=o=>{const m=o.m||{nombre:o.i.nombreM};return `<div class="grd">${av(m,'l')}<b>${h(short(m.nombre))}</b><span class="note">${h(perOf(o.i)||'')}</span></div>`};
 const ins=S.lideres.filter(l=>l.clase===c),enC=S.miembros.filter(m=>pv(m,'clase')===c).length;
 const insH=ins.length?`<div class="panel insc" style="--cc:${CC[c]}"><span class="grk">&#129517; ${ins.length>1?'Instructores':'Instructor(a)'} de la clase ${h(c)}</span>${ins.map(l=>`<div class="insr">${av(l,'l')}<div><h3>${h(fullN(l))}</h3><p class="note">${h(l.cargo||'Instructor(a)')} · Enseña la clase ${h(c)}</p>${l.bio?`<p class="insb">${h(l.bio)}</p>`:''}<p class="insn"><span><b>${enC}</b> ${enC===1?'conquistador':'conquistadores'} en la clase este año</span><span><b>${reg.length}</b> investidos en regular</span><span><b>${adv.length}</b> en avanzada</span></p></div></div>`).join('')}</div>`:(admin||can('secretaria')?`<div class="panel insc"><p class="note" style="margin:0">La clase ${h(c)} aún no tiene instructor asignado. Asígnalo en Directiva → líderes, en “Clase que enseña”.</p></div>`:'');
 el.innerHTML=insH+`<div class="panel grads" style="--cc:${CC[c]}"><div class="head"><div><span class="grk">&#127891; Graduados</span><h2>${pin(c)}Clase ${h(c)}</h2><p>Los conquistadores que ya fueron investidos en esta clase.</p></div><div class="stats sm"><div><b>${reg.length}</b><span>regular</span></div><div><b>${adv.length}</b><span>avanzada</span></div></div></div>
 ${gsC.length?`${reg.length?`<h4>Clase regular</h4><div class="grds">${reg.map(card).join('')}</div>`:''}${adv.length?`<h4>Clase avanzada${advT?': '+h(advT):''}</h4><div class="grds">${adv.map(card).join('')}</div>`:''}`:empty(old.length?'Aún no hay graduados de '+P+' en esta clase.':'Aún no hay graduados registrados en esta clase. Se registran en Actividades → Investidura, con estado “Investido”.')}${oldH}</div>`}
function openReq(id){
 const items=tarjeta(st.rqClase),cur=items.find(i=>i.id===id)||{s:'I. Generales',t:''};
 const secs=[...new Set(items.map(i=>i.s))];
 const f=$('#edf');
 f.innerHTML=`<h3>${id?'Editar':'Nuevo'} requisito de ${h(st.rqClase)}</h3><label for="rqS">Sección<input id="rqS" list="rqSl" value="${h(cur.s)}"><datalist id="rqSl">${secs.map(s=>`<option>${h(s)}</option>`).join('')}</datalist></label><label for="rqT">Requisito<textarea id="rqT">${h(cur.t)}</textarea></label><div class="acts" style="justify-content:space-between"><span>${id?'<button type="button" class="dan" id="edDel">Eliminar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 const save=async list=>act(()=>db.doc('tarjetas/'+SLUG[st.rqClase]).set({clase:st.rqClase,items:list}));
 f.onsubmit=async e=>{e.preventDefault();const s=$('#rqS').value.trim(),t=$('#rqT').value.trim();if(!t)return;
  let list=items.map(i=>({...i}));
  if(id)list=list.map(i=>i.id===id?{...i,s,t}:i);else{const n={id:'x'+Date.now().toString(36),s,t};const last=list.map(i=>i.s).lastIndexOf(s);last<0?list.push(n):list.splice(last+1,0,n)}
  if(await save(list)){$('#ed').close();toast('Requisito guardado')}};
 $('#edX').onclick=()=>$('#ed').close();
 const del=$('#edDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Toca otra vez';return}if(await save(items.filter(i=>i.id!==id))){$('#ed').close();toast('Eliminado')}};
 $('#ed').showModal();
}
function renderEsp(){
 fillSelect($('#esM'),memberOpts('<option value="">Elige</option>'));
 if(!$('#esA').options.length)$('#esA').innerHTML=opts(AREAS);
 if(!$('#esF').value)$('#esF').value=hoy();
 const names=espNames();
 if($('#esDl').options.length!==names.length)$('#esDl').innerHTML=names.map(n=>`<option>${h(n)}</option>`).join('');
 const es=S.especialidades.filter(inP);$('#esTot').textContent=es.length+' en '+P;
 const us=['Todas',...unidades()];
 $('#esPills').innerHTML=us.map(u=>`<button class="${u===st.esU?'on':''}" data-act="esu" data-v="${h(u)}">${u!=='Todas'&&ulogo(u)?`<img class="plg" src="${h(ulogo(u))}" alt="">`:''}${h(u)}</button>`).join('');
 renderEspRk();
 $('#esKPills').innerHTML=['Todas',...CLASES].map(c=>`<button class="${c===st.esK?'on':''}" data-act="esk" data-v="${h(c)}">${c==='Todas'?'Todas las clases':pin(c)+h(c)}</button>`).join('');
 const can=admin||isInst()||can0('secretaria');
 const para=$('#esPara');fillSelect(para,'<option value="">Solo al conquistador elegido</option><option value="sel">Elegir varios</option><option value="club">Todo el club</option>'+unidades().map(u=>`<option value="u:${h(u)}">Unidad ${h(u)}</option>`).join('')+CLASES.map(c=>`<option value="c:${h(c)}">Clase ${h(c)}</option>`).join(''));
 $('#esSelBox').hidden=para.value!=='sel';
 if(para.value==='sel'&&!$('#esSelBox').dataset.on){$('#esSelBox').dataset.on=1;$('#esSelBox').innerHTML=unidades().map(u=>{const ms=S.miembros.filter(x=>pv(x,'unidad')===u).sort(byName);return ms.length?`<fieldset><legend>${h(u)}</legend>${ms.map(x=>`<label class="ck"><input type="checkbox" value="${h(x.id)}">${h(short(x.nombre))}</label>`).join('')}</fieldset>`:''}).join('')}
 if(para.value!=='sel')$('#esSelBox').dataset.on='';
 $('#esMWrap').hidden=para.value!=='';
 const logo=n=>espLogo(n);
 const AC=['#c8102e','#1f6fd1','#1f8a4c','#7b3fa0','#2b6a50','#d9822b','#b8324a','#e2b100','#0f8a8a'];
 const dot=e=>logo(e.nombre)||areaLogo(e.area)||`<i class="esdot" style="background:${AC[Math.max(0,AREAS.indexOf(e.area))%AC.length]}"></i>`;
 const okK=x=>st.esK==='Todas'||pv(x,'clase')===st.esK;
 $('#esList').innerHTML=unidades().filter(u=>st.esU==='Todas'||u===st.esU).map(u=>{const ms=S.miembros.filter(x=>pv(x,'unidad')===u&&okK(x)).sort(byName);if(!ms.length)return '';const cnt=es.filter(e=>ms.some(x=>x.id===e.mid)).length;
  return `<div class="panel"><div class="head" style="margin-bottom:8px"><h3>${h(u)}</h3><span class="tag p">${cnt} ${cnt===1?'especialidad':'especialidades'}</span></div>${ms.map(x=>{const mine=es.filter(e=>e.mid===x.id);const c=pv(x,'clase');return `<div style="padding:8px 0;border-top:1px solid var(--line)"><div class="who2" style="justify-content:space-between"><span class="who2">${av(x,'s')}<b>${h(x.nombre)}</b>${c?pin(c):''}</span><span class="escnt" title="Especialidades">${mine.length}</span></div><div class="chips" style="margin-top:6px">${mine.map(e=>`<span class="chip t" title="${h(e.area)}">${dot(e)}${h(e.nombre)}${can?`<button data-act="esdel" data-id="${h(e.id)}" aria-label="Quitar">×</button>`:''}</span>`).join('')||'<span class="note">Ninguna todavía</span>'}</div></div>`}).join('')}</div>`}).join('')||empty('Sin conquistadores con ese filtro.');
 if(can){const nm=[...new Set([...S.especialidades.map(e=>e.nombre),...S.espeval.map(e=>e.nombre),...S.planesp.map(e=>e.nombre),...S.espcarp.map(e=>e.nombre)].filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
  $('#esLogos').innerHTML=nm.map(n=>{const c=S.espcat.find(x=>x.id===slugU(n));return `<div class="file n"><div class="who2">${logo(n)||'<i class="esdot" style="background:var(--line)"></i>'}<strong>${h(n)}</strong></div><span class="acts"><label class="btn sm">${c&&okUrl(c.img)?'Cambiar':'Subir logo'}<input type="file" accept="image/*" data-esplogo="${h(n)}" hidden></label>${c&&okUrl(c.img)?`<button class="sm" data-act="esplogodel" data-v="${h(n)}">Quitar</button>`:''}</span></div>`}).join('')||empty('Registra especialidades para subir sus logos.');
  $('#esALogos').innerHTML=AREAS.map(a=>{const n='Área: '+a,c=S.espcat.find(x=>x.id===slugU(n)),has=c&&okUrl(c.img);return `<div class="file n"><div class="who2">${areaLogo(a)||'<i class="esdot" style="background:var(--line)"></i>'}<strong>${h(a)}</strong></div><span class="acts"><label class="btn sm">${has?'Cambiar':'Subir logo'}<input type="file" accept="image/*" data-esplogo="${h(n)}" hidden></label>${has?`<button class="sm" data-act="esplogodel" data-v="${h(n)}">Quitar</button>`:''}</span></div>`}).join('')}
}
/* ranking e informe anual de especialidades */
const areaLogo=(a,cls='eslg')=>espLogo('Área: '+a,cls);
function espRank(f=()=>true){const es=S.especialidades.filter(inP),ce={};es.forEach(e=>(ce[e.mid]=ce[e.mid]||[]).push(e));
 const rs=S.miembros.filter(m=>(pv(m,'unidad')||ce[m.id])&&f(m)).map(m=>({m,l:(ce[m.id]||[]).slice().sort((a,b)=>String(a.fecha||'').localeCompare(String(b.fecha||'')))})).sort((a,b)=>b.l.length-a.l.length||byName(a.m,b.m));
 let pos=0,last=-1;rs.forEach((x,i)=>{if(x.l.length!==last){pos=i+1;last=x.l.length}x.pos=x.l.length?pos:null});return rs}
function renderEspRk(){const el=$('#esRk');if(!el)return;const rs=espRank(),con=rs.filter(x=>x.l.length),tot=con.reduce((s,x)=>s+x.l.length,0),staff=admin||isInst()||can('secretaria');
 const ar={};con.forEach(x=>x.l.forEach(e=>{const k=e.area||'Sin área';ar[k]=(ar[k]||0)+1}));const topA=Object.entries(ar).sort((a,b)=>b[1]-a[1])[0];
 const pod=[con[1],con[0],con[2]],mx=Math.max(1,...con.map(x=>x.l.length));
 const pd=(x,k)=>{if(!x)return '<div></div>';const sl=k===1?1:k===0?2:3,c=pv(x.m,'clase');
  return `<div class="pd p${sl}"><div class="pdp">${av(x.m,'xl')}<span class="medal">${x.pos}°</span></div><b>${h(short(x.m.nombre))}</b><span class="note">${h(pv(x.m,'unidad'))}${c?' · '+h(c):''}</span><span class="pdl">${[...new Set(x.l.map(e=>e.nombre))].map(n=>espLogo(n,'eslg')).filter(Boolean).slice(-6).join('')}</span><span class="pdn num">${x.l.length} <small>${x.l.length===1?'especialidad':'especialidades'}</small></span><div class="blk">${x.pos}</div></div>`};
 const row=x=>`<div class="row"><span class="who2" title="${h(x.m.nombre)}"><b class="pos">${x.pos}°</b>${av(x.m,'s')}${h(short(x.m.nombre))}</span><div class="track"><i style="width:${x.l.length/mx*100}%"></i></div><span class="num">${x.l.length}</span></div>`;
 el.innerHTML=`<div class="panel esrk"><div class="head"><div><span class="esrkk">&#127942; Ranking ${h(P)}</span><h2>Los que más especialidades tienen</h2><p>Se actualiza solo cada vez que se registra o aprueba una especialidad.</p></div>${staff?`<div class="acts"><button type="button" class="pri sm" data-act="certesp">&#127891; Certificados</button><button type="button" class="sm" data-act="esinf">&#128196; Informe del año</button><button type="button" class="sm" data-act="escsv">Descargar Excel</button></div>`:''}</div>
 <div class="eskpi"><div><b class="num">${tot}</b><span>especialidades en ${h(P)}</span></div><div><b class="num">${con.length}</b><span>conquistadores con al menos una</span></div><div><b class="num">${rs.length?r1(tot/rs.length):0}</b><span>promedio por conquistador</span></div><div><b class="t">${topA?areaLogo(topA[0])+h(topA[0]):'—'}</b><span>área más trabajada</span></div></div>
 ${con.length?`<div class="podium sm">${pod.map(pd).join('')}</div>${con.length>3?`<div class="rows esrows">${con.slice(3,10).map(row).join('')}</div>`:''}${con.length>10?`<details class="esmore"><summary>Ver a los ${con.length} conquistadores con especialidades</summary><div class="rows esrows">${con.slice(10).map(row).join('')}</div></details>`:''}`:empty('Aún no hay especialidades registradas en '+P+'.')}</div>`}
const fileDl=(txt,name,type)=>{const u=URL.createObjectURL(new Blob([txt],{type}));const l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)};
/* a quiénes incluye el informe: todos, una unidad, una clase o un conquistador; y si solo los que tienen especialidades */
function espSel(o){o=o||{q:'all'};const q=o.q||'all',v=q.slice(2);
 const f=q==='all'?()=>true:q[0]==='u'?m=>pv(m,'unidad')===v:q[0]==='c'?m=>pv(m,'clase')===v:m=>m.id===v;
 let rs=espRank(f);if(o.solo)rs=rs.filter(x=>x.l.length);
 const sub=q==='all'?'Todos los miembros':q[0]==='u'?'Unidad '+v:q[0]==='c'?'Clase '+v:fullN(mById(v));
 const bE={};rs.forEach(x=>x.l.forEach(e=>{const k=norm(e.nombre);const g=bE[k]=bE[k]||{nombre:e.nombre,area:e.area||'',ms:[]};if(!g.area&&e.area)g.area=e.area;if(!g.ms.includes(x.m))g.ms.push(x.m)}));
 const byE=Object.values(bE).sort((a,b)=>b.ms.length-a.ms.length||a.nombre.localeCompare(b.nombre,'es'));
 return {rs,byE,tipo:o.tipo==='e'?'e':'c',sub:sub+(o.tipo==='e'?' · por especialidad':'')+(o.solo&&o.tipo!=='e'?' · solo los que tienen especialidades':''),one:q[0]==='m',slug:(q==='all'?'todos':slugU(sub))+(o.tipo==='e'?'-por-especialidad':'')}}
function espOpts(kind){const f=$('#edf');const us=unidades().filter(u=>S.miembros.some(m=>pv(m,'unidad')===u)),ms=espRank().map(x=>x.m).sort(byName);
 f.innerHTML=`<h3>Informe de especialidades ${h(P)}</h3>
 <label for="eiT">Tipo de informe<select id="eiT"><option value="c">Por conquistador (cuántas tiene cada uno)</option><option value="e">Por especialidad (cuántos sacaron cada especialidad)</option></select></label>
 <label for="eiQ">¿De quiénes?<select id="eiQ"><option value="all">Todos los miembros del club</option><optgroup label="Por unidad">${us.map(u=>`<option value="u:${h(u)}">Unidad ${h(u)}</option>`).join('')}</optgroup><optgroup label="Por clase">${CLASES.map(c=>`<option value="c:${h(c)}">Clase ${h(c)}</option>`).join('')}</optgroup><optgroup label="Por conquistador"><option value="m">Elegir un conquistador…</option></optgroup></select></label>
 <label for="eiM" id="eiMW" hidden>Conquistador<select id="eiM">${ms.map(m=>`<option value="${h(m.id)}">${h(fullN(m))}</option>`).join('')}</select></label>
 <fieldset class="sesck" id="eiSW"><legend>Mostrar</legend><label class="ck"><input type="radio" name="eiS" value="0" checked>A todos los seleccionados (también los que aún no tienen especialidades)</label><label class="ck"><input type="radio" name="eiS" value="1">Solo a los que tienen especialidades</label></fieldset>
 <p class="note" id="eiN" style="margin:0"></p>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="button" id="eiCsv"${kind==='csv'?' class="pri"':''}>Descargar Excel</button><button type="submit"${kind==='csv'?'':' class="pri"'}>Ver, guardar o imprimir (PDF)</button></div>`;
 const get=()=>{const q=$('#eiQ').value;return{q:q==='m'?'m:'+$('#eiM').value:q,solo:f.querySelector('[name=eiS]:checked').value==='1',tipo:$('#eiT').value}};
 const upd=()=>{$('#eiMW').hidden=$('#eiQ').value!=='m';$('#eiSW').hidden=$('#eiT').value==='e';const s=espSel(get()),t=s.rs.reduce((a,x)=>a+x.l.length,0);$('#eiN').textContent=s.tipo==='e'?`Saldrán ${s.byE.length} ${s.byE.length===1?'especialidad':'especialidades'} distintas (${t} en total).`:`Saldrán ${s.rs.length} ${s.rs.length===1?'conquistador':'conquistadores'} con ${t} ${t===1?'especialidad':'especialidades'} en total.`};
 f.onchange=upd;upd();
 f.onsubmit=e=>{e.preventDefault();const o=get();$('#ed').close();espInforme(o)};
 $('#eiCsv').onclick=()=>{const o=get();$('#ed').close();espCSV(o)};$('#edX').onclick=()=>$('#ed').close();
 dlgClean(f);$('#ed').showModal()}
function espCSV(o){const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const S0=espSel(o),rs=S0.rs;
 const L=S0.tipo==='e'?[['Especialidad','Área','Conquistadores que la consiguieron','Nombres'].map(q).join(',')]:[['Puesto','Conquistador','Unidad','Clase','Cantidad de especialidades','Especialidades (fecha)'].map(q).join(',')];
 if(S0.tipo==='e')S0.byE.forEach(g=>L.push([g.nombre,g.area,g.ms.length,g.ms.map(fullN).join(' | ')].map(q).join(',')));else
 rs.forEach(x=>L.push([x.pos||'',fullN(x.m),pv(x.m,'unidad')||'',pv(x.m,'clase')||'',x.l.length,x.l.map(e=>e.nombre+(e.fecha?' ('+fD(e.fecha)+')':'')).join(' | ')].map(q).join(',')));
 fileDl('﻿'+L.join('\r\n'),`informe-especialidades-${P}-${S0.slug}.csv`,'text/csv;charset=utf-8');toast('Informe descargado.')}
function espInforme(o){const S0=espSel(o),rs=S0.rs,con=rs.filter(x=>x.l.length),tot=con.reduce((s,x)=>s+x.l.length,0);const club=($('#clName')||{}).textContent||'Club Emanuel';
 const ar={};con.forEach(x=>x.l.forEach(e=>{const k=e.area||'Sin área';ar[k]=(ar[k]||0)+1}));const ars=Object.entries(ar).sort((a,b)=>b[1]-a[1]),amx=Math.max(1,...ars.map(a=>a[1]));
 const un={};rs.forEach(x=>{const u=pv(x.m,'unidad')||'Sin unidad';const o=un[u]=un[u]||[0,0,0];o[0]++;o[1]+=x.l.length;if(x.l.length)o[2]++});
 const logo=new URL('logo.png',location.href).href,hoyS=new Date().toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric'});
 const html=`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Informe de especialidades ${h(P)} · ${h(club)}</title><style>
 *{box-sizing:border-box}body{font:14px/1.45 system-ui,"Segoe UI",Roboto,Arial,sans-serif;color:#14211b;margin:0;background:#eef2ee}.pg{max-width:900px;margin:0 auto;background:#fff;padding:32px 36px;min-height:100vh}
 header{display:flex;gap:18px;align-items:center;border-bottom:4px solid #1d4d36;padding-bottom:14px}header img{width:72px;height:72px;object-fit:contain}header h1{margin:0;font-size:24px;color:#1d4d36}header p{margin:2px 0 0;color:#55635b}
 .k{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}.k div{border:1px solid #d6ddd8;border-radius:10px;padding:10px 12px;border-top:4px solid #e2b100}.k b{display:block;font-size:24px;color:#1d4d36}.k span{color:#55635b;font-size:12px}
 h2{font-size:16px;color:#1d4d36;margin:22px 0 8px;text-transform:uppercase;letter-spacing:.04em}table{width:100%;border-collapse:collapse}th,td{padding:6px 8px;border-bottom:1px solid #e1e6e2;text-align:left;vertical-align:top}th{background:#1d4d36;color:#fff;font-size:12px;text-transform:uppercase}tbody tr:nth-child(even) td{background:#f6f8f6}
 td.n,th.n{text-align:center;width:60px}.c{font-weight:800;font-size:16px;color:#1d4d36}.top td{background:#fff7d6!important}.es{font-size:12px;color:#34443b}.es span{display:inline-block;background:#eef4ef;border-radius:6px;padding:1px 6px;margin:1px 2px}
 header .sub{font-weight:800;color:#14211b;font-size:16px}.an{display:flex;align-items:center;gap:8px}.al{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none;display:inline-block;background:#e6ece8}.es img{width:16px;height:16px;border-radius:50%;object-fit:cover;vertical-align:-3px;margin-right:3px}
 .two{display:grid;grid-template-columns:1fr 1fr;gap:20px}.bar{display:grid;grid-template-columns:1fr 2fr 30px;gap:8px;align-items:center;margin:4px 0;font-size:13px}.bar i{display:block;height:10px;border-radius:5px;background:#2b6a50}.bar>span:last-child{text-align:right;font-weight:700}
 .fir{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:60px;text-align:center}.fir div{border-top:1px solid #14211b;padding-top:6px}.btns{position:sticky;top:0;display:flex;gap:8px;justify-content:flex-end;padding:10px;background:#1d4d36}.btns button{font:700 14px system-ui;border:0;border-radius:8px;padding:10px 16px;cursor:pointer;background:#e2b100;color:#2a2100}.btns button+button{background:#fff;color:#1d4d36}
 footer{margin-top:24px;color:#7a877f;font-size:11px;text-align:center}@media print{body{background:#fff}.btns{display:none}.pg{padding:0;max-width:none}tr{break-inside:avoid}}@media(max-width:640px){.pg{padding:18px}.k{grid-template-columns:1fr 1fr}.two{grid-template-columns:1fr}}
 </style></head><body><div class="btns"><button onclick="print()">Imprimir o guardar en PDF</button><button onclick="close()">Cerrar</button></div><div class="pg">
 <header><img src="${h(logo)}" alt=""><div><h1>Informe anual de especialidades ${h(P)}</h1><p class="sub">${h(S0.sub)}</p><p>${h(club)} · Emitido el ${h(hoyS)}</p></div></header>
 <div class="k"><div><b>${tot}</b><span>especialidades obtenidas</span></div><div><b>${con.length}</b><span>conquistadores con al menos una</span></div><div><b>${rs.length?r1(tot/rs.length):0}</b><span>promedio por conquistador</span></div><div><b>${ars.length}</b><span>áreas trabajadas</span></div></div>
 <div class="${Object.keys(un).length>1?'two':''}"><div><h2>Por área</h2>${ars.map(([a,n])=>`<div class="bar"><span class="an">${areaLogo(a,'al')||'<i class="al"></i>'}${h(a)}</span><i style="width:${n/amx*100}%"></i><span>${n}</span></div>`).join('')||'<p>Sin datos.</p>'}</div>
 ${Object.keys(un).length>1?`<div><h2>Por unidad</h2>`:'<div hidden>'}<table><thead><tr><th>Unidad</th><th class="n">Miembros</th><th class="n">Con esp.</th><th class="n">Total</th></tr></thead><tbody>${Object.entries(un).sort((a,b)=>b[1][1]-a[1][1]).map(([u,o])=>`<tr><td>${h(u)}</td><td class="n">${o[0]}</td><td class="n">${o[2]}</td><td class="n c">${o[1]}</td></tr>`).join('')}</tbody></table></div></div>
 ${S0.tipo==='e'?`<h2>Especialidades conseguidas: cuántos sacaron cada una</h2><table><thead><tr><th class="n">N°</th><th>Especialidad</th><th>Área</th><th class="n">Cant.</th><th>Conquistadores</th></tr></thead><tbody>${S0.byE.map((g,i)=>`<tr class="${i<3?'top':''}"><td class="n">${i+1}</td><td><span class="an">${espLogo(g.nombre,'al')||areaLogo(g.area,'al')||'<i class="al"></i>'}<b>${h(g.nombre)}</b></span></td><td>${h(g.area||'')}</td><td class="n c">${g.ms.length}</td><td class="es">${g.ms.map(m=>`<span>${h(short(m.nombre))}</span>`).join('')}</td></tr>`).join('')||'<tr><td colspan="5">Sin especialidades.</td></tr>'}</tbody></table>`:''}
 ${S0.tipo==='e'?'<div hidden>':'<div>'}<h2>Especialidades por conquistador</h2><table><thead><tr><th class="n">Puesto</th><th>Conquistador</th><th>Unidad / clase</th><th class="n">Cant.</th><th>Especialidades</th></tr></thead><tbody>
 ${rs.map(x=>`<tr class="${x.pos&&x.pos<=3?'top':''}"><td class="n">${x.pos?x.pos+'°':'—'}</td><td><b>${h(fullN(x.m))}</b></td><td>${h(pv(x.m,'unidad')||'')}${pv(x.m,'clase')?'<br><small>'+h(pv(x.m,'clase'))+'</small>':''}</td><td class="n c">${x.l.length}</td><td class="es">${x.l.map(e=>`<span>${espLogo(e.nombre,'')||areaLogo(e.area,'')}${h(e.nombre)}${e.fecha?' · '+h(fD(e.fecha,{day:'numeric',month:'short'})):''}</span>`).join('')||'—'}</td></tr>`).join('')}</tbody></table>
</div> <div class="fir"><div>Director(a) del club</div><div>Secretaría</div></div><footer>Generado desde la página del ${h(club)}.</footer></div></body></html>`;
 const w=window.open('','_blank');if(!w){fileDl(html,`informe-especialidades-${P}-${S0.slug}.html`,'text/html;charset=utf-8');toast('Se descargó el informe. Ábrelo para imprimirlo o guardarlo en PDF.');return}
 w.document.open();w.document.write(html);w.document.close()}
function renderElec(){
 const lead=admin||!!myLider();const el=S.elecciones.filter(e=>inP(e)&&(e.para!=='Solo la directiva'||lead));const myV=myId?S.votos.find(v=>v.id===myId)||{}:{};
 $('#elList').innerHTML=el.map(e=>{const ops=String(e.opciones||'').split('\n').map(s=>s.trim()).filter(Boolean);const open=e.abierta!=='No';
  const cnt={};S.votos.forEach(v=>{const c=v[e.id];if(c)cnt[c]=(cnt[c]||0)+1});const totV=Object.values(cnt).reduce((a,b)=>a+b,0);
  const res=e.publicado&&e.resultados?e.resultados:(admin?cnt:null);const mx=res?Math.max(1,...Object.values(res).map(n0)):1;
  return `<div class="panel"><div class="price"><h3>${h(e.titulo)}</h3>${e.para==='Solo la directiva'?'<span class="tag p">Solo directiva</span>':''}<span class="tag ${open?'ok':'no'}">${open?'Votación abierta':'Cerrada'}</span></div>${e.desc?`<p class="note" style="white-space:pre-wrap">${h(e.desc)}</p>`:''}
  ${open?`<div class="vote" style="margin-top:12px">${ops.map(o=>`<button class="${myV[e.id]===o?'on':''}" data-act="votar" data-id="${h(e.id)}" data-v="${h(o)}"><span>${h(o)}</span>${myV[e.id]===o?'<span>Tu voto</span>':''}</button>`).join('')}</div>`:''}
  ${res?`<h4>${e.publicado?'Resultados':'Conteo en vivo (solo directiva)'}</h4><div class="rows">${ops.map(o=>`<div class="row"><span title="${h(o)}">${h(o)}</span><div class="track"><i style="width:${n0(res[o])/mx*100}%"></i></div><span class="num">${n0(res[o])}</span></div>`).join('')}</div>`:''}
  <div class="acts adm" style="margin-top:12px"><span class="note">${totV} ${totV===1?'voto':'votos'}</span><button class="sm" data-act="publicar" data-id="${h(e.id)}">Publicar resultados</button><button class="sm" data-act="edit" data-col="elecciones" data-id="${h(e.id)}">Editar</button></div></div>`}).join('')||empty('No hay elecciones en '+P+'. El director puede crear una, por ejemplo “Mejor líder del año”.');
}
function renderArchivos(){
 const cats=['Todo',...new Set(S.archivos.map(a=>a.categoria).filter(Boolean))];
 $('#arCats').innerHTML=cats.map(c=>`<button class="${c===st.arCat?'on':''}" data-act="arcat" data-v="${h(c)}">${h(c)}</button>`).join('');
 $('#arList').innerHTML=S.archivos.filter(a=>st.arCat==='Todo'||a.categoria===st.arCat).sort((a,b)=>n0(b.t)-n0(a.t)).map(a=>`<div class="file">${fileIc}<div><strong>${h(a.titulo)}</strong><small>${h(a.categoria)}${a.size?', '+h(size(a.size)):''}${a.t?', '+h(fT(a.t)):''}</small></div><div class="acts">${okUrl(a.url)?dlA(a.url,a.titulo,"btn sm pri","Descargar"):''}<button class="adm sm" data-act="delar" data-col="archivos" data-id="${h(a.id)}">Quitar</button></div></div>`).join('')||empty('Aún no hay archivos. El director puede subir guías, tarjetas y cuadernillos aquí.');
 $('#enList').innerHTML=S.entregas.filter(inP).sort((a,b)=>n0(b.t)-n0(a.t)).slice(0,40).map(a=>`<div class="file">${fileIc}<div><strong>${h(a.titulo)}</strong><small>${h(a.nombre)}, ${h(fT(a.t))}</small> <span class="tag ${a.estado==='revisado'?'ok':'p'}">${h(a.estado||'pendiente')}</span></div><div class="acts">${okUrl(a.url)?dlA(a.url,a.titulo,"btn sm","Descargar"):''}${a.estado!=='revisado'?`<button class="ins sm pri" data-act="revisar" data-id="${h(a.id)}">Revisado</button>`:''}<button class="adm sm" data-act="delar" data-col="entregas" data-id="${h(a.id)}">Quitar</button></div></div>`).join('')||empty('Sin entregas en este periodo.');
}
const dayN=()=>Math.floor(Date.UTC(...hoy().split('-').map((v,i)=>i===1?v-1:+v))/864e5);
function dayQs(){const qs=S.quiz.slice().sort((a,b)=>String(a.id).localeCompare(String(b.id)));if(!qs.length)return [];const n=qs.length,d=dayN();const i1=(d*2)%n,i2=(d*2+1)%n;return i1===i2?[qs[i1]]:[qs[i1],qs[i2]]}
function renderPreg(){
 const who=buyer(),f=hoy();
 $('#qdWho').innerHTML=who?`Respondiendo como <b>${h(who.nombre)}</b>. Una pregunta y un reto cada día.`:`<span>Entra con tu usuario para ganar pioneros.</span> <button class="sm pri" data-act="login">Iniciar sesión</button>`;
 renderReto();
 $('#qzAdm').innerHTML=`<summary>Preguntas del día agregadas por la directiva (${S.quiz.length}) · en total hay ${qBank().length} preguntas, una por día</summary><div class="list" style="margin-top:10px">${S.quiz.slice().sort((a,b)=>String(a.id).localeCompare(String(b.id))).map(q=>`<div class="file n"><div><strong>${h(q.q)}</strong><small>${h(q.dif||'')}${q.tema?', '+h(q.tema):''}, respuesta ${h(q.ok)}</small></div><button class="sm" data-act="edit" data-col="quiz" data-id="${h(q.id)}">Editar</button></div>`).join('')}</div>`;
 $('#faqList').innerHTML=S.faq.slice().sort((a,b)=>n0(a.orden)-n0(b.orden)).map(q=>`<details class="q"><summary><span>${h(q.p)}</span></summary><div class="ans">${h(q.r)}</div><div class="adm" style="margin-top:8px"><button class="sm" data-act="edit" data-col="faq" data-id="${h(q.id)}">Editar</button></div></details>`).join('')||empty('Aún no hay dudas frecuentes.');
 const temas=['Todo',...new Set(S.preguntas.map(q=>q.tema).filter(Boolean))];
 $('#qTemas').innerHTML=temas.map(c=>`<button class="${c===st.qTema?'on':''}" data-act="qtema" data-v="${h(c)}">${h(c)}</button>`).join('');
 $('#qList').innerHTML=S.preguntas.filter(q=>st.qTema==='Todo'||q.tema===st.qTema).map(q=>`<details class="q"><summary><span>${h(q.pregunta)}</span><span class="tag">${h(q.tema)}${q.puntos?', +'+h(q.puntos):''}</span></summary><div class="ans">${h(q.respuesta)}</div><div class="adm" style="margin-top:8px"><button class="sm" data-act="edit" data-col="preguntas" data-id="${h(q.id)}">Editar</button></div></details>`).join('')||empty('Aún no hay preguntas en el banco.');
 $('#bzList').innerHTML=S.buzon.slice().sort((a,b)=>n0(b.t)-n0(a.t)).slice(0,40).map(b=>`<div class="q"><strong>${h(b.texto)}</strong><div class="note">${h(b.nombre||'Anónimo')}, ${h(fT(b.t))}</div>${b.respuesta?`<div class="ans">${h(b.respuesta)}</div>`:'<span class="tag p">Sin responder</span>'}<div class="adm acts" style="margin-top:8px"><button class="sm" data-act="edit" data-col="buzon" data-id="${h(b.id)}">Responder</button><button class="sm" data-act="delar" data-col="buzon" data-id="${h(b.id)}">Quitar</button></div></div>`).join('')||empty('No hay dudas en el buzón.');
}
function stats(){
 const mv=S.movimientos.filter(inP);
 return {mi:S.miembros.filter(m=>pv(m,'unidad')).length,tot:S.miembros.reduce((s,x)=>s+sal(x),0),ab:mv.filter(x=>x.monto>0).reduce((s,x)=>s+x.monto,0),co:-mv.filter(x=>x.monto<0).reduce((s,x)=>s+x.monto,0),pe:S.pedidos.filter(p=>p.estado==='entregado'&&inP(p)).length,ev:S.eventos.filter(e=>inP(e)&&(e.fecha||'')<hoy()).length,es:S.especialidades.filter(inP).length,inv:S.investidura.filter(i=>inP(i)&&i.estado==='Investido').length};
}
function unitTable(){const u={};S.miembros.forEach(x=>{const k=pv(x,'unidad')||'Sin unidad';u[k]=u[k]||[0,0,0];u[k][0]++;u[k][1]+=rec(x);u[k][2]+=S.especialidades.filter(e=>e.mid===x.id&&inP(e)).length});return Object.entries(u).sort((a,b)=>b[1][1]-a[1][1])}
function renderInf(){
 const s=stats();
 $('#infStats').innerHTML=[[s.mi,'miembros'],[s.tot,'pioneros en circulación'],['+'+s.ab,'pioneros abonados'],['−'+s.co,'pioneros cobrados'],[s.es,'especialidades'],[s.inv,'investidos'],[s.pe,'pedidos entregados'],[s.ev,'actividades realizadas']].map(([v,l])=>`<div><b>${h(v)}</b><span>${h(l)}</span></div>`).join('');
 $('#infTb').innerHTML=unitTable().map(([k,[n,t,e]])=>`<tr><td><b>${h(k)}</b></td><td class="r num">${n}</td><td class="r num">${t}</td><td class="r num">${n?Math.round(t/n):0}</td><td class="r num">${e}</td></tr>`).join('');
 $('#infList').innerHTML=S.informes.filter(inP).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).map(i=>`<details class="q"><summary><span>${h(i.titulo)}</span><span class="tag">${h(i.tipo)}, ${h(fD(i.fecha))}</span></summary><div class="ans">${h(i.contenido)}</div><div class="adm" style="margin-top:8px"><button class="sm" data-act="edit" data-col="informes" data-id="${h(i.id)}">Editar</button></div></details>`).join('')||empty('Aún no hay informes en '+P+'.');
}
function renderTes(){
 const c=S.config;
 const Y=yp();$('#tsQrWho').innerHTML=`<b>${h(Y.tesorero||'Tesorería del club')}</b>${Y.yape?`<span>Yape <a href="tel:${h(String(Y.yape).replace(/\s/g,''))}">${h(Y.yape)}</a></span>`:''}${Y.titular?`<span class="note">A nombre de ${h(Y.titular)}</span>`:''}${Y.nota?`<span class="note">${h(Y.nota)}</span>`:''}`;
 renderPlanes(c);$('#tsNota').textContent=c.pagosNota||'';$('#tsNota').hidden=!c.pagosNota;
 const cu=S.cuotas.filter(inP).sort((a,b)=>(a.vence||'').localeCompare(b.vence||''));
 $('#tsCuotas').innerHTML=cu.map(x=>`<li><div><b>${h(x.concepto)}</b>${x.vence?`<small class="note"> vence ${h(fD(x.vence,{day:'numeric',month:'short'}))}</small>`:''}${x.desc?`<p class="note">${h(x.desc)}</p>`:''}</div><span class="num">${soles(x.monto)}</span><button class="adm sm" data-act="edit" data-col="cuotas" data-id="${h(x.id)}">Editar</button></li>`).join('')||`<li class="note">Aún no hay cuotas publicadas para ${h(P)}.</li>`;
 const m=me();$('#tsMine').innerHTML=m?`Si pagas por Yape, escribe en el mensaje: <b>${h(m.nombre)}</b> y el concepto. La tesorería lo registra.`:'Al pagar por Yape, escribe en el mensaje el nombre del conquistador y el concepto.';
 if(m){const mp=S.pagos.filter(p=>inP(p)&&p.mid===m.id);$('#tsMine').innerHTML+=mp.length?`<span style="display:block;margin-top:6px">Pagos de ${h(short(m.nombre))}: ${mp.map(p=>`${h(p.concepto)} <span class="tag ${p.estado==='Pendiente'?'p':'ok'}">${h(p.estado)}</span>`).join(' ')}</span>`:''}
 if(!can('tesoreria'))return;
 const pg=S.pagos.filter(inP).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||n0(b.t)-n0(a.t));
 const cob=pg.filter(p=>p.estado==='Pagado').reduce((s,p)=>s+n0(p.monto),0),pen=pg.filter(p=>p.estado==='Pendiente').reduce((s,p)=>s+n0(p.monto),0);
 const reg=S.registro.filter(r=>r.estado!=='Archivada');
 $('#tsCuotas').querySelectorAll('[data-col="cuotas"]').forEach(b=>b.classList.remove('adm'));
 $('#tsStats').innerHTML=[[soles(cob),'cobrado en '+P],[soles(pen),'pendiente'],[pg.length,'pagos registrados'],[reg.length,'fichas de inscripción']].map(([v,l])=>`<div><b>${h(v)}</b><span>${h(l)}</span></div>`).join('');
 fillSelect($('#tsCu'),'<option value="">Elige un concepto</option>'+cu.map(x=>`<option value="${h(x.id)}">${h(x.concepto)} (${soles(x.monto)})</option>`).join(''));
 const sc=cu.find(x=>x.id===$('#tsCu').value);
 $('#tsChk').innerHTML=sc?unidades().map(u=>{const ms=S.miembros.filter(x=>pv(x,'unidad')===u).sort(byName);if(!ms.length)return '';
  return `<h4>${h(u)}</h4><ul class="ppl">${ms.map(x=>{const p=pg.find(y=>y.mid===x.id&&(y.cid===sc.id||y.concepto===sc.concepto));
   return `<li><span class="who2">${av(x,'s')}${h(x.nombre)}</span><span class="acts">${p?`<span class="tag ${p.estado==='Pendiente'?'p':'ok'}">${h(p.estado)}${p.metodo?', '+h(p.metodo):''}</span>`:`<button class="sm pri" data-act="pago" data-id="${h(x.id)}" data-v="Yape">Yape</button><button class="sm" data-act="pago" data-id="${h(x.id)}" data-v="Efectivo">Efectivo</button><button class="sm" data-act="pago" data-id="${h(x.id)}" data-v="Exonerado">Exonerar</button>`}</span></li>`}).join('')}</ul>`}).join(''):empty('Elige un concepto para ver quién ya pagó.');
 $('#tsTb').innerHTML=pg.slice(0,150).map(p=>{const x=mById(p.mid);return `<tr><td>${h(fD(p.fecha,{day:'numeric',month:'short'}))}</td><td>${h(x?x.nombre:p.nombreM)}</td><td>${h(p.concepto)}</td><td>${h(p.metodo)}</td><td><span class="tag ${p.estado==='Pendiente'?'p':p.estado==='Pagado'?'ok':''}">${h(p.estado)}</span></td><td class="r num">${soles(p.monto)}</td><td class="r">${p.estado==='Pagado'?`<button class="sm pri" data-act="boleta" data-id="${h(p.id)}">Boleta</button> `:''}<button class="sm" data-act="edit" data-col="pagos" data-id="${h(p.id)}">Editar</button>${admin||can('director')?` <button class="sm" data-act="pagodel" data-id="${h(p.id)}">Eliminar</button>`:''}</td></tr>`}).join('')||`<tr><td colspan="7">${empty('Aún no hay pagos registrados en '+P+'.')}</td></tr>`;
 const eR=r=>r.estado||'Nueva',ord={Nueva:0,Revisada:1,Aprobada:2,Rechazada:3,Archivada:4};
 $('#tsReg').innerHTML=S.registro.slice().sort((a,b)=>n0(ord[eR(a)])-n0(ord[eR(b)])||n0(b.t)-n0(a.t)).map(r=>{const e=eR(r),ab=e==='Nueva'||e==='Revisada',pag=r.inscripcion==='Pagada'||r.inscripcion==='Exonerada',dup=r.nuevo&&!r.mid&&S.miembros.find(x=>norm(x.nombre)===norm(r.nombre)||norm(fullN(x))===norm(r.nombre));
  return `<div class="file n" style="align-items:start"><div><strong>${h(r.nombre)}</strong> <span class="tag ${e==='Aprobada'?'ok':e==='Nueva'?'p':e==='Rechazada'?'no':''}">${h(e)}</span><small>${h([dup?'YA ESTÁ REGISTRADO en el club: solo actualiza sus datos':r.nuevo===false?'Ya está en el club':r.nuevo?'Conquistador nuevo':'',r.nac&&'nació '+fD(r.nac),r.unidad&&'unidad '+r.unidad,r.clase&&'clase '+r.clase].filter(Boolean).join(', '))}</small><small>${h([(r.parentesco||'Apoderado')+': '+(r.apoderado||''),r.telefono,r.correo].filter(Boolean).join(', '))}</small>${saludReg(r)?`<p class="note" style="margin:4px 0 0"><b>Salud:</b> ${h(saludReg(r))}</p>`:''}${r.nota?`<p class="note" style="margin:4px 0 0"><b>Nota:</b> ${h(r.nota)}</p>`:''}${okUrl(r.yapeImg)?`<img class="cpimg" src="${h(r.yapeImg)}" alt="Yape de la inscripción" data-act="cpz" title="Toca para ampliar" style="margin-top:6px">`:''}<div class="acts" style="margin-top:6px"><span class="tag">Plan ${h(r.plan||'Regular')}</span><span class="tag">${h(r.metodo||'Yape')}</span><span class="tag ${pag?'ok':'p'}">Inscripción ${h((r.inscripcion||'pendiente').toLowerCase())}</span></div></div>
  <div class="acts">${ab?`<button class="sm pri" data-act="apr" data-id="${h(r.id)}">Revisar y aprobar</button><button class="sm" data-act="aprno" data-id="${h(r.id)}">No es válido</button>`:r.apo&&apoCr(r.apo)?`${pag&&e==='Aprobada'?`<button class="sm pri" data-act="boleta" data-id="ins${h(r.id)}">Boleta</button>`:''}<button class="sm" data-act="apoenv" data-id="${h(r.apo)}">Enviar usuario</button>`:''}<button class="sm" data-act="edit" data-col="registro" data-id="${h(r.id)}">Editar</button></div></div>`}).join('')||empty('Aún no hay registros. Los padres los envían desde «Inscripción y pago» en la página de ingreso.');
 renderApo();
}
/* ---------- miembros (solo directiva) ---------- */
const isDir=()=>admin||can('tesoreria')||can('secretaria');
const priv=id=>S.privados.find(x=>x.id===id)||{};
function canSalud(){return !!(owner||can('director')||can('secretaria'))}
const saludDe=id=>{if(!canSalud())return '';const s=(S.salud||[]).find(x=>x.id===id)||(S.salud||[]).find(x=>x.mid===id);return (s&&s.t)||priv(id).salud||''};
const saludDoc=id=>canSalud()?((S.salud||[]).find(x=>x.id===id)||{}):{};
const saludReg=r=>{if(!canSalud())return '';const s=(S.salud||[]).find(x=>x.id==='reg_'+r.id);return (s&&s.t)||r.salud||''};
let saludMigRun=false;
async function saludMig(){if(!owner||!db||saludMigRun||(S.config||{}).saludMig||!S.privados.length)return;saludMigRun=true;
 try{const del=firebase.firestore.FieldValue.delete();let n=0;for(const p of S.privados){if(p.salud===undefined)continue;if(String(p.salud).trim()){await db.doc('salud/'+p.id).set({t:String(p.salud),mid:p.id,ts:Date.now()},{merge:true});n++}await db.doc('privados/'+p.id).update({salud:del})}
  for(const r of S.registro||[]){if(r.salud===undefined)continue;if(String(r.salud).trim()){await db.doc('salud/reg_'+r.id).set({t:String(r.salud),mid:r.mid||'',ts:Date.now()},{merge:true});n++}await db.doc('registro/'+r.id).update({salud:del})}
  await db.doc('club/config').set({saludMig:Date.now()},{merge:true});if(n)toast('Datos de salud protegidos: ahora solo los ven los directores y la secretaría.')}catch(e){console.warn('salud',e);saludMigRun=false}}
const privP=id=>((priv(id).p||{})[P])||{};
function renderMiembros(){if(!isDir())return;$('#miP').textContent=P;
 fillSelect($('#miU'),'<option value="">Todas las unidades</option>'+unidades().map(u=>`<option>${h(u)}</option>`).join('')+'<option value="-">Sin unidad</option>');
 const q=norm($('#miQ').value),uf=$('#miU').value,ff=$('#miF').value;
 const all=S.miembros.slice().sort((a,b)=>String(pv(a,'unidad')||'~').localeCompare(String(pv(b,'unidad')||'~'))||byName(a,b));
 const act2=all.filter(m=>pv(m,'unidad'));
 $('#miStats').innerHTML=[[act2.length,'miembros en '+P],[act2.filter(m=>privP(m.id).seguro==='Sí').length,'con seguro'],[act2.filter(m=>['Pagada','Exonerada'].includes(privP(m.id).inscripcion)).length,'inscripción pagada'],[act2.filter(m=>!pv(m,'clase')).length,'sin clase']].map(([v,l])=>`<div><b>${h(v)}</b><span>${h(l)}</span></div>`).join('');
 const sel=(attr,id,arr,v,lab)=>`<select ${attr}="${h(id)}" aria-label="${lab}">${arr.map(x=>`<option value="${h(x)}"${x===(v||'')?' selected':''}>${h(x||'—')}</option>`).join('')}</select>`;
 const pag=m=>['Pagada','Exonerada'].includes(privP(m.id).inscripcion);
 const ms=all.filter(m=>(!q||norm(fullN(m)).includes(q))&&(!uf||(uf==='-'?!pv(m,'unidad'):pv(m,'unidad')===uf))&&(!ff||(ff==='ns'&&privP(m.id).seguro!=='Sí')||(ff==='ni'&&!pag(m))||(ff==='nc'&&!pv(m,'clase'))));
 $('#miTb').innerHTML=ms.map(m=>{const pp=privP(m.id),pr=priv(m.id),c=pv(m,'clase');
  return `<tr><td><span class="who2">${av(m,'s')}<span><b title="${h(fullN(m))}">${h(m.nombre)}</b>${edadDe(pr.nac)?` <span class="tag">${edadDe(pr.nac)} años</span>`:''}${pr.telefono||pr.apoderado?`<br><span class="note">${h([pr.apoderado,pr.telefono].filter(Boolean).join(', '))}</span>`:''}</span></span></td>
  <td>${sel('data-mu',m.id,['',...unidades()],pv(m,'unidad'),'Unidad')}</td><td><span class="mic">${c?pin(c):''}${sel('data-mc',m.id,['',...CLASES],c,'Clase')}</span></td>
  <td>${sel('data-mp',m.id,['','Sí','No','En trámite'],pp.seguro,'Seguro')}</td><td>${sel('data-mi',m.id,['','Pagada','Pendiente','Exonerada'],pp.inscripcion,'Inscripción')}</td><td>${sel('data-mpl',m.id,['','Regular','Plus'],pp.plan,'Plan')}</td>
  <td class="r"><button class="sm" data-act="mficha" data-id="${h(m.id)}">Ficha</button>${canInh()?` <button class="sm" data-act="minh" data-id="${h(m.id)}">Inhabilitar</button>`:''}</td></tr>`}).join('')||`<tr><td colspan="7">${empty('Nadie con ese filtro.')}</td></tr>`;
 renderInh()}
const canInh=()=>admin||can('director');
function renderInh(){const el=$('#miInh');if(!el)return;const xs=(S.miembrosInh||[]).slice().sort(byName);el.innerHTML=xs.length?`<div class="panel mt"><h3>Miembros inhabilitados (${xs.length})</h3><p class="note">No salen en el ranking, la banca ni las listas. Sus pioneros se repartieron entre su unidad; al habilitarlo vuelven a él y se descuentan de quienes los recibieron.</p><ul class="ppl">${xs.map(m=>{const i=m.inh||{};return `<li><span class="who2">${av(m,'s')}<span><b>${h(m.nombre)}</b><br><span class="note">${h(i.u||'')}${i.monto?' · '+n0(i.monto)+' pioneros repartidos ('+h(i.per||'')+')':''}</span></span></span>${canInh()?`<button class="sm pri" data-act="mhab" data-id="${h(m.id)}">Habilitar</button>`:''}</li>`}).join('')}</ul></div>`:''}
async function inhabM(id){const m=mAny(id);if(!m||!canInh())return;const u=pv(m,'unidad'),X=Math.max(0,Math.round(sal(m))),otros=S.miembros.filter(x=>x.id!==id&&u&&pv(x,'unidad')===u),rep={};
 if(X&&otros.length){const q=Math.floor(X/otros.length);let r=X-q*otros.length;otros.forEach(o=>{rep[o.id]=q+(r>0?1:0);if(r>0)r--});await ajustar(id,-X,'Inhabilitado: sus pioneros se repartieron en la unidad '+u);for(const [k,v] of Object.entries(rep))if(v)await ajustar(k,v,'Reparto de pioneros de '+m.nombre+' (inhabilitado)')}
 await db.doc('miembros/'+id).update({inactivo:true,inh:{per:P,monto:otros.length?X:0,rep:otros.length?rep:{},u,t:Date.now(),por:keyN(myKey())}});toast(otros.length&&X?`${m.nombre} inhabilitado. ${X} pioneros repartidos entre ${otros.length} de ${u}.`:`${m.nombre} inhabilitado.`)}
async function habM(id){const m=mAny(id);if(!m||!canInh())return;const i=m.inh||{};if(i.monto&&i.per&&String(i.per)!==String(P)){toast('Cambia al periodo '+i.per+' para habilitarlo (ahí se hizo el reparto).');return}
 for(const [k,v] of Object.entries(i.rep||{}))if(v&&mById(k))await ajustar(k,-v,'Devolución de pioneros a '+m.nombre+' (habilitado otra vez)');if(i.monto)await ajustar(id,n0(i.monto),'Habilitado otra vez: recupera sus pioneros');
 await db.doc('miembros/'+id).update({inactivo:false,inh:null});toast(m.nombre+' habilitado otra vez.')}
function openFicha(id){const m=mById(id);if(!m)return;const pr=priv(id);const f=$('#edf');
 f.innerHTML=`<h3>Ficha de ${h(fullN(m))}</h3><p class="note">Datos privados: solo la directiva los ve.${canSalud()?' La salud solo la ven los directores y la secretaría.':''}</p>
 <div class="cols"><label for="fiN">Fecha de nacimiento<input type="date" id="fiN" value="${h(pr.nac)}"></label><label for="fiA">Padre, madre o apoderado<input id="fiA" value="${h(pr.apoderado)}"></label><label for="fiT">Teléfono<input id="fiT" type="tel" value="${h(pr.telefono)}"></label></div>
 <div class="cols"><label for="fiD">DNI<input id="fiD" inputmode="numeric" value="${h(pr.dni)}"></label><label for="fiC">Talla de polo<input id="fiC" value="${h(pr.camiseta)}"></label><label for="fiB">Bautizado<select id="fiB">${opts(['','Sí','No'],pr.bautizado||'')}</select></label><label for="fiE">Correo del apoderado<input id="fiE" type="email" value="${h(pr.correo)}"></label></div>
 ${canSalud()?`<div class="cols"><label for="fiSe">Seguro de salud<input id="fiSe" value="${h(saludDoc(id).seguro)}" placeholder="SIS, EsSalud…"></label><label for="fiSa">Tipo de sangre<input id="fiSa" value="${h(saludDoc(id).sangre)}" placeholder="O+"></label></div><label for="fiS">Alergias o condición de salud<textarea id="fiS">${h(saludDe(id))}</textarea></label>`:''}<label for="fiO">Notas de la directiva<textarea id="fiO">${h(pr.nota)}</textarea></label>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const g=k=>$('#fi'+k).value.trim();if(await act(async()=>{await db.doc('privados/'+id).update({nac:g('N'),apoderado:g('A'),telefono:g('T'),nota:g('O'),dni:g('D'),camiseta:g('C'),bautizado:$('#fiB').value,correo:g('E')});if(canSalud()&&$('#fiS'))await db.doc('salud/'+id).set({t:g('S'),seguro:g('Se'),sangre:g('Sa'),mid:id,ts:Date.now()},{merge:true})})){$('#ed').close();toast('Ficha guardada.')}};
 $('#ed').showModal()}
let profiles={};
async function renderAjustes(){
 if(!owner)return;
 fillSelect($('#ajFrom'),periodos().filter(p=>p!==P).map(p=>`<option>${h(p)}</option>`).join(''));
 const sol=S.solicitudes.filter(s=>s.estado!=='aprobado');
 if(user&&sol.length){try{const need=sol.map(s=>s.id).filter(id=>!profiles[id]);if(need.length){const r=await user.profiles(need);Object.assign(profiles,r||{})}}catch(e){}}
 $('#ajSol').innerHTML=sol.map(s=>{const acc=(profiles[s.id]&&profiles[s.id].name)||'';const lid=s.tipo==='lider';
  return `<div class="file n" style="align-items:start"><div><strong>${h(s.nombre)}</strong><small>${lid?'Líder: '+h(s.rol||'')+(s.clase?', '+h(s.clase):'')+(s.unidad?', unidad '+h(s.unidad):''):'Conquistador'+(s.unidad?', unidad '+h(s.unidad):'')+(s.clase?', '+h(s.clase):'')}${acc?', cuenta de '+h(acc):''}</small>
  <label style="margin-top:8px" for="ln_${h(s.id)}">Vincular con<select id="ln_${h(s.id)}">${lid?'<option value="">Crear líder nuevo</option>'+S.lideres.map(l=>`<option value="${h(l.id)}"${String(fullN(l)).toLowerCase()===String(s.nombre).toLowerCase()?' selected':''}>${h(l.nombre)}</option>`).join(''):memberOpts('<option value="">Crear conquistador nuevo</option>')}</select></label></div>
  <div class="acts"><button class="sm pri" data-act="solok" data-id="${h(s.id)}">Aprobar</button><button class="sm" data-act="solno" data-id="${h(s.id)}">Rechazar</button></div></div>`}).join('')||empty('No hay solicitudes pendientes.');
 sol.forEach(s=>{if(s.tipo!=='lider'){const sel=$('#ln_'+CSS.escape(s.id));const m=S.miembros.find(x=>String(fullN(x)).toLowerCase()===String(s.nombre).toLowerCase());if(sel&&m)sel.value=m.id}});
 const cr=(tipo,id)=>S.credenciales.find(c=>c.tipo===tipo&&c.ref===id);
 const cell=(tipo,id)=>{const c=cr(tipo,id);return c?`<td><code>${h(c.usuario)}</code></td><td><code>${h(c.clave)}</code></td>`:'<td colspan="2"><span class="note">Sin usuario</span></td>'};
 const ls2=S.lideres.slice().sort((a,b)=>n0(a.orden)-n0(b.orden)||byName(a,b));
 $('#usLid').innerHTML=ls2.map(l=>{const p=Array.isArray(l.permisos)?l.permisos:[];return `<tr><td><b>${h(l.nombre)}</b><br><span class="note">${h(l.cargo||l.rol||'')}</span></td>${cell('l',l.id)}<td><div class="perms">${Object.keys(PERM).map(k=>`<label class="ck"><input type="checkbox" data-perm="${h(l.id)}" value="${k}"${p.includes(k)?' checked':''}>${h(PERML[k])}</label>`).join('')}${p.includes('consejero')?`<select data-puni="${h(l.id)}" aria-label="Unidad que acompaña" style="max-width:160px">${opts(['',...unidades()],l.unidad||'')}</select>`:''}${p.includes('requisitos')?`<select data-pclase="${h(l.id)}" aria-label="Clase que enseña" style="max-width:160px">${opts(['',...CLASES],l.clase||'')}</select>`:''}</div></td><td class="r"><button class="sm" data-act="gencred" data-v="l" data-id="${h(l.id)}">${cr('l',l.id)?'Nueva clave':'Generar'}</button></td></tr>`}).join('');
 $('#usMem').innerHTML=S.miembros.filter(m=>pv(m,'unidad')).sort((a,b)=>String(pv(a,'unidad')).localeCompare(String(pv(b,'unidad')))||byName(a,b)).map(m=>`<tr><td><b>${h(m.nombre)}</b><br><span class="note">${h(pv(m,'unidad'))}${pv(m,'clase')?', '+h(pv(m,'clase')):''}</span></td>${cell('m',m.id)}<td class="r"><button class="sm" data-act="gencred" data-v="m" data-id="${h(m.id)}">${cr('m',m.id)?'Nueva clave':'Generar'}</button></td></tr>`).join('');
 const falt=S.miembros.filter(m=>pv(m,'unidad')&&!cr('m',m.id)).length+S.lideres.filter(l=>!cr('l',l.id)).length;
 $('#usFalt').textContent=falt?`Faltan ${falt} usuarios por generar.`:'Todos tienen usuario.';
}
/* ---------- usuarios y contraseñas ---------- */
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z ]/g,' ').trim();
function mkUser(nombre,taken){const w=norm(String(nombre).replace(/\(.*?\)/g,'')).split(/\s+/).filter(Boolean);let b=(w[0]||'usuario')+(w[1]?w[1][0]:'');let u=b,i=2;while(taken.has(u))u=b+(i++);taken.add(u);return u}
const CLW=['pino','cedro','roble','monte','lago','rio','sol','luna','nube','faro','roca','valle','cima','llama','brujula','tienda','fogata','nudo','mapa','senda'];
const mkPass=()=>{const a=new Uint32Array(2);crypto.getRandomValues(a);return CLW[a[0]%CLW.length]+String(1000+a[1]%9000)};
async function genCred(tipo,id,obj){const x=(tipo==='m'?mById(id):S.lideres.find(l=>l.id===id))||obj;if(!x)return;
 const old=S.credenciales.find(c=>c.tipo===tipo&&c.ref===id);const taken=new Set(S.cuentas.map(c=>c.id));
 const u=old?old.usuario:mkUser(fullN(x),taken);const clave=mkPass();const salt=Math.random().toString(36).slice(2,10);
 let uid=null;if(FB){uid=await BK.createAccount(u,clave,old&&old.clave);await db.doc('roles/'+uid).set({tipo,ref:id,u})}
 await db.doc('cuentas/'+u).set({...(FB?{}:{s:salt,h:await sha(salt+clave)}),tipo,ref:id,n:fullN(x),...(uid?{uid}:{})});
 await db.doc('credenciales/'+u).set({usuario:u,clave,tipo,ref:id,nombre:fullN(x),t:Date.now()});return {u,clave}}
function showCred(n,c){const f=$('#edf');f.innerHTML=`<h3>Usuario creado</h3><p>Para <b>${h(n)}</b>:</p><p>Usuario: <code>${h(c.u)}</code><br>Contraseña: <code>${h(c.clave)}</code></p><p class="note">También queda en Acceso → Usuarios y contraseñas. Entrégaselo en privado.</p><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="edX">Listo</button></div>`;$('#edX').onclick=()=>$('#ed').close();f.onsubmit=e=>e.preventDefault();$('#ed').showModal()}
function openLogin(){const f=$('#edf');
 f.innerHTML=`<h3>Iniciar sesión</h3><p class="note">Usa el usuario y la contraseña que te dio la directiva del club.</p><label for="lgU">Usuario<input id="lgU" autocomplete="username" autocapitalize="none" required></label><label for="lgP">Contraseña<input id="lgP" type="password" autocomplete="current-password" required></label><p class="minus" id="lgE" role="alert"></p><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Entrar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=e=>{e.preventDefault();entrar($('#lgU').value,$('#lgP').value,$('#lgE'),f.querySelector('[type=submit]'),()=>$('#ed').close())};
 $('#ed').showModal();setTimeout(()=>$('#lgU').focus(),50)}
function logout(){ls('club-own','');if(FB&&esVis()){const k=ses.id;ls('club-ses','');ls('club-yo','');Promise.resolve(db&&myId?db.doc('roles/'+myId).delete():0).catch(()=>{}).then(()=>BK.deleteSelf()).then(()=>BK.logout()).then(()=>location.reload(),()=>location.reload());return}if(FB){ls('club-ses','');ls('club-yo','');try{localStorage.removeItem('club-ses')}catch(e){}BK.logout().then(()=>location.reload());return}ses=null;ls('club-ses','');try{localStorage.removeItem('club-ses')}catch(e){}if(!(myId&&S.miembros.find(m=>m.uid===myId))){yo='';ls('club-yo','')}toast('Sesión cerrada.');render()}
/* pioneros que ya están comprometidos: pedidos por aprobar y pujas que va ganando en subastas abiertas */
const comprom=(m,sin)=>pedBil(m).filter(p=>p.estado==='pend').reduce((t,p)=>t+n0(p.monto),0)+(S.pedidos||[]).filter(p=>p.mid===m.id&&p.estado==='pendiente'&&inP(p)).reduce((t,p)=>t+n0(p.precio),0)+S.subasta.filter(x=>x.id!==sin&&x.estado!=='cerrada'&&inP(x)).reduce((t,x)=>{const tp=S.pujas.filter(p=>p.sid===x.id).sort((a,b)=>n0(b.monto)-n0(a.monto))[0];return t+(tp&&tp.mid===m.id?n0(tp.monto):0)},0);
const dispo=(m,sin)=>Math.max(0,dig(m)-comprom(m,sin));
const buyer=()=>sesM()||(myId&&S.miembros.find(m=>m.uid===myId))||(admin?me():null)||null;

/* ---------- requisitos: detalles, comentarios y lo trabajado ---------- */
const rqKey=rid=>SLUG[st.rqClase]+'_'+rid;
st.rqOpen=new Set();
function rqDet(i,mark){const d=S.reqinfo.find(x=>x.id===rqKey(i.id))||{};const cm=S.comentarios.filter(c=>c.clase===st.rqClase&&c.rid===i.id).sort((a,b)=>n0(a.t)-n0(b.t));
 const adj=(d.adj||[]).filter(a=>okUrl(a.url));const has=d.det||okUrl(d.img)||d.esp||adj.length;
 return `<details class="rqd" data-rqd="${h(i.id)}"${st.rqOpen.has(i.id)?' open':''}><summary>${has?'Explicación':'Detalles'}${adj.length?', '+adj.length+' archivos':''} · ${cm.length} ${cm.length===1?'comentario':'comentarios'}</summary>
 ${d.esp?`<p><b>Especialidad:</b> ${h(d.esp)}</p>`:''}${d.det?`<p style="white-space:pre-wrap">${h(d.det)}</p>`:''}${okUrl(d.img)?`<img class="rqimg" src="${h(d.img)}" alt="">`:''}
 ${adj.length?`<div class="acts">${(d.adj||[]).map((a,ix)=>okUrl(a.url)?`<span class="acts" style="gap:4px">${dlA(a.url,a.n)}${canQuit(st.rqClase)?`<button type="button" class="sm" data-act="rqadel" data-id="${h(i.id)}" data-i="${ix}" aria-label="Quitar ${h(a.n||'archivo')}">Quitar</button>`:''}</span>`:'').join('')}</div>`:''}
 ${okUrl(d.img)&&canQuit(st.rqClase)?`<div class="acts"><button type="button" class="sm" data-act="rqidel" data-id="${h(i.id)}">Quitar la foto</button></div>`:''}
 ${!has&&!mark?'<p class="note">El instructor aún no añadió una explicación.</p>':''}
 ${mark?`<div class="acts"><button class="sm" data-act="rqdet" data-id="${h(i.id)}">Editar explicación</button><label class="btn sm">Subir foto<input type="file" accept="image/*" data-rqimg="${h(i.id)}" hidden></label><select data-rqadjn="${h(i.id)}" aria-label="Tipo de archivo" style="max-width:130px;min-height:36px;padding:4px 8px">${opts(['Ficha','Examen','Práctica','Foto','Otro'])}</select><label class="btn sm">Adjuntar archivo<input type="file" data-rqadj="${h(i.id)}" hidden></label></div>`:''}
 <div class="cms">${cm.map(c=>`<div class="cm"><b>${h(c.nombre||'Anónimo')}</b> <span class="note">${h(fT(c.t))}</span><p>${h(c.texto)}</p>${mark?`<button class="sm" data-act="cmdel" data-id="${h(c.id)}">Quitar</button>`:''}</div>`).join('')}</div>
 <div class="cmf"><textarea data-cmt="${h(i.id)}" rows="4" placeholder="Escribe un comentario o una duda" aria-label="Comentario"></textarea><button class="sm pri" data-act="cmgo" data-id="${h(i.id)}">Enviar</button></div></details>`}
function renderSes(mark){const c=st.rqClase,ss=S.sesiones.filter(s=>s.clase===c).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||n0(b.t)-n0(a.t));
 const it=tarjeta(c);const card=(s,big)=>{const items=(s.items||[]).map(id=>it.find(i=>i.id===id)).filter(Boolean);const g=[];items.forEach(i=>{let x=g.find(y=>y.s===i.s);if(!x){x={s:i.s,a:[]};g.push(x)}x.a.push(i)});
  return `<div class="${big?'ses top':'ses'}"><div class="price"><h3>${big?'Lo trabajado el ':''}${h(fD(s.fecha,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}</h3>${s.autor?`<span class="tag">${h(s.autor)}</span>`:''}</div>
  ${g.length?`<div class="sesreq">${g.map(x=>`<p><b>${h(x.s)}:</b> ${x.a.map(i=>h(i.t)).join('; ')}</p>`).join('')}</div>`:''}
  ${s.actividad?`<p><b>Actividad:</b> ${h(s.actividad)}</p>`:''}${s.tarea||s.comentario||(s.adj||[]).length||(s.tareaItems||[]).length?`<div class="tarea"><p><b>Tarea para la casa${s.tarea?':':''}</b> ${h(s.tarea||'')}</p>${(s.tareaItems||[]).length?`<ul class="tkl">${s.tareaItems.map(id=>it.find(i=>i.id===id)).filter(Boolean).map(i=>`<li><b>${h(i.s)}:</b> ${h(i.t)}</li>`).join('')}</ul>`:''}${s.comentario?`<p><b>Indicaciones del instructor:</b> ${h(s.comentario)}</p>`:''}${(s.adj||[]).filter(a=>okUrl(a.url)).length?`<p class="note" style="margin:6px 0 4px">Toca para descargar:</p><div class="acts">${(s.adj||[]).map((a,ix)=>okUrl(a.url)?`<span class="acts" style="gap:4px">${dlA(a.url,a.n)}${canQuit(s.clase)?`<button type="button" class="sm" data-act="sesadel" data-id="${h(s.id)}" data-i="${ix}" aria-label="Quitar">Quitar</button>`:''}</span>`:'').join('')}</div>`:''}</div>`:''}
  ${(s.fotos||[]).filter(okUrl).length?`<div class="photos">${s.fotos.filter(okUrl).map(u=>`<img src="${h(u)}" alt="Foto de la clase" class="zoomable" title="Toca para agrandar">`).join('')}</div>`:''}
  ${mark?`<div class="acts"><button class="sm" data-act="sesedit" data-id="${h(s.id)}">Editar</button><button class="sm" data-act="astar" data-v="${h(c)}" data-id="${h(s.fecha)}">Marcar quién hizo la tarea</button><label class="btn sm">Añadir foto<input type="file" accept="image/*" data-sesfoto="${h(s.id)}" hidden></label></div>`:''}</div>`};
 $('#rqSesT').innerHTML=`${pin(c)} Lo trabajado en ${h(c)}`;
 $('#rqSesNew').hidden=!mark;
 const pf=proxDom(),pl=planDom(c,pf),ncp=sinClub(pf),yaS=ss.some(x=>x.fecha===pf);const plH=ncp.length?`<div class="ses plan"><h3>Domingo ${h(fD(pf,{day:'numeric',month:'long'}))}</h3><p><b>No hay actividades del club:</b> ${ncp.map(a=>h(a.t)).join(' · ')}</p></div>`:pl&&!yaS&&(pl.items||[]).length?`<div class="ses plan"><div class="price"><h3>Plan para el ${h(fD(pf,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}</h3><span class="tag p">Planificado</span></div><div class="sesreq"><p>${(pl.items||[]).map(id=>it.find(i=>i.id===id)).filter(Boolean).map(i=>`<b>${h(i.s.replace(/^[IVX]+\.\s*/,''))}:</b> ${h(i.t)}`).join('<br>')}</p></div>${(pl.tarea||[]).length||pl.tareaTxt?`<p class="note"><b>Tarea:</b> ${(pl.tarea||[]).map(id=>(it.find(i=>i.id===id)||{}).t).filter(Boolean).map(h).join('; ')} ${h(pl.tareaTxt||'')}</p>`:''}</div>`:'';
 $('#rqSes').innerHTML=plH+(ss.length?card(ss[0],true)+(ss.length>1?`<details class="hist"><summary>Historial de ${h(c)} (${ss.length-1} ${ss.length-1===1?'domingo':'domingos'} anteriores)</summary>${ss.slice(1).map(s=>card(s,false)).join('')}</details>`:''):empty(`Aún no se publicó lo trabajado en ${c}. El instructor lo publica cada domingo.`))}
function openSes(id){const c=st.rqClase||CLASES[0],pl=planDom(c,domingo())||{},s=S.sesiones.find(x=>x.id===id)||{fecha:domingo(),items:pl.items||[],tareaItems:pl.tarea||[],tarea:pl.tareaTxt||''};const it=tarjeta(c);const secs=[];it.forEach(i=>{let g=secs.find(x=>x.s===i.s);if(!g){g={s:i.s,a:[]};secs.push(g)}g.a.push(i)});const f=$('#edf');
 if(!id&&sinClub(domingo()).length)toast('Ojo: el '+fD(domingo(),{day:'numeric',month:'short'})+' no hay actividades del club.');
 f.innerHTML=`<h3>${id?'Editar':'Publicar'} lo trabajado: ${h(c)}</h3><label for="seF">Fecha<input type="date" id="seF" value="${h(s.fecha)}"></label>
 <fieldset class="sesck"><legend>Requisitos que se trabajaron</legend>${secs.map(g=>`<b>${h(g.s)}</b>${g.a.map(i=>`<label class="ck"><input type="checkbox" value="${h(i.id)}"${(s.items||[]).includes(i.id)?' checked':''}>${h(i.t)}</label>`).join('')}`).join('')}</fieldset>
 <label for="seA">Actividad que se hizo<textarea id="seA" style="min-height:70px">${h(s.actividad)}</textarea></label>
 <details class="sesx"${s.tarea||s.comentario||(s.adj||[]).length||(s.tareaItems||[]).length?' open':''}><summary>Tarea para la casa</summary>
 <fieldset class="sesck tk"><legend>Requisitos de la tarea (toca la sección para ver sus opciones)</legend>${secs.map(g=>{const k=g.a.filter(i=>(s.tareaItems||[]).includes(i.id)).length;return `<details class="tks"${k?' open':''}><summary>${h(g.s)}${k?` <span class="tag ok">${k}</span>`:''}</summary>${g.a.map(i=>`<label class="ck"><input type="checkbox" data-tk="${h(i.id)}"${(s.tareaItems||[]).includes(i.id)?' checked':''}>${h(i.t)}</label>`).join('')}</details>`}).join('')}</fieldset>
 <label for="seT">Qué deben hacer en casa<textarea id="seT" style="min-height:70px">${h(s.tarea)}</textarea></label><label for="seC">Comentario o indicaciones del instructor para la tarea<textarea id="seC" style="min-height:70px">${h(s.comentario)}</textarea></label>
 ${(s.adj||[]).length?`<fieldset><legend>Archivos de la tarea (desmarca para quitar)</legend>${s.adj.map((a,j)=>`<label class="ck"><input type="checkbox" data-sj="${j}" checked>${h(a.n)}</label>`).join('')}</fieldset>`:''}
 <label for="seFl">Añadir fotos o archivos para que los descarguen<input id="seFl" type="file" multiple></label><p class="note" id="seFm"></p></details>
 <div class="acts" style="justify-content:space-between"><span>${id?'<button type="button" class="dan" id="edDel">Eliminar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Publicar</button></span></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 const del=$('#edDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Toca otra vez';return}if(await act(()=>db.doc('sesiones/'+id).delete())){$('#ed').close();toast('Eliminado')}};
 f.onsubmit=async e=>{e.preventDefault();const l=myLider();const d={clase:c,fecha:$('#seF').value,items:[...f.querySelectorAll('.sesck:not(.tk) input:checked')].map(i=>i.value),tareaItems:[...f.querySelectorAll('[data-tk]:checked')].map(i=>i.dataset.tk),actividad:$('#seA').value.trim(),tarea:$('#seT').value.trim(),comentario:$('#seC').value.trim(),autor:s.autor||(l?short(l.nombre):admin?'Dirección':''),per:P};
  const keep=new Set([...f.querySelectorAll('[data-sj]:checked')].map(x=>+x.dataset.sj));d.adj=(s.adj||[]).filter((a,j)=>keep.has(j));
  const sb=f.querySelector('[type=submit]');sb.disabled=true;
  for(const fl of [...$('#seFl').files]){$('#seFm').textContent='Subiendo '+fl.name+'…';const url=await up(/^image\//.test(fl.type)?await shrink(fl,1400):fl);if(url)d.adj.push({n:fl.name,url})}
  $('#seFm').textContent='';sb.disabled=false;
  if(await act(()=>id?db.doc('sesiones/'+id).update(d):db.collection('sesiones').add({...d,fotos:[],t:Date.now()}))){$('#ed').close();toast('Publicado.')}};
 $('#ed').showModal()}
function openDet(rid){const k=rqKey(rid),d=S.reqinfo.find(x=>x.id===k)||{};const i=tarjeta(st.rqClase).find(x=>x.id===rid)||{};const f=$('#edf');
 const names=espNames();
 f.innerHTML=`<h3>Explicación del requisito</h3><p class="note">${h(i.t)}</p><label for="dtE">Especialidad relacionada (si el requisito pide una)<input id="dtE" list="dtEl" value="${h(d.esp)}"><datalist id="dtEl">${names.map(n=>`<option>${h(n)}</option>`).join('')}</datalist></label><label for="dtD">De qué trata y cómo cumplirlo<textarea id="dtD">${h(d.det)}</textarea></label>
 ${(d.adj||[]).length?`<fieldset><legend>Archivos (desmarca para quitar)</legend>${d.adj.map((a,j)=>`<label class="ck"><input type="checkbox" data-j="${j}" checked>${h(a.n)}</label>`).join('')}</fieldset>`:''}${okUrl(d.img)?`<label class="ck"><input type="checkbox" id="dtI" checked>Mantener la foto</label>`:''}
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const keep=new Set([...f.querySelectorAll('[data-j]:checked')].map(x=>+x.dataset.j));const o={clase:st.rqClase,rid,esp:$('#dtE').value.trim(),det:$('#dtD').value.trim(),adj:(d.adj||[]).filter((a,j)=>keep.has(j)),img:$('#dtI')&&!$('#dtI').checked?'':(d.img||'')};
  if(await act(()=>db.doc('reqinfo/'+k).set(o))){$('#ed').close();toast('Guardado.')}};
 $('#ed').showModal()}

/* ---------- ranking ---------- */
function renderRanking(){const ms=S.miembros.filter(m=>pv(m,'unidad')).sort((a,b)=>rec(b)-rec(a));
 const pod=[ms[1],ms[0],ms[2]];
 $('#rkPod').innerHTML=pod.map((m,k)=>{if(!m)return '<div></div>';const pos=k===1?1:k===0?2:3;const c=pv(m,'clase');
  return `<div class="pd p${pos}"><div class="pdp">${av(m,'xl')}<span class="medal">${pos}°</span></div><b>${h(m.nombre)}</b><span class="note">${h(pv(m,'unidad'))}${c?' · '+h(c):''}</span><span class="pdn num">${rec(m)} <small>recolectados</small></span><div class="blk">${pos}</div></div>`}).join('');
 const mx=Math.max(1,...ms.map(rec));
 $('#rkList').innerHTML=ms.slice(3).map((m,i)=>`<div class="row"><span class="who2" title="${h(m.nombre)}"><b class="pos">${i+4}°</b>${av(m,'s')}${h(short(m.nombre))}</span><div class="track"><i style="width:${rec(m)/mx*100}%"></i></div><span class="num">${rec(m)}</span></div>`).join('');
 const es=S.especialidades.filter(inP),ce={};es.forEach(e=>ce[e.mid]=(ce[e.mid]||0)+1);
 const te=Object.entries(ce).map(([k,v])=>[mById(k),v]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]).slice(0,10),me2=Math.max(1,...te.map(x=>x[1]));
 $('#rkEsp').innerHTML=te.map(([m,v],i)=>`<div class="row"><span class="who2" title="${h(m.nombre)}"><b class="pos">${i+1}°</b>${av(m,'s')}${h(short(m.nombre))}</span><div class="track"><i style="width:${v/me2*100}%"></i></div><span class="num">${v}</span></div>`).join('')||empty('Aún no hay especialidades en '+P+'.');
 const ut=unitTotals().filter(x=>x[0]!=='Sin unidad'),um=Math.max(1,...ut.map(x=>x[1]));
 $('#rkUni').innerHTML=ut.map(([u,v],i)=>`<div class="row"><span class="who2"><b class="pos">${i+1}°</b>${ulogo(u)?`<img class="ulg s" src="${h(ulogo(u))}" alt="">`:''}${h(u)}</span><div class="track"><i style="width:${v/um*100}%"></i></div><span class="num">${v}</span></div>`).join('')}

/* ---------- asistencia de los domingos (apertura, unidades, permisos, aprobación, directiva con QR) ---------- */
const asKey=(u,f)=>slugU(u)+'_'+f;
const hm2m=s=>{const m=/^(\d{1,2}):(\d{2})/.exec(s||'');return m?+m[1]*60+ +m[2]:null};
const m2hm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const LIMA=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Lima',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const limaP=ms=>{const o={};LIMA.formatToParts(new Date(ms)).forEach(p=>o[p.type]=p.value);return {f:o.year+'-'+o.month+'-'+o.day,min:(+o.hour%24)*60+ +o.minute}};
const nowMin=()=>limaP(Date.now()).min;const hoyL=()=>limaP(Date.now()).f;
const isDirTit=()=>owner||(()=>{const l=myLider();return !!l&&/^director$/i.test(String(l.cargo||'').trim())})();
const tsMs=x=>x&&typeof x.toMillis==='function'?x.toMillis():n0(x);
const ST=()=>{try{return firebase.firestore.FieldValue.serverTimestamp()}catch(e){return Date.now()}};
const asDia=f=>S.asdia.find(x=>x.id===f)||null;
const asIni=d=>hm2m(d&&d.ini)||(d&&d.temp==='i'?555:540);
const tempDef=f=>{const m=+String(f).slice(5,7);return m>=6&&m<=9?'i':'v'};
const asSecClub=()=>admin||can('secretaria');
const asAprob=()=>admin||can('tesoreria');
const asDirOK=()=>admin||can('director');
const cargoU=m=>m?String(pv(m,'cargoU')||''):'';
const mySecU=()=>{const m=sesM();return m&&cargoU(m)==='Secretario'?pv(m,'unidad'):''};
const myTesU=()=>{const m=sesM();return m&&cargoU(m)==='Tesorero'?pv(m,'unidad'):''};
const consAsU=u=>S.lideres.filter(l=>l.unidad===u&&(lp(l).includes('consejero')||/consejer/i.test(l.cargo||'')));
const asPermOk=(tipo,ref,f)=>S.aspermiso.find(p=>p.tipo===tipo&&p.ref===ref&&p.f===f&&p.estado==='aprob')||null;
const ldUnicos=()=>{const v=new Set();return S.lideres.filter(l=>{const k=norm(l.nombre);if(v.has(k))return false;v.add(k);return true}).sort((a,b)=>String(a.id).localeCompare(String(b.id)))};
const asocDe=g=>S.lideres.filter(l=>/asociad/i.test(l.cargo||'')&&(g==='F'?/directora/i.test(l.cargo||''):g==='M'?/director /i.test((l.cargo||'')+' '):true));
const aprobKeys=g=>['owner',...ldK(l=>/^director$/i.test(String(l.cargo||'').trim())),...asocDe(g).map(l=>'l:'+l.id)];
/* puntos de cada conquistador (la unidad completa se suma aparte) */
function asPts(r,uc){const V=asV();if(!r||!r.ll)return 0;return (r.ll==='te'?V.te:V.ta)+(r.b?V.b:0)+(r.po?V.po:0)+(r.cu?V.cu:0)+(r.am?V.am:0)+(uc?V.uc:0)}
const asMs=(u,per)=>S.miembros.filter(m=>pvAt(m,'unidad',per)===u);
/* unidad completa: todos llegaron o tienen permiso aprobado */
function asUC(a){const ms=asMs(a.unidad,perOf(a));if(!ms.length)return false;let alg=false;for(const m of ms){const r=(a.regs||{})[m.id];if(r&&r.ll){alg=true;continue}if(!asPermOk('m',m.id,a.fecha))return false}return alg}
/* llegada de la directiva: puntual hasta 20 min antes del inicio, tarde hasta 15 min antes; después, fuera de hora */
const dirRec=(f,lid)=>S.asdir.find(x=>x.id===f+'_'+lid)||null;
function dirMin(r){if(!r)return null;const ms=tsMs(r.ts)||n0(r.t);if(ms)return limaP(ms).min;return r.h?hm2m(r.h):null}
function dirEst(f,lid){const r=dirRec(f,lid),d=asDia(f);if(r){if(r.est)return r.est;const m=dirMin(r),ini=asIni(d);return m===null||m<=ini-20?'p':m<=ini-15?'t':'fh'}if(asPermOk('l',lid,f))return 'perm';return d&&d.cerrado?'f':''}
const DEST={p:['Puntual','ok'],t:['Tarde','p'],fh:['Fuera de hora','no'],perm:['Con permiso',''],f:['Faltó sin permiso','no'],'':['Sin registrar','']};
function consRes(f,u){const V=asV(),d=asDia(f);if(!d)return {k:'',pts:0};const cs=consAsU(u);if(!cs.length)return {k:'',pts:0};
 const es=cs.map(c=>dirEst(f,c.id));S.aspermiso.filter(p=>p.tipo==='l'&&p.f===f&&p.estado==='aprob'&&p.reemp&&cs.some(c=>c.id===p.ref)).forEach(p=>{const e=dirEst(f,p.reemp);if(['p','t','fh'].includes(e))es.push(e)});
 if(es.includes('f'))return {k:'f',pts:V.cf};if(es.includes('fh'))return {k:'fh',pts:V.cfh};const pr=es.filter(e=>e==='p'||e==='t');
 if(pr.length&&pr.every(e=>e==='p'))return {k:'p',pts:V.cp};return {k:pr.length?'t':'',pts:0}}
const CRLAB={p:'Consejero puntual',fh:'Consejero fuera de hora',f:'Consejero faltó sin permiso'};
function consPres(f,u){const ids=[...consAsU(u).map(c=>c.id),...S.aspermiso.filter(p=>p.tipo==='l'&&p.f===f&&p.estado==='aprob'&&p.reemp&&consAsU(u).some(c=>c.id===p.ref)).map(p=>p.reemp)];return ids.map(id=>{const r=dirRec(f,id);return r?{l:S.lideres.find(x=>x.id===id),r}:null}).filter(Boolean)}
const FNOTA={exc:['Excelente','ok'],reg:['Regular','p'],mal:['Mal','no']};
const formU=f=>{const r=(progGet(f).filas||[]).find(x=>/izamiento e ideales/i.test(x.desc||''));return r?r.nom:''};
/* amigos invitados: si vienen 3 domingos seguidos del club, +100 al que lo invitó (una sola vez por amigo) */
function asAmigos(per){const days=[...new Set([...S.asdia.filter(d=>perOf(d)===per).map(d=>d.id),...S.asistencia.filter(a=>perOf(a)===per).map(a=>a.fecha)])].sort();const by={};
 S.asistencia.filter(a=>perOf(a)===per&&a.v===2&&a.estado==='aprob').forEach(a=>Object.entries(a.regs||{}).forEach(([mid,r])=>{if(r&&r.am&&r.amN){const k=norm(r.amN);if(k)(by[k]=by[k]||{n:r.amN,l:[]}).l.push({f:a.fecha,mid})}}));
 const out=[];Object.entries(by).forEach(([k,o])=>{const fs=[...new Set(o.l.map(x=>x.f))].sort();for(let i=0;i+2<fs.length;i++){const j=days.indexOf(fs[i]);if(j>=0&&days[j+1]===fs[i+1]&&days[j+2]===fs[i+2]){out.push({k,mid:o.l.slice().sort((a,b)=>a.f.localeCompare(b.f))[0].mid,n:o.n,f:fs[i+2]});break}}});return out}
/* todos los pioneros que da la asistencia (solo lo aprobado por tesorería) */
function asExtras(per,add){const V=asV(),lab=f=>fD(f,{day:'numeric',month:'short'});
 S.asistencia.filter(a=>perOf(a)===per&&(a.v!==2||a.estado==='aprob')).forEach(a=>{Object.entries(a.regs||{}).forEach(([mid,r])=>add(mid,r&&r.pts,'Asistencia '+lab(a.fecha),a.fecha,'as'));
  if(a.v===2&&asUC(a))Object.entries(a.regs||{}).forEach(([mid,r])=>{if(r&&r.ll)add(mid,V.uc,'Unidad completa '+lab(a.fecha),a.fecha,'as')})});
 asAmigos(per).forEach(x=>add(x.mid,V.am3,'Su amigo '+x.n+' vino 3 domingos seguidos',x.f,'as'));
 S.astarea.filter(t=>perOf(t)===per).forEach(t=>Object.entries(t.regs||{}).forEach(([mid,v])=>{if(v)add(mid,V.tar,'Tarea de '+(t.clase||'la clase')+' '+lab(t.f),t.f,'as')}));
 S.asdia.filter(d=>perOf(d)===per).forEach(d=>{const f=d.id;unidades().forEach(u=>{const r=consRes(f,u);if(r.pts)asMs(u,per).forEach(m=>add(m.id,r.pts,CRLAB[r.k]+' '+lab(f),f,'as'))})});
 S.asconducta.filter(x=>perOf(x)===per&&x.mid).forEach(x=>add(x.mid,n0(x.pts),'Conducta '+lab(x.f)+(x.mot?': '+x.mot:''),x.f,'as'));
 S.asform.filter(x=>perOf(x)===per&&x.u&&FNOTA[x.nota]).forEach(x=>{const p=x.nota==='exc'?V.fe:x.nota==='reg'?V.fr:V.fm;asMs(x.u,per).forEach(m=>add(m.id,p,'Formación '+FNOTA[x.nota][0].toLowerCase()+' '+lab(x.id),x.id,'as'))})}
/* multas de la directiva por llegar tarde */
function asMultas(per){const mt=n0((S.config||{}).multaTarde===undefined||(S.config||{}).multaTarde===''?1:S.config.multaTarde);const out=[];if(!mt)return out;
 S.asdir.filter(r=>String(r.f).slice(0,4)===per).forEach(r=>{const e=dirEst(r.f,r.lid);if(e==='t'||e==='fh'){const p=S.multas.find(x=>x.id===r.f+'_'+r.lid);out.push({id:r.f+'_'+r.lid,f:r.f,lid:r.lid,monto:p?n0(p.monto):mt,pag:!!(p&&p.pag),e})}});return out.sort((a,b)=>b.f.localeCompare(a.f))}

/* ---------- QR del día ---------- */
function loadQR(){return window.qrcode?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';s.onload=r;s.onerror=j;document.head.appendChild(s)})}
async function qrSvg(t){await loadQR();const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:8,margin:2,scalable:true})}
const qrURL=(f,tk)=>location.origin+location.pathname+'#asqr='+f+'.'+tk;
async function asShowQR(f){const q=S.asqr.find(x=>x.id===f);if(!q){toast('Primero abre la asistencia de ese día.');return}
 let svg='';try{svg=await qrSvg(qrURL(f,q.tk))}catch(e){toast('No se pudo crear el QR. Revisa tu conexión a internet.');return}
 $('#edf').innerHTML=`<h3>QR de la directiva</h3><p class="note">${h(fD(f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}. Los consejeros, instructores y la directiva lo escanean con la cámara de su celular al llegar.</p><div class="asqr">${svg}</div><p class="note" style="text-align:center">Solo vale para este domingo.</p><div class="acts"><button type="button" data-act="asqrprint">Imprimir</button><button type="button" class="pri" data-act="close">Cerrar</button></div>`;
 $('#ed').showModal()}
function asPrintQR(){const s=$('#edf .asqr');if(!s)return;const w=window.open('','_blank');if(!w)return;w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>QR de la directiva</title><style>body{font-family:system-ui,sans-serif;text-align:center;padding:30px}svg{width:340px;height:340px}</style></head><body><h2>Club Emanuel: asistencia de la directiva</h2><p>${h($('#edf .note').textContent)}</p>${s.innerHTML}<p>Escanea con la cámara de tu celular al llegar.</p></body></html>`);w.document.close();setTimeout(()=>w.print(),400)}
/* lectura del QR: desde la cámara del celular (abre la página con #asqr=...) o desde el lector de la página */
function asQrPend(v){if(v===undefined)return sessionStorage.getItem('club-asqr')||'';try{v?sessionStorage.setItem('club-asqr',v):sessionStorage.removeItem('club-asqr')}catch(e){}}
async function asQrTry(){const v=asQrPend();if(!v||!db||asQrTry.on)return;const l=myLider();
 if(!l){if(!asQrTry.dijo){asQrTry.dijo=1;toast('Inicia sesión con tu usuario de líder para marcar tu llegada.');}return}
 asQrTry.on=1;try{const [f,tk]=v.split('.');asQrPend('');if(f!==hoyL()){toast('Este QR es de otro domingo.');return}if(!dirAbierto(f)){toast('Ya pasó la hora de inicio: ya no se puede marcar la llegada.');return}
  if(dirRec(f,l.id)){toast('Tu llegada ya estaba registrada.');return}
  if(await act(()=>db.doc('asdir/'+f+'_'+l.id).set({f,lid:l.id,n:l.nombre||'',via:'qr',tk,ts:ST(),t:Date.now(),per:P}))){const e=asEstNow(f);toast('¡Llegada registrada a las '+m2hm(nowMin())+'! '+(e==='p'?'Puntual.':e==='t'?'Llegaste tarde.':'Fuera de hora.'));$('#asF').value=f;location.hash='#asistencia'}}
 finally{asQrTry.on=0}}
const asEstNow=f=>{const m=nowMin(),i=asIni(asDia(f));return m<=i-20?'p':m<=i-15?'t':'fh'};
const dirAbierto=f=>{const d=asDia(f);return !!d&&!d.cerrado&&f===hoyL()&&nowMin()<=asIni(d)};
async function asScan(){if(!('BarcodeDetector' in window)||!navigator.mediaDevices){$('#edf').innerHTML=`<h3>Marcar mi llegada</h3><p>Abre la <b>cámara de tu celular</b> y apunta al QR que tiene la secretaría. Se abrirá esta página y tu llegada quedará marcada sola.</p><div class="acts"><button type="button" class="pri" data-act="close">Entendido</button></div>`;$('#ed').showModal();return}
 $('#edf').innerHTML=`<h3>Escanea el QR de hoy</h3><video id="asCam" playsinline muted style="width:100%;border-radius:12px;background:#000"></video><p class="note">Apunta al QR que tiene la secretaría.</p><div class="acts"><button type="button" data-act="close">Cancelar</button></div>`;$('#ed').showModal();
 let st0;try{st0=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})}catch(e){$('#ed').close();toast('No se pudo abrir la cámara. Usa la cámara de tu celular.');return}
 const v=$('#asCam');v.srcObject=st0;await v.play().catch(()=>{});const bd=new BarcodeDetector({formats:['qr_code']});
 const stop=()=>st0.getTracks().forEach(t=>t.stop());$('#ed').addEventListener('close',stop,{once:true});
 const tick=async()=>{if(!$('#ed').open)return;try{const r=await bd.detect(v);const x=r.map(c=>c.rawValue).find(s=>/#asqr=/.test(s));if(x){stop();$('#ed').close();asQrPend(x.split('#asqr=')[1]);asQrTry();return}}catch(e){}setTimeout(tick,350)};tick()}

/* ---------- pantalla de asistencia ---------- */
function asClasif(f,m){const ini=asIni(asDia(f)),ext=Math.min(20,n0(m&&m.asMin)),t=nowMin();return t<=ini+ext?'te':t<=ini+5+ext?'ta':''}
function asEditable(A,d){const club=asSecClub();if(A.estado==='aprob'&&!asAprob())return false;if(club)return true;
 return mySecU()===A.u&&!!d&&d.abierto&&!d.cerrado&&A.f===hoyL()&&(!A.estado||A.estado==='pend')&&consPres(A.f,A.u).length>0}
function renderAsDay(f,d){const club=asSecClub(),l=myLider(),ini=asIni(d),tp=d?d.temp:tempDef(f),i0=d?ini:(tp==='i'?555:540),V=asV();
 const est=!d?['Sin abrir','']:d.cerrado?['Cerrado','no']:['Abierto','ok'];
 const myR=l?dirRec(f,l.id):null;
 $('#asDay').innerHTML=`<div class="head" style="margin-bottom:6px"><div><h3>${h(fD(f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))} <span class="tag ${est[1]}">${est[0]}</span></h3>
  <p class="note">Horario de ${tp==='i'?'invierno':'verano'}: inicio ${m2hm(i0)}. Conquistadores: temprano de ${m2hm(i0-15)} a ${m2hm(i0)} (+${V.te}), tarde hasta ${m2hm(i0+5)} (+${V.ta}); después se cierra. Directiva y consejeros: puntual hasta ${m2hm(i0-20)}, tarde hasta ${m2hm(i0-15)}, después fuera de hora.</p></div></div>
  <div class="acts">${club&&!d?`<label class="ck" style="margin:0">Horario<select id="asTemp"><option value="v"${tp==='v'?' selected':''}>Verano (9:00)</option><option value="i"${tp==='i'?' selected':''}>Invierno (9:15)</option></select></label><button type="button" class="pri" data-act="asopen">Abrir la asistencia de este día</button>`:''}
  ${club&&d&&!d.cerrado?`<button type="button" class="pri" data-act="asqr">QR de la directiva</button><button type="button" data-act="asclose">Cerrar el día</button>`:''}${club&&d&&d.cerrado?`<button type="button" data-act="asreopen">Reabrir el día</button>`:''}
  ${l&&d&&!d.cerrado&&f===hoyL()?(myR?`<span class="tag ok">Tu llegada: ${h(m2hm(dirMin(myR)??0))} · ${DEST[dirEst(f,l.id)][0]}</span>`:(dirAbierto(f)?`<button type="button" class="pri" data-act="asscan">Marcar mi llegada (QR)</button>`:'<span class="tag">Ya pasó la hora de marcar</span>')):''}</div>
  ${d&&(club||asDirOK())?`<div class="acts" style="margin-top:10px"><label class="ck" style="margin:0">Hora de inicio de este domingo<input type="time" id="asIniN" value="${m2hm(ini)}" style="width:120px"></label><button type="button" class="sm" data-act="asini">${asDirOK()?'Cambiar la hora':'Pedir cambio de hora'}</button></div>`:''}
  ${d&&d.iniProp?`<p class="aviso" style="margin-top:10px">${h(d.iniPorN||'La secretaría')} pide empezar a las <b>${h(d.iniProp)}</b>${d.iniMot?' ('+h(d.iniMot)+')':''}. ${asDirOK()?`<button type="button" class="sm pri" data-act="asiniok">Aprobar</button> <button type="button" class="sm" data-act="asinino">Rechazar</button>`:'Falta la aprobación de un director asociado.'}</p>`:''}
  ${d&&d.iniApN?`<p class="note">Hora cambiada a ${m2hm(ini)}, aprobada por ${h(d.iniApN)}.</p>`:''}
  ${!d&&!club?`<p class="note">La secretaría del club abre la asistencia cada domingo. Hasta entonces no se puede registrar.</p>`:''}`}
function renderAsis(){const us=unidades(),club=asSecClub(),sU=mySecU(),tU=myTesU(),V=asV();
 /* también lo ven la secretaria y el tesorero de cada unidad, su consejero y la tesorería del club */
 document.body.classList.toggle('p-asu',!!(sU||tU||consU()||asAprob()));
 if(!$('#asF').value)$('#asF').value=domingo();
 const f=$('#asF').value,d=asDia(f);renderAsDay(f,d);
 const ul=club||asAprob()?us:sU?[sU]:tU?[tU]:consU()?[consU()]:us;
 fillSelect($('#asU'),ul.map(u=>`<option>${h(u)}</option>`).join(''));
 const u=$('#asU').value||ul[0],key=asKey(u,f);
 const ms=asMs(u,P).sort(byName);
 if(!st.as||st.as.key!==key){const x=S.asistencia.find(y=>y.id===key);st.as={key,u,f,regs:JSON.parse(JSON.stringify((x&&x.regs)||{})),saved:!!x,estado:x?(x.v===2?x.estado:'aprob'):'',v:x?x.v:2,x}}
 const A=st.as;A.x=S.asistencia.find(y=>y.id===key)||null;if(A.x&&!A.dirty){A.estado=A.x.v===2?A.x.estado:'aprob'}
 const ed=asEditable(A,d),cp=consPres(f,u),cs=consAsU(u);
 $('#asVals').textContent=`Temprano ${V.te}, tarde ${V.ta}, Biblia ${V.b}, polo ${V.po}, cuadernillo ${V.cu}, tarea ${V.tar} (la marca el instructor), invitó a un amigo ${V.am} (y ${V.am3} si su amigo viene 3 domingos seguidos), unidad completa ${V.uc} a cada uno.`;
 $('#asCons').innerHTML=`<p class="ascons">${cs.length?`<b>Consejería:</b> ${cs.map(c=>{const e=dirEst(f,c.id),r=dirRec(f,c.id);return `${h(short(c.nombre))} <span class="tag ${DEST[e][1]}">${DEST[e][0]}${r?' '+m2hm(dirMin(r)??0):''}</span>`}).join(' ')}`:'<b>Esta unidad no tiene consejero.</b> La secretaría del club registra su asistencia.'}</p>
  ${sU===u&&!club?(!d?'<p class="note">La secretaría del club todavía no abrió la asistencia de este día.</p>':d.cerrado?'<p class="note">El día ya está cerrado.</p>':f!==hoyL()?'<p class="note">Solo puedes registrar el mismo domingo.</p>':!cp.length?'<p class="aviso">Tu consejero tiene que marcar su llegada con el QR antes de que puedas registrar a tu unidad.</p>':''):''}
  ${A.estado?`<p class="note">Estado: <span class="tag ${A.estado==='aprob'?'ok':'p'}">${A.estado==='aprob'?'Aprobado':'Esperando aprobación de tesorería'}</span>${A.x&&A.x.porN?' · registró '+h(A.x.porN):''}${A.x&&A.x.aprN?' · aprobó '+h(A.x.aprN):''}${A.x&&A.x.cob?' · <span class="tag ok">cobrado</span>':''}</p>`:''}`;
 const tar=m=>{const c=pv(m,'clase');const t=c&&S.astarea.find(x=>x.id===slugU(c)+'_'+f);return t&&t.regs&&t.regs[m.id]};
 const uc=ms.length&&ms.every(m=>(A.regs[m.id]&&A.regs[m.id].ll)||asPermOk('m',m.id,f))&&ms.some(m=>A.regs[m.id]&&A.regs[m.id].ll);
 const dis=ed?'':' disabled';
 $('#asTb').innerHTML=ms.map(x=>{const r=A.regs[x.id]||{},pm=asPermOk('m',x.id,f);const ck=(k,l)=>`<td data-l="${l}"><input type="checkbox" data-as="${h(x.id)}" data-k="${k}"${r[k]?' checked':''}${dis||(!r.ll&&!club?' disabled':'')} aria-label="${l}"></td>`;
  const ll=club&&ed?`<select data-as="${h(x.id)}" data-k="ll" aria-label="Llegada" style="min-width:110px">${[['','No vino'],['te','Temprano'],['ta','Tarde']].map(([v,l])=>`<option value="${v}"${(r.ll||'')===v?' selected':''}>${l}</option>`).join('')}</select>`
   :r.ll?`<span class="tag ${r.ll==='te'?'ok':'p'}">${r.ll==='te'?'Temprano':'Tarde'}${r.h?' '+h(r.h):''}</span>${ed?` <button type="button" class="sm" data-act="asquita" data-id="${h(x.id)}" aria-label="Quitar llegada">×</button>`:''}`
   :ed?`<button type="button" class="sm pri" data-act="asllega" data-id="${h(x.id)}">Llegó</button>`:'<span class="note">No vino</span>';
  return `<tr><td><span class="who2">${av(x,'s')}${h(x.nombre)}</span>${pm?' <span class="tag">Con permiso</span>':''}${n0(x.asMin)?` <span class="tag" title="Minutos extra por vivir lejos">+${n0(x.asMin)} min</span>`:''}</td><td data-l="Llegó">${ll}</td>${ck('b','Biblia')}${ck('po','Polo')}${ck('cu','Cuadernillo')}<td data-l="Tarea">${tar(x)?'<span class="tag ok">Hecha</span>':'<span class="note">—</span>'}</td><td data-l="Conducta">${(()=>{const cd=asCond(f,x.id);return cd?`<span class="tag no" title="${h(cd.mot||'')}">${n0(cd.pts)} conducta</span>${asCondOK()?` <button type="button" class="sm" data-act="ascond" data-id="${h(x.id)}" aria-label="Quitar descuento">×</button>`:''}`:asCondOK()?`<button type="button" class="sm" data-act="ascond" data-id="${h(x.id)}" title="Solo la directiva">${V.cd} mala conducta</button>`:'<span class="note">—</span>'})()}</td>
   <td data-l="Invitó a un amigo"><label class="ck" style="margin:0"><input type="checkbox" data-as="${h(x.id)}" data-k="am"${r.am?' checked':''}${dis||(!r.ll&&!club?' disabled':'')}>Sí</label>${r.am?`<input data-as="${h(x.id)}" data-k="amN" value="${h(r.amN||'')}" placeholder="Nombre y apellido del amigo"${dis} style="margin-top:4px">`:''}</td><td class="r num">${asPts(r,uc)+n0((asCond(f,x.id)||{}).pts)}</td></tr>`}).join('')||`<tr><td colspan="9">${empty('Esta unidad no tiene integrantes.')}</td></tr>`;
 $('#asUCt').innerHTML=uc?`<span class="tag ok">Unidad completa: +${V.uc} a cada uno</span>`:'Unidad completa: todos deben llegar o tener permiso aprobado.';
 $('#asTot').textContent=ms.reduce((s,x)=>s+asPts(A.regs[x.id],uc),0)+' pioneros en total'+(A.saved?' (guardado)':'');
 $('#asGo').hidden=!ed;$('#asDel').hidden=!(A.saved&&(owner||(club&&A.estado!=='aprob')));
 $('#asExt').hidden=!club;if(club)$('#asExt').innerHTML=`<summary>Minutos extra para los que viven lejos (máximo 20)</summary><ul class="ppl">${ms.map(m=>`<li><span>${h(m.nombre)}</span><input type="number" min="0" max="20" step="5" value="${n0(m.asMin)}" data-asmin="${h(m.id)}" aria-label="Minutos extra de ${h(m.nombre)}" style="width:80px"></li>`).join('')}</ul>`;
 renderAsPend();renderAsDir(f,d);renderAsPerm(f);renderAsTar(f);renderAsCond(f);
 const hs=S.asistencia.filter(x=>inP(x)&&(st.asH==='Todas'||x.unidad===st.asH)).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||String(a.unidad).localeCompare(String(b.unidad)));
 $('#asHP').innerHTML=['Todas',...us].map(x=>`<button class="${x===st.asH?'on':''}" data-act="ash" data-v="${h(x)}">${h(x)}</button>`).join('');
 $('#asHist').innerHTML=hs.map(x=>{const rg=Object.entries(x.regs||{}).filter(([,r])=>r&&r.ll);const okU=x.v===2?asUC(x):x.uc;const tot=rg.reduce((s,[,r])=>s+n0(r.pts)+(x.v===2&&okU?V.uc:0),0);const pend=x.v===2&&x.estado!=='aprob';
  return `<details class="q"><summary><span>${h(fD(x.fecha,{weekday:'short',day:'numeric',month:'short'}))} · ${h(x.unidad)}${okU?' <span class="tag ok">completa</span>':''}${pend?' <span class="tag p">por aprobar</span>':''}</span><span class="tag p">${rg.length} presentes, +${tot}</span></summary><div class="ans"><ul class="ppl">${rg.map(([id,r])=>{const m=mById(id);return `<li><span>${h(m?m.nombre:id)} <span class="note">${r.ll==='te'?'temprano':'tarde'}${r.h?' '+h(r.h):''}${r.b?', Biblia':''}${r.po?', polo':''}${r.cu?', cuadernillo':''}${r.am?', invitó'+(r.amN?' a '+h(r.amN):''):''}</span></span><b class="num">+${n0(r.pts)}</b></li>`}).join('')}</ul><div class="acts sec" style="margin-top:8px"><button class="sm" data-act="asload" data-v="${h(x.unidad)}" data-id="${h(x.fecha)}">Ver este día</button></div></div></details>`}).join('')||empty('Aún no hay asistencias guardadas en '+P+'.');
 const cnt={};S.asistencia.filter(inP).forEach(x=>Object.entries(x.regs||{}).forEach(([id,r])=>{if(r&&r.ll){cnt[id]=cnt[id]||[0,0];cnt[id][0]++;cnt[id][1]+=n0(r.pts)}}));
 const tm=Object.entries(cnt).map(([k,v])=>[mById(k),v]).filter(x=>x[0]).sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]).slice(0,10);
 $('#asTop').innerHTML=tm.map(([m,[n,p]],i)=>`<li><span class="who2"><b class="pos">${i+1}°</b>${av(m,'s')}${h(short(m.nombre))}</span><span class="note">${n} ${n===1?'domingo':'domingos'}</span><b class="num">+${p}</b></li>`).join('')||'<li class="note">Sin datos todavía.</li>';
 asQrTry()}
/* pendientes: aprobar (tesorería) y cobrar (tesorero de la unidad) */
function asTotDoc(a){const V=asV(),uc=asUC(a);return Object.values(a.regs||{}).reduce((s,r)=>s+n0(r&&r.pts)+(uc&&r&&r.ll?V.uc:0),0)}
function renderAsPend(){const tU=myTesU(),sU=mySecU(),ap=asAprob();let o='';
 const v2=S.asistencia.filter(a=>inP(a)&&a.v===2);
 const pend=v2.filter(a=>a.estado!=='aprob'&&(ap||asSecClub()||a.unidad===sU));
 if(pend.length)o+=`<div class="panel tinted" style="margin-bottom:16px"><h3>Asistencias por aprobar</h3><p class="note">${ap?'Al finalizar las actividades, revisa, entrega los pioneros al tesorero de cada unidad y aprueba: recién entonces pasan a la banca.':'La tesorería del club (o el director y los asociados) las aprueba.'}</p><ul class="ppl">${pend.sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(a=>`<li><span><b>${h(a.unidad)}</b> · ${h(fD(a.fecha,{day:'numeric',month:'short'}))} <span class="note">${Object.values(a.regs||{}).filter(r=>r&&r.ll).length} presentes${a.porN?', registró '+h(a.porN):''}</span></span><span class="acts"><b class="num">+${asTotDoc(a)}</b><button class="sm" data-act="asload" data-v="${h(a.unidad)}" data-id="${h(a.fecha)}">Ver</button>${ap?`<button class="sm pri" data-act="asaprob" data-id="${h(a.id)}">Aprobar</button>`:''}</span></li>`).join('')}</ul></div>`;
 const cob=v2.filter(a=>!a.cob&&(a.estado==='aprob'?(ap||a.unidad===tU):a.unidad===tU));
 if(cob.length&&(ap||tU))o+=`<div class="panel tinted" style="margin-bottom:16px"><h3>Pioneros por cobrar</h3><p class="note">El tesorero de la unidad los cobra en la tesorería al finalizar las actividades y lo marca aquí.</p>${cob.sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(a=>{const V=asV(),uc=asUC(a);return `<details class="q"><summary><span><b>${h(a.unidad)}</b> · ${h(fD(a.fecha,{day:'numeric',month:'short'}))}${a.estado==='aprob'?'':' <span class="note">al finalizar las actividades</span>'}</span><span class="tag p">+${asTotDoc(a)}</span></summary><div class="ans"><ul class="ppl">${Object.entries(a.regs||{}).filter(([,r])=>r&&r.ll).map(([id,r])=>`<li><span>${h(short((mById(id)||{}).nombre||id))}</span><b class="num">+${n0(r.pts)+(uc?V.uc:0)}</b></li>`).join('')}</ul>${a.estado!=='aprob'?'<p class="note" style="margin:8px 0 0">Todavía no los entregan: acércate a la tesorería cuando terminen las actividades.</p>':tU===a.unidad||ap?`<div class="acts" style="margin-top:8px"><button class="sm pri" data-act="ascob" data-id="${h(a.id)}">Ya los cobré</button></div>`:''}</div></details>`}).join('')}</div>`;
 $('#asPend').innerHTML=o}
/* directiva: llegada con QR, formación y multas */
function renderAsDir(f,d){const club=asSecClub(),l=myLider(),ld=ldUnicos(),fu=formU(f),fr=S.asform.find(x=>x.id===f),of=progGet(f).of;
 const rows=ld.map(x=>{const e=dirEst(f,x.id),r=dirRec(f,x.id),pm=S.aspermiso.find(p=>p.tipo==='l'&&p.ref===x.id&&p.f===f&&p.estado==='aprob');
  return `<li><span class="who2">${av(x,'s')}<span>${h(short(x.nombre))}<br><span class="note">${h(x.unidad?'Consejería '+x.unidad:(x.cargo||'').split(',')[0])}${pm&&pm.reemp?' · lo reemplaza '+h(short((S.lideres.find(y=>y.id===pm.reemp)||{}).nombre||'')):''}</span></span></span><span class="acts"><span class="tag ${DEST[e][1]}">${DEST[e][0]}${r?' '+m2hm(dirMin(r)??0):''}${r&&r.via==='man'?' (manual)':''}</span>${club&&d?(r?`<button class="sm" data-act="asdirdel" data-id="${h(x.id)}" aria-label="Quitar llegada">×</button>`:dirAbierto(f)?`<button class="sm pri" data-act="asdirman" data-id="${h(x.id)}">Llegó</button>`:''):''}</span></li>`}).join('');
 const mul=asMultas(P),mine=l?mul.filter(m=>m.lid===l.id&&!m.pag):[],ver=asAprob()?mul:mine;
 const nP=ld.filter(x=>['p','t','fh'].includes(dirEst(f,x.id))).length;
 $('#asDir').innerHTML=`<details class="asfold" data-fold="dir"${st.asFold&&st.asFold.dir?' open':''}><summary><h3>Asistencia de la directiva</h3><span class="tag">${nP} de ${ld.length} llegaron</span></summary><p class="note">Cada líder escanea el QR del día al llegar. Se registra la hora de Tacna y no se puede cambiar.${club?' Si alguien no puede escanear, toca «Llegó» cuando llegue.':''} Después de la hora de inicio ya no se puede marcar.</p><ul class="ppl">${rows}</ul>
  <h4 style="margin-top:16px">Formación</h4><p class="note">${fu?`Le toca a <b>${h(fu)}</b> (izamiento e ideales). Califica el oficial del día${of?' ('+h(of)+')':''}: excelente +${asV().fe}, regular +${asV().fr}, mal ${asV().fm} a cada uno de la unidad.`:'Sin unidad asignada.'}</p>
  ${fr?`<p><span class="tag ${FNOTA[fr.nota][1]}">${h(fr.u)}: ${FNOTA[fr.nota][0]}</span>${fr.porN?' <span class="note">calificó '+h(fr.porN)+'</span>':''}</p>`:''}${fu&&d&&(l||admin)?`<div class="acts">${Object.entries(FNOTA).map(([k,[t]])=>`<button class="sm${fr&&fr.nota===k?' pri':''}" data-act="asform" data-v="${k}" data-id="${h(fu)}">${t}</button>`).join('')}</div>`:''}
  ${ver.length?`<h4 style="margin-top:16px">Multas por llegar tarde</h4><ul class="ppl">${ver.map(m=>`<li><span>${h(short((S.lideres.find(x=>x.id===m.lid)||{}).nombre||''))} <span class="note">${h(fD(m.f,{day:'numeric',month:'short'}))}, ${DEST[m.e][0].toLowerCase()}</span></span><span class="acts"><b>S/ ${m.monto}</b>${m.pag?'<span class="tag ok">Pagada</span>':asAprob()?`<button class="sm pri" data-act="asmulta" data-id="${h(m.id)}">Pagó</button>`:'<span class="tag p">Pendiente</span>'}</span></li>`).join('')}</ul>`:''}
  ${owner||can('director')?`<label style="margin-top:12px">Multa por tardanza (soles)<input type="number" min="0" step="0.5" id="asMulta" value="${h(String((S.config||{}).multaTarde??1))}" style="width:100px"></label>`:''}</details>`}
/* permisos: conquistadores (los pide la secretaría) y directiva (con 2 días de anticipación) */
function renderAsPerm(f){const club=asSecClub(),sU=mySecU(),l=myLider(),ok=asDirOK(),okL=isDirTit();
 const ms=(club?S.miembros.filter(m=>pv(m,'unidad')):sU?asMs(sU,P):[]).sort(byName);
 const pend=S.aspermiso.filter(p=>p.estado==='pend').sort((a,b)=>a.f.localeCompare(b.f));
 const lst=S.aspermiso.filter(p=>p.f===f).sort((a,b)=>n0(a.t)-n0(b.t));
 const nom=p=>p.tipo==='m'?(mById(p.ref)||{}).nombre||p.n:(S.lideres.find(x=>x.id===p.ref)||{}).nombre||p.n;
 const card=(p,btn)=>`<li><span><b>${h(short(nom(p)||''))}</b> <span class="note">${h(fD(p.f,{day:'numeric',month:'short'}))}${p.tipo==='l'?' · directiva':p.u?' · '+h(p.u):''}${p.motivo?': '+h(p.motivo):''}${p.porN?' · pidió '+h(p.porN):''}${p.aprN?' · '+(p.estado==='rech'?'rechazó ':'aprobó ')+h(p.aprN):''}</span></span><span class="acts">${btn&&(p.tipo==='l'?okL:ok)?`<button class="sm pri" data-act="aspermok" data-id="${h(p.id)}">Aprobar</button><button class="sm" data-act="aspermno" data-id="${h(p.id)}">Rechazar</button>`:`<span class="tag ${p.estado==='aprob'?'ok':p.estado==='rech'?'no':'p'}">${p.estado==='aprob'?'Aprobado':p.estado==='rech'?'Rechazado':'Pendiente'}</span>`}</span></li>`;
 const otros=ldUnicos();
 $('#asPerm').innerHTML=`<details class="asfold" data-fold="perm"${st.asFold&&st.asFold.perm?' open':''}><summary><h3>Permisos</h3>${pend.length?`<span class="tag p">${pend.length} por aprobar</span>`:''}</summary><p class="note">Conquistadores: los pide la secretaría y los aprueba el director asociado (varones) o la directora asociada (damas); se pueden presentar hasta el domingo siguiente. Consejeros y líderes: los pide un director asociado con 2 días de anticipación y los aprueba el director.</p>
  ${ms.length?`<details class="mt"><summary><b>Pedir permiso para un conquistador</b></summary><div class="cols"><label>Conquistador<select id="apM">${ms.map(m=>`<option value="${h(m.id)}">${h(m.nombre)}</option>`).join('')}</select></label><label>Domingo<input type="date" id="apF" value="${h(f)}"></label></div><label>Motivo<input id="apMot" placeholder="Ej.: viaje familiar, salud"></label><div class="acts"><button type="button" class="pri" data-act="aspermm">Enviar para aprobación</button></div></details>`:''}
  ${ok?`<details class="mt"><summary><b>Pedir permiso para un consejero o líder</b> (2 días antes como mínimo)</summary><div class="cols"><label>Líder<select id="apL">${otros.map(x=>`<option value="${h(x.id)}">${h(short(x.nombre))}${x.unidad?' ('+h(x.unidad)+')':''}</option>`).join('')}</select></label><label>Domingo<input type="date" id="apLF" value="${h(isoD(new Date(Date.now()+7*864e5-new Date().getDay()*864e5)))}"></label><label>Me reemplaza<select id="apR"><option value="">Nadie todavía</option>${otros.map(x=>`<option value="${h(x.id)}">${h(short(x.nombre))}</option>`).join('')}</select></label></div><label>Motivo<input id="apLMot"></label><div class="acts"><button type="button" class="pri" data-act="aspermL">Enviar para aprobación</button></div></details>`:''}
  ${(ok||okL)&&pend.length?`<h4 style="margin-top:12px">Por aprobar</h4><ul class="ppl">${pend.map(p=>card(p,true)).join('')}</ul>`:''}
  <h4 style="margin-top:12px">Permisos de este domingo</h4>${lst.length?`<ul class="ppl">${lst.map(p=>card(p,false)).join('')}</ul>`:'<p class="note">Ninguno.</p>'}</details>`}
/* tarea: la marca el instructor de cada clase */
function renderAsCond(f){const el=$('#asCond');if(!el)return;const ok=admin||!!myLider();el.hidden=!ok;if(!ok)return;const xs=S.asconducta.filter(x=>x.f===f);
 el.innerHTML=`<h3>Comportamiento</h3><p class="note">Solo la directiva descuenta ${-asV().cd} pioneros por mala conducta, desde la columna «Conducta» de la hoja de cada unidad. Se descuenta solo de la banca.</p>${xs.length?`<ul class="ppl">${xs.map(x=>{const m=mById(x.mid);return `<li><span class="who2">${m?av(m,'s')+h(short(m.nombre)):h(x.mid)} <span class="note">${h(x.u||'')}${x.mot?' · '+h(x.mot):''} · ${h(x.porN||'')}</span></span><b class="num minus">${n0(x.pts)}</b></li>`}).join('')}</ul>`:'<p class="note">Sin descuentos por conducta este día.</p>'}`}
function renderAsTar(f){const l=myLider(),ok=admin||isInst()||can('secretaria');$('#asTar').hidden=!ok;if(!ok)return;
 const cls=admin||can('secretaria')||!l||!l.clase?CLASES:[l.clase];if(!st.asTarC||!cls.includes(st.asTarC))st.asTarC=cls[0];const c=st.asTarC;
 const ms=S.miembros.filter(m=>pv(m,'unidad')&&pv(m,'clase')===c).sort(byName),t=S.astarea.find(x=>x.id===slugU(c)+'_'+f),rg=(t&&t.regs)||{};
 $('#asTar').innerHTML=`<h3>Tarea de la clase</h3><p class="note">Solo el instructor la marca, según lo trabajado en la clase. Cada tarea hecha suma ${asV().tar} pioneros.</p><div class="pills">${cls.map(x=>`<button class="${x===c?'on':''}" data-act="astarc" data-v="${h(x)}">${h(x)}</button>`).join('')}</div>
  ${ms.length?`<ul class="ppl">${ms.map(m=>`<li><label class="ck" style="margin:0"><input type="checkbox" data-astar="${h(m.id)}"${rg[m.id]?' checked':''}>${h(m.nombre)}</label></li>`).join('')}</ul><div class="acts"><button type="button" class="pri" data-act="astarsave">Guardar tarea del ${h(fD(f,{day:'numeric',month:'short'}))}</button></div>`:empty('No hay conquistadores en '+c+'.')}`}

/* acciones */
async function asAction(a,b,id){const f=$('#asF').value,A=st.as,me=myKey(),meN=keyN(me);
 if(a==='asopen'&&sinClub(f).length){toast('Ese domingo no hay actividades del club ('+sinClub(f).map(x=>x.t).join(', ')+').');return}
 if(a==='asopen'){const tk=Array.from(crypto.getRandomValues(new Uint8Array(9)),x=>x.toString(36).padStart(2,'0')).join('').slice(0,14),tp=($('#asTemp')||{}).value||tempDef(f);
  if(await act(()=>db.doc('asqr/'+f).set({tk,t:Date.now()})))if(await act(()=>db.doc('asdia/'+f).set({abierto:true,cerrado:false,temp:tp,ini:tp==='i'?'09:15':'09:00',per:P,por:me,porN:meN,t:Date.now()}))){toast('Asistencia abierta. Los secretarios de unidad ya pueden registrar.');avisar(unidades().map(u=>{const m=asMs(u,P).find(x=>cargoU(x)==='Secretario');return m?'m:'+m.id:''}),'Asistencia abierta','Ya puedes registrar la asistencia de tu unidad de hoy.','#asistencia')}}
 else if(a==='asclose'){if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Cerrar? Los consejeros sin registro quedarán como falta';return}await act(()=>db.doc('asdia/'+f).update({cerrado:true,cerT:Date.now()}))&&toast('Día cerrado.')}
 else if(a==='asreopen')await act(()=>db.doc('asdia/'+f).update({cerrado:false}));
 else if(a==='asqr')asShowQR(f);else if(a==='asqrprint')asPrintQR();else if(a==='asscan')asScan();
 else if(a==='asllega'){const m=mById(id),c=asClasif(f,m);if(!c){toast('Ya pasó la hora límite. Solo la secretaría del club puede registrarlo.');return}const r=A.regs[id]=A.regs[id]||{};r.ll=c;r.h=m2hm(nowMin());A.dirty=1;render()}
 else if(a==='asquita'){const r=A.regs[id];if(r){r.ll='';r.h='';A.dirty=1}render()}
 else if(a==='asaprob'){const x=S.asistencia.find(y=>y.id===id);if(!x)return;if(await act(()=>db.doc('asistencia/'+id).update({estado:'aprob',apr:me,aprN:meN,aprT:Date.now()}))){toast('Aprobado. Los pioneros ya están en la banca.');const ms=asMs(x.unidad,perOf(x)),t=ms.find(m=>cargoU(m)==='Tesorero'),s=ms.find(m=>cargoU(m)==='Secretario');avisar([t&&'m:'+t.id,s&&'m:'+s.id].filter(Boolean),'Pioneros por cobrar',`${x.unidad}, ${fD(x.fecha,{day:'numeric',month:'short'})}: se aprobaron ${asTotDoc(x)} pioneros. El tesorero de la unidad los cobra al finalizar las actividades.`,'#asistencia')}}
 else if(a==='ascob'){await act(()=>db.doc('asistencia/'+id).update({cob:true,cobT:Date.now(),cobPor:meN}))&&toast('Marcado como cobrado.')}
 else if(a==='asdirman'){if(!dirAbierto(f)){toast('Ya pasó la hora de inicio: ya no se puede marcar.');return}const l=S.lideres.find(x=>x.id===id);await act(()=>db.doc('asdir/'+f+'_'+id).set({f,lid:id,n:l?l.nombre:'',via:'man',ts:ST(),t:Date.now(),por:me,porN:meN,per:P}))&&toast('Llegada marcada a las '+m2hm(nowMin())+'.')}
 else if(a==='asini'){if(!asSecClub()&&!asDirOK())return;const v=($('#asIniN')||{}).value;if(!hm2m(v)){toast('Elige la hora.');return}if(asDirOK()){await act(()=>db.doc('asdia/'+f).update({ini:v,iniProp:'',iniApN:meN}))&&toast('Hora de inicio cambiada a '+v+'.')}else{const mot=prompt('¿Por qué cambia la hora? (ej.: actividad especial)')||'';if(await act(()=>db.doc('asdia/'+f).update({iniProp:v,iniMot:mot,iniPor:me,iniPorN:meN}))){toast('Pedido enviado. Lo aprueba un director asociado.');avisar(asocDe('').map(l=>'l:'+l.id).concat(dirKeys()),'Cambio de hora por aprobar',`${meN} pide empezar el ${fD(f,{day:'numeric',month:'short'})} a las ${v}${mot?' ('+mot+')':''}.`,'#asistencia')}}}
 else if(a==='asiniok'){const d=asDia(f);if(d&&d.iniProp)await act(()=>db.doc('asdia/'+f).update({ini:d.iniProp,iniProp:'',iniApN:meN}))&&toast('Nueva hora aprobada.')}
 else if(a==='ascond'){if(!asCondOK())return;const x=asCond(f,id);if(x){await act(()=>db.doc('asconducta/'+x.id).delete())&&toast('Descuento quitado.');return}const mot=prompt('Motivo del descuento por conducta (se verá en el historial):');if(mot===null)return;const m=mById(id);if(await act(()=>db.doc('asconducta/'+f+'_'+id).set({f,mid:id,u:m?pv(m,'unidad'):'',pts:asV().cd,mot:mot.trim(),por:me,porN:meN,per:f.slice(0,4),t:Date.now()}))){toast('Descontados '+(-asV().cd)+' pioneros.');avisar(['m:'+id],'Descuento por conducta',`${-asV().cd} pioneros el ${fD(f,{day:'numeric',month:'short'})}${mot.trim()?': '+mot.trim():''}.`,'#banca')}}
 else if(a==='asinino')await act(()=>db.doc('asdia/'+f).update({iniProp:''}))&&toast('Pedido rechazado.');
 else if(a==='asdirdel'){if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Quitar?';return}await act(()=>db.doc('asdir/'+f+'_'+id).delete())}
 else if(a==='asform'){const u=id;await act(()=>db.doc('asform/'+f).set({u,nota:b.dataset.v,por:me,porN:meN,per:P,t:Date.now()}))&&(toast('Formación calificada.'),avisar([...dirKeys(),...consAsU(u).map(l=>'l:'+l.id)],'Formación',`La unidad ${u} hizo la formación: ${FNOTA[b.dataset.v][0].toLowerCase()}.`,'#asistencia'))}
 else if(a==='asmulta'){const m=asMultas(P).find(x=>x.id===id);if(!m)return;await act(()=>db.doc('multas/'+id).set({f:m.f,lid:m.lid,monto:m.monto,pag:true,por:meN,t:Date.now(),per:P}))&&toast('Multa registrada como pagada.')}
 else if(a==='aspermm'){const mid=$('#apM').value,pf=$('#apF').value,m=mById(mid);if(!m||!pf){toast('Elige al conquistador y el domingo.');return}
  if(pd(pf)<pd(hoy())-7*864e5){toast('Ese permiso ya venció: se puede presentar hasta el domingo siguiente.');return}
  if(S.aspermiso.some(p=>p.tipo==='m'&&p.ref===mid&&p.f===pf&&p.estado!=='rech')){toast('Ya hay un permiso para ese día.');return}
  const u=pv(m,'unidad'),g=UGEN(u);if(await act(()=>db.collection('aspermiso').add({tipo:'m',ref:mid,n:m.nombre,u,f:pf,per:P,motivo:$('#apMot').value.trim(),estado:'pend',por:me,porN:meN,t:Date.now()}))){toast('Permiso enviado. Lo aprueba '+(g==='F'?'la directora asociada':'el director asociado')+'.');avisar(aprobKeys(g),'Permiso por aprobar',`${short(m.nombre)} (${u}) pide permiso para el ${fD(pf,{day:'numeric',month:'short'})}.`,'#asistencia')}}
 else if(a==='aspermL'){const l=S.lideres.find(x=>x.id===$('#apL').value),pf=$('#apLF').value;if(!l||!pf||!asDirOK())return;if(pd(pf)-pd(hoyL())<2*864e5){toast('El permiso se pide con 2 días de anticipación como mínimo.');return}if(S.aspermiso.some(p=>p.tipo==='l'&&p.ref===l.id&&p.f===pf&&p.estado!=='rech')){toast('Ya hay un permiso para ese día.');return}
  if(await act(()=>db.collection('aspermiso').add({tipo:'l',ref:l.id,n:l.nombre,u:l.unidad||'',f:pf,per:P,motivo:$('#apLMot').value.trim(),reemp:$('#apR').value,estado:'pend',por:me,porN:meN,t:Date.now()}))){toast('Permiso enviado. Lo aprueba el director.');avisar(['owner',...ldK(x=>/^director$/i.test(String(x.cargo||'').trim())),...($('#apR').value?['l:'+$('#apR').value]:[])],'Permiso de la directiva',`${short(l.nombre)} pide permiso para el ${fD(pf,{day:'numeric',month:'short'})}.`,'#asistencia')}}
 else if(a==='aspermok'||a==='aspermno'){const p=S.aspermiso.find(x=>x.id===id);if(!p)return;if(p.tipo==='l'?!isDirTit():!asDirOK()){toast(p.tipo==='l'?'Los permisos de los líderes los aprueba el director.':'No puedes aprobar este permiso.');return}const okk=a==='aspermok';if(await act(()=>db.doc('aspermiso/'+id).update({estado:okk?'aprob':'rech',apr:me,aprN:meN,aprT:Date.now()}))){toast(okk?'Permiso aprobado.':'Permiso rechazado.');avisar([p.por,p.tipo==='l'?'l:'+p.ref:'',okk&&p.reemp?'l:'+p.reemp:''].filter(Boolean),okk?'Permiso aprobado':'Permiso rechazado',`${short(p.n||'')}, ${fD(p.f,{day:'numeric',month:'short'})}${okk&&p.reemp?'. Reemplazo: '+short((S.lideres.find(x=>x.id===p.reemp)||{}).nombre||''):''}.`,'#asistencia')}}
 else if(a==='astarc'){st.asTarC=b.dataset.v;render()}
 else if(a==='astarsave'){const c=st.asTarC,regs={};document.querySelectorAll('[data-astar]').forEach(x=>{if(x.checked)regs[x.dataset.astar]=true});await act(()=>db.doc('astarea/'+slugU(c)+'_'+f).set({clase:c,f,per:P,regs,por:me,porN:meN,t:Date.now()}))&&toast('Tarea guardada: '+Object.keys(regs).length+' conquistadores.')}
 else if(a==='astar'){st.asTarC=b.dataset.v;$('#asF').value=id;location.hash='#asistencia';render();setTimeout(()=>$('#asTar').scrollIntoView({behavior:'smooth'}),200)}
 else return false;return true}
async function asSave(){const A=st.as;if(!A)return;const d=asDia(A.f),club=asSecClub(),sU=mySecU();if(!asEditable(A,d)){toast('No puedes registrar esta asistencia.');return}
 const ms=asMs(A.u,P),regs={},done=new Set(asAmigos(P).filter(x=>x.f<A.f).map(x=>x.k));
 for(const x of ms){const r=A.regs[x.id];if(!r||!(r.ll||r.b||r.po||r.cu||r.am))continue;const o={ll:r.ll||'',h:r.h||'',b:!!r.b,po:!!r.po,cu:!!r.cu,am:!!r.am&&!!r.ll,amN:r.am?String(r.amN||'').trim():''};
  if(o.am&&o.amN.split(/\s+/).length<2){toast('Escribe el nombre y el apellido del amigo de '+short(x.nombre)+'.');return}
  if(o.am&&done.has(norm(o.amN))){toast(o.amN+' ya dio su premio de 3 domingos: ya no se puede registrar como invitado.');return}
  o.pts=asPts(o,false);regs[x.id]=o}
 const ap=asAprob()&&club,est=ap?'aprob':'pend',me=myKey();
 const doc={unidad:A.u,fecha:A.f,regs,per:P,v:2,estado:est,por:me,porN:keyN(me),t:Date.now()};if(ap){doc.apr=me;doc.aprN=keyN(me);doc.aprT=Date.now()}
 if(await act(()=>db.doc('asistencia/'+A.key).set(doc))){A.saved=true;A.dirty=0;A.estado=est;
  if(ap)toast('Asistencia guardada y aprobada. Los pioneros ya están en la banca.');
  else{toast('Asistencia guardada. Falta la aprobación de tesorería.');}
  {const tz=ms.find(m=>cargoU(m)==='Tesorero'),n=asTotDoc(doc),pre=Object.values(regs).filter(r=>r.ll).length,an=A.x&&A.x.v===2?asTotDoc(A.x):-1;if(tz&&n!==an&&!(A.x&&A.x.cob))avisar(['m:'+tz.id],'Pioneros por cobrar hoy',`${A.u}, ${fD(A.f,{day:'numeric',month:'short'})}: hay ${n} pioneros por cobrar (${pre} ${pre===1?'presente':'presentes'}). Cóbralos en la tesorería al finalizar las actividades y repártelos en tu unidad.`,'#asistencia');else if(!tz)setTimeout(()=>toast(`${A.u} todavía no tiene tesorero: la directiva lo elige en Tu unidad, «Cargo en la unidad».`),3600)}
  if(!ap){const tot=Object.values(regs).reduce((s,r)=>s+r.pts,0);avisar([...tesKeys(),...dirKeys()],'Asistencia por aprobar',`${A.u}, ${fD(A.f,{day:'numeric',month:'short'})}: ${Object.values(regs).filter(r=>r.ll).length} presentes, ${tot} pioneros. Registró ${keyN(me)}.`,'#asistencia')}}}

/* clase bíblica para padres: qué familiar o amigo de cada conquistador vino (no da pioneros) */
const FAMR=['Papá','Mamá','Abuelito','Abuelita','Tío','Tía','Hermano','Hermana','Padrino','Madrina','Amigo','Amiga','Vecino','Vecina','Otro apoderado'];
const famDe=s=>Object.entries((s&&s.fam)||{}).map(([id,l])=>[mById(id),(l||[]).filter(x=>FAMR.includes(x))]).filter(([m,l])=>m&&l.length).sort((a,b)=>byName(a[0],b[0]));
function cbFamForm(C){return CLASES.concat(['']).map(c=>{const ms=S.miembros.filter(x=>pv(x,'unidad')&&pv(x,'clase')===c).sort(byName);if(!ms.length)return '';
 return `<fieldset class="cbk" style="--cc:${c?CC[c]:'var(--mut)'}"><legend>${c?pin(c)+h(c):'Sin clase'}</legend>${ms.map(x=>{const L=C.fam[x.id]||[];return `<div class="cbf"><b>${h(short(x.nombre))}</b><div class="cbfx">${L.map(f=>`<span class="chip t">${h(f)}<button type="button" data-act="cbfdel" data-id="${h(x.id)}" data-v="${h(f)}" aria-label="Quitar ${h(f)} de ${h(x.nombre)}">×</button></span>`).join('')}<select data-cbf="${h(x.id)}" aria-label="Añadir quién vino de la familia de ${h(x.nombre)}"><option value="">+ ¿Quién vino?</option>${FAMR.filter(f=>!L.includes(f)).map(f=>`<option>${h(f)}</option>`).join('')}</select></div></div>`}).join('')}</fieldset>`}).join('')}
function cbFamItem(s){const F=famDe(s),n=F.reduce((t,[,l])=>t+l.length,0),ver=canCB()||!!myLider();
 return `<div class="item"><div class="price"><span class="tag p">${h(fD(s.fecha,{weekday:'long',day:'numeric',month:'short'}))}</span><span class="tag gold">Padres y familia</span></div><h3>${h(s.tema||'Clase bíblica para padres')}</h3><p>${n?`Vinieron <b>${n}</b> ${n===1?'familiar o amigo':'familiares y amigos'} de <b>${F.length}</b> ${F.length===1?'conquistador':'conquistadores'}.`:'Todavía no se anotó quién vino.'}</p>
 ${s.antes?`<p><b>Lo que se trabajará:</b> ${h(s.antes)}</p>`:''}${s.hecho?`<p><b>Lo que se hizo:</b> ${h(s.hecho)}</p>`:''}
 ${(s.mat||[]).filter(a=>okUrl(a.url)).length?`<div class="acts">${s.mat.filter(a=>okUrl(a.url)).map(a=>dlA(a.url,a.n)).join('')}</div>`:''}
 ${(s.fotos||[]).filter(a=>okUrl(a.url)).length?`<div class="photos">${s.fotos.filter(a=>okUrl(a.url)).map(a=>`<img src="${h(a.url)}" alt="Foto de la clase" class="zoomable" title="Toca para agrandar">`).join('')}</div>`:''}
 ${F.length&&ver?`<details class="pa"><summary>Quiénes vinieron</summary><ul class="cbfl">${F.map(([m,l])=>`<li><b>${h(short(m.nombre))}</b><span>${h(l.join(', '))}</span></li>`).join('')}</ul></details>`:''}
 <div class="acts cbo"><button class="sm" data-act="cbedit" data-id="${h(s.id)}">Editar</button></div></div>`}
function cbFamAcc(ps){const el=$('#cbFamAcc');if(!el)return;const by={};ps.forEach(s=>famDe(s).forEach(([m,l])=>{const o=by[m.id]=by[m.id]||{m,n:0,q:new Set()};o.n++;l.forEach(x=>o.q.add(x))}));const L=Object.values(by).sort((a,b)=>b.n-a.n||byName(a.m,b.m));
 if(!L.length||!(canCB()||myLider())){el.innerHTML='';return}
 el.innerHTML=`<div class="panel mt"><div class="price"><h3>Familias en la clase bíblica</h3><span class="tag">${ps.length} ${ps.length===1?'clase para padres':'clases para padres'}</span></div><div class="scroll"><table class="cbt"><thead><tr><th>Familia de</th><th class="r">Veces</th><th class="r">Quiénes</th></tr></thead><tbody>${L.map(o=>`<tr><td>${h(short(o.m.nombre))}</td><td class="r num"><b>${o.n}</b></td><td class="r">${h([...o.q].join(', '))}</td></tr>`).join('')}</tbody></table></div></div>`}
const CBV=[['cbP','pa','cbPa'],['cbPb','pb','cbBi'],['cbPi','pi','cbIn']];
const cbV=C=>({pa:C.pa??pcf('cbPa'),pb:C.pb??pcf('cbBi'),pi:C.pi??pcf('cbIn')});
const cbSum=(C,r)=>{const v=cbPts(cbV(C),r)+n0(r&&r.x);return v?'+'+v:''};
function renderCB(){const can=canCB();
 if(!st.cb)st.cb={id:'',tipo:'',fam:{},fecha:sabado(),tema:'',pa:null,pb:null,pi:null,antes:'',hecho:'',mat:[],fotos:[],regs:{}};
 const C=st.cb,pf=C.tipo==='padres';
 if(can){$('#cbTipo').innerHTML=[['','Conquistadores'],['padres','Padres y familia']].map(([v,l])=>`<button type="button" class="${C.tipo===v?'on':''}" data-act="cbtipo" data-v="${v}" aria-pressed="${C.tipo===v}"${C.id&&C.tipo!==v?' disabled':''}>${l}</button>`).join('');$('#cbVals').hidden=pf;$('#cbAsT').textContent=pf?'¿Quién vino de la familia de cada conquistador?':'Asistencia y pioneros extra';
  $('#cbF').value=C.fecha;$('#cbT').value=C.tema;for(const [i,k,d] of CBV)if(document.activeElement!==$('#'+i))$('#'+i).value=C[k]??pcf(d);$('#cbVn').innerHTML=C.id?'Son los valores con los que se guardó esta clase.':`Salen de tu configuración. Si los cambias aquí, valen <b>solo para este sábado</b>. El extra (participación, versículo…) tiene un límite de <b>${pcf('cbMx')}</b> por conquistador.`;if(document.activeElement!==$('#cbA'))$('#cbA').value=C.antes;if(document.activeElement!==$('#cbH'))$('#cbH').value=C.hecho;
  $('#cbEdT').textContent=(C.id?'Editando la clase '+(pf?'para padres ':'')+'del '+fD(C.fecha):pf?'Nueva clase bíblica para padres':'Nueva clase bíblica');
  $('#cbMat').innerHTML=C.mat.map((a,j)=>`<span class="chip t">${h(a.n)}<button data-act="cbmdel" data-v="mat" data-id="${j}" aria-label="Quitar">×</button></span>`).join('')+C.fotos.map((a,j)=>`<span class="chip t">Foto ${j+1}<button data-act="cbmdel" data-v="fotos" data-id="${j}" aria-label="Quitar">×</button></span>`).join('');
  if(pf)$('#cbAs').innerHTML=cbFamForm(C);else $('#cbAs').innerHTML=CLASES.concat(['']).map(c=>{const ms=S.miembros.filter(x=>pv(x,'unidad')&&pv(x,'clase')===c).sort(byName);if(!ms.length)return '';
   return `<fieldset class="cbk" style="--cc:${c?CC[c]:'var(--mut)'}"><legend>${c?pin(c)+h(c):'Sin clase'}</legend>${ms.map(x=>{const r=C.regs[x.id]||{};const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-cb="${h(x.id)}" data-k="${k}"${r[k]?' checked':''}>${t}</label>`;return `<div class="cbr"><div class="cbn">${ck('a','<b>'+h(short(x.nombre))+'</b>')}<b class="num cbtot">${cbSum(C,r)}</b></div><div class="cbx">${ck('b','Biblia')}${ck('i','Invitó')}<input type="number" step="5" min="0" max="${pcf('cbMx')}" placeholder="extra" value="${r.x||''}" data-cb="${h(x.id)}" data-k="x" aria-label="Pioneros extra de ${h(x.nombre)}, hasta ${pcf('cbMx')}"></div></div>`}).join('')}</fieldset>`}).join('');
  $('#cbDel').hidden=!(C.id&&owner)}
 const ss=S.clasebiblica.filter(inP).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''));
 $('#cbList').innerHTML=ss.map(s=>{if(s.tipo==='padres')return cbFamItem(s);const rg=Object.entries(s.regs||{}).filter(([,r])=>r&&(r.a||r.b||r.i||n0(r.x)));const cu=k=>rg.filter(([,r])=>r[k]).length,pres=cu('a'),nb=cu('b'),ni=cu('i');
  return `<div class="item"><div class="price"><span class="tag p">${h(fD(s.fecha,{weekday:'long',day:'numeric',month:'short'}))}</span><span class="tag ok">${pres} ${pres===1?'asistió':'asistieron'} · +${n0(s.pa)}</span></div>${nb||ni?`<div class="chips">${nb?`<span class="chip t">&#128214; ${nb} con Biblia · +${n0(s.pb)}</span>`:''}${ni?`<span class="chip t">&#129309; ${ni} ${ni===1?'invitó':'invitaron'} · +${n0(s.pi)}</span>`:''}</div>`:''}<h3>${h(s.tema||'Clase bíblica')}</h3>
  ${s.antes?`<p><b>Lo que se trabajará:</b> ${h(s.antes)}</p>`:''}${s.hecho?`<p><b>Lo que se hizo:</b> ${h(s.hecho)}</p>`:''}
  ${(s.mat||[]).filter(a=>okUrl(a.url)).length?`<div class="acts">${s.mat.filter(a=>okUrl(a.url)).map(a=>dlA(a.url,a.n)).join('')}</div>`:''}
  ${(s.fotos||[]).filter(a=>okUrl(a.url)).length?`<div class="photos">${s.fotos.filter(a=>okUrl(a.url)).map(a=>`<img src="${h(a.url)}" alt="Foto de la clase" class="zoomable" title="Toca para agrandar">`).join('')}</div>`:''}
  ${rg.length?`<details class="pa"><summary>Asistencia y extras</summary><p>${rg.map(([id,r])=>{const m=mById(id);return m?`${h(short(m.nombre))} <b>+${cbPts(s,r)+n0(r.x)}</b>`:''}).filter(Boolean).join(', ')}</p></details>`:''}
  <div class="acts cbo"><button class="sm" data-act="cbedit" data-id="${h(s.id)}">Editar</button></div></div>`}).join('')||empty('Aún no hay clases bíblicas registradas en '+P+'.');
 const nC=ss.filter(s=>s.tipo!=='padres').length;cbFamAcc(ss.filter(s=>s.tipo==='padres'));
 const acc={};S.clasebiblica.filter(inP).forEach(s=>Object.entries(s.regs||{}).forEach(([id,r])=>{if(!r)return;acc[id]=acc[id]||[0,0,0,0,0];const A=acc[id];if(r.a)A[0]++;A[1]+=cbPts(s,r);A[2]+=n0(r.x);if(r.b)A[3]++;if(r.i)A[4]++}));
 $('#cbAcc').innerHTML=CLASES.map(c=>{const ms=S.miembros.filter(x=>pv(x,'clase')===c&&pv(x,'unidad')).sort((a,b)=>{const A=acc[a.id]||[0,0,0],B=acc[b.id]||[0,0,0];return (B[1]+B[2])-(A[1]+A[2])||byName(a,b)});if(!ms.length)return '';
  return `<div class="panel cl" style="--cc:${CC[c]}"><div class="price"><h3>${pin(c)}${h(c)}</h3><span class="tag">${nC} ${nC===1?'clase':'clases'}</span></div><div class="scroll"><table class="cbt"><thead><tr><th>Conquistador</th><th class="r">Asist.</th><th class="r">Biblia</th><th class="r">Invitó</th><th class="r">Extra</th><th class="r">Total</th></tr></thead><tbody>${ms.map(x=>{const A=acc[x.id]||[0,0,0,0,0];return `<tr><td>${h(short(x.nombre))}</td><td class="r num">${A[0]}</td><td class="r num">${A[3]}</td><td class="r num">${A[4]}</td><td class="r num">${A[2]}</td><td class="r num"><b>${A[1]+A[2]}</b></td></tr>`}).join('')}</tbody></table></div></div>`}).join('')}

const cbTot=bx=>{const t=bx.querySelector('.cbtot'),i=bx.querySelector('[data-cb]');if(t&&i&&st.cb)t.textContent=cbSum(st.cb,st.cb.regs[i.dataset.cb])};
/* ---------- participantes de una actividad ---------- */
function openPart(eid){const e=S.eventos.find(x=>x.id===eid);if(!e)return;const pa=S.participa.find(p=>p.id===eid)||{part:{}};const v=n0(e.premio)||(e.tipo==='Importante'?100:50);const f=$('#edf');
 f.innerHTML=`<h3>Participantes: ${h(e.titulo)}</h3><p class="note">Cada participante recibe <b>${v}</b> pioneros${e.tipo==='Importante'?' (actividad importante)':''}. Cambia el valor en Editar actividad.</p>
 <div class="acts"><button type="button" class="sm" id="paAll">Marcar a todos</button><button type="button" class="sm" id="paNone">Quitar a todos</button></div>
 ${unidades().map(u=>{const ms=S.miembros.filter(x=>pv(x,'unidad')===u).sort(byName);return ms.length?`<fieldset><legend>${h(u)}</legend>${ms.map(x=>`<label class="ck"><input type="checkbox" value="${h(x.id)}"${pa.part&&pa.part[x.id]!==undefined?' checked':''}>${h(short(x.nombre))}</label>`).join('')}</fieldset>`:''}).join('')}
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar participantes</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 $('#paAll').onclick=()=>f.querySelectorAll('fieldset input').forEach(i=>i.checked=true);$('#paNone').onclick=()=>f.querySelectorAll('fieldset input').forEach(i=>i.checked=false);
 f.onsubmit=async ev=>{ev.preventDefault();const part={};f.querySelectorAll('fieldset input:checked').forEach(i=>part[i.value]=v);
  if(await act(()=>db.doc('participa/'+eid).set({part,titulo:e.titulo||'',fecha:e.fecha||'',per:perOf(e),t:Date.now()}))){$('#ed').close();toast(`${Object.keys(part).length} participantes guardados.`)}};
 $('#ed').showModal()}
function renderAcc(){
 const b=$('#accBody');const l=myLider(),linked=myId&&S.miembros.find(m=>m.uid===myId),sol=myId&&S.solicitudes.find(s=>s.id===myId);
 let who=admin?'Eres el <b>director</b>: puedes editar todo.':l?`Entraste como <b>${h(l.nombre)}</b> (${h(l.cargo||l.rol)}).${isInst()?' Puedes marcar requisitos'+(l.clase?' de '+h(l.clase):'')+' y registrar especialidades.':' Puedes ver toda la información.'}`:linked?`Entraste como <b>${h(linked.nombre)}</b>. Tu billetera se elige sola.`:'';
 b.innerHTML=`<h3>Acceso al club</h3>`+(!db?`<p>Para entrar, abre esta página con tu cuenta de claude.ai. Así el club sabe quién eres.</p>`:
 `<p class="note">Tu cuenta de claude.ai${myName?': <b>'+h(myName)+'</b>':''}</p>${who?`<p>${who}</p>`:''}
 ${sol&&sol.estado!=='aprobado'?`<div class="aviso">Tu solicitud como ${h(sol.tipo==='lider'?'líder':'conquistador')} (${h(sol.nombre)}) está pendiente de aprobación.</div>`:''}
 ${!admin&&!l&&!linked?`<form id="accF" class="form"><h4>Pedir acceso</h4>
  <div class="seg"><button type="button" id="acL" class="on">Soy líder</button><button type="button" id="acC">Soy conquistador</button></div>
  <label for="acN">Nombre completo<input id="acN" required value="${h(sol?sol.nombre:myName)}"></label>
  <label for="acR" id="acRl">Cargo<select id="acR"><option value="instructor">Instructor(a)</option><option value="consejero">Consejero(a)</option><option value="directiva">Directiva</option></select></label>
  <label for="acK">Clase<select id="acK">${opts(['',...CLASES])}</select></label>
  <label for="acU">Unidad<input id="acU" list="acUl"><datalist id="acUl">${unidades().map(u=>`<option>${h(u)}</option>`).join('')}</datalist></label>
  <button class="pri" type="submit">Enviar solicitud</button></form>`:''}`)+`<div class="acts" style="justify-content:flex-end"><button type="button" id="accX">Cerrar</button></div>`;
 $('#accX').onclick=()=>$('#acc').close();
 const f=$('#accF');if(!f)return;let tipo='lider';
 $('#acL').onclick=()=>{tipo='lider';$('#acL').classList.add('on');$('#acC').classList.remove('on');$('#acRl').hidden=false};
 $('#acC').onclick=()=>{tipo='miembro';$('#acC').classList.add('on');$('#acL').classList.remove('on');$('#acRl').hidden=true};
 f.onsubmit=async e=>{e.preventDefault();const d={tipo,nombre:$('#acN').value.trim(),rol:tipo==='lider'?$('#acR').value:'',clase:$('#acK').value,unidad:$('#acU').value.trim(),estado:'pendiente',t:Date.now()};if(!d.nombre)return;
  if(await act(()=>db.doc('solicitudes/'+myId).set(d))){toast('Solicitud enviada. El director la aprobará.');$('#acc').close()}};
}
let raf=0;
function render(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
 try{const b={},g={};extras(P).forEach(x=>{b[x.mid]=(b[x.mid]||0)+x.monto;if(x.g)g[x.mid]=(g[x.mid]||0)-x.monto});BON=b;GEX=g}catch(e){BON={};GEX={}}
 for(const f of [renderHead,renderInicio,renderToca,renderCDA,renderClub,renderRanking,renderUnidad,renderBanca,renderBQ,renderTienda,renderActividades,renderAsis,renderReq,renderCB,renderEsp,renderElec,renderArchivos,renderPreg,renderInf,renderTes,renderMiembros,renderAjustes,renderNuevo]){try{f()}catch(e){console.error(e)}}
 if($('#acc').open)renderAcc();
})}

/* ---------- routing ---------- */
const GV=['inicio','club','libro','ranking','asistencia','requisitos','plan','especialidades','planesp','tesoreria'];
const VIEWS=['familia','perfil','inicio','club','libro','ranking','unidad','miembros','plan','planesp','mensajes','banca','tienda','album','actividades','asistencia','requisitos','clasebiblica','especialidades','concursos','elecciones','tesoreria','archivos','preguntas','informes','ajustes'];
function route(){if(location.hash.startsWith('#asqr=')){asQrPend(location.hash.slice(6));history.replaceState(null,'','#asistencia')}if(location.hash.startsWith('#bq=')){bqPend(location.hash.slice(4));history.replaceState(null,'','#banca');setTimeout(bqTry,0)}let v=location.hash.slice(1);if(!VIEWS.includes(v))v='inicio';if(document.body.classList.contains('guest')&&!GV.includes(v)){v='inicio';if(location.hash&&location.hash!=='#inicio')history.replaceState(null,'','#inicio')}
 if(esVis()&&!VV.includes(v)){v='inicio';history.replaceState(null,'','#inicio')}
 if(esApo()&&(v==='planesp'||!GV.includes(v))&&!['familia','actividades','mensajes'].includes(v)){v='familia';history.replaceState(null,'','#familia')}
 document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+(v==='planesp'?'plan':v)));
 const on=document.querySelector('#tabs a.on'),tt=$('#tabs');if(on&&tt.scrollWidth>tt.clientWidth){const x=on.offsetLeft-tt.offsetLeft,z=x+on.offsetWidth;if(x<tt.scrollLeft||z>tt.scrollLeft+tt.clientWidth)tt.scrollLeft=x-(tt.clientWidth-on.offsetWidth)/2}tbArrows()}
function tbArrows(){const t=$('#tabs');if(!t)return;const sc=t.scrollWidth>t.clientWidth+4;$('#tbL').hidden=!sc||t.scrollLeft<4;$('#tbR').hidden=!sc||t.scrollLeft+t.clientWidth>=t.scrollWidth-4}
{const pas=k=>{const t=$('#tabs');t.scrollBy({left:k*Math.max(200,t.clientWidth*.8),behavior:'smooth'})};$('#tbL').onclick=()=>pas(-1);$('#tbR').onclick=()=>pas(1)}
$('#tabs').addEventListener('scroll',tbArrows,{passive:true});addEventListener('resize',tbArrows);
addEventListener('hashchange',route);route();
document.addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.matches&&t.matches('[role=button][data-act]')){e.preventDefault();t.click()}});

/* ---------- events ---------- */
$('#yo').onchange=e=>{yo=e.target.value;st.rqClase='';st.rqSel=st.plSel=0;st.unSel='';ls('club-yo',yo);render()};
$('#per').onchange=e=>{P=e.target.value;perChosen=true;sss('club-per',P);st.rqClase='';st.rqSel=st.plSel=0;render()};
$('#rqM').onchange=e=>{st.rqM=e.target.value;render()};
$('#accBtn').onclick=()=>{renderAcc();$('#acc').showModal()};
$('#loginBtn').onclick=()=>ses?logout():openLogin();
$('#bgBtn').onclick=()=>openTema();
$('#rqSesNew').onclick=()=>openSes('');
$('#asF').onchange=()=>render();$('#asU').onchange=()=>render();
$('#asGo').onclick=()=>asSave();
$('#asDel').onclick=async()=>{const b=$('#asDel');if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Borrar este día? Toca otra vez';return}b.dataset.s='';b.textContent='Borrar este día';if(await act(()=>db.doc('asistencia/'+st.as.key).delete())){st.as=null;toast('Asistencia borrada.')}};
['cbF','cbT','cbP','cbPb','cbPi','cbA','cbH'].forEach(k=>$('#'+k).oninput=e=>{const C=st.cb;if(!C)return;const m={cbF:'fecha',cbT:'tema',cbP:'pa',cbPb:'pb',cbPi:'pi',cbA:'antes',cbH:'hecho'}[k];if(m[0]==='p'){C[m]=e.target.value===''?null:Math.max(0,n0(e.target.value));document.querySelectorAll('#cbAs .cbr').forEach(cbTot)}else C[m]=e.target.value});
$('#cbNew').onclick=()=>{st.cb=null;render()};
$('#cbGo').onclick=async()=>{const C=st.cb;if(!C||!C.fecha){toast('Pon la fecha.');return}const regs={};Object.entries(C.regs).forEach(([id,r])=>{if(r&&(r.a||r.b||r.i||n0(r.x)))regs[id]={a:!!r.a,b:!!r.b,i:!!r.i,x:n0(r.x)}});const pf=C.tipo==='padres',fam=Object.fromEntries(Object.entries(C.fam||{}).filter(([,l])=>l&&l.length));if(!Object.keys(pf?fam:regs).length&&!C.id&&!C.tema.trim()){toast(pf?'Anota quién vino o escribe el tema.':'Marca quién asistió o escribe el tema.');return}
 const d={fecha:C.fecha,tema:C.tema.trim(),...(pf?{tipo:'padres',fam,pa:0,pb:0,pi:0}:cbV(C)),antes:C.antes.trim(),hecho:C.hecho.trim(),mat:C.mat,fotos:C.fotos,regs:pf?{}:regs,per:P};
 if(await act(async()=>{if(C.id)await db.doc('clasebiblica/'+C.id).set({...d,t:C.t||Date.now()});/* se guarda entera: si se desmarca a alguien, debe desaparecer */else{const r=await db.collection('clasebiblica').add({...d,t:Date.now()});C.id=r&&r.id||''}})){toast(pf?'Clase para padres guardada.':'Clase bíblica guardada. Los pioneros ya suman en la banca.');st.cb=null;render()}};
$('#cbDel').onclick=async()=>{const b=$('#cbDel');if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Borrar? Toca otra vez';return}b.dataset.s='';b.textContent='Borrar esta clase';if(await act(()=>db.doc('clasebiblica/'+st.cb.id).delete())){st.cb=null;toast('Clase borrada.')}};
$('#cbUpMat').onchange=async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs){toast('Subiendo '+f.name+'…');const url=await up(f);if(url)st.cb.mat.push({n:f.name,url})}render()};
$('#cbUpFoto').onchange=async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs){toast('Subiendo foto…');const url=await upFoto(f);if(url)st.cb.fotos.push({n:'foto',url})}render()};
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.rqd){d.open?st.rqOpen.add(d.dataset.rqd):st.rqOpen.delete(d.dataset.rqd)}},true);
$('#tiModeT').onclick=()=>{st.tiMode='t';render()};$('#tiModeS').onclick=()=>{st.tiMode='s';render()};
$('#tiNew').onclick=()=>openEd(st.tiMode==='s'?'subasta':'tienda');
$('#rqAdd').onclick=()=>openReq('');
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 if(a==='new')openEd(b.dataset.col);
 else if(a==='edit')openEd(b.dataset.col,id);
 else if(a==='newunit')openEd('unidades','',{nombre:b.dataset.v});
 else if(a==='unadd'){if(!owner)return;const n=(prompt('Nombre de la nueva unidad:')||'').trim().replace(/\s+/g,' ');if(!n)return;if(unidades().some(u=>u.toLowerCase()===n.toLowerCase())){toast('Esa unidad ya existe.');return}
  if(!confirm(`Confirmación del editor: ¿añadir la unidad «${n}» al club?`))return;
  if(await act(async()=>{await db.doc('club/config').update({unidadesList:[...UNIDADES,n]});if(!S.unidades.some(x=>x.nombre===n))await db.doc('unidades/'+slugU(n)).set({nombre:n})})){st.unSel=n;toast('Unidad '+n+' añadida.')}}
 else if(a==='unrem'){if(!owner)return;const u=b.dataset.v;if(S.miembros.some(x=>pv(x,'unidad')===u)||consDe(u).length){openUnrem(u);return}
  if(!confirm(`Confirmación del editor: ¿quitar la unidad «${u}»? Su logo y datos se guardan por si vuelve.`))return;
  if(await act(()=>db.doc('club/config').update({unidadesList:UNIDADES.filter(x=>x!==u)}))){st.unSel='';toast('Unidad '+u+' quitada.')}}
 else if(a==='mficha')openFicha(id);
 else if(a==='regpag'){if(await act(()=>db.doc('registro/'+id).update({inscripcion:b.dataset.v})))toast(b.dataset.v==='Pagada'?'Inscripción marcada como pagada.':'Inscripción marcada como pendiente.')}
 else if(a==='ticat'){st.tiCat=b.dataset.v;render()}
 else if(a==='arcat'){st.arCat=b.dataset.v;render()}
 else if(a==='qtema'){st.qTema=b.dataset.v;render()}
 else if(a==='rqc'){st.rqSel=1;st.rqClase=b.dataset.v;st.rqM='';render()}
 else if(a==='rqap')await rqAprobar(id,[b.dataset.v]);
 else if(a==='rqapall')await rqAprobar(id,Object.keys(avOf(id).mk||{}));
 else if(a==='rqan')await rqAnular(id,b.dataset.v);
 else if(a==='rqdev')await rqDevolver(id,b.dataset.v);
 else if(a==='rqopo')await rqComprar(id,b.dataset.v);
 else if(a==='cmmodo')await cModo(b.dataset.c,b.dataset.v);
 else if(a==='cmleer')openComic(b.dataset.c,+b.dataset.v,!!b.dataset.free);
 else if(a==='cmex')openCExam(b.dataset.c,b.dataset.v);
 else if(a==='cmbuy')await cBuy(b.dataset.c,b.dataset.v);
 else if(a==='cmreset')await cReset(id,b.dataset.c);
 else if(a==='libarch')openLibArch(b.dataset.c);
 else if(a==='unsel'){st.unSel=b.dataset.v;render()}
 else if(a==='esu'){st.esU=b.dataset.v;render()}
 else if(a==='esk'){st.esK=b.dataset.v;render()}
 else if(a==='login')openLogin();
 else if(a==='logout')logout();
 else if(a==='ash'){st.asH=b.dataset.v;render()}
 else if(a==='pldom'){st.plDom=b.dataset.v;st.plDomEd=0;renderPlan();if(b.dataset.v)setTimeout(()=>{const p=$('.pldp');p&&p.scrollIntoView({behavior:'smooth',block:'start'})},80)}
 else if(a==='pldunl'){if(!(owner||admin||can('director')))return;const c=st.plC;if(await act(()=>db.doc('planes/'+SLUG[c]+'_'+P).set({dom:{[b.dataset.v]:{abre:true}}},{merge:true})))toast('El instructor puede cambiar este domingo una vez.')}
 else if(a==='pldomed'){st.plDomEd=1;renderPlan()}else if(a==='pldomx'){st.plDomEd=0;renderPlan()}
 else if(a==='pldsave'){const c=st.plC,f=b.dataset.v,bx=$('#pdBox');if(!bx)return;const o={items:[...bx.querySelectorAll('[data-pdi]:checked')].map(x=>x.dataset.pdi),tarea:[...bx.querySelectorAll('[data-pdt]:checked')].map(x=>x.dataset.pdt),lec:[...bx.querySelectorAll('[data-pdl]:checked')].map(x=>+x.dataset.pdl),esp:Object.fromEntries([...bx.querySelectorAll('[data-pde]')].filter(x=>x.value).map(x=>[x.dataset.pde,x.value])),tareaTxt:$('#pdTt').value.trim(),nota:$('#pdNo').value.trim(),abre:false,por:keyN(myKey()),t:Date.now()};{const x0=planDom(c,f)||{},s0=!!((x0.items||[]).length||(x0.tarea||[]).length||x0.tareaTxt||x0.nota);if(s0&&!x0.abre&&isInst()&&!(owner||admin||can('director')||can('secretaria'))){toast('Este domingo ya está guardado. Pide al director asociado que lo desbloquee.');return}}
  if(await act(()=>db.doc('planes/'+SLUG[c]+'_'+P).set({clase:c,per:P,dom:{[f]:o}},{merge:true}))){st.plDomEd=0;toast('Plan del domingo guardado.');renderPlan()}}
 else if(a==='rqguia')openGuia(id);
 else if(a==='lecnext'||a==='lecundo'){const [mid,c]=id.split('|'),x=mById(mid);if(!canLec(x))return;const k=lecN(mid,c),L=LECT[c]||[],n=a==='lecnext'?Math.min(k+1,L.length):Math.max(k-1,0);
  if(await act(()=>db.doc('lectura/'+mid+'_'+P).update({mid,per:P,r:{[c]:[...Array(n).keys()]},t:Date.now(),por:keyN(myKey())}))){if(a==='lecnext'&&n%6===0){toast('¡Página '+(n/6)+' de figuritas desbloqueada!');avisar(['m:'+mid],'Figuritas desbloqueadas','Completaste '+n+' lecturas de '+c+'. Ya puedes imprimir tus figuritas en Clases.','#requisitos')}else if(a==='lecnext'&&n===L.length){toast('¡Lectura bíblica completa!')}}}
 else if(a==='minh'){if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Inhabilitar? Toca otra vez';setTimeout(()=>{if(b.isConnected){b.dataset.s='';b.textContent='Inhabilitar'}},4000);return}await act(()=>inhabM(id))}
 else if(a==='mhab')await act(()=>habM(id));
 else if(a==='linh'||a==='lhab'){if(!canInh())return;if(a==='linh'&&!b.dataset.s){b.dataset.s=1;b.textContent='¿Inactivar? Toca otra vez';return}await act(()=>db.doc('lideres/'+id).update({inactivo:a==='linh'}))&&toast(a==='linh'?'Líder inactivado.':'Líder activo otra vez.')}
 else if(a==='instalar')instalar();
 else if(a==='notifon')notifOn();else if(a==='sndreset'&&admin){await act(()=>db.doc('club/config').update({sonido:''}))&&toast('Sonido de clarín restaurado.')}else if(a==='sndtest')playSnd();else if(a==='zoomimg'){}
 else if(a==='guiaall')openGuiaAll(b.dataset.v,'g');else if(a==='tarjview')openGuiaAll(b.dataset.v,'t');
 else if(a==='cdaed')openCDA();
 else if(a==='pagodel'){if(!(admin||can('director')))return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Eliminar? Toca otra vez';setTimeout(()=>{if(b.isConnected){b.dataset.s='';b.textContent='Eliminar'}},4000);return}await act(()=>db.doc('pagos/'+id).delete())&&toast('Pago eliminado.')}
 else if(a==='pgavisar')progAvisar(st.pgF,true);
 else if(a==='lecprint'){const [mid,c,j]=id.split('|');lecPrint(mid,c,+j)}
 else if(a==='libeval'||a==='libfin'){const [mid,lid]=id.split('|'),e=libEst(mid,lid),k=a==='libeval'?'eval':'fin';if(k==='fin'&&!asDirOK()){toast('Lo marcan los directores asociados.');return}await act(()=>db.doc('libest/'+mid+'_'+lid).update({mid,lib:lid,[k]:!e[k],[k+'Por']:keyN(myKey()),t:Date.now()}))&&toast(!e[k]?(k==='eval'?'Listo para evaluación.':'Libro completado.'):'Quitado.')}
 else if(/^as[a-zA-Z]+$/.test(a)&&a!=='asload'&&await asAction(a,b,id)){}
 else if(a==='asload'){$('#asF').value=id;fillSelect($('#asU'),unidades().map(u=>`<option>${h(u)}</option>`).join(''));$('#asU').value=b.dataset.v;st.as=null;render();$('#asEd').scrollIntoView({behavior:'smooth'})}
 else if(a==='part')openPart(id);
 else if(a==='rqdet')openDet(id);
 else if(a==='sesedit')openSes(id);
 else if(a==='cmgo'){const inp=document.querySelector(`[data-cmt="${CSS.escape(id)}"]`);const t=inp&&inp.value.trim();if(!t)return;const m=buyer()||me(),l=myLider();
  const nombre=m?m.nombre:l?l.nombre:admin?'Dirección':(ses&&ses.n)||'';if(!nombre){toast('Entra con tu usuario o elige tu nombre en “Soy” para comentar.');return}
  if(await act(()=>db.collection('comentarios').add({clase:st.rqClase,rid:id,nombre,texto:t,t:Date.now()}))){inp.value='';toast('Comentario enviado.');const rq=tarjeta(st.rqClase).find(x=>x.id===id);
   avisar([...instKeys(st.rqClase),...dirKeys()],'Nuevo comentario en requisitos de '+st.rqClase,`${nombre}: “${t.slice(0,200)}”${rq?' — en el requisito: '+rq.t.slice(0,90):''}`,'#requisitos')}}
 else if(a==='rqadel'||a==='rqidel'){const rid=id,k=rqKey(rid),d=S.reqinfo.find(x=>x.id===k)||{};if(!canQuit(st.rqClase))return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Quitar? Toca otra vez';return}
  const upd=a==='rqidel'?{img:''}:{adj:(d.adj||[]).filter((_,ix)=>ix!==+b.dataset.i)};if(await act(()=>db.doc('reqinfo/'+k).set(upd,{merge:true})))toast('Quitado.')}
 else if(a==='sesadel'){const s=S.sesiones.find(x=>x.id===id);if(!s||!canQuit(s.clase))return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Quitar? Toca otra vez';return}if(await act(()=>db.doc('sesiones/'+id).set({adj:(s.adj||[]).filter((_,ix)=>ix!==+b.dataset.i)},{merge:true})))toast('Quitado.')}
 else if(a==='cmdel'){if(await act(()=>db.doc('comentarios/'+id).delete()))toast('Comentario quitado.')}
 else if(a==='ulogodel'||a==='ulogores'){const u=b.dataset.v,i=S.unidades.find(x=>x.nombre===u);const v=a==='ulogodel'?'none':'';
  if(await act(()=>i?db.doc('unidades/'+i.id).update({img:v}):db.doc('unidades/'+slugU(u)).set({nombre:u,img:v})))toast(a==='ulogodel'?'Logo quitado.':'Mascota restaurada.')}
 else if(a==='esplogodel'){if(await act(()=>db.doc('espcat/'+slugU(b.dataset.v)).set({nombre:b.dataset.v,img:''})))toast('Logo quitado.')}
 else if(a==='qopen'){const who=buyer();if(!who){openLogin();return}const k='club-qd-'+who.id+'-'+hoy();if(!ls(k))ls(k,String(Date.now()));renderReto()}
 else if(a==='qans'){const who=buyer();if(!who){openLogin();return}if(who&&+ls('club-qd-'+who.id+'-'+hoy())&&Date.now()-(+ls('club-qd-'+who.id+'-'+hoy()))>QSEG*1000+800){return}const q=qBank().find(x=>x.id===id);if(!q)return;const f=hoy(),rid=who.id+'_'+f+'_'+id;if(S.respuestas.some(x=>x.mid===who.id&&x.fecha===f)){toast('Ya respondiste la pregunta de hoy.');return}
  if(S.respuestas.some(x=>x.id===rid)){toast('Ya respondiste esta pregunta.');return}
  const ok=b.dataset.v===String(q.ok||'A');b.disabled=true;
  if(st.qaB)return;st.qaB=true;clearInterval(st.qdIv);const gS=ok&&await albGana(sesM()||actor(),f);st.qaB=false;
  if(await act(()=>db.doc('respuestas/'+rid).set({mid:who.id,qid:id,fecha:f,op:b.dataset.v,ok,pts:ok?QPTS():0,per:P,t:Date.now(),...(gS?{sobre:true}:{})})))toast(ok?`¡Correcto! +${QPTS()} pioneros`+(gS?' y ¡ganaste un sobre de figuritas!':''):'Respuesta incorrecta.')}
 else if(a==='gencred'){b.disabled=true;if(await act(()=>genCred(b.dataset.v,id)))toast('Usuario listo.');b.disabled=false}
 else if(a==='fbsync'){if(!FB)return;b.disabled=true;let k=0,bad=[];const todo=S.credenciales.filter(c=>{const a2=S.cuentas.find(x=>x.id===c.id);return !(a2&&a2.uid)});
  for(const c of todo){try{const uid=await BK.createAccount(c.usuario||c.id,c.clave);await db.doc('roles/'+uid).set({tipo:c.tipo,ref:c.ref,u:c.usuario||c.id});await db.doc('cuentas/'+(c.usuario||c.id)).update({uid});k++;b.textContent=k+' de '+todo.length+'…'}catch(e){bad.push((c.usuario||c.id)+': '+(e&&e.message||e))}}
  b.disabled=false;b.textContent='Activar cuentas en la app';toast(bad.length?`Activadas ${k}. Con problema: ${bad.length} (mira la consola).`:`Listo: ${k} cuentas activadas.`);if(bad.length)console.warn(bad.join('\n'))}
 else if(a==='bkexp'){const out={app:'club-emanuel',v:1,fecha:new Date().toISOString(),config:S.config||{},cols:{}};
  for(const c of [...COLS,...ADMCOLS])out.cols[c]=(S[c]||[]).map(({full,...x})=>full?{...x,nombre:full}:{...x});
  const js=JSON.stringify(out);
  if(!FB){try{await navigator.clipboard.writeText(js);toast('Respaldo copiado. Pégalo en la nueva app con «Pegar respaldo». Contiene contraseñas: no lo pegues en otro lugar.')}catch(_){const f=$('#edf');f.innerHTML=`<h3>Respaldo del club</h3><p class="note">Copia todo el texto (Ctrl+A y Ctrl+C) y pégalo en la nueva app con «Pegar respaldo». Contiene contraseñas: no lo pegues en otro lugar.</p><textarea id="bkOut" rows="8" readonly></textarea><div class="acts" style="justify-content:flex-end"><button type="button" id="edX" class="pri">Cerrar</button></div>`;
   $('#bkOut').value=js;$('#edX').onclick=()=>$('#ed').close();f.onsubmit=e=>e.preventDefault();$('#ed').showModal();setTimeout(()=>{$('#bkOut').focus();$('#bkOut').select()},50)}return}
  const bl=new Blob([js],{type:'application/json'});const u=URL.createObjectURL(bl);const l=document.createElement('a');l.href=u;l.download='respaldo-club-emanuel-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);
  toast('Respaldo descargado. Contiene contraseñas y datos de menores: guárdalo en un lugar privado.')}
 else if(a==='bkpaste'){const f=$('#edf');f.innerHTML=`<h3>Pegar respaldo</h3><p class="note">Pega aquí el respaldo copiado desde la versión anterior.</p><label for="bkT">Respaldo<textarea id="bkT" rows="6" required></textarea></label><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Restaurar</button></div>`;
  $('#edX').onclick=()=>$('#ed').close();f.onsubmit=async e=>{e.preventDefault();let j;try{j=JSON.parse($('#bkT').value)}catch(x){toast('El texto pegado no es un respaldo válido.');return}$('#ed').close();await restore(j)};$('#ed').showModal()}
 else if(a==='genall'){b.disabled=true;let k=0;const has=(t,i)=>S.credenciales.some(c=>c.tipo===t&&c.ref===i);
  await act(async()=>{for(const m of S.miembros.filter(m=>pv(m,'unidad')&&!has('m',m.id))){await genCred('m',m.id);k++;b.textContent=k+' listos…'}for(const l of S.lideres.filter(l=>!has('l',l.id))){await genCred('l',l.id);k++;b.textContent=k+' listos…'}});
  b.disabled=false;b.textContent='Generar los que faltan';toast(k+' usuarios generados.')}
 else if(a==='uscopy'){const rows=S.credenciales.slice().sort((x,y)=>(x.tipo>y.tipo?1:x.tipo<y.tipo?-1:String(x.nombre).localeCompare(String(y.nombre),'es'))).map(c=>`${c.tipo==='l'?'Líder':'Conquistador'}\t${c.nombre}\t${c.usuario}\t${c.clave}`);
  try{await navigator.clipboard.writeText('Tipo\tNombre\tUsuario\tContraseña\n'+rows.join('\n'));toast('Lista copiada: pégala en Word o Excel.')}catch(_){toast('No se pudo copiar.')}}
 else if(a==='cbedit'){const s=S.clasebiblica.find(x=>x.id===id);if(!s)return;st.cb={id,t:s.t,tipo:s.tipo||'',fam:JSON.parse(JSON.stringify(s.fam||{})),fecha:s.fecha||'',tema:s.tema||'',pa:n0(s.pa),pb:s.pb==null?null:n0(s.pb),pi:s.pi==null?null:n0(s.pi),antes:s.antes||'',hecho:s.hecho||'',mat:[...(s.mat||[])],fotos:[...(s.fotos||[])],regs:JSON.parse(JSON.stringify(s.regs||{}))};render();$('#cbEd').scrollIntoView({behavior:'smooth'})}
 else if(a==='cbtipo'){if(st.cb&&!st.cb.id){st.cb.tipo=b.dataset.v;render()}}
 else if(a==='cbfdel'){const F=st.cb&&st.cb.fam;if(F&&F[id]){F[id]=F[id].filter(x=>x!==b.dataset.v);render()}}
 else if(a==='cbmdel'){st.cb[b.dataset.v].splice(+id,1);render()}
 else if(a==='rqedit')openReq(id);
 else if(a==='pedir'){
  const m=buyer(),t=S.tienda.find(x=>x.id===id);if(!t)return;
  if(!m){if(admin)toast('Elige arriba, en “Soy”, para quién es el pedido.');else openLogin();return}
  if(dispo(m)<n0(t.precio)){const c=comprom(m);toast(`Te faltan ${n0(t.precio)-dispo(m)} pioneros${c?` (tienes ${c} comprometidos en pujas o pedidos)`:''}.${fis(m)?' Tienes '+fis(m)+' en billetes: deposítalos en tesorería para usarlos aquí.':''}`);return}
  if(await act(()=>db.collection('pedidos').add({mid:m.id,nombre:m.nombre||'',item:t.id,art:t.nombre||'',precio:n0(t.precio),estado:'pendiente',per:P,t:Date.now()})))toast('Pedido enviado. El director lo aprobará.');
 }
 else if(a==='aprobar'){const p=S.pedidos.find(x=>x.id===id);if(!p)return;b.disabled=true;
  if(await act(async()=>{await ajustar(p.mid,-n0(p.precio),'Compra: '+p.art,true);await db.doc('pedidos/'+id).update({estado:'entregado'});const t=S.tienda.find(x=>x.id===p.item);if(t&&t.stock!=null&&t.stock!=='')await db.doc('tienda/'+t.id).update({stock:Math.max(0,n0(t.stock)-1)})}))toast('Pedido aprobado y cobrado.')}
 else if(a==='rechazar'){if(await act(()=>db.doc('pedidos/'+id).update({estado:'rechazado'})))toast('Pedido rechazado.')}
 else if(a==='pujar'){const m=buyer(),s=S.subasta.find(x=>x.id===id);if(!s)return;
  if(!m){if(admin)toast('Elige arriba, en “Soy”, por quién pujas.');else openLogin();return}
  const v=n0($('#pj_'+CSS.escape(id)).value),top=S.pujas.filter(p=>p.sid===id).reduce((x,p)=>Math.max(x,n0(p.monto)),0),min=top?top+5:n0(s.base);
  if(v<min){toast(`La oferta mínima es ${min} pioneros.`);return}
  if(v>dispo(m,id)){const c=comprom(m,id);toast(c?`Solo puedes ofrecer ${dispo(m,id)} pioneros: tienes ${dig(m)} digitales y ${c} ya están comprometidos en otras pujas o pedidos.`:`Solo tienes ${dig(m)} pioneros digitales: no puedes ofrecer más de lo que tienes.`);return}
  if(await act(()=>db.collection('pujas').add({sid:id,mid:m.id,nombre:m.nombre||'',monto:v,per:P,t:Date.now()})))toast('¡Oferta registrada!')}
 else if(a==='cerrar'){const s=S.subasta.find(x=>x.id===id);if(!s)return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Cerrar? Toca otra vez';return}
  const pj=S.pujas.filter(p=>p.sid===id).sort((x,y)=>n0(y.monto)-n0(x.monto));const win=pj.find(p=>{const m=mById(p.mid);return m&&dig(m)>=n0(p.monto)});
  if(await act(async()=>{if(win)await ajustar(win.mid,-n0(win.monto),'Subasta: '+s.titulo,true);await db.doc('subasta/'+id).update({estado:'cerrada',ganador:win?win.nombre:'',monto:win?n0(win.monto):0})}))toast(win?`Ganó ${win.nombre}. Se descontaron ${win.monto} pioneros.`:'Subasta cerrada sin ganador.')}
 else if(a==='votar'){if(!myId){toast('Entra con tu cuenta para votar.');return}
  if(await act(()=>db.doc('votos/'+myId).set({...(S.votos.find(v=>v.id===myId)||{}),[id]:b.dataset.v,t:Date.now()})))toast('Voto registrado.')}
 else if(a==='publicar'){const cnt={};S.votos.forEach(v=>{if(v[id])cnt[v[id]]=(cnt[v[id]]||0)+1});if(await act(()=>db.doc('elecciones/'+id).update({resultados:cnt,publicado:true})))toast('Resultados publicados.')}
 else if(a==='undo'){const x=S.movimientos.find(y=>y.id===id);if(!x)return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Seguro?';return}
  if(await act(async()=>{const m=mById(x.mid);const keep=P;P=perOf(x);if(m)await updM(m.id,{saldo:base(m)-n0(x.monto),...(x.g?{gas:gasB(m)+n0(x.monto)}:{})});P=keep;await db.doc('movimientos/'+id).delete()}))toast('Movimiento revertido.')}
 else if(a==='delar'){if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Seguro?';return}if(await act(()=>db.doc(b.dataset.col+'/'+id).delete()))toast('Quitado.')}
 else if(a==='esdel'){if(await act(()=>db.doc('especialidades/'+id).delete()))toast('Especialidad quitada.')}
 else if(a==='revisar'){if(await act(()=>db.doc('entregas/'+id).update({estado:'revisado'})))toast('Marcado como revisado.')}
 else if(a==='invadd'){const m=mById(id);if(m&&!invHab(m)){const r=asPorc(m,P);toast(`${short(m.nombre)} tiene ${Math.round(r.p*100)}% de asistencia: necesita 70% para investirse. Que hable con su director asociado.`);return}if(m&&await act(()=>db.collection('investidura').add({mid:id,nombreM:m.nombre,clase:pv(m,'clase'),tipo:'Regular',estado:'Candidato',per:P,t:Date.now()})))toast('Añadido a la investidura.')}
 else if(a==='solok'){const s0=S.solicitudes.find(x=>x.id===id);if(!s0)return;const link=$('#ln_'+CSS.escape(id)).value,s={...s0};if(!link&&(s.tipo==='lider'?uLidLlena(s.unidad):uLlena(s.unidad,P))){toast(s.tipo==='lider'?uLidT(s.unidad):uLlenaT(s.unidad)+' Se aprueba sin unidad; asígnala en Miembros.');s.unidad=''}
  if(await act(async()=>{
   if(s.tipo==='lider'){if(link)await db.doc('lideres/'+link).update({uid:id});else await db.collection('lideres').add({nombre:s.nombre,cargo:s.rol==='instructor'?'Instructor(a)':s.rol==='consejero'?'Consejero(a)':'Otro',rol:s.rol||'consejero',clase:s.clase||'',unidad:s.unidad||'',uid:id,orden:50,t:Date.now()})}
   else{if(link)await db.doc('miembros/'+link).update({uid:id});else await db.collection('miembros').add({nombre:s.nombre,unidad:s.unidad||'',uid:id,t:Date.now(),p:{[P]:{unidad:s.unidad||'',clase:s.clase||'',saldo:0}}})}
   await db.doc('solicitudes/'+id).update({estado:'aprobado'});
  }))toast('Acceso aprobado.')}
 else if(a==='solno'){if(await act(()=>db.doc('solicitudes/'+id).delete()))toast('Solicitud rechazada.')}
 else if(a==='evvdel'){const ev=S.eventos.find(x=>x.id===id),u=b.dataset.v;if(!ev)return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Quitar? Toca otra vez';return}if(await act(()=>db.doc('eventos/'+id).update({vids:(ev.vids||[]).filter(v=>v.url!==u)}))){toast('Video quitado.');if(owner&&BK.drive&&u.startsWith('#blob/'))BK.drive.borrar(u.slice(1).replace('blob/','blobs/')).catch(()=>{})}}
 else if(a==='foto'){const f=$('#evFile');f.dataset.id=id;f.value='';f.click()}
 else if(a==='pago'){const sc=S.cuotas.find(x=>x.id===$('#tsCu').value),m=mById(id);if(!sc||!m)return;const ex=b.dataset.v==='Exonerado';
  const pd={mid:id,nombreM:m.nombre||'',cid:sc.id,concepto:sc.concepto||'',monto:ex?0:n0(sc.monto),fecha:hoy(),metodo:ex?'':b.dataset.v,estado:ex?'Exonerado':'Pagado',per:P,t:Date.now()};
  if(await act(async()=>{const rf=await db.collection('pagos').add(pd);if(!ex){const c=await cpEmite(rf.id,pd);avisar([...(c.apo?['a:'+c.apo]:[]),'m:'+id],'Boleta de pago lista',`Ya puedes descargar la boleta de ${pd.concepto} (${soles(pd.monto)}) en Tesorería.`,'#tesoreria')}}))toast(ex?'Exonerado.':'Pago registrado. La boleta ya está disponible para la familia.')}
 else if(a==='regmiembro'){const r=S.registro.find(x=>x.id===id);if(!r)return;if(uLlena(r.unidad,P)){toast(uLlenaT(r.unidad));return}
  if(await act(async()=>{await db.collection('miembros').add({nombre:r.nombre,unidad:r.unidad||'',t:Date.now(),p:{[P]:{unidad:r.unidad||'',clase:r.clase||'',saldo:0}}});await db.doc('registro/'+id).update({estado:'Revisada'})}))toast('Miembro creado.')}
});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('nav a[href="#requisitos"],nav a[href="#plan"]');if(t){if(t.hash==='#plan')st.plSel=0;else{st.rqSel=0;st.rqM=''}render()}},true);
document.addEventListener('click',e=>{const im=e.target.closest&&e.target.closest('img.zoomable');if(!im)return;e.preventDefault();let d=$('#lbx');if(!d){d=document.createElement('dialog');d.id='lbx';d.className='lbx';d.innerHTML='<button type="button" class="lbxx" aria-label="Cerrar">&#10005;</button><div class="lbxw"><img alt=""></div><p class="note">Toca la imagen para acercar o alejar.</p>';document.body.appendChild(d);d.addEventListener('click',ev=>{if(ev.target.closest('.lbxx')||ev.target===d)d.close();else if(ev.target.tagName==='IMG')ev.target.classList.toggle('z')})}
 const i=d.querySelector('img');i.src=im.src;i.classList.remove('z');d.showModal();
 /* si la foto grande está en el Drive, la trae y la cambia */
 const g=/^data:image\/.*#blob\/(\w+)$/.exec(im.src);d.dataset.g=g?g[1]:'';if(g&&!esApo())BK.blobURL(g[1]).then(u=>{if(d.open&&d.dataset.g===g[1])i.src=u;else URL.revokeObjectURL(u)}).catch(()=>{})},true);
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.fold){st.asFold=st.asFold||{};st.asFold[t.dataset.fold]=t.open}},true);
document.addEventListener('change',async e=>{
 const c=e.target;
 if(c.id==='sndUp'&&admin){const fl=c.files[0];if(!fl)return;if(fl.size>400000){toast('El audio debe pesar menos de 400 KB (unos segundos).');return}const url=await new Promise(r=>{const rd=new FileReader();rd.onload=()=>r(rd.result);rd.readAsDataURL(fl)});if(await act(()=>db.doc('club/config').update({sonido:url}))){toast('Sonido guardado.');setTimeout(playSnd,500)}return}
 if(c.dataset.rq){const mid=$('#rqM').value;if(!mid)return;const rid=c.dataset.rq;if(pv(mById(mid),'clase')!==st.rqClase){c.checked=!c.checked;toast('Solo puedes marcar a los conquistadores de esta clase.');return}if(aprOf(mid,rid)){c.checked=true;toast('Ya lo aprobó la directiva.');return}if(c.checked&&!rqAbierto(mid,st.rqClase,rid)){c.checked=false;toast('Se pasó la fecha de este requisito: el conquistador debe comprar una oportunidad de '+OPO()+' pioneros.');return}const s=hechosRaw(mid),mk={...(avOf(mid).mk||{})};if(c.checked){s.add(rid);mk[rid]=hoy()}else{s.delete(rid);delete mk[rid]}
  if(!await act(()=>db.doc('avance/'+mid+'_'+P).set({mid,per:P,clase:st.rqClase,hechos:[...s],mk,t:Date.now()})))c.checked=!c.checked;else if(c.checked)rqAvisarLuego(mid,rid)}
 else if(c.dataset.as){const A=st.as;if(!A)return;const r=A.regs[c.dataset.as]=A.regs[c.dataset.as]||{};r[c.dataset.k]=c.type==='checkbox'?c.checked:c.value;A.dirty=1;if(c.dataset.k==='amN')return;if(c.type==='checkbox'&&c.checked&&!r.ll&&asSecClub())r.ll='te';render()}
 else if(c.dataset.asmin){const v=Math.min(20,Math.max(0,n0(c.value)));await act(()=>db.doc('miembros/'+c.dataset.asmin).update({asMin:v}))&&toast('Minutos extra guardados.')}
 else if(c.id==='asMulta'){await act(()=>db.doc('club/config').update({multaTarde:Math.max(0,n0(c.value))}))&&toast('Multa actualizada.')}
 else if(c.dataset.cbf){const C=st.cb,k=c.dataset.cbf;if(C&&FAMR.includes(c.value)){C.fam[k]=[...(C.fam[k]||[]),c.value];render()}}
 else if(c.dataset.cb){const C=st.cb;if(!C)return;const r=C.regs[c.dataset.cb]=C.regs[c.dataset.cb]||{};const k=c.dataset.k,bx=c.closest('.cbr'),mx=pcf('cbMx');if(k==='x'){r.x=Math.max(0,n0(c.value));if(r.x>mx){r.x=mx;toast(`El extra tiene un límite de ${mx} pioneros por conquistador.`)}c.value=r.x||''}else{r[k]=c.checked;if(k==='b'&&c.checked)r.a=true;if(k==='a'&&!c.checked)r.b=false;bx.querySelector('[data-k=a]').checked=!!r.a;bx.querySelector('[data-k=b]').checked=!!r.b}cbTot(bx)}
 else if(c.dataset.mu||c.dataset.mc){const id=c.dataset.mu||c.dataset.mc,k=c.dataset.mu?'unidad':'clase',m=mById(id);if(k==='unidad'&&m&&c.value!==pv(m,'unidad')&&uLlena(c.value,P,id)){toast(uLlenaT(c.value));c.value=pv(m,'unidad')||'';return}if(await act(()=>updM(id,{[k]:c.value})))toast(`${m?m.nombre:''}: ${k} ${c.value||'quitada'} en ${P}.`)}
 else if(c.dataset.mp||c.dataset.mi||c.dataset.mpl){const id=c.dataset.mp||c.dataset.mi||c.dataset.mpl,k=c.dataset.mp?'seguro':c.dataset.mi?'inscripcion':'plan';if(await act(()=>db.doc('privados/'+id).update({p:{[P]:{[k]:c.value}}})))toast('Guardado.')}
 else if(c.dataset.cargou){if(await act(()=>updM(c.dataset.cargou,{cargoU:c.value})))toast(c.value?'Cargo asignado.':'Cargo quitado.')}
 else if(c.dataset.perm){const l=S.lideres.find(x=>x.id===c.dataset.perm);if(!l)return;const p=new Set(Array.isArray(l.permisos)?l.permisos:[]);c.checked?p.add(c.value):p.delete(c.value);
  if(await act(()=>db.doc('lideres/'+l.id).update({permisos:[...p]})))toast('Permisos de '+short(l.nombre)+' guardados.');else c.checked=!c.checked}
 else if(c.dataset.puni){if(uLidLlena(c.value,c.dataset.puni)){toast(uLidT(c.value));c.value=(S.lideres.find(l=>l.id===c.dataset.puni)||{}).unidad||'';return}if(await act(()=>db.doc('lideres/'+c.dataset.puni).update({unidad:c.value})))toast('Unidad asignada.')}
 else if(c.dataset.pclase){if(await act(()=>db.doc('lideres/'+c.dataset.pclase).update({clase:c.value})))toast('Clase asignada.')}
 else if(c.dataset.ulogo&&c.files[0]){const u=c.dataset.ulogo,i=S.unidades.find(x=>x.nombre===u);toast('Subiendo logo…');const url=await up(await shrink(c.files[0],600));
  if(url&&await act(()=>i?db.doc('unidades/'+i.id).update({img:url}):db.doc('unidades/'+slugU(u)).set({nombre:u,img:url})))toast('Logo guardado.')}
 else if(c.dataset.retoup!==undefined&&c.files[0]){const m=actor();if(!m){toast('Entra con tu usuario de conquistador.');return}const f=rtSemF(),rid=m.id+'_'+f;if((S.retos||[]).some(x=>x.id===rid)){toast('Ya subiste tu foto de esta semana.');return}
  toast('Subiendo tu foto…');const url=await up(await shrink(c.files[0],1000));if(!url)return;const u=pv(m,'unidad'),cons=ldK(l=>l.unidad===u&&(lp(l).includes('consejero')||/consej/i.test(l.cargo||l.rol||'')));
  if(await act(()=>db.doc('retos/'+rid).set({mid:m.id,nombreM:fullN(m),fecha:f,reto:dayR(),img:url,estado:'enviado',per:P,t:Date.now()}))){toast('¡Foto enviada! Tu consejero la revisará.');avisar(cons.length?cons:dirKeys(),'Reto de la semana por revisar',`${m.nombre} subió su foto del reto de la semana. Revísala en la pestaña Reto del día.`,'#preguntas')}}
 else if(c.dataset.esplogo&&c.files[0]){const n=c.dataset.esplogo;toast('Subiendo logo…');const url=await up(await shrink(c.files[0],400));if(url&&await act(()=>db.doc('espcat/'+slugU(n)).set({nombre:n,img:url})))toast('Logo guardado.')}
 else if((c.dataset.rqimg||c.dataset.rqadj)&&c.files[0]){const rid=c.dataset.rqimg||c.dataset.rqadj,k=rqKey(rid),d=S.reqinfo.find(x=>x.id===k)||{};const f=c.files[0];toast('Subiendo…');
  const url=await up(c.dataset.rqimg?await shrink(f,1200):f);if(!url)return;
  const nm=c.dataset.rqadj?(document.querySelector(`[data-rqadjn="${CSS.escape(rid)}"]`)||{}).value||'Archivo':'';
  const o=c.dataset.rqimg?{img:url}:{adj:[...(d.adj||[]),{n:nm==='Otro'?f.name:nm,url}]};
  if(await act(()=>db.doc('reqinfo/'+k).set({clase:st.rqClase,rid,esp:d.esp||'',det:d.det||'',adj:d.adj||[],img:d.img||'',...o})))toast('Guardado.')}
 else if(c.dataset.sesfoto&&c.files[0]){const s=S.sesiones.find(x=>x.id===c.dataset.sesfoto);toast('Subiendo foto…');const url=await upFoto(c.files[0]);if(url&&await act(()=>db.doc('sesiones/'+c.dataset.sesfoto).update({fotos:[...((s&&s.fotos)||[]),url]})))toast('Foto añadida.')}
 else if(c.dataset.img&&c.files[0]){toast('Subiendo foto…');const url=await up(await shrink(c.files[0],c.dataset.img.startsWith('miembros/')?480:1200));if(url&&await act(()=>db.doc(c.dataset.img).update({img:url})))toast('Foto guardada.')}
});
async function shrink(file,max){try{if(!/^image\/(jpeg|png|webp)/.test(file.type))return file;const bm=await createImageBitmap(file);const k=Math.min(1,max/Math.max(bm.width,bm.height));if(k===1&&file.size<600000)return file;
 const cv=document.createElement('canvas');cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);
 const bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.85));return bl?new File([bl],'foto.jpg',{type:'image/jpeg'}):file}catch(e){return file}}
async function up(file){if(!assets){toast('Subir archivos no está disponible con tu acceso.');return null}
 try{const r=await assets.upload(file);return r.url||('/_blob/'+r.id)}catch(e){toast('No se pudo subir: '+(e&&e.message||e));return null}}
let drvT0=0;window.clubAvisa=(q,n,p)=>{const t=Date.now();if(p<1&&t-drvT0<350)return;drvT0=t;toast(p<1?`${q} «${n||'archivo'}»: ${Math.round(p*100)} %`:q==='Subiendo'?'Guardando…':'Listo.')};
const drvTope=async()=>BK&&BK.drive?BK.drive.tope():0;
async function fotoMini(file){const bm=await createImageBitmap(file),cv=document.createElement('canvas');let k=Math.min(1,560/Math.max(bm.width,bm.height)),q=.72,o='';for(let i=0;i<6;i++){cv.width=Math.max(1,Math.round(bm.width*k));cv.height=Math.max(1,Math.round(bm.height*k));cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);o=cv.toDataURL('image/jpeg',q);if(o.length<60000)break;k*=.85;q=Math.max(.5,q-.05)}return o}
/* fotos de actividades y clases: con Drive se guarda la foto en grande allá y aquí solo una pequeña */
async function upFoto(file){if(assets&&assets.grande&&/^image\/(jpeg|png|webp)/.test(file.type)&&await drvTope())try{const m=await fotoMini(file),g=await shrink(file,2400),r=await assets.grande(new File([g],file.name||'foto.jpg',{type:g.type}));return m+r.url}catch(e){console.warn('foto en Drive',e)}
 return up(await shrink(file,1400))}
$('#tsCu').onchange=()=>render();$('#miQ').oninput=()=>render();$('#miU').onchange=()=>render();$('#miF').onchange=()=>render();
$('#bkImp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!admin||!FB)return;let j;try{j=JSON.parse(await f.text())}catch(x){toast('Ese archivo no es un respaldo válido.');return}await restore(j)};
async function restore(j){if(!admin||!FB)return;
 if(!j||j.app!=='club-emanuel'||!j.cols){toast('Ese archivo no es un respaldo del club.');return}
 const tot=Object.values(j.cols).reduce((s,a)=>s+a.length,0);if(!confirm(`Se copiarán ${tot} registros a esta app (los que tengan el mismo código se reemplazan). ¿Continuar?`))return;
 const msg=$('#bkMsg');let n=0,bad=0;const fs=firebase.firestore();
 const put=async(path,data)=>{try{await fs.doc(path).set(data);n++}catch(x){bad++;console.warn(path,x)}if(n%20===0)msg.textContent=`${n} de ${tot}…`};
 if(j.config)await put('club/config',j.config);
 for(const [c,arr] of Object.entries(j.cols)){if(c==='cuentas')continue;for(const d of arr){const {id,...rest}=d;if(id)await put(c+'/'+id,rest)}}
 for(const d of (j.cols.cuentas||[])){const {id,uid,s,h,...rest}=d;if(id)await put('cuentas/'+id,rest)}
 msg.textContent=`Listo: ${n} registros copiados${bad?`, ${bad} con error`:''}. Ahora pulsa «Activar cuentas en la app».`};
$('#evFile').onchange=async e=>{const f=e.target.files[0],id=e.target.dataset.id;if(!f||!id)return;const ev=S.eventos.find(x=>x.id===id);
 if(/^video\//.test(f.type)){toast('Subiendo video…');const url=await up(f);if(url&&await act(()=>db.doc('eventos/'+id).update({vids:[...((S.eventos.find(x=>x.id===id)||{}).vids||[]),{n:/\.(mp4|webm|mov|m4v)$/i.test(f.name)?f.name:(f.name||'video')+'.mp4',url}]})))toast('Video añadido.');return}
 toast('Subiendo foto…');const url=await upFoto(f);
 if(url&&await act(()=>db.doc('eventos/'+id).update({fotos:[...(ev&&ev.fotos||[]),url]})))toast('Foto añadida.')};
$('#arGo').onclick=async()=>{const f=$('#arF').files[0],t=$('#arT').value.trim();if(!f){toast('Elige un archivo.');return}
 $('#arMsg').textContent='Subiendo '+f.name+'…';const url=await up(f);$('#arMsg').textContent='';
 if(url&&await act(()=>db.collection('archivos').add({titulo:t||f.name,categoria:$('#arC').value,url,size:f.size,t:Date.now()}))){toast('Archivo subido.');$('#arT').value='';$('#arF').value=''}};
$('#enGo').onclick=async()=>{const m=me(),f=$('#enF').files[0];if(!m){toast('Primero elige tu nombre arriba.');return}if(!f){toast('Elige un archivo.');return}
 $('#enMsg').textContent='Subiendo…';const url=await up(f);$('#enMsg').textContent='';
 if(url&&await act(()=>db.collection('entregas').add({mid:m.id,nombre:m.nombre||'',titulo:$('#enT').value.trim()||f.name,url,estado:'pendiente',per:P,t:Date.now()}))){toast('¡Entregado!');$('#enT').value='';$('#enF').value=''}};
$('#esPara').onchange=()=>render();
$('#esGo').onclick=async()=>{const n=espCanon($('#esN').value),pa=$('#esPara').value;if(!n){toast('Escribe la especialidad.');return}
 let ids=[];if(!pa)ids=[$('#esM').value].filter(Boolean);else if(pa==='sel')ids=[...document.querySelectorAll('#esSelBox input:checked')].map(i=>i.value);else if(pa==='club')ids=S.miembros.filter(x=>pv(x,'unidad')).map(x=>x.id);else if(pa.startsWith('u:'))ids=S.miembros.filter(x=>pv(x,'unidad')===pa.slice(2)).map(x=>x.id);else if(pa.startsWith('c:'))ids=S.miembros.filter(x=>pv(x,'clase')===pa.slice(2)).map(x=>x.id);
 ids=ids.filter(id=>!S.especialidades.some(e=>inP(e)&&e.mid===id&&slugU(e.nombre)===slugU(n)));
 if(!ids.length){toast(pa?'Nadie nuevo para registrar (ya la tienen o no elegiste a nadie).':'Elige al conquistador.');return}
 const b=$('#esGo');b.disabled=true;let k=0;
 const ok=await act(async()=>{for(const mid of ids){const m=mById(mid);await db.collection('especialidades').add({mid,nombreM:m?m.nombre:'',nombre:n,area:$('#esA').value,fecha:$('#esF').value,...($('#esI').value.trim()?{inst:$('#esI').value.trim()}:{}),per:P,t:Date.now()});k++}});
 b.disabled=false;if(ok){espLearn(n,$('#esA').value);toast(`Especialidad registrada a ${k} ${k===1?'conquistador':'conquistadores'}.`);$('#esN').value='';document.querySelectorAll('#esSelBox input:checked').forEach(i=>i.checked=false)}};
$('#bzGo').onclick=async()=>{const t=$('#bzT').value.trim();if(!t)return;const m=me();
 if(await act(()=>db.collection('buzon').add({mid:m?m.id:'',nombre:m?m.nombre:'',texto:t,respuesta:'',t:Date.now()}))){$('#bzT').value='';toast('Pregunta enviada.')}};
$('#qRand').onclick=()=>{const qs=[...document.querySelectorAll('#qList details')];if(!qs.length)return;qs.forEach(d=>d.open=false);const d=qs[Math.floor(Math.random()*qs.length)];d.scrollIntoView({behavior:'smooth',block:'center'});d.querySelector('summary').focus()};
$('#infCopy').onclick=async()=>{const s=stats();const txt=`${S.config.nombre||'Club'}: resumen ${P} al ${fD(hoy())}\nMiembros: ${s.mi}\nPioneros en circulación: ${s.tot}\nAbonados: ${s.ab}, cobrados: ${s.co}\nEspecialidades: ${s.es}\nInvestidos: ${s.inv}\nPedidos entregados: ${s.pe}\nActividades realizadas: ${s.ev}\n\nPor unidad:\n`+unitTable().map(([k,[n,t,e]])=>`${k}: ${n} miembros, ${t} pioneros, ${e} especialidades`).join('\n');
 try{await navigator.clipboard.writeText(txt);toast('Resumen copiado.')}catch(_){toast('No se pudo copiar.')}};
$('#ajGo').onclick=async()=>{const from=$('#ajFrom').value;if(!from||from===P){toast('Elige otro periodo de origen.');return}
 const b=$('#ajGo');if(!b.dataset.s){b.dataset.s=1;b.textContent=`¿Preparar ${P} desde ${from}? Toca otra vez`;return}b.disabled=true;
 const pasa=$('#ajSal').checked,sube=$('#ajCla').checked,porEdad=$('#ajUni').checked;let n=0,nCl=0,nUn=0;const bf=bonusOf(from);
 const rango=u=>{const t=String((S.unidades.find(x=>x.nombre===u)||{}).edad||'').match(/(\d+)(?:\D+(\d+))?/);return t?[+t[1],+(t[2]||t[1])]:null};
 const cabe=(r,e)=>!!r&&e>=r[0]&&e<=r[1];
 const unidadPor=(m,u)=>{const nac=priv(m.id).nac;if(!nac)return u;const e=+P-(+String(nac).slice(0,4));if(!(e>0))return u;if(cabe(rango(u),e))return u;const g=UGEN(u),c=unidades().filter(x=>UGEN(x)===g&&cabe(rango(x),e)&&!uLlena(x,P,m.id));return c.length?c.sort((x,y)=>asMs(x,P).length-asMs(y,P).length)[0]:u};
 await act(async()=>{for(const m of S.miembros){const u=pvAt(m,'unidad',from),c=pvAt(m,'clase',from);if(!u&&!c)continue;
  const nc=sube?nextCl(m,c,P):c,nu=porEdad&&u?unidadPor(m,u):u;if(nc!==c)nCl++;if(nu!==u)nUn++;
  await db.doc('miembros/'+m.id).set({p:{[P]:{unidad:nu,clase:nc,saldo:pasa?n0(pvAt(m,'saldo',from))+(bf[m.id]||0):n0(pvAt(m,'saldo',P)),...(pasa?{ini:n0(pvAt(m,'saldo',from))+(bf[m.id]||0),gas:0}:{})}}},{merge:true});n++;$('#ajMsg').textContent=`${n} preparados…`}});
 b.disabled=false;b.dataset.s='';b.textContent='Preparar periodo';$('#ajMsg').textContent=`Listo: ${n} conquistadores en ${P}. ${nCl} subieron de clase y ${nUn} cambiaron de unidad por su edad.`};

/* ======================================================================
   NUEVO (dic 2026): planes de trabajo, libro del año y libros de clase con examen,
   especialidades evaluadas con ranking, carpetas, avisos y mensajes, comprobantes de Yape
   ====================================================================== */
['avisos','enviados','miscomp','comprobantes','contactosm','asqr'].forEach(c=>{if(!S[c])S[c]=[]});S.yape=S.yape||{};
/* catálogo oficial de especialidades (especialidades.js: [código, nombre, área]; logos en esp/<código>.png).
   Si se escribe una que no está, se guarda sola en "espcat" con su área para la próxima vez. */
const OFI=window.ESP_OFI||[];
const OFIK=new Map(OFI.map(r=>[slugU(r[1]),r]));
const ESP_ALIAS={aventureroparacristoi:'Aventurero para Cristo',cerebroyconducta:'Sistema nervioso',marcacionbiblica:'Marcado de Biblia',envoltura:'Envoltorio',computacion:'Computación I básico',computacioni:'Computación I básico',computacionii:'Computación II intermedio',mensajeradelsenor:'La mensajera de Dios',lamensajeradelsenor:'La mensajera de Dios',primerosauxilios:'Primeros auxilios básico',habilidadesenmatematicai:'Habilidad matemática I',primerosauxiliosintermediario:'Primeros auxilios intermedio',mensajeradedios:'La mensajera de Dios',carritosderueditas:'Carrito de ruedas'};
['I','II','III','IV'].forEach(r=>{const v='Habilidad matemática '+r;['matematicas','habilidadesmatematicas','habilidadmatematicas','habilidadesmatematica'].forEach(p=>ESP_ALIAS[p+r.toLowerCase()]=v)});
const espOfi=n=>{const k=slugU(n);if(!k)return null;return OFIK.get(k)||(ESP_ALIAS[k]?OFIK.get(slugU(ESP_ALIAS[k])):null)||null};
const espCanon=n=>{const r=espOfi(n);return r?r[1]:String(n||'').trim()};
const ESPCAT={};OFI.forEach(([,n,a])=>(ESPCAT[a]=ESPCAT[a]||[]).push(n));
const espCustom=()=>S.espcat.filter(x=>x.area&&x.nombre&&!/^Área: /.test(x.nombre));
const espNames=()=>[...new Set([...OFI.map(r=>r[1]),...espCustom().map(x=>x.nombre),...[...S.especialidades,...S.espeval,...S.planesp,...S.espcarp].map(e=>e.nombre).filter(n=>n&&!espOfi(n))].filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));
const areaDe=n=>{if(!String(n||'').trim())return '';const r=espOfi(n);if(r)return r[2];const k=slugU(n);const c=espCustom().find(x=>slugU(x.nombre)===k);if(c)return c.area;const e=[...S.especialidades,...S.espeval,...S.planesp,...S.espcarp].find(x=>slugU(x.nombre)===k&&x.area);return e?e.area:''};
const espLogoUrl=n=>{const c=S.espcat.find(x=>x.id===slugU(n));if(c&&okUrl(c.img))return c.img;const r=espOfi(n);return r?new URL('esp/'+r[0]+'.png',location.href).href:''};
const espLogo=(n,cls='eslg')=>{const u=espLogoUrl(n);return u?`<img class="${cls}" src="${h(u)}" alt="" loading="lazy">`:''};
/* guarda sola una especialidad nueva (que no está en el catálogo) con su área */
async function espLearn(n,a){n=String(n||'').trim();if(!n||!a||espOfi(n)||/^Área: /.test(n))return;const id=slugU(n);const c=S.espcat.find(x=>x.id===id);if(c&&c.area===a)return;try{await db.doc('espcat/'+id).update({nombre:n,area:a,nuevo:true,t:Date.now()})}catch(e){console.warn(e)}}
const espPh=(n,cls='emlg s')=>espLogo(n,cls)||`<span class="${cls} ph">${h(ini(n))}</span>`;
const espDl=()=>`<datalist id="espAllDl">${espNames().map(n=>`<option>${h(n)}</option>`).join('')}</datalist>`;
const notaMin=c=>['Pionero','Excursionista','Guía','Agrupada'].includes(c)?(n0(S.config.notaB)||15.5):(n0(S.config.notaA)||13.5);
const minDe=m=>notaMin(m?pv(m,'clase'):'');
const r1=v=>Math.round(v*10)/10;
const PRZ0=[150,100,75,50]; /* premios de antes: las evaluaciones guardadas los conservan */
const mesDe=f=>{const d=pd(f);return d?d.toLocaleDateString('es-PE',{month:'long',year:'numeric'}):''};
const actor=()=>sesM()||(myId&&S.miembros.find(x=>x.uid===myId))||null; /* el conquistador que usa la página */
const isMedia=n=>/\.(mp3|m4a|ogg|oga|wav|aac|opus|mp4|webm|mov|m4v)$/i.test(n||'');
const fileA=a=>a.url.startsWith('https://')?`<a class="btn sm" href="${h(a.url)}" target="_blank" rel="noopener">${h(a.n||'Abrir enlace')} &#8599;</a>`:dlA(a.url,a.n)+(a.url.startsWith('#blob/')&&isMedia(a.n)?`<button type="button" class="sm" data-act="play" data-v="${h(a.url.slice(6))}" data-n="${h(a.n)}">&#9654; Reproducir</button>`:'');
const okFiles=l=>(l||[]).filter(a=>a&&okUrl(a.url));
/* limpia los manejadores de un formulario del cuadro de diálogo al cerrarse */
const dlgClean=f=>$('#ed').addEventListener('close',()=>{f.oninput=f.onchange=f.onclick=null},{once:true});
function filesUI(key,list,label){setTimeout(()=>drvTope().then(t=>{if(t)document.querySelectorAll('[data-drm]').forEach(e=>{e.textContent=t})}).catch(()=>{}),0);return `<fieldset class="fl"><legend>${h(label)}</legend>${(list||[]).map((a,j)=>`<label class="ck"><input type="checkbox" data-fk="${key}" data-j="${j}" checked>${h(a.n)}</label>`).join('')}<label><span>Añadir archivos (hasta <span data-drm>20</span> MB cada uno)</span><input type="file" multiple data-fu="${key}"></label><label>O pega un enlace (YouTube, Drive…)<input data-fx="${key}" placeholder="https://"></label></fieldset>`}
async function filesGet(f,key,list){const keep=new Set([...f.querySelectorAll(`[data-fk="${key}"]:checked`)].map(x=>+x.dataset.j));const out=(list||[]).filter((a,j)=>keep.has(j));
 const inp=f.querySelector(`[data-fu="${key}"]`);for(const fl of [...(inp?inp.files:[])]){toast('Subiendo '+fl.name+'…');const url=await up(/^image\//.test(fl.type)?await shrink(fl,1400):fl);if(url)out.push({n:fl.name,url})}
 const x=((f.querySelector(`[data-fx="${key}"]`)||{}).value||'').trim();if(/^https:\/\/\S+$/.test(x))out.push({n:x.replace(/^https:\/\/(www\.)?/,'').slice(0,40),url:x});return out}
async function imgData(file,max){const bm=await createImageBitmap(file);let k=Math.min(1,max/Math.max(bm.width,bm.height));const cv=document.createElement('canvas');let q=.72,out='';
 for(let i=0;i<6;i++){cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);out=cv.toDataURL('image/jpeg',q);if(out.length<170000)break;k*=.8;q=Math.max(.5,q-.06)}return out}

/* ---------- avisos y mensajes ---------- */
const myKey=()=>owner?'owner':ses&&ses.tipo&&ses.id?ses.tipo+':'+ses.id:'';
const keyN=k=>k==='owner'?'Dirección del club':String(k).startsWith('m:')?((mById(k.slice(2))||{}).nombre||'Conquistador'):String(k).startsWith('a:')?(S.apoderados.filter(x=>x.id===k.slice(2)).map(apoN)[0]||(esApo()&&ses.id===k.slice(2)?ses.n:'Apoderado')):String(k).startsWith('l:')?((S.lideres.find(l=>l.id===k.slice(2))||{}).nombre||'Líder'):'Club';
const lp=l=>Array.isArray(l.permisos)?l.permisos:[];
const ldK=f=>S.lideres.filter(f).map(l=>'l:'+l.id);
const dirKeys=()=>['owner',...ldK(l=>lp(l).includes('director')||/director/i.test(l.cargo||''))];
const secKeys=()=>['owner',...ldK(l=>lp(l).includes('secretaria'))];
const tesKeys=()=>['owner',...ldK(l=>lp(l).includes('tesoreria'))];
const instKeys=c=>ldK(l=>(lp(l).includes('requisitos')&&(!l.clase||l.clase===c))||l.clase===c);
const isDirK=()=>admin||dirKeys().includes(myKey());
async function avisar(para,titulo,texto,link,tipo,grupo,yo){const k=myKey();if(!db||!k)return false;const p=[...new Set(para)].filter(x=>x&&(yo||x!==k));if(!p.length)return false;
 try{await db.collection('avisos').add({para:p,de:k,deN:keyN(k),titulo:titulo||'',texto:texto||'',link:link||'',tipo:tipo||'sis',grupo:grupo||'',t:Date.now()});return true}catch(e){console.warn('aviso',e);return false}}
let subK='';
function subMine(){const k=myKey();if(!db||!onCol||!k||subK===k)return;subK=k;
 onCol('avisos',db.collection('avisos').where('para','array-contains',k));
 onCol('enviados',db.collection('avisos').where('de','==',k));
 if(ses&&ses.tipo==='m')onCol('albint',db.collection('albint').where('pen','array-contains',ses.id));
 if(ses&&ses.tipo==='m')onCol('miscomp',db.collection('comprobantes').where('mid','==',ses.id));
 if(ses&&ses.tipo==='m'&&!lfClase())for(const x of ['cfic','cfex'])onCol(x,db.collection(x).where('mid','==',ses.id));
 if(esApo()){onCol('miscomp',db.collection('comprobantes').where('apo','==',ses.id));const vis={};S.famPriv={};db.doc('apoderados/'+ses.id).onSnapshot(d=>{S.apoMe=d.exists?d.data():{};((S.apoMe||{}).hijos||[]).forEach(x=>{if(!vis[x]){vis[x]=1;db.doc('privados/'+x).onSnapshot(q=>{S.famPriv[x]=q.exists?q.data():{};render()},()=>{})}});render()},()=>{})}}
function subYape(){if(!db||subYape.on)return;subYape.on=1;try{db.doc('club/yape').onSnapshot(d=>{S.yape=d.exists?d.data():{};render()},()=>{})}catch(e){}}
const avSeen=()=>n0(ls('club-avs-'+myKey()));
function pendientes(){const out=[];if(can('tesoreria')){const nf=S.registro.filter(r=>(r.estado||'Nueva')==='Nueva').length;if(nf)out.push([`${nf} ${nf===1?'ficha de inscripción nueva':'fichas de inscripción nuevas'}`,'#tesoreria']);
  const nc=S.comprobantes.filter(c=>inP(c)&&c.estado==='enviado').length;if(nc)out.push([`${nc} ${nc===1?'comprobante de Yape por revisar':'comprobantes de Yape por revisar'}`,'#tesoreria'])}
 {const nb=bqAdm()?(S.bilped||[]).filter(p=>p.estado==='pend'&&p.per===P).length:0;if(nb)out.push([`${nb} ${nb===1?'conquistador quiere retirar pioneros en físico':'conquistadores quieren retirar pioneros en físico'}`,'#banca'])}
 {const pl={};if(lfClase())(S.cfic||[]).forEach(x=>{if(x.estado==='enviada'&&String(x.per)===String(P)&&lfRev(x.clase))pl[x.clase]=(pl[x.clase]||0)+1});for(const c in pl)out.push([`${pl[c]} ${pl[c]===1?'ficha del libro':'fichas del libro'} de ${c} por revisar`,'#requisitos'])}
 if(albA()){const na=(S.albm||[]).filter(a=>albPeg(a).length>=160&&!a.prem).length;if(na)out.push([`${na} ${na===1?'conquistador completó':'conquistadores completaron'} el álbum: entrega su premio`,'#album'])}
 if(!albA()){const m=actor(),ni=m?albMias(m).filter(x=>x.a===m.id).length:0;if(ni)out.push([`${ni} ${ni===1?'propuesta':'propuestas'} para intercambiar figuritas`,'#album'])}
 if(isDirK()){const nfis=S.libprog.filter(p=>p.act&&p.act.modo==='fisico'&&!p.act.rec).length;if(nfis)out.push([`${nfis} ${nfis===1?'actividad en físico por recibir':'actividades en físico por recibir'}`,'#mensajes'])}return out}
/* notificaciones del dispositivo con sonido */
let swReg=null;try{if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').then(r=>swReg=r).catch(()=>{})}catch(e){}
const ntOn=()=>ls('club-ntf')==='1';
let actx=null;function playSnd(){try{const su=(S.config||{}).sonido;if(su&&/^data:audio\//.test(su)){const a=new Audio(su);a.volume=.9;a.play().catch(()=>{});return}
 actx=actx||new (window.AudioContext||window.webkitAudioContext)();const c=actx;if(c.state==='suspended')c.resume();const N={G4:392,C5:523.25,E5:659.25,G5:783.99};
 const seq=[['G4',.14],['G4',.14],['G4',.14],['C5',.32],['G4',.14],['C5',.16],['E5',.5]];let t=c.currentTime+.03;
 seq.forEach(([n,d])=>{const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=N[n];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.02);g.gain.setValueAtTime(.32,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.02);t+=d+.03})}catch(e){}}
/* push real (Firebase Cloud Messaging): guarda el token del dispositivo para recibir avisos con la app cerrada */
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent),isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
async function pushReg(force){try{const k=myKey();if(!db||!k||!('serviceWorker' in navigator)||!('PushManager' in window)||!window.firebase||!firebase.messaging||Notification.permission!=='granted')return false;
 const reg=swReg||await navigator.serviceWorker.ready;const tok=await firebase.messaging().getToken({serviceWorkerRegistration:reg});if(!tok)return false;
 const id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(tok)))).slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('');
 const prev=ls('club-ptok');if(!force&&prev===id+'|'+k)return true;await db.doc('pushtok/'+id).set({k,tok,t:Date.now(),ua:navigator.userAgent.slice(0,120)});localStorage.setItem('club-ptok',id+'|'+k);return true}catch(e){console.warn('push',e);return false}}
async function notifOn(){if(!('Notification' in window)){toast(isIOS?'En iPhone primero añade la app a la pantalla de inicio (Compartir → Añadir a inicio) y ábrela desde ahí.':'Este navegador no permite notificaciones.');return}const p=await Notification.requestPermission();if(p==='granted'){localStorage.setItem('club-ntf','1');playSnd();const okp=await pushReg(true);if(!okp)toast('Se activaron solo con la app abierta: este navegador no permite avisos en segundo plano.');showNt('Club Emanuel','Listo: aquí te llegarán los avisos del club.','#mensajes');toast('Notificaciones activadas en este dispositivo.')}else{localStorage.setItem('club-ntf','0');toast('No se dio permiso. Puedes activarlo en la configuración del navegador.')}render()}
function showNt(t,b,link){try{if(!('Notification' in window)||Notification.permission!=='granted')return;const url=location.href.replace(/#.*$/,'')+(link||'#mensajes'),o={body:b,icon:'logo.png',badge:'logo.png',tag:'club-'+Date.now(),data:{url}};if(swReg&&swReg.showNotification)swReg.showNotification(t,o);else{const n=new Notification(t,o);n.onclick=()=>{window.focus();location.hash=link||'#mensajes'}}}catch(e){}}
function chkNotif(){const k=myKey();if(!k||!S.avisos)return;const key='club-nt-'+k,last=n0(ls(key));const mx=S.avisos.reduce((m,a)=>Math.max(m,n0(a.t)),0);if(!last){if(mx)localStorage.setItem(key,String(mx));return}
 const nu=S.avisos.filter(a=>n0(a.t)>last).sort((a,b)=>n0(a.t)-n0(b.t));if(!nu.length)return;localStorage.setItem(key,String(mx));if(!ntOn())return;playSnd();nu.slice(-3).forEach(a=>showNt(a.titulo||'Aviso del club',a.texto||'',a.link))}
function renderNtBox(){const el=$('#ntBox');if(!el)return;const k=myKey();if(!k){el.innerHTML='';return}const sup='Notification' in window,perm=sup?Notification.permission:'denied',on=ntOn()&&perm==='granted';
 el.innerHTML=`<div class="panel tinted" style="margin-bottom:16px"><div class="price"><h3>&#128276; Notificaciones en este dispositivo</h3>${on?'<span class="tag ok">Activadas</span>':''}</div><p class="note">${on?'Te llegarán los avisos del club a este dispositivo aunque la app esté cerrada (puede tardar unos minutos). Con la app abierta suena el clarín.':(isIOS&&!isStandalone()?'En iPhone: toca Compartir → «Añadir a pantalla de inicio», abre la app desde ese ícono y luego activa aquí. ':'')+'Actívalas para que tu celular suene y te avise aunque la app esté cerrada: «Este domingo te toca», no hay club, pagos, etc.'}</p><div class="acts">${isStandalone()?'':'<button type="button" class="sm" data-act="instalar">&#128242; Instalar app</button>'}${on?'':`<button type="button" class="pri" data-act="notifon"${sup?'':' disabled'}>Activar notificaciones</button>`}<button type="button" class="sm" data-act="sndtest">&#9835; Probar sonido</button>${admin?`<label class="btn sm">Cambiar sonido (audio corto)<input type="file" accept="audio/*" id="sndUp" hidden></label>${(S.config||{}).sonido?'<button type="button" class="sm" data-act="sndreset">Volver al sonido de clarín</button>':''}`:''}</div></div>`}
/* botón Instalar app */
let instEv=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;renderInst()});window.addEventListener('appinstalled',()=>{instEv=null;localStorage.setItem('club-inst','1');toast('¡App instalada! Ábrela desde el ícono del club.');renderInst()});

function renderInst(){const b=$('#instBtn');if(!b)return;b.hidden=isStandalone()||(!instEv&&!isIOS&&!/Android/i.test(navigator.userAgent))||(ls('club-inst')==='1'&&!instEv)}
async function instalar(){if(instEv){instEv.prompt();const r=await instEv.userChoice;if(r&&r.outcome==='accepted'){localStorage.setItem('club-inst','1')}instEv=null;renderInst();return}
 const f=$('#edf'),ios=isIOS,ff=/Firefox/i.test(navigator.userAgent),chr=/Chrome/i.test(navigator.userAgent)&&!/EdgA|SamsungBrowser|OPR/i.test(navigator.userAgent);
 f.innerHTML=`<h3>&#128242; Instalar la app del club</h3>${ios?`<ol class="inst"><li>Abre esta página en <b>Safari</b> (si estás en otro navegador, copia el enlace y pégalo en Safari).</li><li>Toca <b>Compartir</b> <span class="ico">&#11014;&#65039;</span> (el cuadrado con la flecha, abajo o arriba).</li><li>Baja y toca <b>«Añadir a pantalla de inicio»</b>, luego <b>Añadir</b>.</li><li>Abre la app <b>desde el nuevo ícono</b> del club y activa las notificaciones en <b>Avisos</b>.</li></ol>`:`<ol class="inst"><li>${chr?'Toca los <b>tres puntos ⋮</b> arriba a la derecha.':ff?'Toca los <b>tres puntos ⋮</b> del menú.':'Abre esta página en <b>Google Chrome</b> y toca los <b>tres puntos ⋮</b>.'}</li><li>Elige <b>«Instalar app»</b> o <b>«Añadir a pantalla de inicio»</b>.</li><li>Confirma con <b>Instalar</b>. El ícono del club aparecerá con tus aplicaciones.</li><li>Ábrela y activa las notificaciones en <b>Avisos</b>.</li></ol>`}<p class="note">Enlace del club: <b>club-emanuel.web.app</b></p><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="edX">Entendido</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();f.onsubmit=e=>e.preventDefault();$('#ed').showModal()}
let pushChk=0;function renderAvisos(){renderInst();renderNtBox();chkNotif();if(!pushChk&&myKey()&&ntOn()&&'Notification' in window&&Notification.permission==='granted'){pushChk=1;setTimeout(()=>pushReg(false),2500)}const b=$('#avBtn');if(!b)return;const k=myKey();b.hidden=!k;if(!k)return;const s=avSeen();const nu=S.avisos.filter(a=>n0(a.t)>s).length+pendientes().length;$('#avN').textContent=nu||'';$('#avN').hidden=!nu;setBadge(nu)}
/* número rojo sobre el ícono de la app (como WhatsApp) */
let lastBadge=-1;function setBadge(n){if(n===lastBadge)return;lastBadge=n;try{if(navigator.setAppBadge){n?navigator.setAppBadge(n).catch(()=>{}):navigator.clearAppBadge().catch(()=>{})}}catch(e){}
 try{caches.open('club-sw').then(c=>c.put('badge',new Response(String(n))))}catch(e){}
 if(!n&&swReg&&swReg.getNotifications)swReg.getNotifications().then(ns=>ns.forEach(x=>x.close())).catch(()=>{})}
/* tipo de cada aviso (se deduce del título y del enlace, así también sirve para los antiguos): etiqueta, color y dibujo */
const msSvg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
const MSK={
 esp:['Especialidad','#2a6fb0',msSvg('<circle cx="12" cy="9" r="6"/><path d="M8.5 14.2 7 22l5-3 5 3-1.5-7.8"/>')],
 tes:['Tesorería','#1b7a42','<b>S/</b>'],
 pio:['Pioneros','#8f6508',msSvg('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>')],
 req:['Requisito','#c2410c',msSvg('<path d="M9 3h6v4H9zM9 5H5v16h14V5h-4M8.5 14l2.5 2.5 4.5-5"/>')],
 lib:['Libro','#6d4bb0',msSvg('<path d="M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>')],
 asi:['Asistencia','#0f766e',msSvg('<path d="M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M9 15.5l2 2 4-4"/>')],
 per:['Permiso','#475569',msSvg('<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4"/>')],
 ret:['Reto del día','#be185d',msSvg('<path d="m12 3 2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.9 6.4 20l1.3-6.2L3 9.5l6.3-.7z"/>')],
 bib:['Biblia','#4338ca',msSvg('<path d="M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM12 7v8M9.5 9.5h5"/>')],
 cer:['Certificado','#a34a08',msSvg('<path d="M11 17H4V4h16v9M8 8h8M8 12h4"/><circle cx="17" cy="16" r="3"/><path d="m15.5 18.5-.5 4 2-1.2 2 1.2-.5-4"/>')],
 alb:['Álbum','#0e7490',msSvg('<path d="M4 7h12v14H4zM8 7V3h12v14h-4M7 17l3-4 3 4"/>')],
 con:['Concurso','#a21caf',msSvg('<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 4.5 3.3 5M17 6h3c0 3-1 4.5-3.3 5M12 15v5M8 21h8"/>')],
 cum:['Cumpleaños','#b3215f',msSvg('<path d="M4 21v-8h16v8zM4 17c2 0 2-1.5 4-1.5S10 17 12 17s2-1.5 4-1.5 2 1.5 4 1.5M12 13V8M12 3.5c1.3 1.4 1.3 3 0 3s-1.3-1.6 0-3z"/>')],
 uni:['Unidad','#2b6a50',msSvg('<path d="M5 21V4h13l-3 4 3 4H5"/>')],
 act:['Actividades','#0369a1',msSvg('<path d="M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h3M13 14h3M8 17h3"/>')],
 msg:['Mensaje','#56665e',msSvg('<path d="M4 5h16v11h-9l-5 4v-4H4z"/>')],
 avi:['Aviso','#7d2a2a',msSvg('<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21.5h4"/>')]};
const MSL={'#especialidades':'esp','#tesoreria':'tes','#banca':'pio','#requisitos':'req','#libro':'lib','#asistencia':'asi','#preguntas':'ret','#clasebiblica':'bib','#album':'alb','#concursos':'con','#unidad':'uni','#plan':'act'};
function msTipo(a){const t=String(a.titulo||''),l=a.link||'';if(a.tipo==='msg')return 'msg';if(l==='#especialidades')return 'esp';
 if(/cumpleaños/i.test(t))return 'cum';if(/permiso/i.test(t))return 'per';if(/certificado/i.test(t))return 'cer';if(/pioneros por cobrar/i.test(t))return 'pio';if(/figuritas desbloqueadas/i.test(t))return 'bib';
 if(/^actividad(es)? (en físico|recibida)|actividad(es)? en físico por recibir/i.test(t)||(l==='#requisitos'&&/libro|ficha|examen|intento/i.test(t)))return 'lib';return MSL[l]||'avi'}
/* la clase del conquistador en los avisos de requisitos y libro: la que nombra el aviso o la de la persona */
function msClase(a){const x=(a.titulo||'')+' · '+(a.texto||''),c=CLASES.find(c=>x.includes('requisitos de '+c)||x.includes('» de '+c)||x.includes('('+c+')')||x.includes('tuyos de '+c)||x.includes('libro de '+c));if(c)return c;
 const r=/requisitos? de ([^.]+)\./.exec(a.texto||'');if(!r)return '';const cs=[...new Set(r[1].split(', ').map(n=>S.miembros.find(m=>short(m.nombre)===n)).filter(Boolean).map(m=>pv(m,'clase')))];return cs.length===1?cs[0]:''}
function msIco(a,k){let u='',n='';if(k==='esp'){n=(/«([^»]+)»/.exec(a.texto||'')||[])[1]||'';u=n?espLogoUrl(n):''}else if(k==='uni'){n=unidades().find(x=>(a.texto||'').includes('unidad '+x+'.'))||'';u=n?ulogo(n):''}
 return u?`<span class="msi lg"><img src="${h(u)}" alt="${h(n)}" loading="lazy"></span>`:`<span class="msi">${MSK[k][2]}</span>`}
const msgCard=(a,nuevo,rec)=>{const k=msTipo(a),c=k==='req'||k==='lib'?msClase(a):'';return `<div class="q msg${nuevo?' nuevo':''}" data-mk="${k}" style="--mk:${MSK[k][1]}">${msIco(a,k)}<div class="msb"><div class="msh"><span class="mst">${MSK[k][0]}</span>${c?`<span class="msc">${pin(c)}${h(c)}</span>`:''}${nuevo?'<span class="msn">Nuevo</span>':''}<span class="note">${h(fT(a.t))} ${h(new Date(n0(a.t)).toLocaleTimeString('es-PE',{hour:'2-digit',minute:'2-digit'}))}</span></div><b class="msw">${h(rec?(a.deN||keyN(a.de)):'Para: '+(a.grupo||(a.para||[]).map(keyN).slice(0,3).join(', ')+((a.para||[]).length>3?' y '+((a.para.length-3))+' más':'')))}</b>${a.titulo?`<strong>${h(a.titulo)}</strong>`:''}<p>${h(a.texto)}</p><div class="acts">${/^#[a-z]+$/.test(a.link||'')?`<a class="btn sm" href="${h(a.link)}">Ver</a>`:''}${rec&&a.de?`<button class="sm" data-act="msrep" data-v="${h(a.de)}" data-s="${h(a.titulo)}">Responder</button>`:''}</div></div></div>`};
function msgTargets(){const k=myKey(),lead=k==='owner'||k.startsWith('l:'),m=k.startsWith('m:')?mById(k.slice(2)):null;const g=[['g:dir','La dirección del club'],['g:tes','Tesorería']];
 if(m){const c=pv(m,'clase'),u=pv(m,'unidad');if(c)g.push(['g:inst:'+c,'Instructor(es) de '+c]);if(u)g.push(['g:cons:'+u,'Consejeros de la unidad '+u])}
 if(lead){g.push(['g:lid','Todos los líderes'],['g:club','Todo el club (conquistadores y líderes)']);CLASES.forEach(c=>g.push(['g:c:'+c,'Clase '+c+' (conquistadores)']));unidades().forEach(u=>g.push(['g:u:'+u,'Unidad '+u+' (conquistadores y consejeros)']))}
 return `<optgroup label="Grupos">${g.map(([v,l])=>`<option value="${h(v)}">${h(l)}</option>`).join('')}</optgroup><optgroup label="Líderes">${k!=='owner'?'<option value="k:owner">Dirección del club (Iván)</option>':''}${S.lideres.slice().sort(byName).filter(l=>'l:'+l.id!==k).map(l=>`<option value="k:l:${h(l.id)}">${h(l.nombre)}${l.cargo?' ('+h(l.cargo)+')':''}</option>`).join('')}</optgroup>${lead?`<optgroup label="Conquistadores">${S.miembros.filter(x=>pv(x,'unidad')).sort(byName).map(x=>`<option value="k:m:${h(x.id)}">${h(x.nombre)}</option>`).join('')}</optgroup>${S.apoderados.length?`<optgroup label="Apoderados">${S.apoderados.filter(x=>!x.inactivo).map(x=>`<option value="k:a:${h(x.id)}">${h(apoN(x))}</option>`).join('')}</optgroup>`:''}`:''}`}
function resolveTo(v){if(v.startsWith('k:'))return {para:[v.slice(2)],grupo:''};const o=[...$('#msTo').options].find(x=>x.value===v);const lab=o?o.textContent:'';
 const mk=f=>S.miembros.filter(x=>pv(x,'unidad')&&f(x)).map(x=>'m:'+x.id);let p=[];
 if(v==='g:dir')p=dirKeys();else if(v==='g:tes')p=tesKeys();else if(v.startsWith('g:inst:'))p=instKeys(v.slice(7));else if(v.startsWith('g:cons:'))p=ldK(l=>l.unidad===v.slice(7));
 else if(v==='g:lid')p=['owner',...ldK(()=>true)];else if(v==='g:club')p=['owner',...ldK(()=>true),...mk(()=>true)];else if(v.startsWith('g:c:'))p=mk(x=>pv(x,'clase')===v.slice(4));else if(v.startsWith('g:u:'))p=[...mk(x=>pv(x,'unidad')===v.slice(4)),...ldK(l=>l.unidad===v.slice(4))];
 if(!p.length&&(v.startsWith('g:inst:')||v.startsWith('g:cons:')))p=dirKeys();return {para:p,grupo:lab}}
let msSeenT=0;
function renderMsgs(){const box=$('#msRec');if(!box)return;const k=myKey();$('#msNo').hidden=!!k;$('#msWrap').hidden=!k;if(!k)return;
 fillSelect($('#msTo'),msgTargets());const s=avSeen(),pe=pendientes();
 const fis=isDirK()?S.libprog.filter(p=>p.act&&p.act.modo==='fisico'&&!p.act.rec):[];
 $('#msPend').hidden=!pe.length;
 $('#msPend').innerHTML=`<h3>Pendientes</h3><ul class="ppl" style="margin-top:8px">${pe.map(([t,l])=>{const k=msTipo({titulo:t,link:l});return `<li class="msp" style="--mk:${MSK[k][1]}"><span class="msi s">${MSK[k][2]}</span><span>${h(t)}</span>${l!=='#mensajes'?`<a class="btn sm" href="${l}">Ver</a>`:''}</li>`}).join('')}</ul>${fis.length?`<h4>Actividades en físico</h4><ul class="ppl">${fis.map(p=>{const m=mById(p.mid),cap=S.capitulos.find(c=>c.id===p.cap)||{},L=libOf(cap.lib||p.lib);return `<li><span>${h(m?m.nombre:'')} <span class="note">capítulo ${h(cap.n||'')} de ${h(L.titulo||(String(cap.lib||'').startsWith('anio')?'Libro del año':'Libro de clase'))}</span></span><button class="sm pri" data-act="fisrec" data-id="${h(p.id)}">Recibido</button></li>`}).join('')}</ul>`:''}`;
 box.innerHTML=S.avisos.slice().sort((a,b)=>n0(b.t)-n0(a.t)).slice(0,80).map(a=>msgCard(a,n0(a.t)>s,true)).join('')||empty('No tienes avisos todavía.');
 $('#msEnv').innerHTML=S.enviados.slice().sort((a,b)=>n0(b.t)-n0(a.t)).slice(0,40).map(a=>msgCard(a,false,false)).join('')||empty('Aún no enviaste mensajes.');
 if($('#v-mensajes').classList.contains('on')){const mx=Math.max(s,...S.avisos.map(a=>n0(a.t)));if(mx>s&&mx!==msSeenT){msSeenT=mx;setTimeout(()=>{ls('club-avs-'+k,String(mx));renderAvisos()},2500)}}}

/* ---------- aprobación de requisitos ---------- */
let rqQ={},rqQT=0;
function rqAvisarLuego(mid,rid){(rqQ[mid]=rqQ[mid]||new Set()).add(rid);clearTimeout(rqQT);rqQT=setTimeout(rqAvisarYa,8000)}
function rqAvisarYa(){const q=rqQ;rqQ={};const byG={};Object.entries(q).forEach(([mid,set])=>{const m=mById(mid);if(!m)return;const n=[...set].filter(r=>rqPend(mid,r)).length;if(!n)return;const g=UGEN(pv(m,'unidad'));(byG[g]=byG[g]||[]).push([m,n])});
 Object.entries(byG).forEach(([g,arr])=>{const n=arr.reduce((t,[,k])=>t+k,0);avisar(aprobKeys(g),'Requisitos por aprobar',`${(myLider()||{}).nombre||'El instructor'} marcó ${n} ${n===1?'requisito':'requisitos'} de ${arr.map(([m])=>short(m.nombre)).join(', ')}. Revísalos y apruébalos.`,'#requisitos')})}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Object.keys(rqQ).length){clearTimeout(rqQT);rqAvisarYa()}});
const meLN=()=>{const l=myLider();return {por:l?'l:'+l.id:'owner',porN:l?l.nombre:'Director'}};
async function rqAprobar(mid,rids){const m=mAny(mid);if(!m||!canAprM(m))return;const av=avOf(mid),c=av.clase||pv(m,'clase'),it=tarjeta(c),{por,porN}=meLN();
 const doc=(S.reqapr||[]).find(x=>x.id===mid+'_'+P)||{},a={...(doc.a||{})};let tot=0;const nom=[];
 for(const rid of rids){if(a[rid]||!rqPend(mid,rid))continue;const mk=mkOf(mid,rid),pts=rqPts(c,rid,mk),v=rqVent(c,rid);a[rid]={t:Date.now(),por,porN,pts,mk,f:v?v.f:''};tot+=pts;nom.push((it.find(i=>i.id===rid)||{}).t||rid)}
 if(!nom.length)return;
 if(await act(async()=>{await db.doc('reqapr/'+mid+'_'+P).set({mid,per:P,clase:c,a});if(tot)await ajustar(mid,tot,nom.length===1?'Requisito aprobado a tiempo: '+rqCut(nom[0],70):'Requisitos de '+c+' aprobados a tiempo')})){
  toast(nom.length===1?'Requisito aprobado.'+(tot?' +'+tot+' pioneros.':''):nom.length+' requisitos aprobados.'+(tot?' +'+tot+' pioneros.':''));
  avisar(['m:'+mid],'Requis. Aprobado',`${porN} aprobó ${nom.length===1?'tu requisito «'+rqCut(nom[0],90)+'»':nom.length+' requisitos tuyos'} de ${c}.${tot?' Ganaste '+tot+' pioneros.':''}`,'#requisitos')}}
async function rqAnular(mid,rid){const m=mAny(mid);if(!m||!canAprM(m))return;const doc=(S.reqapr||[]).find(x=>x.id===mid+'_'+P);if(!doc||!doc.a||!doc.a[rid])return;
 const k='rqan_'+mid+'_'+rid;if(st.conf!==k){st.conf=k;toast('Toca otra vez «Anular» para quitar la aprobación'+(doc.a[rid].pts?' y descontar '+doc.a[rid].pts+' pioneros':'')+'.');setTimeout(()=>{if(st.conf===k)st.conf=''},5000);return}st.conf='';
 const a={...doc.a},xr=a[rid];delete a[rid];
 if(await act(async()=>{await db.doc('reqapr/'+mid+'_'+P).set({mid,per:P,clase:doc.clase||'',a});if(xr.pts)await ajustar(mid,-xr.pts,'Se anuló la aprobación de un requisito')}))toast('Aprobación anulada. Vuelve a quedar por aprobar.')}
async function rqDevolver(mid,rid){const m=mAny(mid);if(!m||!canAprM(m))return;const av=avOf(mid),c=av.clase||pv(m,'clase'),s=new Set(av.hechos||[]),mk={...(av.mk||{})};s.delete(rid);delete mk[rid];
 const t=(tarjeta(c).find(i=>i.id===rid)||{}).t||rid,{porN}=meLN();
 if(await act(()=>db.doc('avance/'+mid+'_'+P).set({mid,per:P,clase:c,hechos:[...s],mk,t:Date.now()}))){toast('Devuelto al instructor.');avisar(instKeys(c),'Requisito devuelto',`${porN} devolvió el requisito «${rqCut(t,90)}» de ${short(m.nombre)}: aún no está completo. Revísalo y vuelve a marcarlo.`,'#requisitos')}}
async function rqComprar(mid,rid){const m=mById(mid);if(!m)return;const yo_=sesM(),self=yo_&&yo_.id===mid;if(!self&&!owner&&!can('secretaria'))return;
 const c=st.rqClase,v=rqVent(c,rid);if(!v||hoy()<=v.gr||opoAb(mid,rid)||hechosRaw(mid).has(rid))return;const t=(tarjeta(c).find(i=>i.id===rid)||{}).t||rid,n=OPO();
 if(dig(m)<n){toast('No alcanzan los pioneros: la oportunidad cuesta '+n+' y '+(self?'tienes':'tiene')+' '+Math.round(dig(m))+' digitales.');return}
 const k='rqopo_'+mid+'_'+rid;if(st.conf!==k){st.conf=k;toast('Toca otra vez para comprar la oportunidad: se descuentan '+n+' pioneros y hay 7 días para completarlo (sin pioneros).');setTimeout(()=>{if(st.conf===k)st.conf=''},6000);return}st.conf='';
 const hasta=addD(hoy(),7),{porN}=meLN(),quien=self?m.nombre:porN;
 if(await act(()=>db.collection('reqopo').add({mid,rid,clase:c,per:P,monto:n,txt:rqCut(t,80),fecha:hoy(),por:self?'m:'+mid:meLN().por,porN:quien,t:Date.now()}))){
  toast('Oportunidad comprada: −'+n+' pioneros. Hay plazo hasta el '+fD(hasta,{day:'numeric',month:'short'})+'.');
  avisar([...instKeys(c),...aprobKeys(UGEN(pv(m,'unidad')))],'Oportunidad comprada',`${short(m.nombre)} compró una oportunidad (${n} pioneros) para el requisito «${rqCut(t,90)}» de ${c}. Tiene hasta el ${fD(hasta,{day:'numeric',month:'short'})} para completarlo; se aprueba sin pioneros.`,'#requisitos')}}
function renderRqApr(){const el=$('#rqApr');if(!el)return;if(!(owner||can('director'))){el.innerHTML='';return}
 const G={};S.avance.forEach(av=>{if(String(av.id)!==av.mid+'_'+P)return;const m=mById(av.mid);if(!m||!canAprM(m))return;const c=av.clase||pv(m,'clase'),it=tarjeta(c);
  Object.keys(av.mk||{}).forEach(rid=>{if(!rqPend(m.id,rid))return;const mk=av.mk[rid];(G[m.id]=G[m.id]||{m,c,r:[]}).r.push({rid,t:(it.find(i=>i.id===rid)||{}).t||rid,mk,pts:rqPts(c,rid,mk)})})});
 const gs=Object.values(G).sort((a,b)=>byName(a.m,b.m)),n=gs.reduce((t,g)=>t+g.r.length,0);
 if(!n){el.innerHTML='';return}
 const l=myLider(),cg=String((l&&l.cargo)||''),quien=owner||!/asociad/i.test(cg)?'de damas y varones':/directora/i.test(cg)?'de las unidades de damas':'de las unidades de varones';
 el.innerHTML=`<div class="panel rqapr"><div class="head"><div><h2>Requisitos por aprobar <span class="tag p">${n}</span></h2><p>Los marcó el instructor; tú apruebas los ${quien}. Si se cumplió el domingo que dice el plan de clase, al aprobarlo suma ${RQPTS()} pioneros. Si se completó en la semana extra (o era tarea), se aprueba sin pioneros.</p></div></div>
 ${gs.map(g=>`<details class="rqapm" open><summary><b>${h(g.m.nombre)}</b> <span class="note">${h(g.c)} · ${h(pv(g.m,'unidad')||'')}</span> <span class="tag p">${g.r.length}</span></summary><ul class="rqapl">${g.r.map(r=>`<li><span>${h(r.t)} <span class="note">marcado el ${h(fD(r.mk,{day:'numeric',month:'short'}))}</span></span><span class="acts"><span class="tag ${r.pts?'ok':'no'}">${r.pts?'+'+r.pts+' pioneros':'Sin pioneros'}</span><button class="sm pri" data-act="rqap" data-id="${h(g.m.id)}" data-v="${h(r.rid)}">Aprobar</button><button class="sm" data-act="rqdev" data-id="${h(g.m.id)}" data-v="${h(r.rid)}">Devolver</button></span></li>`).join('')}</ul>${g.r.length>1?`<div class="acts"><button class="sm pri" data-act="rqapall" data-id="${h(g.m.id)}">Aprobar los ${g.r.length}</button></div>`:''}</details>`).join('')}</div>`}
/* ---------- plan de trabajo de clase ---------- */
const TRI=[['t1','I trimestre','enero, febrero y marzo'],['t2','II trimestre','abril, mayo y junio'],['t3','III trimestre','julio, agosto y setiembre'],['t4','IV trimestre','octubre, noviembre y diciembre']];
const canPlan=c=>admin||can('secretaria')||canMark(c);
const planOf=c=>S.planes.find(x=>x.id===SLUG[c]+'_'+P)||{};
const domsTri=k=>{const q=+k.slice(1)-1,y=+P,out=[];const d=new Date(y,q*3,1,12);while(d.getDay())d.setDate(d.getDate()+1);while(d.getMonth()<q*3+3&&d.getFullYear()===y){out.push(isoD(d));d.setDate(d.getDate()+7)}return out};
const planDom=(c,f)=>((planOf(c).dom||{})[f])||null;
function planListo(c){const t=hoy();if(String(P)!==t.slice(0,4))return {ok:true,faltan:[]};const q=Math.floor((+t.slice(5,7)-1)/3)+1,k='t'+q,tri=TRI[q-1][1];
 const fs=domsTri(k).filter(f=>f>=domingo()&&!sinClub(f).length),faltan=fs.filter(f=>{const x=planDom(c,f);return !x||!(x.items||[]).length});return {ok:!faltan.length,faltan,tri}}
function plDomHtml(c,f){const it=tarjeta(c),x=planDom(c,f)||{},saved=!!((x.items||[]).length||(x.tarea||[]).length||x.tareaTxt||x.nota),dirOK=owner||admin||can('director'),lock=saved&&!x.abre&&isInst()&&!dirOK&&!can('secretaria'),ed=(canPlan(c)||can('director'))&&!lock,unl=saved&&!x.abre&&dirOK,L=LECT[c]||[];const secs=[];it.forEach(i=>{let g=secs.find(z=>z.s===i.s);if(!g){g={s:i.s,a:[]};secs.push(g)}g.a.push(i)});
 const q=ids=>(ids||[]).map(id=>it.find(i=>i.id===id)).filter(Boolean);const its=q(x.items),tk=q(x.tarea),lec=(x.lec||[]).map(j=>L[j]).filter(Boolean);
 const espSel=i=>{const e=espInfo(c,i);if(!e)return '';const v=(x.esp||{})[i.id];return v?`<div class="cesg" style="margin-top:4px"><span class="cese s esck" role="button" tabindex="0" data-act="espreq" data-n="${h(v)}">${espPh(v,'emlg s')}<b>${h(v)}</b><i class="note">especialidad elegida</i></span></div>`:espHint(c,i)};
 const ver=`${its.length?`<h4>Requisitos que se trabajarán</h4><ul class="tkl">${its.map(i=>`<li><b>${h(i.s)}:</b> ${h(i.t)}${espSel(i)}</li>`).join('')}</ul>`:'<p class="note">Aún no se planificó este domingo.</p>'}${tk.length||x.tareaTxt?`<h4>Tarea para la casa</h4>${tk.length?`<ul class="tkl">${tk.map(i=>`<li><b>${h(i.s)}:</b> ${h(i.t)}</li>`).join('')}</ul>`:''}${x.tareaTxt?`<p style="white-space:pre-wrap">${h(x.tareaTxt)}</p>`:''}`:''}${lec.length?`<h4>Lectura bíblica sugerida</h4><p>${lec.map(h).join(' · ')}</p>`:''}${x.nota?`<p class="note" style="white-space:pre-wrap">${h(x.nota)}</p>`:''}`;
 const edH=ed&&st.plDomEd?`<div id="pdBox"><p class="note">1. Toca una sección y elige lo que se trabajará este domingo.</p>${secs.map(g=>{const n=g.a.filter(i=>(x.items||[]).includes(i.id)).length;return `<details class="tks"${n?' open':''}><summary>${h(g.s)}${n?` <span class="tag ok">${n}</span>`:''}</summary>${g.a.map(i=>{const e=espInfo(c,i);const op=e?[...new Set([...e.names,...[...e.sug.keys()].filter(n=>!n.startsWith('@')),...e.areas.flatMap(a=>ESPCAT[a]||[])])]:[];const v=(x.esp||{})[i.id]||'';return `<label class="ck"><input type="checkbox" data-pdi="${h(i.id)}"${(x.items||[]).includes(i.id)?' checked':''}>${h(i.t)}</label>${op.length?`<label class="pdesp">Especialidad que se trabajará<select data-pde="${h(i.id)}"><option value="">(elegir)</option>${op.map(n=>`<option${n===v?' selected':''}>${h(n)}</option>`).join('')}</select></label>`:''}`}).join('')}</details>`}).join('')}
  <p class="note" style="margin-top:12px">2. Tarea para la casa: elige los requisitos o escribe qué deben hacer.</p><details class="tks"${(x.tarea||[]).length?' open':''}><summary>Requisitos de la tarea${(x.tarea||[]).length?` <span class="tag ok">${x.tarea.length}</span>`:''}</summary>${it.map(i=>`<label class="ck"><input type="checkbox" data-pdt="${h(i.id)}"${(x.tarea||[]).includes(i.id)?' checked':''}><span><b>${h(i.s.replace(/^[IVX]+\.\s*/,''))}:</b> ${h(i.t)}</span></label>`).join('')}</details>
  <label>Qué deben hacer en casa<textarea id="pdTt" style="min-height:60px">${h(x.tareaTxt||'')}</textarea></label>
  ${L.length?`<details class="tks"${(x.lec||[]).length?' open':''}><summary>Lectura bíblica sugerida (guía para avanzar)${(x.lec||[]).length?` <span class="tag ok">${x.lec.length}</span>`:''}</summary><div class="lectg">${L.map((r,j)=>`<label class="ck"><input type="checkbox" data-pdl="${j}"${(x.lec||[]).includes(j)?' checked':''}>${h(r)}</label>`).join('')}</div></details>`:''}
  <label>Nota (opcional)<textarea id="pdNo" style="min-height:50px">${h(x.nota||'')}</textarea></label>
  <div class="acts"><button type="button" data-act="pldomx">Cancelar</button><button type="button" class="pri" data-act="pldsave" data-v="${h(f)}">Guardar el plan del domingo</button></div></div>`:'';
 return `<div class="panel pldp" style="--cc:${CC[c]}"><div class="price"><h3>${pin(c)}${h(c)}: ${h(fD(f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}</h3><span class="acts">${lock?'<span class="tag p">Ya guardado: lo cambia el director asociado</span>':''}${x.abre?'<span class="tag">Desbloqueado para el instructor</span>':''}${unl?`<button class="sm" data-act="pldunl" data-v="${h(f)}">Dejar que el instructor lo cambie</button>`:''}${ed&&!st.plDomEd?`<button class="sm pri" data-act="pldomed">${saved?'Cambiar este domingo':'Planificar este domingo'}</button>`:''}<button class="sm" data-act="pldom" data-v="">Cerrar</button></span></div>${edH||ver}</div>`}
function renderPlan(){const box=$('#plBody');if(!box)return;const m=me(),l=myLider();const cp=(m&&pv(m,'clase'))||myCl();if(!st.plC||(!st.plSel&&cp))st.plC=cp||CLASES[0];
 $('#plClases').innerHTML=CLASES.map(c=>`<button class="${c===st.plC?'on':''}${c===myCl()?' mine':''}" data-act="plc" data-v="${h(c)}">${pin(c)}${h(c)}</button>`).join('');
 const c=st.plC,d=planOf(c),it=tarjeta(c),ed=canPlan(c),tq=Math.floor(new Date().getMonth()/3)+1,esteA=String(P)===String(new Date().getFullYear());
 box.innerHTML=`<div class="panel cl" style="--cc:${CC[c]}"><div class="head" style="margin-bottom:6px"><div><h2>${pin(c)}Plan de trabajo: ${h(c)}</h2><p>Lo que se trabajará cada trimestre de ${h(P)}: requisitos, cuadernillos y materiales. Así los papás saben qué aprenden sus hijos.</p></div>${ed?'<button class="sm" data-act="pltri" data-v="gen">Editar archivo del plan</button>':''}</div>${d.desc?`<p style="white-space:pre-wrap;margin:4px 0">${h(d.desc)}</p>`:''}${okFiles(d.adj).length?`<div class="acts">${okFiles(d.adj).map(fileA).join('')}</div>`:(ed?`<p class="note">Aún no hay archivo del plan de ${h(c)}. Súbelo con «Editar archivo del plan».</p>`:'')}</div>
 <div class="trig">${TRI.map(([k,t,ms],i)=>{const x=d[k]||{};const items=(x.items||[]).map(id=>it.find(q=>q.id===id)).filter(Boolean);const now=esteA&&i+1===tq;
  return `<div class="panel tri${now?' now':''}"><div class="price"><h3>${t}</h3>${now?'<span class="tag ok">Trimestre actual</span>':''}</div><p class="note" style="margin:2px 0 8px">${ms}</p>${x.txt?`<p style="white-space:pre-wrap;margin:0 0 8px">${h(x.txt)}</p>`:''}${items.length?`<details class="pa"><summary>${items.length} ${items.length===1?'requisito':'requisitos'} de la tarjeta</summary><ul class="tkl">${items.map(q=>`<li><b>${h(q.s)}:</b> ${h(q.t)}</li>`).join('')}</ul></details>`:''}${x.cuad?`<p style="margin:8px 0 0"><b>Cuadernillos y materiales:</b> ${h(x.cuad)}</p>`:''}${okFiles(x.adj).length?`<div class="acts" style="margin-top:8px">${okFiles(x.adj).map(fileA).join('')}</div>`:''}${!x.txt&&!items.length&&!x.cuad&&!okFiles(x.adj).length?'<p class="note">Aún sin plan para este trimestre.</p>':''}<div class="plds"><span class="note">Domingos:</span>${domsTri(k).map(f=>{const nc=sinClub(f);if(nc.length)return `<span class="pld blk" title="Sin club: ${h(nc.map(a=>a.t).join(', '))}">${h(fD(f,{day:'numeric',month:'short'}))} &#128683;</span>`;const y=planDom(c,f),n=y?(y.items||[]).length:0;return `<button class="pld${st.plDom===f?' on':''}${n?' has':''}" data-act="pldom" data-v="${f}" title="${n?n+' requisitos planificados':'Sin planificar'}">${h(fD(f,{day:'numeric',month:'short'}))}${n?' &#10003;':''}</button>`}).join('')}</div>${ed?`<div class="acts" style="margin-top:8px"><button class="sm" data-act="pltri" data-v="${k}">Editar</button></div>`:''}</div>`}).join('')}</div>${st.plDom&&String(st.plDom).slice(0,4)===String(P)?plDomHtml(c,st.plDom):''}`}
function openPlanT(k){const c=st.plC,id=SLUG[c]+'_'+P,d=planOf(c),f=$('#edf');
 if(k==='gen'){f.innerHTML=`<h3>Archivo del plan de ${h(c)} (${h(P)})</h3><label for="plD">Descripción general (opcional)<textarea id="plD">${h(d.desc)}</textarea></label>${filesUI('adj',d.adj,'Archivo del plan (PDF, Word, Excel…)')}<div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
  f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]');sb.disabled=true;const adj=await filesGet(f,'adj',d.adj);sb.disabled=false;if(await act(()=>db.doc('planes/'+id).update({clase:c,per:P,desc:$('#plD').value.trim(),adj}))){$('#ed').close();toast('Plan guardado.')}}}
 else{const x=d[k]||{},it=tarjeta(c),tr=TRI.find(y=>y[0]===k);const secs=[];it.forEach(i=>{let g=secs.find(z=>z.s===i.s);if(!g){g={s:i.s,a:[]};secs.push(g)}g.a.push(i)});
  f.innerHTML=`<h3>${h(c)}: ${tr[1]} (${tr[2]})</h3><label for="plX">Qué se trabajará<textarea id="plX" placeholder="Ej. Sección I y II del cuadernillo, salida al campo…">${h(x.txt)}</textarea></label>
  <fieldset class="sesck tk"><legend>Requisitos de la tarjeta que se trabajarán (toca la sección)</legend>${secs.map(g=>{const n=g.a.filter(i=>(x.items||[]).includes(i.id)).length;return `<details class="tks"${n?' open':''}><summary>${h(g.s)}${n?` <span class="tag ok">${n}</span>`:''}</summary>${g.a.map(i=>`<label class="ck"><input type="checkbox" data-pi="${h(i.id)}"${(x.items||[]).includes(i.id)?' checked':''}>${h(i.t)}</label>`).join('')}</details>`}).join('')||'<p class="note">La tarjeta de esta clase aún no tiene requisitos.</p>'}</fieldset>
  <label for="plCu">Cuadernillos y materiales<input id="plCu" value="${h(x.cuad)}" placeholder="Cuadernillo de clase, cuadernillo de especialidades…"></label>${filesUI('adj',x.adj,'Archivos del trimestre')}
  <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
  f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]');sb.disabled=true;const adj=await filesGet(f,'adj',x.adj);sb.disabled=false;
   const o={txt:$('#plX').value.trim(),items:[...f.querySelectorAll('[data-pi]:checked')].map(i=>i.dataset.pi),cuad:$('#plCu').value.trim(),adj};
   if(await act(()=>db.doc('planes/'+id).update({clase:c,per:P,[k]:o}))){$('#ed').close();toast('Plan del trimestre guardado.')}}}
 $('#edX').onclick=()=>$('#ed').close();dlgClean(f);$('#ed').showModal()}

/* ---------- cumpleaños (día y mes) y contacto de los padres para el consejero de la unidad ---------- */
const cumMd=id=>((S.cumples||[]).find(c=>c.id===id)||{}).md||'';
function cumDias(md){if(!md)return null;const t=new Date();t.setHours(0,0,0,0);const [mm,dd]=md.split('-').map(Number);let d=new Date(t.getFullYear(),mm-1,dd);if(d<t)d=new Date(t.getFullYear()+1,mm-1,dd);return Math.round((d-t)/864e5)}
const cumTxt=n=>n===0?'¡Hoy es su cumpleaños!':n===1?'Cumple mañana':'Cumple en '+n+' días';
const cumChip=id=>{const n=cumDias(cumMd(id));return n!=null&&n<=7?`<span class="cumchip" title="${h(cumTxt(n))}">&#127874; ${n===0?'¡Hoy!':n===1?'Mañana':n+' días'}</span>`:''};
function confeti(en){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const box=document.createElement('div');box.className='confeti';box.setAttribute('aria-hidden','true');const C=['#e25555','#f2c14e','#4fa3e0','#59c27a','#b07ae0','#ff9f43'];
 for(let i=0;i<90;i++){const s=document.createElement('i');s.style.left=Math.random()*100+'vw';s.style.background=C[i%C.length];s.style.animationDelay=Math.random()*1.2+'s';s.style.animationDuration=2.4+Math.random()*1.8+'s';s.style.transform=`rotate(${Math.random()*360}deg)`;box.appendChild(s)}
 (en||document.body).appendChild(box);setTimeout(()=>box.remove(),5200)}
/* nombre con un apellido: "Luis Fernando Quispe" */
const cumNom=p=>{const t=String(p.full||p.nombre||'').trim().split(/\s+/);return t.length>=4?t.slice(0,-1).join(' '):short(p.nombre||'')};
/* "del instructor", "de la consejera", "del conquistador"… según su cargo o su unidad */
function cumRol(x){if(!x.l){const g=UGEN(x.u);return g==='F'?'de la conquistadora ':g==='M'?'del conquistador ':'de '}
 const c=String(x.p.cargo||'').toLowerCase(),fe=/\b(consejera|directora|instructora|tesorera|secretaria|anciana|asociada|capellana)\b/.test(c);let k=c.split(/,| y | e | de club/)[0].trim();if(!k)return 'de ';if(fe&&k==='instructor')k='instructora';return (fe?'de la ':'del ')+k+' '}
const cumY=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a[a.length-1];
function cumBanda(H,yo){const C=['#e25555','#f2c14e','#4fa3e0','#59c27a','#b07ae0','#ff9f43'];let t='';for(let i=0;i<24;i++){const x=i*50+25,y=14+22*Math.abs(Math.sin((x/300)*Math.PI));t+=`<path d="M${x-19} ${(y-2).toFixed(1)}L${x+19} ${(y-2).toFixed(1)}L${x} ${(y+38).toFixed(1)}Z" fill="${C[i%6]}"/>`}
 let r='M0 12';for(let i=0;i<4;i++)r+=`Q${i*300+150} 56 ${i*300+300} 12`;const mio=yo&&H.find(x=>x.id===yo.id),ot=H.filter(x=>x!==mio);
 return `<div class="cumtop"><svg class="cumser" viewBox="0 0 1200 78" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="${r}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>${t}</svg>
 <div class="cumin"><span class="cumtor" aria-hidden="true">&#127874;</span><div class="cumav">${H.map(x=>av(x.p,'l')).join('')}</div><div class="cumtx"><b>${mio?`¡Feliz cumpleaños, ${h(cumNom(mio.p))}!`:`¡Hoy es cumpleaños ${h(cumY(ot.map(x=>cumRol(x)+cumNom(x.p))))}!`}</b><span>${mio?'Todo el club te celebra hoy. ¡Que Dios te bendiga!'+(ot.length?' También es cumpleaños '+h(cumY(ot.map(x=>cumRol(x)+cumNom(x.p))))+'.':''):'¡Salúdal'+(H.length>1?'os':'e')+' y oremos por su'+(H.length>1?'s vidas':' vida')+'!'}</span></div><div class="acts"><button type="button" class="sm" data-act="confeti">&#127881; Celebrar</button>${H.map(x=>`<button type="button" class="sm" data-act="cumcard" data-id="${h(x.id)}">&#127874; ${H.length>1?'Tarjeta de '+h(short(x.n)):'Ver su tarjeta'}</button>`).join('')}</div></div></div>`.replace('¡Salúdale','¡Envíale un saludo').replace('¡Salúdalos','¡Envíales un saludo')}
function cumArriba(H,yo){const e=$('#cumTop'),c=$('#cumCake');if(c)c.hidden=!H.length;if(!e)return;const x=H.length?cumBanda(H,yo):'';if(e.dataset.h!==x){e.dataset.h=x;e.innerHTML=x}}
function renderCumples(){const el=$('#cumBox');if(!el)return;if(!(owner||ses||myId)||!(S.cumples||[]).length){el.innerHTML='';cumArriba([]);return}
 const ppl=[...S.miembros.filter(m=>pv(m,'unidad')).map(m=>({id:m.id,n:m.nombre,u:pv(m,'unidad'),p:m})),...S.lideres.filter(l=>!l.inactivo).map(l=>({id:l.id,n:l.nombre,u:l.cargo||'Líder',p:l,l:1}))].map(x=>({...x,d:cumDias(cumMd(x.id))})).filter(x=>x.d!=null).sort((a,b)=>a.d-b.d);
 const hoyP=ppl.filter(x=>x.d===0),prox=ppl.filter(x=>x.d>0&&x.d<=30),yo=actor()||myLider(),miD=yo?cumDias(cumMd(yo.id)):null;
 cumArriba(hoyP,yo);el.innerHTML=`${miD!=null&&miD>0&&miD<=60?`<p class="cummio">&#127874; Faltan <b>${miD}</b> ${miD===1?'día':'días'} para tu cumpleaños.</p>`:''}
 ${prox.length?`<details class="panel cumprox"${hoyP.length?'':' open'}><summary><b>&#127880; Próximos cumpleaños</b> (${prox.length} en los próximos 30 días)</summary><ul>${prox.map(x=>`<li>${av(x.p,'s')}<span><b>${h(short(x.n))}</b><small>${h(x.u)}</small></span>${canPC()||(!x.l&&canUnit(x.u))?`<button type="button" class="sm" data-act="cumcard" data-id="${h(x.id)}" aria-label="Tarjeta de cumpleaños de ${h(short(x.n))}">Tarjeta</button>`:''}<span class="cumd">${h(fD(new Date(Date.now()+x.d*864e5).toISOString().slice(0,10),{day:'numeric',month:'long'}))}<small>${x.d===1?'mañana':'en '+x.d+' días'}</small></span></li>`).join('')}</ul></details>`:''}`;
 if(hoyP.length){const k='club-conf-'+hoy();if(!ls(k)){ls(k,'1');setTimeout(confeti,600)}}}
/* avisos que salen solos cuando entra alguien de la directiva o un líder: cumpleaños (una semana antes y el mismo día) y actividades de unidad (dos días antes).
   progav/auto_{año}.k guarda lo ya enviado, para que nadie lo reciba dos veces */
const unKeys=(u,per)=>u?[...asMs(u,per).map(m=>'m:'+m.id),...ldK(l=>l.unidad===u&&!l.inactivo)]:[];
const cumGente=per=>[...S.miembros.filter(m=>pvAt(m,'unidad',per)).map(m=>({id:m.id,k:'m:'+m.id,u:pvAt(m,'unidad',per),p:m})),...S.lideres.filter(l=>!l.inactivo).map(l=>({id:l.id,k:'l:'+l.id,u:l.unidad||'',p:l,l:1}))];
function autoLista(){const per=perAct(),h0=hoy(),L=[];
 cumGente(per).forEach(x=>{const d=cumDias(cumMd(x.id));if(d==null||d>7)return;const f=addD(h0,d),n=cumNom(x.p),de=x.l?(x.p.cargo?` (${x.p.cargo})`:''):`, de la unidad ${x.u}`,g=x.l?'Directiva'+(x.u?' y unidad '+x.u:''):'Directiva y unidad '+x.u;
  const para=[...dirKeys(),...secKeys(),...unKeys(x.u,per)].filter(k=>k!==x.k);
  if(d)L.push({y:f.slice(0,4),k:'c7_'+x.id,av:[[para,'Se acerca un cumpleaños',`${d===1?'Mañana':'En '+d+' días'} es el cumpleaños de ${n}${de}. Será el ${fD(f,{weekday:'long',day:'numeric',month:'long'})}. ¡Vayan preparando un saludo!`,'#inicio','sis',g,1]]});
  else L.push({y:f.slice(0,4),k:'c0_'+x.id,av:[[para,'¡Hoy es cumpleaños!',`Hoy es el cumpleaños de ${n}${de}. ¡Envíenle un saludo! Su tarjeta está en Inicio.`,'#inicio','sis',g,1],[[x.k],'¡Feliz cumpleaños!',`¡Feliz cumpleaños, ${n}! Todo el club agradece a Dios por tu vida. Tu tarjeta te espera en Inicio.`,'#inicio','sis','',1]]})});
 (S.uplan||[]).forEach(a=>{if(!a.act||!a.f||a.f<h0||a.f>addD(h0,2)||n0(a.t)>Date.now()-864e5)return;L.push({y:a.f.slice(0,4),k:'u_'+a.id,av:[[unKeys(a.u,a.per||per),a.f===h0?'Hoy hay actividad de tu unidad':'Se acerca una actividad de tu unidad',uActTx(a),'#unidad','sis','Unidad '+a.u,1]]})});return L}
async function autoAvisos(){if(!db||autoAvisos.on||!(canPC()||myLider())||!S.miembros.length||!S.lideres.length)return;const V=autoAvisos.v=autoAvisos.v||new Set(),ya=x=>!!(((S.progav.find(z=>z.id==='auto_'+x.y)||{}).k||{})[x.k]);
 const L=autoLista().filter(x=>!V.has(x.k)&&!ya(x));if(!L.length)return;autoAvisos.on=1;const D={};
 try{for(const x of L){V.add(x.k);const r=db.doc('progav/auto_'+x.y);if(!D[x.y]){const s=await r.get();D[x.y]=(s.exists&&s.data().k)||{}}if(D[x.y][x.k])continue;await r.set({k:{[x.k]:Date.now()}},{merge:true});for(const a of x.av)await avisar(...a)}}catch(e){console.warn('avisos',e)}finally{autoAvisos.on=0}}
/* tarjeta de cumpleaños: se dibuja en el teléfono o la computadora con la foto, el nombre y el logo del club; no se sube a ninguna parte */
const cumImg=u=>new Promise(res=>{if(!u){res(null);return}const x=new Image();if(/^https:/.test(u))x.crossOrigin='anonymous';x.onload=()=>res(x);x.onerror=()=>res(null);x.src=u});
async function cumDraw(x){const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),F='"Barlow Condensed","Arial Narrow",system-ui,sans-serif',T='"Nunito Sans",system-ui,sans-serif';
 try{await Promise.all([document.fonts.load('700 100px "Barlow Condensed"'),document.fonts.load('700 40px "Nunito Sans"')])}catch(e){}
 let u=okUrl(x.p.img)?x.p.img:'';if(u.startsWith('#blob/'))try{u=await BK.blobURL(u.slice(6))}catch(e){u=''}else if(u.startsWith('data:'))u=u.split('#')[0];
 const [ph,lg]=await Promise.all([cumImg(u),cumImg('logo.png')]);
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#5c1846');bg.addColorStop(.5,'#a8325e');bg.addColorStop(1,'#cf6a2e');g.fillStyle=bg;g.fillRect(0,0,W,H);
 const rg=g.createRadialGradient(W/2,560,60,W/2,560,620);rg.addColorStop(0,'rgba(255,226,150,.55)');rg.addColorStop(1,'rgba(255,226,150,0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
 const C=['#e25555','#f2c14e','#4fa3e0','#59c27a','#b07ae0','#ffffff'];let s=[...x.id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const az=()=>(s=(Math.imul(s,1103515245)+12345)>>>0)/4294967296;
 for(let i=0;i<120;i++){const X=az()*W,Y=180+az()*1050;if(Math.hypot(X-W/2,Y-560)<300||(Y>800&&Y<1190&&X>90&&X<W-90))continue;g.save();g.translate(X,Y);g.rotate(az()*6.3);g.globalAlpha=.55+az()*.4;g.fillStyle=C[i%6];if(i%3)g.fillRect(-9,-5,18,10);else{g.beginPath();g.arc(0,0,7,0,6.3);g.fill()}g.restore()}
 const y0=X=>18+95*Math.sin(Math.PI*((X%540)/540));g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;g.beginPath();for(let X=0;X<=W;X+=6)g.lineTo(X,y0(X));g.stroke();
 for(let k=0;k<18;k++){const X=k*60+30,Y=y0(X);g.fillStyle=C[k%5];g.beginPath();g.moveTo(X-25,Y-1);g.lineTo(X+25,Y-1);g.lineTo(X,Y+62);g.closePath();g.fill()}
 g.textAlign='center';g.textBaseline='alphabetic';const fit=(t,f,z,mx)=>{do{g.font=f.replace('#',z)}while(g.measureText(t).width>mx&&(z-=2)>20);return z};
 g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=14;g.shadowOffsetY=5;fit('¡FELIZ CUMPLEAÑOS!','700 #px '+F,132,W-110);g.fillText('¡FELIZ CUMPLEAÑOS!',W/2,268);
 const cy=560,r=222;g.fillStyle='#f2c14e';g.beginPath();g.arc(W/2,cy,r+20,0,6.3);g.fill();g.shadowColor='transparent';g.fillStyle='#fff';g.beginPath();g.arc(W/2,cy,r+8,0,6.3);g.fill();
 g.save();g.beginPath();g.arc(W/2,cy,r,0,6.3);g.clip();if(ph){const k=Math.max(2*r/ph.naturalWidth,2*r/ph.naturalHeight),w=ph.naturalWidth*k,hh=ph.naturalHeight*k;g.drawImage(ph,W/2-w/2,cy-r-(hh-2*r)*.25,w,hh)}else{g.fillStyle='#2b6a50';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='700 210px '+F;g.fillText(ini(x.p.nombre),W/2,cy+72)}g.restore();
 g.font='120px '+T;g.fillText('🎂',W/2+r-26,cy+r+6);
 const nm=cumNom(x.p),z=fit(nm,'700 #px '+F,112,W-140);g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=10;g.shadowOffsetY=4;g.fillStyle='#fff';g.fillText(nm,W/2,900+z*.18);g.shadowColor='transparent';g.shadowBlur=g.shadowOffsetY=0;
 const sub=x.l?(x.p.cargo||'Club Emanuel'):'Unidad '+x.u,zs=fit(sub,'700 #px '+F,52,W-260),sw=g.measureText(sub).width+70;g.fillStyle='#f2c14e';g.beginPath();g.roundRect(W/2-sw/2,952,sw,76,38);g.fill();g.fillStyle='#4a1238';g.fillText(sub,W/2,990+zs*.33);
 g.fillStyle='#fff';g.font='700 38px '+T;g.fillText('«Jehová te bendiga, y te guarde»',W/2,1098);g.font='600 28px '+T;g.globalAlpha=.9;g.fillText('Números 6:24',W/2,1142);g.globalAlpha=1;
 g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,H-138,W,138);if(lg){const q=104,k=Math.min(q/lg.naturalWidth,q/lg.naturalHeight);g.drawImage(lg,54,H-69-lg.naturalHeight*k/2,lg.naturalWidth*k,lg.naturalHeight*k)}
 const [mm,dd]=cumMd(x.id).split('-');g.textAlign='left';g.fillStyle='#fff';g.font='700 44px '+F;g.fillText('Club de Conquistadores Emanuel',184,H-74);g.font='600 28px '+T;g.fillText(+dd+' de '+MESES[mm-1].toLowerCase()+' · Todo el club te celebra',184,H-34);return cv}
async function openCumCard(id){const x=cumGente(P).find(y=>y.id===id);if(!x||!cumMd(id))return;const d=$('#cvd'),b=$('#cvb'),n=short(x.p.nombre);b.innerHTML='<p class="note cvload">Preparando la tarjeta…</p>';d.onclick=ev=>{if(ev.target===d||ev.target.closest('[data-cvclose]'))d.close()};if(!d.open)d.showModal();
 let bl=null;try{const cv=await cumDraw(x);bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92))}catch(e){console.warn('tarjeta',e)}if(!bl){b.innerHTML='<p class="note cvload">No se pudo crear la tarjeta. Intenta otra vez.</p><button type="button" class="sm" data-cvclose>Cerrar</button>';return}
 const u=URL.createObjectURL(bl),nf='Feliz cumpleaños '+n+'.jpg',fl=typeof File==='function'?new File([bl],nf,{type:'image/jpeg'}):null,sh=!!(fl&&navigator.canShare&&navigator.canShare({files:[fl]}));
 b.innerHTML=`<header class="cvh"><div><span class="cvk">Tarjeta de cumpleaños</span><h3>${h(n)}</h3></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header><img class="cumcard" src="${u}" alt="Tarjeta de cumpleaños de ${h(n)}"><div class="acts" style="justify-content:center;margin-top:14px">${sh?'<button type="button" class="pri" data-cumsh>Compartir</button>':''}<a class="btn${sh?'':' pri'}" href="${u}" download="${h(nf)}">Descargar</a></div>`;
 const s=b.querySelector('[data-cumsh]');if(s)s.onclick=()=>navigator.share({files:[fl],title:'¡Feliz cumpleaños!'}).catch(()=>{});d.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(u),4000),{once:true})}
const contM=id=>(S.contactosm||[]).find(c=>c.id===id);
/* inscripción del periodo: la ve la directiva y, de su unidad, el consejero (null = no se sabe o no le toca verlo) */
const insVe=()=>admin||can('tesoreria')||can('secretaria');
const insOk=(id,per)=>['Pagada','Exonerada'].includes((((priv(id).p)||{})[per]||{}).inscripcion);
const insPag=id=>{if(insVe())return S.privados.length?insOk(id,P):null;const v=((contM(id)||{}).ins||{})[P];return v===undefined?null:!!v};
const insTag=id=>String(P)>=perAct()&&insPag(id)===false?'<span class="tag no inss">Sin pago de inscripción</span>':'';
/* deja en el contacto de cada conquistador su unidad de este año y si ya pagó, para que lo vea su consejero (sin abrirle los datos privados) */
async function insSync(){if(insSync.on||!insVe()||!S.privados.length||!S.contactosm.length||!S.miembros.length)return;const per=perAct(),L=[];
 S.miembros.forEach(m=>{const u=pvAt(m,'unidad',per);if(!u)return;const c=contM(m.id)||{},ok=insOk(m.id,per);if(c.u!==u||(c.ins||{})[per]!==ok)L.push([m.id,{u,ins:{[per]:ok}}])});
 if(!L.length)return;insSync.on=1;try{for(const [id,d] of L)await db.doc('contactosm/'+id).set(d,{merge:true})}catch(e){console.warn('inscripción',e);return}insSync.on=0}
const contHtml=id=>{const c=contM(id);if(!c||!(c.resp||c.tel||c.padre||c.madre||c.dir))return'';const t=c.tel?`<a href="tel:${h(c.tel)}">&#128222; ${h(c.tel)}</a>`:'';
 return `<details class="mcont"><summary>Contacto de los padres</summary>${c.resp?`<p><b>Responsable:</b> ${h(c.resp)}${c.vin?` (${h(c.vin.toLowerCase())})`:''}</p>`:''}${t?`<p>${t}${c.tel?` · <a href="https://wa.me/51${h(c.tel)}" target="_blank" rel="noopener">WhatsApp</a>`:''}</p>`:''}${c.padre?`<p><b>Padre:</b> ${h(c.padre)}</p>`:''}${c.madre?`<p><b>Madre:</b> ${h(c.madre)}</p>`:''}${c.dir?`<p><b>Dirección:</b> ${h(c.dir)}</p>`:'<p class="note">Dirección: aún no registrada.</p>'}</details>`};
/* ---------- plan anual del club y programa del domingo ---------- */
const PCT={clase:['Avance de tarjeta','#2f7d4f'],esp:['Especialidad','#2a6fb0'],biblica:['Clase bíblica','#7a4fb5'],padres:['Padres de familia','#b5772a'],salida:['Salida o campamento','#1f8a8a'],rs:['Misión y servicio','#c0392b'],descanso:['Descanso','#777'],club:['Actividad del club','#b8962e'],apsur:['Agenda APSur','#5b6fd6']};
const pcTipo=t=>{const s=norm(t);return /descanso|no hay actividad/.test(s)?'descanso':/avance de tarjeta/.test(s)?'clase':/clase biblica/.test(s)?'biblica':/especialidad/.test(s)?'esp':/padres/.test(s)?'padres':/campamento|salida|caminata|catarata/.test(s)?'salida':/\brs\b|revive|evangelismo|adra|mision|basta de silencio|impacto|albergue|limpieza|mas amor/.test(s)?'rs':'club'};
const pcOf=(per=P)=>S.planclub.find(x=>x.id===String(per))||null;
const canPC=()=>admin||can('secretaria');
const pcActs=(per=P)=>((pcOf(per)||{}).acts||[]).map((a,i)=>({...a,i,tipo:a.tipo||pcTipo(a.t)})).sort((a,b)=>a.f.localeCompare(b.f)||a.i-b.i);
/* domingo sin clases: el plan tiene ese domingo una actividad que no es avance de tarjeta ni especialidad */
const PC_LIBRE=['clase','esp','biblica','padres','apsur'];
const pcBloq=f=>pcActs(String(f).slice(0,4)).filter(a=>a.f2?(a.f<=f&&f<=a.f2&&['salida','club','descanso'].includes(a.tipo)):(a.f===f&&!PC_LIBRE.includes(a.tipo)));
const MESES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Setiembre','Octubre','Noviembre','Diciembre'];
const pcSigned=()=>!!(owner||ses||myId);
function renderPlanClub(){const el=$('#pcBody');if(!el)return;if(!pcSigned()){el.innerHTML=`<div class="panel">${empty('Inicia sesión para ver el plan anual del club.')}</div>`;return}const d=pcOf(),ed=canPC(),dl=staffEx(),acts=pcActs(),t=hoy();
 if(!st.pcF)st.pcF='todas';const tipos=[...new Set(acts.map(a=>a.tipo))];
 if(!d){el.innerHTML=`<div class="panel">${empty('Aún no hay plan anual del club para '+h(P)+'.')}${ed?`<div class="acts" style="justify-content:center;margin-top:10px"><button class="pri" data-act="pcnew">Crear el plan ${h(P)}</button>${pcOf(+P-1)?`<button data-act="pccopy">Copiar el plan de ${+P-1} con las mismas semanas</button>`:''}</div>`:''}</div>`;return}
 const prox=acts.find(a=>(a.f2||a.f)>=t),vis=acts.filter(a=>st.pcF==='todas'||a.tipo===st.pcF);const byM={};vis.forEach(a=>{const m=+a.f.slice(5,7);(byM[m]=byM[m]||[]).push(a)});
 el.innerHTML=`<div class="panel pchead"><div class="head" style="margin:0"><div><span class="grk">Plan anual de trabajo</span><h2>Club Emanuel ${h(P)}</h2><p>${acts.length} actividades programadas${d.lugar?' · '+h(d.lugar):''}${d.hora?' · '+h(d.hora):''}</p></div><div class="acts">${dl?'<button class="sm" data-act="pcprint">Imprimir o guardar PDF</button>':''}${ed?'<button class="sm" data-act="pcadd">Añadir actividad</button><button class="sm" data-act="pcinfo">Editar visión y metas</button>':''}</div></div>
 ${prox?`<div class="pcnext"><span>Lo que viene</span><b>${h(prox.t)}</b><small>${h(fD(prox.f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}${prox.f2?' al '+h(fD(prox.f2,{day:'numeric',month:'long'})):''}${prox.lugar&&prox.lugar!=='-'?' · '+h(prox.lugar):''}</small></div>`:''}
 ${d.vision||d.mision||(d.metas||[]).length?`<details class="mt"><summary><b>Visión, misión y metas</b></summary>${d.vision?`<p><b>Visión.</b> ${h(d.vision)}</p>`:''}${d.mision?`<p><b>Misión.</b> ${h(d.mision)}</p>`:''}${(d.metas||[]).length?`<ul class="pcmetas">${d.metas.map(x=>`<li>${h(x)}</li>`).join('')}</ul>`:''}</details>`:''}
 ${(d.guia||[]).length?`<details class="mt"><summary><b>Guía de la unidad</b> (consejero, cargos y presentación)</summary>${d.guia.map(g=>`<h4>${h(g.t)}</h4><p style="white-space:pre-wrap">${h(g.x)}</p>`).join('')}</details>`:''}</div>
 <div class="pills mt">${['todas',...Object.keys(PCT).filter(k=>tipos.includes(k))].map(k=>`<button class="${st.pcF===k?'on':''}" data-act="pcf" data-v="${k}">${k==='todas'?'Todas':`<i class="pcdot" style="background:${PCT[k][1]}"></i>${PCT[k][0]}`}</button>`).join('')}</div>
 <div class="pcmeses">${Object.keys(byM).map(m=>`<div class="panel pcmes${+m===new Date().getMonth()+1&&String(P)===t.slice(0,4)?' now':''}"><h3>${MESES[m-1]}</h3><ul>${byM[m].map(a=>{const pas=(a.f2||a.f)<t,dom=pd(a.f).getDay()===0;return `<li class="${pas?'pas':''}${prox&&a===prox?' nx':''}"><span class="pcd">${+a.f.slice(8)}${a.f2?'–'+(a.f2.slice(5,7)===a.f.slice(5,7)?+a.f2.slice(8):fD(a.f2,{day:'numeric',month:'short'})):''}<small>${h(fD(a.f,{weekday:'short'}))}</small></span><span class="pct"><b>${h(a.t)}</b><small><i class="pcdot" style="background:${PCT[a.tipo][1]}"></i>${PCT[a.tipo][0]}${a.lugar&&a.lugar!=='-'?' · '+h(a.lugar):''}${a.resp&&a.resp!=='-'?' · '+h(a.resp):''}</small>${dom&&(a.f2?['salida','club','descanso'].includes(a.tipo):!PC_LIBRE.includes(a.tipo))?'<em class="pcblk">Ese domingo no hay clases</em>':''}</span>${ed?`<button class="sm" data-act="pced" data-i="${a.i}" aria-label="Editar">Editar</button>`:''}</li>`}).join('')}</ul></div>`).join('')||empty('No hay actividades de este tipo.')}</div>`}
const pcDoc=()=>{const {id,...d}=pcOf()||{acts:[]};return d};
function openPC(i){if(!canPC())return;const d=pcDoc(),a=i==null?{f:hoy(),t:'',lugar:'Iglesia Nueva Tacna',resp:'Directiva'}:d.acts[i],fm=$('#edf');
 fm.innerHTML=`<h3>${i==null?'Nueva actividad':'Editar actividad'} · Plan ${h(P)}</h3><label>Actividad<input name="t" value="${h(a.t)}" required></label><div class="grid2"><label>Fecha<input type="date" name="f" value="${h(a.f)}" required></label><label>Hasta (si dura varios días)<input type="date" name="f2" value="${h(a.f2||'')}"></label></div><label>Lugar<input name="lugar" value="${h(a.lugar||'')}"></label><label>Responsable<input name="resp" value="${h(a.resp||'')}"></label><label>Tipo<select name="tipo">${Object.entries(PCT).map(([k,v])=>`<option value="${k}"${(a.tipo||pcTipo(a.t))===k?' selected':''}>${v[0]}</option>`).join('')}</select></label>
 <div class="acts" style="justify-content:space-between"><span>${i!=null?'<button type="button" class="dan" id="pcDel">Quitar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#edX').onclick=()=>$('#ed').close();const sv=async acts=>act(()=>db.doc('planclub/'+P).set({...d,per:String(P),acts,t:Date.now()}));
 const del=$('#pcDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Toca otra vez';return}const ac=d.acts.slice();ac.splice(i,1);if(await sv(ac)){$('#ed').close();toast('Actividad quitada.')}};
 fm.onsubmit=async ev=>{ev.preventDefault();const o={f:fm.elements.f.value,f2:fm.elements.f2.value,t:fm.elements.t.value.trim(),lugar:fm.elements.lugar.value.trim(),resp:fm.elements.resp.value.trim(),tipo:fm.elements.tipo.value};if(o.f2&&o.f2<=o.f)o.f2='';
  const ac=(d.acts||[]).slice();if(i==null)ac.push(o);else ac[i]=o;if(await sv(ac)){$('#ed').close();toast('Plan guardado.')}};$('#ed').showModal()}
function openPCInfo(){if(!canPC())return;const d=pcDoc(),fm=$('#edf');fm.innerHTML=`<h3>Plan ${h(P)}: datos generales</h3><label>Lugar<input name="lugar" value="${h(d.lugar||'')}"></label><label>Horario<input name="hora" value="${h(d.hora||'')}"></label><label>Visión<textarea name="vision">${h(d.vision||'')}</textarea></label><label>Misión<textarea name="mision">${h(d.mision||'')}</textarea></label><label>Metas (una por línea)<textarea name="metas" rows="6">${h((d.metas||[]).join('\n'))}</textarea></label><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();fm.onsubmit=async ev=>{ev.preventDefault();const g=k=>fm.elements[k].value.trim();if(await act(()=>db.doc('planclub/'+P).set({acts:[],...d,per:String(P),lugar:g('lugar'),hora:g('hora'),vision:g('vision'),mision:g('mision'),metas:g('metas').split('\n').map(x=>x.trim()).filter(Boolean),t:Date.now()}))){$('#ed').close();toast('Guardado.')}};$('#ed').showModal()}
/* copiar el plan del año anterior: misma semana y mismo día (52 semanas después) */
async function pcCopy(){const {id,...a}=pcOf(+P-1)||{};if(!a.acts)return;if(!canPC())return;const mv=s=>s?addD(s,364):'';const acts=(a.acts||[]).map(x=>({...x,f:mv(x.f),f2:mv(x.f2)}));
 if(await act(()=>db.doc('planclub/'+P).set({...a,per:String(P),acts,t:Date.now(),copia:String(+P-1)})))toast(`Plan copiado: ${acts.length} actividades movidas al ${P}. Revísalas y ajusta lo que cambie.`)}
function pcPrint(){if(!staffEx())return;const d=pcOf();if(!d)return;const w=window.open('','_blank');if(!w){toast('Permite las ventanas emergentes para imprimir.');return}
 w.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Plan anual ${h(P)} - Club Emanuel</title><style>body{font:13px system-ui,sans-serif;margin:24px;color:#111}h1{font-size:20px;margin:0 0 4px}table{border-collapse:collapse;width:100%;margin-top:12px}th,td{border:1px solid #999;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eee}tr.m td{background:#f6f0dc;font-weight:700}</style></head><body><h1>Club de Conquistadores Emanuel · Plan anual de trabajo ${h(P)}</h1><p>${h(d.lugar||'')} ${h(d.hora||'')}</p><table><thead><tr><th>Fecha</th><th>Actividad</th><th>Lugar</th><th>Responsable</th></tr></thead><tbody>${(()=>{let m=0;return pcActs().map(a=>{const mm=+a.f.slice(5,7),r=mm!==m?`<tr class="m"><td colspan="4">${MESES[mm-1]}</td></tr>`:'';m=mm;return r+`<tr><td>${h(fD(a.f,{weekday:'short',day:'numeric'}))}${a.f2?' al '+h(fD(a.f2,{day:'numeric',month:'short'})):''}</td><td>${h(a.t)}</td><td>${h(a.lugar||'')}</td><td>${h(a.resp||'')}</td></tr>`}).join('')})()}</tbody></table><script>print()<\/script></body></html>`);w.document.close()}

/* programa del domingo: se arma solo con la directiva, el oficial del día (instructores por turno) y unidades por turno */
const PROGT=[['08:30','08:35','Salón de infantes','Oración por las actividades del club','Directiva y líderes','Director','dir'],['08:35','08:45','Salón de infantes','Meditación de líderes','Directiva y líderes','Capellán','cap'],['08:45','09:00','Exteriores de la iglesia','Preparación para el izamiento y revisión de materiales','Todo el club','Oficial del día y subdirectores','subs'],['09:00','09:10','Exteriores de la iglesia','Formación general','Todo el club','Oficial del día','of'],['','','Exteriores de la iglesia','Izamiento e ideales (voto, ley, himno y oración)','Unidad','Consejero(a)','u0'],['09:10','09:15','Exteriores de la iglesia','Cántico del día','Todo el club','Director de música','canto'],['09:15','09:40','Exteriores de la iglesia','Devoción matutina','Todo el club','Instructor','dev'],['09:40','09:45','Exteriores de la iglesia','Recomendaciones','Todo el club','Oficial del día','of'],['09:45','10:05','Aulas','Rincón de unidades','Unidad','Consejeros','Todos'],['10:05','11:05','Aulas','Cuadernillo y especialidades (Amigo, Compañero, Explorador, Pionero, Excursionista y Guía)','Todo el club','Instructores','Instructores'],['11:05','11:35','Aulas','Juegos','Todo el club','Unidad','u1'],['11:35','12:00','Exteriores de la iglesia','Formación general','Todo el club','Oficial del día','of'],['','','Exteriores de la iglesia','Arriamiento, himno y oración','Todo el club','Unidad','u0'],['','','Exteriores de la iglesia','Anuncios (actividades que se acercan)','Todo el club','Director','dir'],['','','Exteriores de la iglesia','Despedida (rompan filas)','Todo el club','Oficial del día','of'],['12:00','12:10','Patio','Refrigerio','Todo el club','Responsable del día','u3']];
const CANTOS=[['Solo tú, Señor','Primera Fe','xIzA4bM6Emk'],['Solo una sonrisa','Primera Fe','ULLbCbAJuUg'],['Al lado de Jesús','Primera Fe','EOaexeUO-R4'],['Por la gracia de Dios','Primera Fe','CAIuJ5qpUXc'],['Cuán grande amor','Primera Fe','DytJTTDijfQ'],['Dios de promesas','Primera Fe','0ca2bZLvykk'],['Lugar de intimidad','Primera Fe','qx3bLP2b9xk'],['Es tiempo','Primera Fe','sIhYu63G3xk'],['Espíritu de Dios','Primera Fe','RJfNbRqSEyQ'],['¿Le importará a Jesús?','Primera Fe','YsTa-Y6crYQ'],['Me diste perdón','Primera Fe','qZhL4qoQonQ'],['Ven, Jesús','Primera Fe','eqH7kqAbk-M'],['Ven a mí','Primera Fe','ZLGOgQf-FMU'],['Hoy es el día de salvación','Primera Fe','3zw8yuFbhJU'],['La última generación','Primera Fe','_9aRMIQrLvc'],['En otro tiempo más','Primera Fe','6f_U2IKE6Yk'],['Mucho más','Primera Fe','rG80_W-gZGE'],['Vengo ante ti','Primera Fe','6a1v2mzBcsA'],
['Un corazón distinto','Conpaz Compuesto','J327tGiQ2Uc',1],['Sentido de vivir','Conpaz Compuesto','MFBbBTdQgcA',1],['Una razón para luchar','Conpaz Compuesto','NW8LYgxW-gc',1],['Abre la ventana','Conpaz Compuesto','R0VnyPMZ0XQ',1],['Caminar en tus zapatos','Conpaz Compuesto','D1Zu8LqVl9g',1],['Cada vez','Conpaz Compuesto','CEpuUfUziE8',1],['Abre tus ojos','Conpaz Compuesto','4o_Ws7Jq6ao',1],['Volver a empezar','Conpaz Compuesto','otSBZdWlApo',1],['Tiempo de amar','Conpaz Compuesto','b-cgfi6YCjY',1],['Canción de liberación','Conpaz Compuesto','rJ6fLG7H43A',1],['Sigue adelante','Conpaz Compuesto','uIZuP9-9G7k',1],['Llamo a tu corazón','Conpaz Compuesto','bkDqdgZRoMo',1],
['Marchando voy','Dúo Zimrah','dtXEqKZUp4w',1],['Conquistado por Jesús','Dúo Zimrah','zBB8ZwV89Lo',1],['La barca','Dúo Zimrah','S3PpDZTauJM',1],['Cuenta conmigo','Dúo Zimrah','Xm_M3B5B7Lo',1],['Caminaré contigo','Dúo Zimrah','8l8Uf5d5zsU',1],['Clamaré a Dios','Dúo Zimrah','UGtHSXtfQC4',1],['Rey del universo','Dúo Zimrah','yu8o3ZCyaTg',1],['A mi lado','Dúo Zimrah','4e57mB_zF7E',1],['Bendice, alma mía','Dúo Zimrah','KO5OfZC-iS8',1],['Sueño con verlo otra vez','Dúo Zimrah','HScRzrQNF6o',1],['Refugio fiel','Dúo Zimrah','kLAxAZ3fT2Q',1],['Divina existencia','Dúo Zimrah','TMue1h9axf4',1],['Salmo 23','Dúo Zimrah','rWHY0_JV9rE',1],['Salmo 42','Dúo Zimrah','Obwv3wkhyNM',1],['Fuerte','Dúo Zimrah','OIn-Qu872Gk',1],['Vuelvo a la oración','Dúo Zimrah','HWLoYwVAzb8',1],['Me cubre su gracia','Dúo Zimrah','Wf6_sVU6_A8',1],
['A Jesús entrega todo','Karen Cruzado','9TYCZ8PTL6s',2],['Dame a Cristo','Karen Cruzado','U-Ua0PvMDmY',2],['Solo amor','Karen Cruzado','K-TcYU6XJ6E',2],['Segura en tu amor','Karen Cruzado','3PNfbIhZLxQ',2],['Yo voy','Karen Cruzado','ShFSUiCInMQ',2],['Himno de batalla','Karen Cruzado','b9ZohLfsNxA',2]];
const ytU=id=>'https://www.youtube.com/watch?v='+encodeURIComponent(id);
const cantoDe=t=>CANTOS.find(c=>norm(c[0])===norm(t));
const ldrCargo=re=>S.lideres.filter(l=>re.test(norm(l.cargo||''))).sort((a,b)=>n0(a.orden)-n0(b.orden));
const instRot=()=>S.lideres.filter(l=>l.clase||l.rol==='instructor'||/instructor/.test(norm(l.cargo||''))).sort((a,b)=>String(a.id).localeCompare(String(b.id)));
const semN=f=>Math.round((pd(f)-pd('2026-01-04'))/6048e5);
const unidAct=()=>unidades().filter(u=>S.miembros.some(m=>pv(m,'unidad')===u)).sort((a,b)=>a.localeCompare(b,'es'));
function progAuto(f){const w=semN(f),ins=instRot(),us=unidAct(),n=us.length,dir=ldrCargo(/^director$|^director /)[0],cap=ldrCargo(/capellan/)[0],subs=ldrCargo(/asociad/);
 const of=ins.length?ins[((w%ins.length)+ins.length)%ins.length]:dir,dev=ins.length>1?ins[(((w+3)%ins.length)+ins.length)%ins.length]:of;
 const U=k=>n?us[(((w+k)%n)+n)%n]:'';const v={dir:dir?short(dir.nombre):'Director',cap:cap?short(cap.nombre):'Capellán',subs:subs.map(l=>short(l.nombre)).join(' y ')||'Subdirectores',of:of?short(of.nombre):'',dev:dev===of&&ins.length>1?short(ins[(ins.indexOf(of)+1)%ins.length].nombre):dev?short(dev.nombre):'',u0:U(0),u1:n>1?U(1):U(0),u2:n>2?U(2):U(0),u3:n>3?U(3):U(0)};
 const cn=CANTOS[((w%CANTOS.length)+CANTOS.length)%CANTOS.length];v.canto=cn[0]+' ('+cn[1]+')';
 let off=0;try{const d=asDia(f);off=(d?asIni(d):(tempDef(f)==='i'?555:540))-540}catch(e){}const sh=t=>t&&off?m2hm(hm2m(t)+off):t;
 return {of:v.of,off,filas:PROGT.map(([a,b,amb,desc,gr,enc,k])=>({a:sh(a),b:sh(b),amb,desc,gr,enc,nom:v[k]??k,...(k==='canto'?{yt:cn[2]}:{})}))}}
const progGet=f=>{const s=S.programa.find(x=>x.id===f);return s?{...progAuto(f),...s,ed:1}:progAuto(f)};
const proxDom=()=>domDesde(hoy());
function tocaMe(f){const p=progGet(f),l=myLider(),u=myUnit(),out=[];if(!l&&!u)return out;const ln=l?norm(short(l.nombre)):'';
 p.filas.forEach(r=>{const n=norm(r.nom||'');if(!n)return;if((ln&&n.includes(ln))||(u&&n===norm(u)&&/unidad|responsable|consejer/i.test((r.gr||'')+' '+(r.enc||''))))out.push(r)});return out}
const sinClub=f=>{try{return pcBloq(f)}catch(e){return []}};
const cdaIds=()=>{const cfg=(S.config||{}).cda||{};let y=String(P),ids=cfg[y]||[];if(!ids.length&&cfg[String(+P-1)]){y=String(+P-1);ids=cfg[y]}return [y,ids]};
const cdaB=id=>{const [y,ids]=cdaIds();return ids.includes(id)?`<span class="cdab" title="Conquistador del año ${h(y)}">${PINDA}Conquistador del año ${h(y)}</span>`:''};
const PINDA='<svg class="cdapin" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="gdA" cx="40%" cy="35%"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#e2b33c"/><stop offset="1" stop-color="#9c6d12"/></radialGradient></defs><circle cx="32" cy="32" r="30" fill="url(#gdA)" stroke="#7a560e" stroke-width="2"/><path d="M32 12l5.6 11.6 12.8 1.8-9.3 9 2.2 12.7L32 41.1 20.7 47.1l2.2-12.7-9.3-9 12.8-1.8z" fill="#fff8d8" stroke="#8a640f" stroke-width="1.4"/></svg>';
const BARX='<svg class="cdabar" viewBox="0 0 72 16" aria-label="Barra de excelencia"><rect x="1" y="1" width="70" height="14" rx="2" fill="#23438e" stroke="#241e21"/><rect x="7" y="1" width="58" height="14" fill="#fff"/><rect x="12" y="1" width="48" height="14" fill="#c62326"/><rect x="15" y="1" width="42" height="14" fill="#ffe526"/></svg>';
function renderCDA(){const el=$('#cdaBox');if(!el)return;const cfg=(S.config||{}).cda||{};let y=String(P),ids=cfg[y]||[];if(!ids.length&&cfg[String(+P-1)]){y=String(+P-1);ids=cfg[y]}
 const ms=ids.map(mById).filter(Boolean);if(!ms.length&&!admin){el.innerHTML='';return}
 el.innerHTML=`<div class="panel cda"><div class="head"><div><span class="grk">&#11088; Orgullo del club</span><h2>${ms.length===1?'Conquistador del año':'Conquistadores del año'} ${h(y)}</h2><p>Conquistadores de excelencia: ejemplo en asistencia, clases, especialidades y conducta.</p></div>${admin?`<button type="button" class="sm" data-act="cdaed">Elegir ${h(P)}</button>`:''}</div>
 <div class="cdag">${ms.map(m=>`<div class="cdac">${PINDA}<div class="cdaav">${av(m,'xl')}</div><b>${h(fullN(m))}</b><span class="note">Unidad ${h(pv(m,'unidad')||pvAt(m,'unidad',y)||'')}</span>${BARX}<span class="tag gold">Conquistador de excelencia ${h(y)}</span></div>`).join('')||'<p class="note">Aún no se eligió a los conquistadores del año '+h(P)+'.</p>'}</div></div>`}
function openCDA(){if(!admin)return;const cfg=(S.config||{}).cda||{},cur=cfg[String(P)]||[],f=$('#edf');
 f.innerHTML=`<h3>Conquistadores del año ${h(P)}</h3><p class="note">Elige uno o dos.</p>${[0,1].map(i=>`<label>Conquistador ${i+1}<select data-cda>${memberOpts('<option value="">(ninguno)</option>')}</select></label>`).join('')}<div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 f.querySelectorAll('[data-cda]').forEach((x,i)=>x.value=cur[i]||'');$('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const v=[...new Set([...f.querySelectorAll('[data-cda]')].map(x=>x.value).filter(Boolean))];if(await act(()=>db.doc('club/config').update({cda:{[String(P)]:v}}))){$('#ed').close();toast('Guardado.')}};$('#ed').showModal()}
function renderToca(){const el=$('#tocaBan');if(!el)return;if(!pcSigned()){el.innerHTML='';return}const f=proxDom(),xs=tocaMe(f);const l=myLider(),u=myUnit(),nc=sinClub(f);
 if(nc.length){el.innerHTML=`<div class="toca nc"><span class="grk">${f===hoy()?'Hoy':'Este domingo '+h(fD(f,{day:'numeric',month:'long'}))}</span><h2>&#128683; No hay actividades del club</h2><p>${nc.map(a=>h(a.t)).join(' · ')}</p></div>`;progAvisar(f,false);return}
 el.innerHTML=xs.length?`<div class="toca"><span class="grk">${f===hoy()?'Hoy':'Este domingo '+h(fD(f,{day:'numeric',month:'long'}))}</span><h2>&#128227; ${l&&xs.some(r=>norm(r.nom).includes(norm(short(l.nombre))))?'¡Te toca!':'¡A la unidad '+h(u)+' le toca!'}</h2><ul>${xs.map(r=>`<li><b>${h(r.desc)}</b>${r.a?' · '+h(r.a+' a '+r.b):''}${progYt(r)?` · <a href="${h(ytU(progYt(r)))}" target="_blank" rel="noopener">&#9654; escuchar</a>`:''}</li>`).join('')}</ul><a href="#plan" data-act="plv" data-v="prog">Ver el programa completo</a></div>`:'';
 progAvisar(f,false)}
async function progAvisar(f,manual){if(!(canPC()||myLider()))return;const dd=(pd(f)-pd(hoy()))/864e5;if(!manual&&(dd<0||dd>4||((S.config.progAv||{})[f])||S.progav.some(x=>x.id===f)))return;if(!manual){st.pgAv=st.pgAv||{};if(st.pgAv[f])return;st.pgAv[f]=1}
 try{if(!manual){const x=await db.doc('progav/'+f).get();if(x.exists)return}await db.doc('progav/'+f).set({f,t:Date.now(),por:keyN(myKey())})}catch(e){if(!manual)return}
 const nc=sinClub(f);if(nc.length){const all=[...S.miembros.filter(m=>pv(m,'unidad')).map(m=>'m:'+m.id),...S.lideres.map(l=>'l:'+l.id)];avisar(all,'Este domingo no hay actividades del club',`${fD(f,{weekday:'long',day:'numeric',month:'long'})}: ${nc.map(a=>a.t).join(', ')}. No hay reunión del club.`,'#plan');if(manual)toast('Se avisó a todos que no hay club ese domingo.');return}
 const p=progGet(f),toca=new Map(); /* a cada persona un solo aviso con todo lo que le toca */
 for(const r of p.filas){const n=norm(r.nom||'');if(!n)continue;const ks=[];S.lideres.forEach(l=>{if(n.includes(norm(short(l.nombre))))ks.push('l:'+l.id)});unidades().forEach(u=>{if(n===norm(u))asMs(u,P).forEach(m=>ks.push('m:'+m.id))});
  const it=`${r.desc}${r.a?' ('+r.a+' a '+r.b+')':''}`;new Set(ks).forEach(k=>{const l=toca.get(k)||[];if(!l.includes(it))l.push(it);toca.set(k,l)})}
 const jun=new Map();toca.forEach((l,k)=>{const c=l.join('\n');if(!jun.has(c))jun.set(c,{l,ks:[]});jun.get(c).ks.push(k)});
 const dia=fD(f,{weekday:'long',day:'numeric',month:'long'});jun.forEach(({l,ks})=>avisar(ks,'Este domingo te toca',l.length===1?`${dia}: ${l[0]}.`:`${dia}, ${l.length} partes del programa:\n${l.map(x=>'• '+x).join('\n')}`,'#plan'));
 if(manual)toast('Se avisó a los encargados y a las unidades.')}
const progYt=r=>r.yt||(/c[aá]ntico/i.test(r.desc||'')&&cantoDe(String(r.nom||'').replace(/\s*\(.*\)\s*$/,''))||[])[2]||'';
function progProx(f){const y=f.slice(0,4),lim=isoD(new Date(pd(f).getTime()+35*864e5));const acts=[...pcActs(y),...(lim.slice(0,4)!==y?pcActs(lim.slice(0,4)):[])];return acts.filter(a=>a.f>f&&a.f<=lim&&!/avance de tarjeta|clase b[ií]blica/i.test(a.t||''))}
function progAnun(f){const xs=progProx(f);return `<div class="panel pgan"><h3>&#128227; Anuncios: actividades que se acercan</h3>${xs.length?`<ul class="tkl">${xs.map(a=>`<li><b>${h(fD(a.f,{weekday:'short',day:'numeric',month:'short'}))}${a.f2&&a.f2!==a.f?' al '+h(fD(a.f2,{day:'numeric',month:'short'})):''}:</b> ${h(a.t)}</li>`).join('')}</ul>`:'<p class="note">No hay actividades en el plan del club para las próximas 5 semanas.</p>'}<p class="note">Sale solo del Plan del club (próximas 5 semanas).</p></div>`}
function progCanc(){const g=[['Primera Fe',0],['Conpaz Compuesto',1],['Dúo Zimrah',1],['Karen Cruzado',2]];return `<details class="panel pgcan"><summary><b>&#127925; Cancionero del club (${CANTOS.length} cantos)</b> · el cántico del día rota cada domingo</summary>${g.map(([ar,k])=>`<h4>${h(ar)}${k===1?' <span class="tag">ideal para 10 a 12 años</span>':k===2?' <span class="tag">para los más pequeños</span>':''}</h4><div class="cants">${CANTOS.filter(c=>c[1]===ar).map(c=>`<a href="${h(ytU(c[2]))}" target="_blank" rel="noopener">&#9654; ${h(c[0])}</a>`).join('')}</div>`).join('')}</details>`}
function renderProg(){const el=$('#pgBody');if(!el)return;if(!pcSigned()){el.innerHTML=`<div class="panel">${empty('Inicia sesión para ver el programa del domingo.')}</div>`;return}if(!st.pgF)st.pgF=proxDom();const f=st.pgF,p=progGet(f),ed=canPC(),bl=pcBloq(f),pl=pcActs(f.slice(0,4)).filter(a=>a.f===f||(a.f2&&a.f<=f&&f<=a.f2));
 el.innerHTML=`<div class="panel"><div class="head" style="margin:0"><div><span class="grk">Programa del domingo</span><h2>${h(fD(f,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</h2><p>Oficial del día: <b>${h(p.of||'—')}</b> · Se arma solo: los instructores se turnan como oficial del día y las unidades se turnan el izamiento, los juegos, el arriamiento y el refrigerio, sin repetir una unidad el mismo domingo.</p></div>
 <div class="acts"><button class="sm" data-act="pgmv" data-v="-7" aria-label="Domingo anterior">&#9664;</button><input type="date" id="pgDate" value="${h(f)}" step="7"><button class="sm" data-act="pgmv" data-v="7" aria-label="Domingo siguiente">&#9654;</button>${staffEx()?'<button class="sm" data-act="pgprint">Imprimir o descargar</button>':''}${ed?'<button class="sm" data-act="pgavisar">Avisar a los encargados</button>':''}${ed?`<button class="sm" data-act="pged">Editar</button>${p.ed?'<button class="sm" data-act="pgres">Volver a lo automático</button>':''}`:''}</div></div>
 ${pl.length?`<div class="aviso" style="margin:10px 0">&#128197; Según el plan del club: <b>${pl.map(a=>h(a.t)).join(' · ')}</b>${bl.length?'. Ese domingo no hay clases de la tarjeta.':''}</div>`:''}
 <div class="scroll"><table class="pgt"><thead><tr><th>#</th><th>Horario</th><th>Ambiente</th><th>Descripción</th><th>Grupo</th><th>Encargado</th><th>Nombre</th></tr></thead><tbody>${p.filas.map((r,i)=>`<tr class="${/rinc|cuadern|juego/i.test(r.desc)?'hl':''}"><td>${i+1}</td><td>${r.a?h(r.a+' - '+r.b):''}</td><td>${h(r.amb)}</td><td><b>${h(r.desc)}</b></td><td>${h(r.gr)}</td><td>${h(r.enc)}</td><td>${h(r.nom)}${progYt(r)?` <a class="ytl" href="${h(ytU(progYt(r)))}" target="_blank" rel="noopener">&#9654; Escuchar</a>`:''}</td></tr>`).join('')}</tbody></table></div>${progAnun(f)}${progCanc()}</div>`;
 const di=$('#pgDate');if(di)di.onchange=()=>{if(di.value){st.pgF=domDesde(di.value);renderProg()}}}
function openProg(){if(!canPC())return;const f=st.pgF,p=progGet(f),fm=$('#edf');
 fm.innerHTML=`<h3>Programa del ${h(fD(f,{day:'numeric',month:'long'}))}</h3><label>Oficial del día<input name="of" value="${h(p.of||'')}" list="dlIns"></label><datalist id="dlIns">${S.lideres.map(l=>`<option>${h(short(l.nombre))}</option>`).join('')}${unidades().map(u=>`<option>${h(u)}</option>`).join('')}${CANTOS.map(c=>`<option>${h(c[0]+' ('+c[1]+')')}</option>`).join('')}</datalist>
 <div class="pged">${p.filas.map((r,i)=>`<div class="pgr"><span>${i+1}</span><input name="a${i}" value="${h(r.a)}" placeholder="inicio" aria-label="Inicio"><input name="b${i}" value="${h(r.b)}" placeholder="fin" aria-label="Fin"><input name="d${i}" value="${h(r.desc)}" aria-label="Descripción"><input name="n${i}" value="${h(r.nom)}" list="dlIns" aria-label="Nombre"></div>`).join('')}</div>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();fm.onsubmit=async ev=>{ev.preventDefault();const g=k=>fm.elements[k].value.trim();const filas=p.filas.map((r,i)=>{const nom=g('n'+i),cn=/c[aá]ntico/i.test(r.desc||'')?cantoDe(nom.replace(/\s*\(.*\)\s*$/,'')):null;const o={...r,a:g('a'+i),b:g('b'+i),desc:g('d'+i),nom};if(cn)o.yt=cn[2];else delete o.yt;return o});
  if(await act(()=>db.doc('programa/'+f).set({f,per:f.slice(0,4),of:g('of'),filas,t:Date.now()}))){$('#ed').close();toast('Programa guardado.')}};$('#ed').showModal()}
function progPrint(){if(!staffEx())return;const f=st.pgF,p=progGet(f),w=window.open('','_blank');if(!w){toast('Permite las ventanas emergentes para imprimir.');return}
 w.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Programa ${h(f)} - Club Emanuel</title><style>body{font:13px system-ui,sans-serif;margin:24px}h1{font-size:18px;text-align:center}table{border-collapse:collapse;width:100%}th,td{border:1px solid #333;padding:5px 6px;text-align:center}th{background:#1f3b5b;color:#fff}td:nth-child(4){font-style:italic;font-weight:600}</style></head><body><h1>PROGRAMA DEL CLUB DE CONQUISTADORES ${h(f.split('-').reverse().join('-'))}</h1><table><thead><tr><th>Ítem</th><th>Horario</th><th>Ambiente</th><th>Descripción</th><th>Grupo</th><th>Encargado</th><th>Nombre</th></tr></thead><tbody>${p.filas.map((r,i)=>`<tr><td>${i+1}</td><td>${r.a?h(r.a+' - '+r.b):''}</td><td>${h(r.amb)}</td><td>${h(r.desc)}</td><td>${h(r.gr)}</td><td>${h(r.enc)}</td><td>${h(r.nom)}${progYt(r)?'<br><small>'+h(ytU(progYt(r)))+'</small>':''}</td></tr>`).join('')}</tbody></table>${progProx(f).length?`<h3>Anuncios</h3><ul>${progProx(f).map(a=>`<li><b>${h(fD(a.f,{day:'numeric',month:'short'}))}:</b> ${h(a.t)}</li>`).join('')}</ul>`:''}<script>print()<\/script></body></html>`);w.document.close()}
const plTabsH=(v,gu)=>[['club','&#128197; Plan del club'],['prog','&#128203; Programa del domingo'],...(gu?[]:[['clase','&#127891; Plan de clase'],['esp','&#127941; Plan de especialidades']])].map(([k,l])=>`<button class="${v===k?'on':''}" data-act="plv" data-v="${k}">${l}</button>`).join('');
function renderPlanes(){const gu=document.body.classList.contains('guest')||esApo();if(gu&&(st.plV==='clase'||st.plV==='esp'))st.plV='club';const v=st.plV||(st.plV='club');$('#plTabs').innerHTML=plTabsH(v,gu);
 $('#pcWrap').hidden=v!=='club';$('#pgWrap').hidden=v!=='prog';$('#plWrap').hidden=v!=='clase';if(v==='club')renderPlanClub();else if(v==='prog')renderProg();else renderPlan()}

/* ---------- plan de trabajo de especialidades ---------- */
const PECAT=['Club (todos)',...CLASES];
function renderPlanEsp(){const box=$('#peBody');if(!box)return;if($('#plTabs2'))$('#plTabs2').innerHTML=plTabsH('esp',document.body.classList.contains('guest')||esApo());const ed=admin||can('secretaria');$('#peNew').hidden=!ed;if(!st.peC)st.peC='Todas';
 $('#pePills').innerHTML=['Todas',...PECAT].map(c=>`<button class="${c===st.peC?'on':''}" data-act="pec" data-v="${h(c)}">${CLASES.includes(c)?pin(c):''}${h(c==='Club (todos)'?'Generales del club':c)}</button>`).join('');
 const ps=S.planesp.filter(inP).sort((a,b)=>(a.desde||'9').localeCompare(b.desde||'9')),t=hoy();
 box.innerHTML=PECAT.filter(c=>st.peC==='Todas'||c===st.peC).map(cat=>{const xs=ps.filter(p=>(p.cat||'Club (todos)')===cat);if(!xs.length)return '';
  return `<h3 class="pecat" style="--cc:${CC[cat]||'var(--pine2)'}">${CLASES.includes(cat)?pin(cat):''}${h(cat==='Club (todos)'?'Especialidades generales del club':'Especialidades de '+cat)}</h3><div class="cards">${xs.map(p=>{
   const target=S.miembros.filter(x=>pv(x,'unidad')&&(cat==='Club (todos)'||pv(x,'clase')===cat));
   const done=target.filter(x=>S.especialidades.some(e=>inP(e)&&e.mid===x.id&&norm(e.nombre)===norm(p.nombre)));
   const fin=p.hasta&&p.hasta<t,dl=p.hasta&&pd(p.hasta)&&pd(t)?Math.round((pd(p.hasta)-pd(t))/864e5):null,carp=S.espcarp.some(c=>norm(c.nombre)===norm(p.nombre));
   return `<div class="item pe"><div class="who2" style="white-space:normal">${espPh(p.nombre)}<div><h3>${h(p.nombre)}</h3><span class="note">${h(p.area||'')}</span></div></div>
   <p style="color:var(--ink)"><b>Del</b> ${p.desde?h(fD(p.desde)):'—'} <b>al</b> ${p.hasta?h(fD(p.hasta)):'—'}</p>${p.hasta?`<span class="tag ${fin?'no':dl<=7?'p':'ok'}" style="justify-self:start">${fin?'Fecha límite pasada':'Fecha límite: '+h(fD(p.hasta,{day:'numeric',month:'short'}))+(dl!=null?` (faltan ${dl} ${dl===1?'día':'días'})`:'')}</span>`:''}
   ${p.resp?`<p style="color:var(--ink)"><b>Instructor:</b> ${h(p.resp)}</p>`:''}${p.desc?`<p>${h(p.desc)}</p>`:''}${okFiles(p.adj).length?`<div class="acts">${okFiles(p.adj).map(fileA).join('')}</div>`:''}
   <div><div class="track"><i style="width:${target.length?done.length/target.length*100:0}%"></i></div><span class="note">${done.length} de ${target.length} la completaron</span></div>
   ${done.length?`<details class="pa"><summary>Quiénes la completaron</summary><p>${done.sort(byName).map(x=>h(short(x.nombre))).join(', ')}</p></details>`:''}
   <div class="acts">${carp?'<a class="btn sm" href="#especialidades">Ver su carpeta</a>':''}${ed?`<button class="sm" data-act="peedit" data-id="${h(p.id)}">Editar</button>`:''}</div></div>`}).join('')}</div>`}).join('')||empty('Aún no hay especialidades planificadas en '+P+'.')}
function openPlanEsp(id){const p=S.planesp.find(x=>x.id===id)||{cat:st.peC&&st.peC!=='Todas'?st.peC:'Club (todos)',desde:hoy()},f=$('#edf');
 f.innerHTML=`<h3>${id?'Editar':'Nueva'} especialidad del plan</h3><div class="cols"><label for="peN">Especialidad<input id="peN" list="espAllDl" value="${h(p.nombre)}" placeholder="Nudos y amarras"></label><label for="peA">Área<select id="peA">${opts(['',...AREAS],p.area||'')}</select></label></div>${espDl()}
 <label for="peC">Para<select id="peC">${PECAT.map(c=>`<option value="${h(c)}"${c===(p.cat||'Club (todos)')?' selected':''}>${h(c==='Club (todos)'?'Todo el club (especialidad general)':'Clase '+c)}</option>`).join('')}</select></label>
 <div class="cols"><label for="peD">Desde<input id="peD" type="date" value="${h(p.desde)}"></label><label for="peH">Fecha límite<input id="peH" type="date" value="${h(p.hasta)}"></label></div>
 <label for="peR">Instructor o responsable<input id="peR" list="peRl" value="${h(p.resp)}"><datalist id="peRl">${S.lideres.map(l=>`<option>${h(l.nombre)}</option>`).join('')}</datalist></label><label for="peX">Detalles<textarea id="peX" style="min-height:70px">${h(p.desc)}</textarea></label>${filesUI('adj',p.adj,'Archivos')}
 <div class="acts" style="justify-content:space-between"><span>${id&&owner?'<button type="button" class="dan" id="edDel">Eliminar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#peN').onchange=()=>{const a=areaDe($('#peN').value);if(a)$('#peA').value=a};
 f.onsubmit=async e=>{e.preventDefault();const n=espCanon($('#peN').value);espLearn(n,$('#peA').value);if(!n){toast('Escribe la especialidad.');return}const sb=f.querySelector('[type=submit]');sb.disabled=true;const adj=await filesGet(f,'adj',p.adj);sb.disabled=false;
  const d={nombre:n,area:$('#peA').value,cat:$('#peC').value,desde:$('#peD').value,hasta:$('#peH').value,resp:$('#peR').value.trim(),desc:$('#peX').value.trim(),adj,per:p.per||P,t:p.t||Date.now()};
  if(await act(()=>id?db.doc('planesp/'+id).set(d):db.collection('planesp').add(d))){$('#ed').close();toast('Guardado en el plan.')}};
 $('#edX').onclick=()=>$('#ed').close();const del=$('#edDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Toca otra vez';return}if(await act(()=>db.doc('planesp/'+id).delete())){$('#ed').close();toast('Eliminado')}};
 dlgClean(f);$('#ed').showModal()}

/* ---------- carpetas: desarrolla una especialidad conmigo ---------- */
/* 'ficha' es el examen y la ficha de evaluación: solo lo ven y descargan los instructores y la directiva */
const CARPG=[['hoja','Ficha de la especialidad (para descargar y completar)'],['ppt','Diapositivas'],['otros','Videos y material de apoyo'],['ficha','Examen y ficha de evaluación (solo instructores)']];
const staffEx=()=>admin||isInst()||can('secretaria');
const carpN=c=>CARPG.reduce((s,[k])=>s+(k!=='ficha'||staffEx()?okFiles(c[k]).length:0),0);
const isPdf=a=>/\.pdf$/i.test(a.n||'')||/\.pdf(\?|#|$)/i.test(a.url||'');
const isImgF=a=>/^data:image\//.test(a.url||'')||/\.(jpe?g|png|webp|gif)$/i.test(a.n||'');
const embedU=u=>{let m=String(u).match(/drive\.google\.com\/file\/d\/([\w-]+)/);if(m)return 'https://drive.google.com/file/d/'+m[1]+'/preview';
 m=String(u).match(/docs\.google\.com\/(presentation|document)\/d\/([\w-]+)/);if(m)return 'https://docs.google.com/'+m[1]+'/d/'+m[2]+(m[1]==='presentation'?'/embed':'/preview');
 m=String(u).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);if(m)return 'https://www.youtube.com/embed/'+m[1];return ''};
const canView=a=>(a.url.startsWith('#blob/')&&isPdf(a))||isImgF(a)||!!embedU(a.url);
/* visor de diapositivas en PDF (PDF.js), página por página */
let pdfMod=null;const PDFV='4.10.38';
async function pdfLib(){if(!pdfMod){const L=await import(`https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFV}/legacy/build/pdf.min.mjs`);L.GlobalWorkerOptions.workerSrc=`https://cdn.jsdelivr.net/npm/pdfjs-dist@${PDFV}/legacy/build/pdf.worker.min.mjs`;pdfMod=L}return pdfMod}
async function showPdf(box,id,name,ini=1){box.hidden=false;box.innerHTML='<p class="note cvload">Abriendo…</p>';box.scrollIntoView({behavior:'smooth',block:'nearest'});
 let u;try{u=String(id).startsWith('blob:')?id:await BK.blobURL(id)}catch(x){box.innerHTML=`<p class="note cvload">No se pudo abrir. Inicia sesión con tu usuario para ver los archivos.</p>`;return}
 box._u=u;let doc;try{doc=await (await pdfLib()).getDocument({url:u}).promise}catch(x){box.innerHTML=`<iframe class="cvif" src="${u}" title="${h(name)}"></iframe>`;return}
 const N=doc.numPages;let pg=Math.max(1,Math.min(N,ini)),task=null;
 box.innerHTML=`<div class="sld" tabindex="0"><canvas></canvas><button type="button" class="sldp" aria-label="Diapositiva anterior">&#8249;</button><button type="button" class="sldn" aria-label="Diapositiva siguiente">&#8250;</button></div><div class="sldbar"><b class="sldt">${h(name)}</b><span class="num" data-pg></span><button type="button" class="sm" data-fs>&#x26F6; Pantalla completa</button></div>`;
 const s=box.querySelector('.sld'),cv=s.querySelector('canvas'),lab=box.querySelector('[data-pg]');
 const draw=async()=>{const p=await doc.getPage(pg),v0=p.getViewport({scale:1}),w=(document.fullscreenElement===s?screen.width:s.clientWidth)||800;const v=p.getViewport({scale:Math.min(4,w*(devicePixelRatio||1)/v0.width)});
  if(task)task.cancel();cv.width=v.width;cv.height=v.height;task=p.render({canvasContext:cv.getContext('2d'),viewport:v});try{await task.promise}catch(e){}lab.textContent=pg+' / '+N;s.querySelector('.sldp').disabled=pg<=1;s.querySelector('.sldn').disabled=pg>=N};
 const go=k=>{const q=Math.max(1,Math.min(N,pg+k));if(q!==pg){pg=q;draw()}};
 s.querySelector('.sldp').onclick=()=>go(-1);s.querySelector('.sldn').onclick=()=>go(1);
 s.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(-1)}};
 let x0=null;s.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});s.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx<0?1:-1)});
 box.querySelector('[data-fs]').onclick=()=>{const f=s.requestFullscreen||s.webkitRequestFullscreen;if(f)f.call(s);s.focus()};s.onfullscreenchange=()=>draw();
 draw();s.focus()}
function openCarpView(id){const c=S.espcarp.find(x=>x.id===id);if(!c)return;const d=$('#cvd'),b=$('#cvb'),sx=staffEx(),ed=admin||can('secretaria'),ce=carpEst(c);if(!sx&&!carpAb(c)&&ce!=='cerrada'){toast(carpNo(c));return}
 const ext=a=>{const m=/^https:/.test(a.url)&&!/\.pdf$/i.test(a.url)?'link':(String(a.n||'').match(/\.(\w{2,4})$/)||[,'arch'])[1].toLowerCase();return m.slice(0,4)};
 const row=(a,k)=>(k==='ppt'&&!sx&&!canView(a))?'':`<div class="cvf"><span class="cvic e-${h(ext(a))}">${h(ext(a)==='link'?'web':ext(a))}</span><b class="cvn">${h(a.n||'Archivo')}</b><span class="acts">${canView(a)?`<button type="button" class="sm pri" data-act="cvver" data-v="${h(a.url)}" data-n="${h(a.n||'')}">&#128065; Ver aquí</button>`:''}${k==='ppt'&&!sx?'':a.url.startsWith('https://')?`<a class="btn sm" href="${h(a.url)}" target="_blank" rel="noopener">${k==='hoja'?fileIc+'Descargar ficha':'Abrir &#8599;'}</a>`:dlA(a.url,a.n,'btn sm',fileIc+(k==='hoja'?'Descargar ficha':'Descargar'))}</span></div>`;
 const grp=([k,l])=>{const fs=okFiles(c[k]).filter(a=>!(k==='ppt'&&!sx&&!canView(a)));if(!fs.length||(k==='ficha'&&!sx))return '';return `<section class="cvg${k==='ficha'?' cvx':''}"><h4>${k==='ficha'?'&#128274; Examen y ficha de evaluación <span class="tag">Solo instructores</span>':h(l)}</h4>${fs.map(a=>row(a,k)).join('')}</section>`};
 const files=CARPG.map(grp).join('');
 b.innerHTML=`<header class="cvh">${espPh(c.nombre,'emlg')}<div><span class="cvk">Desarrolla una especialidad conmigo</span><h3>${h(c.nombre)}</h3><span>${h(c.area||'')}</span></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header>
 ${ce==='mes'?`<p class="cvmes">&#128197; Solo se puede hacer en <b>${mesL(c.mes,1)}</b>: envía tu ficha y rinde tu examen antes de que termine el mes.</p>`:ce==='pronto'||ce==='cerrada'?`<p class="cvmes no">&#128274; ${h(carpNo(c))}${ce==='cerrada'?' Puedes mirarla, pero ya no se envían fichas ni se rinde el examen.':''}</p>`:''}${apoyoH(c.nombre)}${c.desc?`<p class="cvd0">${h(c.desc)}</p>`:''}<div class="cvv" id="cvv" hidden></div>
 ${(c.req||[]).length?`<section class="cvg cvreq"><h4>&#128203; Requisitos</h4><ol>${c.req.map(reqLi).join('')}</ol></section>`:''}
 ${files||'<p class="note">Esta carpeta aún no tiene archivos.</p>'}
 ${carpExBlock(c,sx)}
 <div id="cfBox" data-id="${h(c.id)}">${carpFichaBlock(c,sx)+carpPodio(c,sx)}</div>
 ${!sx&&(!carpAb(c)||(c.exOn&&bnN(c)))?'':sx?`<p class="note">Los conquistadores ven las diapositivas aquí, pero solo los instructores pueden descargarlas. No ven el examen ni la ficha de evaluación.</p>`:`<div class="cvev"><div><b>¿Quieres completar esta especialidad?</b><p>El examen y la ficha de evaluación se rinden con tu instructor. Avísale y él te tomará la evaluación.</p></div><button type="button" class="pri" data-act="cvquiero" data-id="${h(c.id)}">Quiero rendir la evaluación</button></div>`}
 ${ed?`<div class="acts"><button type="button" class="sm" data-act="carpedit" data-id="${h(c.id)}">Editar carpeta</button></div>`:''}`;
 const clean=()=>{const v=$('#cvv');if(v&&v._u)URL.revokeObjectURL(v._u);b.innerHTML=''};
 d.onclose=()=>{if(!d.open)clean()};d.onclick=e=>{if(e.target===d||e.target.closest('[data-cvclose]'))d.close()};
 d.showModal();b.scrollTop=0;
 const first=okFiles(c.ppt).find(canView);if(first)viewFile(first.url,first.n)}
function viewFile(url,n){const v=$('#cvv');if(!v)return;if(v._u){URL.revokeObjectURL(v._u);v._u=null}
 if(url.startsWith('#blob/'))return showPdf(v,url.slice(6),n);v.hidden=false;
 const e=embedU(url);v.innerHTML=e?`<iframe class="cvif" src="${h(e)}" title="${h(n)}" allowfullscreen allow="autoplay; fullscreen"></iframe>`:`<img class="cvimg" src="${h(url)}" alt="${h(n)}">`;v.scrollIntoView({behavior:'smooth',block:'nearest'})}
function openCarp(id){const c=S.espcarp.find(x=>x.id===id)||{},f=$('#edf');
 f.innerHTML=`<h3>${id?'Editar':'Nueva'} carpeta de especialidad</h3><div class="cols"><label for="caN">Especialidad<input id="caN" list="espAllDl" value="${h(c.nombre)}" placeholder="Nudos y amarras"></label><label for="caA">Área<select id="caA">${opts(['',...AREAS],c.area||'')}</select></label></div>${espDl()}
 <label for="caD">Descripción (opcional)<textarea id="caD" style="min-height:60px">${h(c.desc)}</textarea></label><label for="caR">Requisitos (uno por línea)<textarea id="caR" style="min-height:110px" placeholder="1. Presentar un informe…">${h((c.req||[]).join('\n'))}</textarea></label>${CARPG.map(([k,l])=>filesUI(k,c[k],l)).join('')}
 <div class="acts" style="justify-content:space-between"><span>${id&&owner?'<button type="button" class="dan" id="edDel">Eliminar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#caN').onchange=()=>{const a=areaDe($('#caN').value);if(a)$('#caA').value=a};
 f.onsubmit=async e=>{e.preventDefault();const n=espCanon($('#caN').value);espLearn(n,$('#caA').value);if(!n){toast('Escribe la especialidad.');return}const sb=f.querySelector('[type=submit]');sb.disabled=true;
  const d={nombre:n,area:$('#caA').value,desc:$('#caD').value.trim(),req:$('#caR').value.split('\n').map(x=>x.trim()).filter(Boolean),t:c.t||Date.now()};for(const [k] of CARPG)d[k]=await filesGet(f,k,c[k]);sb.disabled=false;
  if(await act(()=>db.doc('espcarp/'+(id||slugU(n))).set(d))){$('#ed').close();toast('Carpeta guardada.')}};
 $('#edX').onclick=()=>$('#ed').close();const del=$('#edDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Toca otra vez';return}if(await act(()=>db.doc('espcarp/'+id).delete())){$('#ed').close();toast('Eliminada')}};
 dlgClean(f);$('#ed').showModal()}

/* ---------- especialidad del mes: 3 notas, ranking y pioneros ---------- */
const COMPS=(area,n)=>{const s=norm(n);if(/auxilio|rescate|reanimacion|salud|enfermer|nutricion|higiene/.test(s))return ['Ficha','Examen','Práctica'];
 if(area==='Ciencia y salud')return ['Ficha','Examen','Actividad práctica'];if(area==='Estudio de la naturaleza')return ['Ficha','Examen','Actividad de campo'];if(area==='Actividades recreativas')return ['Ficha','Examen','Práctica'];
 if(['Artes y habilidades manuales','Habilidades domésticas','Actividades profesionales','Actividades agropecuarias'].includes(area))return ['Ficha','Examen','Trabajo práctico'];return ['Ficha','Examen','Actividad']};
function evRes(E){const nc=(E.comps||[]).length;const rows=Object.entries(E.regs||{}).map(([mid,r])=>{const m=mById(mid);const ns=Array.from({length:nc},(_,i)=>{const v=r&&r.n?r.n[i]:null;return v===''||v==null||isNaN(+v)?null:+v});
  const prom=nc&&ns.every(v=>v!=null)?r1(ns.reduce((a,b)=>a+b,0)/nc):null;const min=minDe(m);return {mid,m,ns,prom,min,ap:prom!=null&&prom>=min}}).filter(x=>x.m);
 rows.sort((a,b)=>(b.prom??-1)-(a.prom??-1)||byName(a.m,b.m));let pos=0,last=null,k=0;const pz=E.pz||(E.premios&&E.t?PRZ0:esPz());
 rows.forEach(x=>{if(!x.ap){x.pos=null;x.pts=0;return}k++;if(x.prom!==last){pos=k;last=x.prom}x.pos=pos;x.pts=n0(pz[Math.min(pos,4)-1])});return rows}
function renderEspMes(){const box=$('#esMes');if(!box)return;const ev=S.espeval.filter(inP).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')||n0(b.t)-n0(a.t));const ed=admin||isInst()||can('secretaria');
 if(!st.evSel||!ev.some(e=>e.id===st.evSel))st.evSel=ev[0]?ev[0].id:'';const E=ev.find(e=>e.id===st.evSel);
 const head=`<div class="head"><div><h2>Especialidad del mes</h2><p>Se evalúa con ${E?E.comps.length:3} notas (ficha, examen y práctica o actividad) y se promedia. Los aprobados ganan pioneros: ${pzTx(E&&(E.pz||PRZ0)||esPz())}.</p></div><div class="acts">${ev.length>1?`<select data-evsel aria-label="Elegir especialidad evaluada" style="max-width:260px">${ev.map(e=>`<option value="${h(e.id)}"${e.id===st.evSel?' selected':''}>${h(e.nombre)} · ${h(mesDe(e.fecha))}</option>`).join('')}</select>`:''}${ed?'<button class="pri sm" data-act="evnew">Evaluar una especialidad</button>':''}</div></div>`;
 if(!E){box.innerHTML=`<div class="panel espm">${head}${empty('Aún no hay especialidades evaluadas en '+P+'.')}</div>`;return}
 const rs=evRes(E),ap=rs.filter(x=>x.ap).length;
 box.innerHTML=`<div class="panel espm">${head}<div class="emh">${espPh(E.nombre,'emlg')}<div><span class="tag p">${h(E.titulo||('Especialidad de '+mesDe(E.fecha)))}</span><h3 style="font-size:30px;margin-top:4px">${h(E.nombre)}</h3><p class="note" style="margin:2px 0 0">${h(E.area||'')}${E.fecha?' · '+h(fD(E.fecha)):''} · ${rs.length} evaluados, ${ap} aprobados</p></div></div>
 <div class="scroll"><table class="stack evt"><thead><tr><th>Puesto</th><th>Conquistador</th>${E.comps.map(c=>`<th class="r">${h(c)}</th>`).join('')}<th class="r">Promedio</th><th>Estado</th><th class="r">Pioneros</th></tr></thead><tbody>${rs.map(x=>`<tr class="${x.pos===1?'g1':''}"><td>${x.pos?`<b class="pos">${x.pos}°</b>`:'—'}</td><td><span class="who2">${av(x.m,'s')}${h(x.m.nombre)}${pv(x.m,'clase')?pin(pv(x.m,'clase')):''}</span></td>${x.ns.map(v=>`<td class="r num">${v==null?'—':h(v)}</td>`).join('')}<td class="r num"><b>${x.prom==null?'—':x.prom}</b></td><td>${x.prom==null?'<span class="tag">Falta nota</span>':x.ap?'<span class="tag ok">Aprobado</span>':`<span class="tag no">Necesita ${x.min}</span>`}</td><td class="r num">${x.pts?'+'+x.pts:''}</td></tr>`).join('')}</tbody></table></div>
 ${ed?`<div class="acts" style="margin-top:10px"><button class="sm" data-act="evedit" data-id="${h(E.id)}">Editar notas</button></div>`:''}</div>`}
function openEval(id){const E0=S.espeval.find(x=>x.id===id)||{};const E={comps:(E0.comps||[]).slice(),regs:JSON.parse(JSON.stringify(E0.regs||{})),touched:!!id};if(!E.comps.length)E.comps=['Ficha','Examen','Práctica'];
 let filt='';const f=$('#edf');
 f.innerHTML=`<h3>${id?'Editar notas de la':'Evaluar una'} especialidad</h3>
 <div class="cols"><label for="evN">Especialidad<input id="evN" list="espAllDl" value="${h(E0.nombre||'')}" placeholder="Nudos y amarras"></label><label for="evA">Área<select id="evA">${opts(['',...AREAS],E0.area||'')}</select></label></div>${espDl()}
 <div class="cols"><label for="evF">Fecha<input type="date" id="evF" value="${h(E0.fecha||hoy())}"></label><label for="evT">Título (opcional)<input id="evT" value="${h(E0.titulo||'')}" placeholder="Especialidad del mes de diciembre"></label></div>
 <fieldset class="evc"><legend>Las notas (de 0 a 20; se promedian por igual)</legend><div class="evcs" id="evCs"></div><label class="ck"><input type="checkbox" id="evX">Agregar una cuarta nota</label></fieldset>
 <p class="note">Para aprobar: Amigo, Compañero y Explorador <b>${notaMin('Amigo')}</b>; Pionero, Excursionista y Guía <b>${notaMin('Guía')}</b>. Al guardar, a los aprobados se les registra la especialidad y reciben sus pioneros.</p>
 <label for="evK">Seleccionar a los evaluados<select id="evK"><option value="">Todos los miembros</option>${CLASES.map(c=>`<option>${h(c)}</option>`).join('')}</select></label>
 <div class="acts"><button type="button" class="sm" id="evAll">Marcar a todos los de la lista</button><button type="button" class="sm" id="evNone">Quitar a los de la lista</button></div>
 <div class="evm" id="evMs"></div><h4 style="margin:6px 0 0">Notas</h4><div class="scroll"><table class="evg"><thead id="evTh"></thead><tbody id="evTb"></tbody></table></div>
 <div class="acts" style="justify-content:space-between"><span>${id&&owner?'<button type="button" class="dan" id="edDel">Eliminar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar y premiar</button></span></div>`;
 const comps=()=>{$('#evCs').innerHTML=E.comps.map((c,i)=>`<input data-ec="${i}" value="${h(c)}" aria-label="Nombre de la nota ${i+1}">`).join('');$('#evX').checked=E.comps.length>3};
 const mems=()=>{const ms=S.miembros.filter(x=>pv(x,'unidad')&&(!filt||pv(x,'clase')===filt)).sort(byName);$('#evMs').innerHTML=ms.map(x=>`<label class="ck"><input type="checkbox" data-em="${h(x.id)}"${E.regs[x.id]?' checked':''}>${h(short(x.nombre))} <span class="note">${h(pv(x,'clase'))}</span></label>`).join('')||'<p class="note">Nadie en esa clase.</p>'};
 const proms=()=>f.querySelectorAll('[data-ep]').forEach(td=>{const r=E.regs[td.dataset.ep]||{};const ns=E.comps.map((c,i)=>r.n?r.n[i]:null);const ok=ns.every(v=>v!=null&&v!==''&&!isNaN(v));const p=ok?r1(ns.reduce((a,b)=>a+ +b,0)/ns.length):null;const mn=minDe(mById(td.dataset.ep));td.innerHTML=p==null?'—':`<b class="${p>=mn?'plus':'minus'}">${p}</b>`});
 const grid=()=>{$('#evTh').innerHTML=`<tr><th>Conquistador</th>${E.comps.map(c=>`<th>${h(c)}</th>`).join('')}<th class="r">Prom.</th></tr>`;const ids=Object.keys(E.regs).filter(x=>mById(x)).sort((a,b)=>byName(mById(a),mById(b)));
  $('#evTb').innerHTML=ids.map(x=>{const r=E.regs[x];return `<tr><td>${h(short(mById(x).nombre))}</td>${E.comps.map((c,i)=>`<td><input type="number" min="0" max="20" step="0.5" data-en="${h(x)}" data-i="${i}" value="${r.n&&r.n[i]!=null?h(r.n[i]):''}" aria-label="${h(c)}"></td>`).join('')}<td class="r num" data-ep="${h(x)}"></td></tr>`}).join('')||`<tr><td colspan="${E.comps.length+2}" class="note">Marca arriba a quiénes evaluaste.</td></tr>`;proms()};
 comps();mems();grid();
 f.oninput=e=>{const t=e.target;if(t.dataset.ec!=null){E.comps[+t.dataset.ec]=t.value;E.touched=true;const th=$('#evTh').rows[0].cells[+t.dataset.ec+1];if(th)th.textContent=t.value}else if(t.dataset.en){const r=E.regs[t.dataset.en];r.n=r.n||[];r.n[+t.dataset.i]=t.value===''?null:Math.max(0,Math.min(20,+t.value));proms()}};
 f.onchange=e=>{const t=e.target;if(t.id==='evN'||t.id==='evA'){if(t.id==='evN'){const a=areaDe(t.value);if(a)$('#evA').value=a}if(!E.touched){E.comps=COMPS($('#evA').value,$('#evN').value).concat(E.comps.slice(3));comps();grid()}}
  else if(t.id==='evK'){filt=t.value;mems()}else if(t.id==='evX'){if(t.checked)E.comps.push('Nota extra');else E.comps=E.comps.slice(0,3);comps();grid()}
  else if(t.dataset.em){if(t.checked)E.regs[t.dataset.em]=E.regs[t.dataset.em]||{n:[]};else delete E.regs[t.dataset.em];grid()}};
 $('#evAll').onclick=()=>{f.querySelectorAll('[data-em]').forEach(x=>{x.checked=true;E.regs[x.dataset.em]=E.regs[x.dataset.em]||{n:[]}});grid()};
 $('#evNone').onclick=()=>{f.querySelectorAll('[data-em]').forEach(x=>{x.checked=false;delete E.regs[x.dataset.em]});grid()};
 f.onsubmit=async e=>{e.preventDefault();const nombre=espCanon($('#evN').value);if(!nombre){toast('Escribe la especialidad.');return}if(!Object.keys(E.regs).length){toast('Marca al menos a un conquistador.');return}
  const d={nombre,area:$('#evA').value,fecha:$('#evF').value||hoy(),titulo:$('#evT').value.trim(),comps:E.comps.map((c,i)=>String(c).trim()||'Nota '+(i+1)),regs:{},per:E0.per||P,t:E0.t||Date.now(),pz:E0.pz||(id?PRZ0:esPz())};
  Object.entries(E.regs).forEach(([k,r])=>d.regs[k]={n:d.comps.map((c,i)=>r.n&&r.n[i]!=null&&r.n[i]!==''?+r.n[i]:null)});
  const rs=evRes(d);d.premios={};rs.forEach(x=>{if(x.pts)d.premios[x.mid]=x.pts});const sb=f.querySelector('[type=submit]');sb.disabled=true;
  const ok=await act(async()=>{if(id)await db.doc('espeval/'+id).set(d);else{const r=await db.collection('espeval').add(d);st.evSel=r.id}
   for(const x of rs.filter(y=>y.ap))if(!S.especialidades.some(z=>perOf(z)===d.per&&z.mid===x.mid&&norm(z.nombre)===norm(nombre)))await db.collection('especialidades').add({mid:x.mid,nombreM:x.m.nombre,nombre,area:d.area,fecha:d.fecha,per:d.per,auto:1,t:Date.now()})});
  sb.disabled=false;if(ok){espLearn(nombre,d.area);$('#ed').close();toast(`Guardado: ${rs.filter(x=>x.ap).length} aprobados. Sus pioneros ya están en la banca.`)}};
 $('#edX').onclick=()=>$('#ed').close();const del=$('#edDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Se quitan sus pioneros. Toca otra vez';return}if(await act(()=>db.doc('espeval/'+id).delete())){$('#ed').close();toast('Evaluación eliminada')}};
 dlgClean(f);$('#ed').showModal()}
function renderRkEv(){const el=$('#rkEv');if(!el)return;const acc={};S.espeval.filter(inP).forEach(E=>evRes(E).forEach(x=>{if(x.prom==null)return;const a=acc[x.mid]=acc[x.mid]||[0,0,0];a[0]+=x.prom;a[1]++;a[2]+=x.pts}));
 const tp=Object.entries(acc).map(([k,[s,n,p]])=>[mById(k),r1(s/n),n,p]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]||b[3]-a[3]).slice(0,10);
 el.innerHTML=tp.map(([m,p,n],i)=>`<div class="row"><span class="who2" title="${h(m.nombre)}"><b class="pos">${i+1}°</b>${av(m,'s')}${h(short(m.nombre))}</span><div class="track"><i style="width:${p/20*100}%"></i></div><span class="num" title="${n} ${n===1?'especialidad':'especialidades'}">${p}</span></div>`).join('')||empty('Aún no hay especialidades evaluadas en '+P+'.')}

/* ---------- historieta del libro de clase (lectura virtual o física, examen por capítulo) ---------- */
const COMIC={"Amigo":{"k":"gracia","t":"Por la gracia de Dios","a":"D. A. Delafield","caps":[["Por la gracia de Dios",22],["Seré puro",22],["Seré bondadoso",22],["Seré leal",22],["Guardar la Ley del Conquistador y servir a Dios y a la humanidad",22]]},"Compañero":{"k":"camino","t":"El camino a Cristo","a":"Elena G. de White","caps":[["El amor de Dios por el hombre",14],["La necesidad del pecador",14],["El arrepentimiento",14],["La confesión",14],["La consagración",14],["Fe y aceptación",14],["La prueba del discipulado",14],["Creciendo en Cristo",14],["La obra y la vida",14],["Un conocimiento de Dios",14],["El privilegio de la oración",14],["Qué hacer con la duda",14],["Cómo regocijarse en el Señor",14]]},"Explorador":{"k":"mattie","t":"¿De qué lado estás?","a":"Alan Gibbons","caps":[["El clima del acoso en la escuela y la huida de Mattie",22],["El viaje en el tiempo: las raíces históricas de la opresión",22],["Al borde de la rebelión: la imposibilidad de ser neutral",22],["El regreso a Liverpool y el valor de plantar cara",22],["Compromiso cotidiano, igualdad y defensa de la dignidad",22]]},"Pionero":{"k":"cambios","t":"Algo está sucediendo","a":"Rayda Morales","caps":[["Cambios que comienzan a notarse",22],["Cuerpo, identidad y autoestima",22],["Emociones, impulsos y límites sanos",22],["Relaciones, amistad y respeto mutuo",22],["Tomar decisiones sabias y pedir ayuda",22]]},"Excursionista":{"k":"clic","t":"1 clic: claves para internautas","a":"Pablo Ale","caps":[["El mundo digital y el clic cotidiano",12],["Conexión, cercanía y amistad en redes",12],["Privacidad, tiempo y equilibrio emocional",12],["Respeto, empatía y prevención del daño en línea",12],["Claves para navegar con sabiduría y propósito",12]]},"Guía":{"k":"misioneros","t":"Misioneros en Sudamérica","a":"Daniel Oscar Plenc","caps":[["Los primeros pasos y Jorge H. Riffel",22],["Reinhardt Hetze y el testimonio firme en medio de pruebas",22],["Educación, publicaciones y expansión misionera",22],["Dedicación, sacrificio y legado de los pioneros",22]]}};
/* libro impreso de cada clase (modo físico), aparte de la historieta. caps: [título, qué debe leer, página del PDF donde empieza] */
const LFIS={"Amigo":{t:"Por la gracia de Dios",a:"D. A. Delafield",caps:[["Por la gracia de Dios","capítulo 1, «Por la gracia de Dios»",2],["Seré puro","capítulo 2, «Seré puro»",5],["Seré bondadoso","capítulo 3, «Seré bondadoso»",7],["Seré leal","capítulo 4, «Seré leal»",11],["Guardar la Ley y servir","capítulos 5 a 14 (el resto del Voto y toda la Ley)",13]]},
"Compañero":{t:"El camino a Cristo",a:"Elena G. de White",caps:[["El amor de Dios por el hombre","capítulo 1, «Amor supremo» (págs. 6 a 12)",6],["La necesidad del pecador","capítulo 2, «La más urgente necesidad del hombre» (págs. 13 a 18)",13],["El arrepentimiento","capítulo 3, «Un poder misterioso que convence» (págs. 19 a 32)",19],["La confesión","capítulo 4, «Para obtener la paz interior» (págs. 33 a 37)",33],["La consagración","capítulo 5, «La consagración» (págs. 38 a 43)",38],["Fe y aceptación","capítulo 6, «Maravillas obradas por la fe» (págs. 44 a 49)",44],["La prueba del discipulado","capítulo 7, «Cómo lograr una magnífica renovación» (págs. 50 a 58)",50],["Creciendo en Cristo","capítulo 8, «El secreto del crecimiento» (págs. 59 a 67)",59],["La obra y la vida","capítulo 9, «El gozo de la colaboración» (págs. 68 a 74)",68],["Un conocimiento de Dios","capítulo 10, «Los dos lenguajes de la Providencia» (págs. 75 a 81)",75],["El privilegio de la oración","capítulo 11, «¿Podemos comunicarnos con Dios?» (págs. 82 a 93)",82],["Qué hacer con la duda","capítulo 12, «¿Qué debe hacerse con la duda?» (págs. 94 a 102)",94],["Cómo regocijarse en el Señor","capítulo 13, «La fuente de regocijo y felicidad» (págs. 103 a 115)",103]]},
"Explorador":{t:"¿De qué lado estás?",a:"Cristina Kalbermatter, Adriana Komyk y Claudia Ciapponi",caps:[["Dos hogares con dolor","capítulos 1, 2 y 3 (págs. 10 a 18)",12],["Una súplica hecha grito","capítulos 4, 5 y 6 (págs. 19 a 28)",21],["Desplegando las velas","capítulos 7 y 8 (págs. 29 a 37)",31],["Al borde del abismo","capítulos 9, 10 y 11 (págs. 38 a 45)",40],["Dos finales y una pregunta","capítulos 12 y 13 y las palabras finales (págs. 46 a 53)",48]]},
"Pionero":{t:"Algo está sucediendo",a:"Raquel Morales",caps:[["Cambios que comienzan a notarse","«Desde el principio» y los primeros cambios (págs. 4 a 9)",6],["Cuerpo, identidad y autoestima","págs. 10 a 19 y la pregunta 11 (pág. 26). Si tienes dudas, léelas con tus padres",12],["Emociones, impulsos y límites sanos","«Ping-pong de preguntas» (págs. 20 a 26)",22],["Relaciones, amistad y respeto mutuo","las dos entrevistas (págs. 27 a 30)",29],["Decisiones sabias y pedir ayuda","«¡Estoy en problemas! ¿A quién le pido ayuda?» (págs. 31 y 32)",33]]},
"Excursionista":{t:"1 clic: claves para internautas",a:"Pablo Ale",caps:[["El mundo digital y el clic cotidiano","«Inicio» y «F5» (págs. 3 a 12)",5],["Conexión, cercanía y amistad en redes","«Enter» (págs. 13 a 16) y «Un millón de amigos» (págs. 18 y 19)",15],["Privacidad, tiempo y equilibrio","«Esc», desde «Te estamos mirando» (págs. 20 a 24)",22],["Respeto y prevención del daño en línea","«Esc», hasta «Puños virtuales» (págs. 17 a 20)",19],["Navegar con sabiduría y propósito","«Ctrl+Alt+Supr» (págs. 25 a 28)",27]]},
"Guía":{t:"Misioneros en Sudamérica",a:"Daniel Oscar Plenc",caps:[["Los primeros pasos y Jorge H. Riffel","introducción y capítulo 1 (págs. 12 a 24). Misionero: Jorge Riffel",12],["Reinhardt Hetze: firme en la prueba","capítulo 2 (págs. 25 a 31). Misionero: Reinhardt Hetze",25],["Educación, publicaciones y expansión","capítulos 3 a 7 (págs. 32 a 81). Misioneros: Francisco Westphal, Roberto Habenicht, Luis Ernst, Thomas Davis y Eduardo Thomann",32],["Dedicación, sacrificio y legado","capítulos 8 a 14 (págs. 82 a 152). Misioneros: Fernando y Ana Stahl, Pedro Kalbermatter, Walter Schubert, Pedro Brouchy, Elena G. de White y otros pioneros",82]]}};
const CSALT='ce-lib-2026',CINT=2,CPRECIO=100,CNQ=20,CSEG=30;
const cK=c=>{const B=COMIC[c];if(!B)return null;const L=libOf(libId('clase',c)),ct=L.capt||{};return (L.titulo||L.autor||L.capt)?{...B,t:L.titulo||B.t,a:L.autor||B.a,caps:B.caps.map((z,j)=>ct[j+1]?[ct[j+1],...z.slice(1)]:z)}:B};
const cpOf=(mid,k)=>(S.cprog||[]).find(x=>x.id===mid+'_'+k+'_'+P)||{};
const copoN=(mid,k,cap)=>(S.copo||[]).filter(o=>o.mid===mid&&o.k===k&&String(o.cap)===String(cap)&&String(o.per)===String(P)).length;
const cxOf=(pr,cap)=>(((pr.ex||{})[cap])||[]);
const cMax=(mid,k,cap)=>CINT+copoN(mid,k,cap);
const cOk=(pr,cap,m)=>cxOf(pr,cap).some(a=>a.nota!=null&&n0(a.nota)>=minDe(m));
const cBest=(pr,cap)=>cxOf(pr,cap).reduce((b,a)=>a.nota!=null&&n0(a.nota)>b?n0(a.nota):b,-1);
const cRepro=(pr,m,k,cap)=>!cOk(pr,cap,m)&&cxOf(pr,cap).length>=cMax(m.id,k,cap);
function comicDone(m,c){const B=cK(c);if(!B||!m)return false;const pr=cpOf(m.id,B.k);if(pr.modo==='fisico')return !!libEst(m.id,libId('clase',c)).fin||lfFin(m,c);if(pr.modo==='virtual')return B.caps.every((x,i)=>cOk(pr,String(i+1),m));return false}
/* el conquistador puede leer el capítulo n (modo virtual): el 1, o si aprobó el examen del anterior */
const cCapOpen=(pr,m,n)=>n===1||cOk(pr,String(n-1),m);
const cStaff=c=>owner||canGuia()||canMark(c)||asDirOK();
const cYo=c=>{const m=sesM();return m&&pv(m,'clase')===c?m:null};
/* lectura de páginas (solo con sesión) */
const cpImg={};
function dget(p){const r=db.doc(p);if(r.get)return r.get();return new Promise(res=>{let u=null;u=r.onSnapshot(s=>{setTimeout(()=>u&&u(),0);res(s)})})}
function cPage(k,cap,i){if(!db||!dentro())return Promise.resolve('');const key=k+'_'+cap+'_'+i;if(!cpImg[key])cpImg[key]=dget('cpag/'+key).then(x=>{const d=x&&x.exists?(typeof x.data==='function'?x.data():x.data):null;const im=d&&d.img;return im&&/^data:image\/jpeg;base64,/.test(im)?im:''}).catch(()=>'');return cpImg[key]}
async function cHash(id,l){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(CSALT+'|'+id+'|'+l));return [...new Uint8Array(b)].slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join('')}
function renderComic(){const el=$('#rqComic');if(!el)return;const c=st.rqClase||CLASES[0],B=cK(c);if(!B){el.innerHTML='';return}
 const L=libOf(libId('clase',c)),m=cYo(c),stf=cStaff(c),pr=m?cpOf(m.id,B.k):{},modo=pr.modo||'',nc=B.caps.length;
 const F=LFIS[c],esF=modo==='fisico',tap=f=>okUrl(f?L.imgF:L.img)?`<img src="${h(f?L.imgF:L.img)}" alt="Portada de ${h(f?F.t:B.t)}">`:`<img data-cpcov="${h(B.k)}" data-cpn="${f?2:1}" alt="Portada de ${h(f?F.t:B.t)}">`,cov=modo?tap(esF):m?tap(0):`<figure>${tap(0)}<figcaption>Virtual: historieta</figcaption></figure><figure>${tap(1)}<figcaption>Físico: libro</figcaption></figure>`;
 let body='';
 if(m&&!modo){body=`<div class="cmodo"><p><b>${h(short(m.nombre))}, elige cómo harás este libro.</b> <span class="minus">Una vez elegido, ya no se puede cambiar.</span></p>
  <div class="cmop"><div>${tap(0)}<h4>&#128241; Virtual</h4><p class="note">Lees la historieta aquí, capítulo por capítulo, como un librito. Al terminar cada capítulo das un examen de ${CNQ} preguntas (${CSEG} segundos cada una). Si lo apruebas, se abre el siguiente capítulo.</p><button class="pri" data-act="cmmodo" data-v="virtual" data-c="${h(c)}">Elegir virtual</button></div>
  <div>${tap(1)}<h4>&#128214; Físico</h4><p class="note">Lees el libro de verdad, impreso o en PDF. Al terminar cada capítulo completas su ficha en papel, le tomas foto y la subes: cuando te la aprueban, se abre el siguiente. Cada 2 capítulos das con tu instructor un examen en papel de ${CNQ} preguntas.</p><button data-act="cmmodo" data-v="fisico" data-c="${h(c)}">Elegir físico</button></div></div></div>`}
 else if(m&&modo==='virtual'){let prev=true;body=`<p class="note">Modo <b>virtual</b>. Nota mínima: ${minDe(m)} de 20. Tienes ${CINT} intentos por examen; si no apruebas, puedes comprar otro intento por ${CPRECIO} pioneros.</p><div class="cmcaps">${B.caps.map((x,i)=>{const n=i+1,s=String(n),ok=cOk(pr,s,m),op=prev,ld=!!(pr.leido||{})[s],it=cxOf(pr,s).length,mx=cMax(m.id,B.k,s),rp=cRepro(pr,m,B.k,s),bs=cBest(pr,s);prev=prev&&ok;
  const est=ok?`<span class="tag ok">Aprobado · ${bs}/20</span>`:!op?'<span class="tag">Bloqueado</span>':rp?'<span class="tag no">Reprobado</span>':it?`<span class="tag p">${it} de ${mx} intentos · mejor ${bs<0?'—':bs}</span>`:ld?'<span class="tag p">Examen pendiente</span>':'<span class="tag p">Por leer</span>';
  const bt=!op?'':`<button class="sm" data-act="cmleer" data-c="${h(c)}" data-v="${n}">${ld?'Volver a leer':'Leer'}</button>${!ok&&ld&&!rp?`<button class="sm pri" data-act="cmex" data-c="${h(c)}" data-v="${n}">Rendir examen</button>`:''}${rp?`<button class="sm pri" data-act="cmbuy" data-c="${h(c)}" data-v="${n}">Comprar otro intento · ${CPRECIO} pioneros</button>`:''}`;
  return `<div class="cmcap${op?'':' lock'}${ok?' done':''}"><span class="capn">${n}</span><div><b>${h(x[0])}</b><div class="acts">${est}${bt}</div></div></div>`}).join('')}</div>${comicDone(m,c)?'<p class="tag ok">&#127881; ¡Terminaste el libro de la clase!</p>':''}`}
 else if(m&&esF)body=lfCuerpo(c,m);
 else if(sesM()){body=`<p class="note">Este es el libro de la clase ${h(c)}. Solo lo trabajan los conquistadores de esa clase.</p>`}
 else if(!stf){body='<p class="note">Inicia sesión con tu usuario de conquistador para leer la historieta y dar los exámenes.</p>'}
  if(m&&(comicDone(m,c)||certGr(c,m)))body+=certCard(c,m);
 let tab='';if(stf){const ms=S.miembros.filter(x=>pv(x,'clase')===c).sort(byName);
  tab=`<details class="cmstaff"><summary>Avance de la clase ${h(c)} (${ms.length})</summary><div class="scroll"><table class="avt"><thead><tr><th>Conquistador</th><th>Modo</th><th>Avance</th><th>Estado</th></tr></thead><tbody>${ms.map(x=>{const p=cpOf(x.id,B.k),md=p.modo||'';const okN=md==='virtual'?B.caps.filter((_,i)=>cOk(p,String(i+1),x)).length:0;const rps=md==='virtual'?B.caps.map((_,i)=>String(i+1)).filter(s=>cRepro(p,x,B.k,s)).map(s=>'cap. '+s):md==='fisico'&&lfRev(c)?lfBl(c).map((_,i)=>i+1).filter(b=>lfRepro(x,c,b)).map(b=>'examen '+b):[];
   return `<tr><td>${h(short(x.nombre))}</td><td>${md==='virtual'?'Virtual':md==='fisico'?'Físico':'—'}${owner&&md?` <button class="sm" data-act="cmreset" data-id="${h(x.id)}" data-c="${h(c)}" title="Solo el dueño de la app">Cambiar</button>`:''}</td><td>${md==='virtual'?okN+' de '+nc+' capítulos':md==='fisico'?(lfRev(c)?`${lfNF(x,c)} de ${nc} fichas · ${lfNE(x,c)} de ${lfBl(c).length} exámenes <button class="sm" data-lf="av" data-id="${h(x.id)}" data-c="${h(c)}">Ver avance</button>`:'En papel'):'—'}</td><td>${comicDone(x,c)?'<span class="tag ok">Terminado</span>':rps.length?'<span class="tag no">Reprobado: '+h(rps.join(', '))+'</span>':md?'<span class="tag p">En curso</span>':'<span class="note">No eligió</span>'}</td></tr>`}).join('')||'<tr><td colspan="4" class="note">No hay conquistadores en esta clase.</td></tr>'}</tbody></table></div></details>`}
 el.innerHTML=`<div class="cmw"><div class="cmcv">${cov}</div><div><span class="tag p">Libro de la clase ${h(c)}</span><h2 class="libt">${h(esF?F.t:B.t)}</h2><p class="note" style="margin:4px 0">${esF?`${h(F.a)} · libro en ${nc} capítulos`:`${h(B.a)} · historieta en ${nc} capítulos`}</p>
 ${stf&&!m?`<div class="acts" style="margin:8px 0"><button class="sm pri" data-act="cmleer" data-c="${h(c)}" data-v="1" data-free="1">Leer la historieta</button>${okFiles(L.pdf).length?`<button class="sm" data-lf="leer" data-c="${h(c)}" data-v="1">Leer el libro físico</button>`:''}</div>`:''}${body}${lfRev(c)?lfPanel(c):''}${tab}</div></div>`;
 el.querySelectorAll('img[data-cpcov]').forEach(async im=>{const u=await cPage(im.dataset.cpcov,0,im.dataset.cpn)||await cPage(im.dataset.cpcov,1,1);if(u)im.src=u})}
/* ---------- libro en físico: leer → ficha en papel → subirla → aprobación; cada 2 capítulos, examen en papel ----------
   cfic: ficha enviada (la sube el conquistador, la aprueba su instructor o la directiva) · cficimg: sus fotos, se borran al aprobar
   cfex: versión del examen y notas (solo instructor o directiva) · exfis: exámenes y respuestas en PDF (solo instructor o directiva) */
const LFV=10;
const lfDlg=f=>{f.onsubmit=e=>e.preventDefault();dlgClean(f);if(!$('#ed').open)$('#ed').showModal()};
/* quién revisa: '' nadie, '*' todas las clases, o solo su clase */
const lfClase=()=>{if(owner||admin||can('secretaria'))return '*';if(!isInst())return '';return (myLider()||{}).clase||'*'};
const lfRev=c=>{const x=lfClase();return x==='*'||(!!x&&x===c)};
/* bloques de examen: de 2 en 2; si sobra un capítulo, el último examen lleva 3 */
const lfBl=c=>{const n=LFIS[c].caps.length,o=[];for(let i=1;i<=n;i+=2)o.push(i<n?[i,i+1]:[i]);if(o.length>1&&o[o.length-1].length===1)o[o.length-2].push(o.pop()[0]);return o};
const lfB=(c,n)=>lfBl(c).findIndex(b=>b.includes(n))+1;
const lfLis=ns=>ns.length<2?String(ns[0]):ns.slice(0,-1).join(', ')+' y '+ns[ns.length-1];
const lfId=(mid,c,x)=>mid+'_'+COMIC[c].k+'_'+x+'_'+P;
const lfF=(m,c,n)=>(S.cfic||[]).find(x=>x.id===lfId(m.id,c,n))||null;
const lfOk=(m,c,n)=>(lfF(m,c,n)||{}).estado==='aprobada';
const lfX=(m,c,b)=>(S.cfex||[]).find(x=>x.id===lfId(m.id,c,'b'+b))||{};
const lfH=(m,c,b)=>lfX(m,c,b).h||[];
const lfXok=(m,c,b)=>lfH(m,c,b).some(a=>n0(a.nota)>=minDe(m));
const lfMax=(m,c,b)=>CINT+copoN(m.id,COMIC[c].k,'b'+b);
const lfRepro=(m,c,b)=>!lfXok(m,c,b)&&lfH(m,c,b).length>=lfMax(m,c,b);
const lfListo=(m,c,b)=>lfBl(c)[b-1].every(n=>lfOk(m,c,n));
const lfAbre=(m,c,n)=>n===1||(lfOk(m,c,n-1)&&(lfB(c,n)===lfB(c,n-1)||lfXok(m,c,lfB(c,n-1))));
const lfFin=(m,c)=>lfBl(c).every((_,i)=>lfListo(m,c,i+1)&&lfXok(m,c,i+1));
const lfNF=(m,c)=>LFIS[c].caps.filter((_,i)=>lfOk(m,c,i+1)).length;
const lfNE=(m,c)=>lfBl(c).filter((_,i)=>lfXok(m,c,i+1)).length;
const lfEst={enviada:['En revisión','p'],aprobada:['Aprobada','ok'],corregir:['Por corregir','no']};
/* lo que ve el conquistador */
function lfCuerpo(c,m){const F=LFIS[c],L=cLib(c),pdf=okFiles(L.pdf),ld=cpOf(m.id,COMIC[c].k).leido||{},cc=h(c),fin=comicDone(m,c);
 const cap=n=>{const z=F.caps[n-1],x=lfF(m,c,n),op=lfAbre(m,c,n),fl=okFiles((L.fichas||{})[n]),le=!!ld['f'+n]||!!x,e=x&&lfEst[x.estado];
  const baja=fl.map(a=>fileA({...a,n:'Descargar la ficha '+n})).join('')||'<span class="note">La ficha aún no se publicó.</span>',leer=pdf.length?`<button class="sm" data-lf="leer" data-c="${cc}" data-v="${n}">${le?'Volver a leer':'Leer aquí'}</button>`:'';
  const est=e?`<span class="tag ${e[1]}">${e[0]}</span>`:!op?'<span class="tag">Bloqueado</span>':le?'<span class="tag p">Falta tu ficha</span>':'<span class="tag p">Por leer</span>';
  let tx='',bt='';
  if(!op&&!x)tx=`${h(z[1][0].toUpperCase()+z[1].slice(1))}. <span class="note">${lfB(c,n)!==lfB(c,n-1)?`Se abre cuando apruebes el examen ${lfB(c,n-1)}.`:`Se abre cuando te aprueben la ficha ${n-1}.`}</span>`;
  else{tx=`<b>Lee:</b> ${h(z[1])}.`;
   if(!x)bt=le?leer+baja+`<button class="sm pri" data-lf="sub" data-c="${cc}" data-v="${n}">Subir mi ficha</button>`:leer+`<button class="sm pri" data-lf="leido" data-c="${cc}" data-v="${n}">Ya lo leí</button>`;
   else if(x.estado==='enviada'){tx+=` <span class="note">Enviaste tu ficha el ${h(fT(x.t).replace(/\.$/,''))}. Tu instructor la revisará.</span>`;bt=leer}
   else if(x.estado==='corregir'){tx+=`</p><p class="minus"><b>Corrige esto:</b> ${h(x.nota||'revisa tu ficha')}`;bt=leer+baja+`<button class="sm pri" data-lf="sub" data-c="${cc}" data-v="${n}">Subirla otra vez</button>`}
   else bt=leer}
  return `<div class="cmcap${op||x?'':' lock'}${x&&x.estado==='aprobada'?' done':''}"><span class="capn">${n}</span><div><b>${h(z[0])}</b><p>${tx}</p><div class="acts">${est}${bt}</div></div></div>`};
 const exa=(ns,b)=>{const H=lfH(m,c,b),ok=lfXok(m,c,b),li=lfListo(m,c,b),rp=lfRepro(m,c,b),mx=lfMax(m,c,b),bs=H.reduce((s,a)=>Math.max(s,n0(a.nota)),0);
  return `<div class="lfex${li||ok?'':' lock'}"><b>&#128221; Examen ${b} en papel · capítulos ${lfLis(ns)}</b><p>${ok?`Aprobaste con <b>${bs}</b> de 20.`:rp?`Usaste tus ${mx} intentos (mejor nota: ${bs}). Puedes comprar otro.`:!li?'Se abre cuando te aprueben todas las fichas de este bloque.':H.length?`Tu última nota fue <b>${n0(H[H.length-1].nota)}</b>. Te ${mx-H.length===1?'queda 1 intento':'quedan '+(mx-H.length)+' intentos'}: repasa y pide otra versión a tu instructor.`:`¡Ya puedes darlo! Pídeselo a tu instructor: son ${CNQ} preguntas en papel y apruebas con ${minDe(m)}.`}</p>${ok||rp?`<div class="acts">${ok?'<span class="tag ok">Aprobado</span>':`<span class="tag no">Reprobado</span><button class="sm pri" data-act="cmbuy" data-c="${cc}" data-v="b${b}">Comprar otro intento · ${CPRECIO} pioneros</button>`}</div>`:''}</div>`};
 return `${pdf.length?`<div class="acts" style="margin:6px 0"><button class="sm pri" data-lf="leer" data-c="${cc}" data-v="1">&#128214; Leer el libro aquí</button>${pdf.map(a=>fileA({...a,n:'Descargar el libro'})).join('')}</div>`:''}
 <p class="note">Modo <b>físico</b>. 1) Lee el capítulo en el libro. 2) Descarga su ficha y complétala en papel. 3) Tómale foto y súbela. 4) Cuando te la aprueben, sigues con el otro capítulo. Cada 2 capítulos das un examen en papel con tu instructor.</p>
 ${lfBl(c).map((ns,i)=>`<div class="lfbl"><div class="cmcaps">${ns.map(cap).join('')}</div>${exa(ns,i+1)}</div>`).join('')}${fin?'<p class="tag ok">&#127881; ¡Terminaste el libro de la clase!</p>':''}`}
/* lo que ve quien revisa: fichas por revisar, exámenes por tomar y las 10 versiones */
function lfPanel(c){const cc=h(c),ms=S.miembros.filter(x=>pv(x,'clase')===c).sort(byName),en=(S.cfic||[]).filter(x=>x.clase===c&&String(x.per)===String(P)&&x.estado==='enviada').sort((a,b)=>n0(a.t)-n0(b.t));
 const ex=[];ms.forEach(m=>lfBl(c).forEach((ns,i)=>{const b=i+1;if(lfListo(m,c,b)&&!lfXok(m,c,b)&&!lfRepro(m,c,b))ex.push([m,b,ns,lfX(m,c,b).ver])}));
 return `${en.length?`<div class="lfpan"><h4>&#128228; Fichas del libro por revisar <span class="tag p">${en.length}</span></h4><div class="list">${en.map(x=>{const m=mById(x.mid);return `<div class="file n"><div><strong>${h(short(m?m.nombre:x.nombreM))}</strong><small>Ficha ${h(x.cap)}: ${h(LFIS[c].caps[x.cap-1][0])} · ${h(fT(x.t))}${n0(x.vez)>1?' · corregida':''}</small></div><button class="sm pri" data-lf="ver" data-id="${h(x.id)}">Revisar</button></div>`}).join('')}</div></div>`:''}
 ${ex.length?`<div class="lfpan"><h4>&#128221; Exámenes en papel por tomar <span class="tag p">${ex.length}</span></h4><div class="list">${ex.map(([m,b,ns,v])=>`<div class="file n"><div><strong>${h(short(m.nombre))}</strong><small>Examen ${b} · capítulos ${lfLis(ns)}${v?` · versión ${v}: falta poner la nota`:''}</small></div><button class="sm pri" data-lf="ex" data-id="${h(m.id)}" data-c="${cc}" data-v="${b}">${v?'Poner nota':'Dar examen'}</button></div>`).join('')}</div></div>`:''}
 <details class="cmstaff"><summary>Exámenes en papel: 10 versiones y respuestas</summary><p class="note">Solo los ven los instructores y la directiva. Imprime cada uno por las dos caras.</p>${lfBl(c).map((ns,i)=>`<b>Examen ${i+1} · capítulos ${lfLis(ns)}</b><div class="lfvs">${Array.from({length:LFV},(_,v)=>`<button class="sm" data-lf="pdf" data-c="${cc}" data-b="${i+1}" data-v="${v+1}" title="Descargar la versión ${v+1}">Versión ${v+1}</button>`).join('')}<button class="sm pri" data-lf="clave" data-c="${cc}" data-b="${i+1}">Respuestas</button></div>`).join('')}<b>Fichas</b><div class="lfvs"><button class="sm pri" data-lf="clave" data-c="${cc}" data-b="f">Respuestas de las fichas</button></div></details>`}
/* visor (libro, respuestas) */
function lfVisor(c,t,sub,id,pg){const d=$('#cvd'),b=$('#cvb');b.innerHTML=`<header class="cvh"><div><span class="cvk">Clase ${h(c)}</span><h3>${h(t)}</h3><span>${h(sub)}</span></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header><div class="cvv" id="cvv"></div>`;
 d.addEventListener('close',()=>{const v=$('#cvv');if(v&&v._u)URL.revokeObjectURL(v._u);b.innerHTML=''},{once:true});d.onclick=e=>{if(e.target===d||e.target.closest('[data-cvclose]'))d.close()};
 if(!d.open)d.showModal();b.scrollTop=0;return showPdf($('#cvv'),id,t,pg)}
function lfLeer(c,n){const a=okFiles(cLib(c).pdf)[0],F=LFIS[c];if(!a){toast('El libro aún no se subió.');return}if(!a.url.startsWith('#blob/')){window.open(a.url,'_blank','noopener');return}
 lfVisor(c,F.t,F.a,a.url.slice(6),F.caps[n-1][2])}
const b64u=(s,type)=>{const x=atob(s),u=new Uint8Array(x.length);for(let i=0;i<x.length;i++)u[i]=x.charCodeAt(i);return URL.createObjectURL(new Blob([u],{type}))};
const lfDoc=async p=>{const s=await dget(p);return s&&s.exists?(typeof s.data==='function'?s.data():s.data):null};
async function lfPdf(c,b,v){toast('Preparando el PDF…');let d=null;try{d=await lfDoc('exfis/'+COMIC[c].k+'_'+b+'_'+v)}catch(e){}if(!d||!d.d){toast('No se pudo abrir ese archivo.');return}
 const u=b64u(d.d,'application/pdf'),nm=b==='f'?`Respuestas de las fichas - ${c}`:v==='c'?`Respuestas examen ${b} - ${c}`:`Examen ${b} - ${c} - versión ${v}`;
 if(v==='c')return lfVisor(c,nm,'Solo para instructores y directiva',u,1);
 const l=document.createElement('a');l.href=u;l.download=nm+'.pdf';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
/* el conquistador sube su ficha */
let LFS=null;
async function lfFoto(file){const bm=await createImageBitmap(file);let k=Math.min(1,1500/Math.max(bm.width,bm.height)),q=.76,o='';const cv=document.createElement('canvas');
 for(let i=0;i<6;i++){cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.drawImage(bm,0,0,cv.width,cv.height);o=cv.toDataURL('image/jpeg',q);if(o.length<460000)break;k*=.88;q=Math.max(.55,q-.05)}return o}
function lfSub(c,n){const m=cYo(c);if(!m)return;const x=lfF(m,c,n);if((x&&x.estado!=='corregir')||!lfAbre(m,c,n)){toast('Esa ficha no se puede subir ahora.');return}LFS={c,n,ims:[],pdf:''};const f=$('#edf');
 f.innerHTML=`<h3>Subir la ficha ${n}</h3><p class="note">«${h(LFIS[c].caps[n-1][0])}». Toma una foto de <b>cada hoja completa</b>, con buena luz y sin sombras: tienen que leerse tus respuestas. También puedes subir un PDF escaneado (hasta 5 MB).</p>${x&&x.nota?`<p class="aviso"><b>Corrige esto:</b> ${h(x.nota)}</p>`:''}<div class="lfpv" id="lfPv"></div><label class="btn">&#128247; Agregar fotos o PDF<input type="file" id="lfF" multiple accept="image/jpeg,image/png,image/webp,application/pdf" hidden></label><p class="note">Guarda tu ficha en tu carpeta: cuando te la aprueben, las fotos se borran de la página.</p><div class="acts" style="justify-content:flex-end"><button type="button" data-act="close">Cancelar</button><button type="button" class="pri" data-lf="env" id="lfE" disabled>Enviar ficha</button></div>`;
 lfDlg(f)}
function lfPrev(){const p=$('#lfPv');if(!p||!LFS)return;p.innerHTML=LFS.pdf?'<div><b>&#128196; PDF listo</b><button type="button" data-lf="quit" data-v="p" aria-label="Quitar">&times;</button></div>':LFS.ims.map((u,i)=>`<div><img src="${u}" alt="Foto ${i+1}"><button type="button" data-lf="quit" data-v="${i}" aria-label="Quitar foto ${i+1}">&times;</button></div>`).join('');$('#lfE').disabled=!LFS.pdf&&!LFS.ims.length}
async function lfAdd(inp){const fs=[...inp.files];inp.value='';for(const fl of fs){if(!LFS)return;
  if(fl.type==='application/pdf'){if(fl.size>5242880){toast('Ese PDF pesa más de 5 MB. Sube fotos de las hojas.');continue}const r=await new Promise(ok=>{const z=new FileReader();z.onload=()=>ok(String(z.result));z.onerror=()=>ok('');z.readAsDataURL(fl)});if(r){LFS.pdf=r.slice(r.indexOf(',')+1);LFS.ims=[]}}
  else{if(LFS.ims.length>=8){toast('Hasta 8 fotos por ficha.');break}try{LFS.ims.push(await lfFoto(fl));LFS.pdf=''}catch(e){toast('No se pudo leer esa foto. Prueba con otra.')}}lfPrev()}}
async function lfEnv(b){const {c,n,ims,pdf}=LFS||{},m=c&&cYo(c);if(!m||(!pdf&&!ims.length))return;const id=lfId(m.id,c,n),old=lfF(m,c,n),ps=pdf?pdf.match(/[\s\S]{1,700000}/g):ims;b.disabled=true;
 const ok=await act(async()=>{for(let i=0;i<ps.length;i++){b.textContent=`Subiendo ${i+1} de ${ps.length}…`;await db.doc('cficimg/'+id+'_'+i).set({mid:m.id,clase:c,d:ps[i],t:Date.now()})}
  await db.doc('cfic/'+id).set({mid:m.id,nombreM:m.nombre,clase:c,k:COMIC[c].k,cap:n,per:String(P),estado:'enviada',tp:pdf?'pdf':'img',n:ps.length,vez:(old?n0(old.vez)||1:0)+1,t:Date.now()});
  for(let i=ps.length;i<n0(old&&old.n);i++)await db.doc('cficimg/'+id+'_'+i).delete().catch(()=>{})});
 if(!ok){b.disabled=false;b.textContent='Enviar ficha';return}
 LFS=null;$('#ed').close();toast('¡Ficha enviada! Cuando la aprueben te llegará un aviso.');avisar([...dirKeys(),...instKeys(c)],'Ficha del libro por revisar',`${short(m.nombre)} (${c}) subió la ficha ${n}: «${LFIS[c].caps[n-1][0]}».`,'#requisitos')}
/* revisión */
async function lfVer(id){const x=(S.cfic||[]).find(y=>y.id===id);if(!x||!lfRev(x.clase))return;const m=mById(x.mid),f=$('#edf'),z=LFIS[x.clase].caps[x.cap-1];
 f.innerHTML=`<h3>Ficha ${h(x.cap)} de ${h(short(m?m.nombre:x.nombreM))}</h3><p class="note">Clase ${h(x.clase)} · «${h(z[0])}» · enviada el ${h(fT(x.t).replace(/\.$/,''))}${n0(x.vez)>1?' (envío '+x.vez+')':''}. Toca una foto para agrandarla.</p><div class="lfim" id="lfIm"><p class="note" style="padding:10px">Cargando la ficha…</p></div><div class="acts"><button type="button" class="sm" data-lf="clave" data-c="${h(x.clase)}" data-b="f">Ver respuestas de las fichas</button></div><label>Qué debe corregir (solo si se la devuelves)<textarea id="lfN" style="min-height:60px" placeholder="Ej.: falta el crucigrama; la segunda foto no se lee"></textarea></label><div class="acts" style="justify-content:flex-end"><button type="button" data-act="close">Cerrar</button><button type="button" class="dan" data-lf="dev" data-id="${h(id)}">Devolver para corregir</button><button type="button" class="pri" data-lf="ok" data-id="${h(id)}">Aprobar</button></div>`;
 lfDlg(f);
 let ps=[];try{ps=await Promise.all(Array.from({length:n0(x.n)},(_,i)=>lfDoc('cficimg/'+id+'_'+i)))}catch(e){}const bx=$('#lfIm');if(!bx)return;
 if(!ps.length||ps.some(p=>!p||!p.d)){bx.innerHTML='<p class="aviso" style="margin:0">No se pudo abrir la ficha. Pídele que la suba otra vez.</p>';return}
 if(x.tp==='pdf'){bx.classList.add('cvv');showPdf(bx,b64u(ps.map(p=>p.d).join(''),'application/pdf'),'Ficha '+x.cap)}
 else{bx.innerHTML=ps.filter(p=>/^data:image\/jpeg;base64,/.test(p.d)).map((p,i)=>`<img src="${h(p.d)}" alt="Hoja ${i+1}">`).join('');bx.onclick=e=>{const g=e.target.closest('img');if(g)g.classList.toggle('z')}}}
async function lfDec(id,ok,b){const x=(S.cfic||[]).find(y=>y.id===id);if(!x||!lfRev(x.clase))return;const nota=(($('#lfN')||{}).value||'').trim(),c=x.clase,n=n0(x.cap),m=mById(x.mid);if(!ok&&!nota){toast('Escribe qué debe corregir.');$('#lfN')&&$('#lfN').focus();return}
 b.disabled=true;if(!await act(()=>db.doc('cfic/'+id).update({estado:ok?'aprobada':'corregir',nota:ok?'':nota,por:bqWho(),tr:Date.now()}))){b.disabled=false;return}
 if(ok)for(let i=0;i<n0(x.n);i++)db.doc('cficimg/'+id+'_'+i).delete().catch(()=>{});
 $('#ed').close();toast(ok?'Ficha aprobada.':'Ficha devuelta para corregir.');const ns=lfBl(c)[lfB(c,n)-1],li=m&&ns.every(k=>k===n||lfOk(m,c,k));
 avisar(['m:'+x.mid],ok?'¡Ficha aprobada!':'Corrige tu ficha',ok?`Tu ficha ${n} fue aprobada. ${li?`Ya puedes dar el examen ${lfB(c,n)} en papel: pídeselo a tu instructor.`:`Ya puedes leer el capítulo ${n+1}.`}`:`Ficha ${n}: ${nota}`,'#requisitos')}
/* avance de un conquistador */
function lfAv(mid,c){const m=mById(mid);if(!m||!lfRev(c))return;const f=$('#edf'),cc=h(c);
 f.innerHTML=`<h3>Libro de ${h(short(m.nombre))}</h3><p class="note">«${h(LFIS[c].t)}» · modo físico</p><div class="list">${lfBl(c).map((ns,i)=>{const b=i+1,ok=lfXok(m,c,b),H=lfH(m,c,b);return ns.map(n=>{const x=lfF(m,c,n),e=x&&lfEst[x.estado];return `<div class="file n"><div><strong>Ficha ${n}: ${h(LFIS[c].caps[n-1][0])}</strong><small>${e?`<span class="tag ${e[1]}">${e[0]}</span>${x.por&&x.estado!=='enviada'?' '+h(x.por):''}`:'<span class="tag">Sin enviar</span>'}</small></div>${x&&x.estado==='enviada'?`<button type="button" class="sm pri" data-lf="ver" data-id="${h(x.id)}">Revisar</button>`:x&&x.estado==='aprobada'&&!H.length?`<button type="button" class="sm" data-lf="anu" data-id="${h(x.id)}">Quitar aprobación</button>`:''}</div>`}).join('')+`<div class="file n"><div><strong>&#128221; Examen ${b}: capítulos ${lfLis(ns)}</strong><small>${ok?'<span class="tag ok">Aprobado</span>':lfRepro(m,c,b)?'<span class="tag no">Reprobado</span>':lfListo(m,c,b)?'<span class="tag p">Listo para darlo</span>':'<span class="tag">Faltan fichas</span>'}${H.length?' Notas: '+H.map(a=>n0(a.nota)).join(', '):''}</small></div>${lfListo(m,c,b)||H.length?`<button type="button" class="sm${ok?'':' pri'}" data-lf="ex" data-id="${h(mid)}" data-c="${cc}" data-v="${b}">Abrir</button>`:''}</div>`}).join('')}</div><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" data-act="close">Cerrar</button></div>`;
 lfDlg(f)}
const lfDos=(k,txt)=>{if(st.conf===k){st.conf='';return true}st.conf=k;toast(txt);setTimeout(()=>{if(st.conf===k)st.conf=''},6000);return false};
async function lfAnu(id){const x=(S.cfic||[]).find(y=>y.id===id);if(!x||!lfRev(x.clase)||!lfDos('lfa_'+id,'Toca otra vez para quitar la aprobación: tendrá que subir su ficha de nuevo.'))return;
 if(await act(()=>db.doc('cfic/'+id).update({estado:'corregir',nota:'Tu instructor pide revisarla otra vez. Habla con él o ella.',por:bqWho(),tr:Date.now()}))){toast('Listo: puede subirla otra vez.');lfAv(x.mid,x.clase)}}
/* examen en papel */
function lfEx(mid,c,b){const m=mById(mid);if(!m||!lfRev(c))return;const f=$('#edf'),X=lfX(m,c,b),H=X.h||[],ok=lfXok(m,c,b),mx=lfMax(m,c,b),ns=lfBl(c)[b-1],d=`data-id="${h(mid)}" data-c="${h(c)}" data-b="${b}"`;
 const cuerpo=ok?'<p class="tag ok">Aprobado</p>':!lfListo(m,c,b)?'<p class="aviso">Todavía le falta aprobar fichas de este bloque.</p>':H.length>=mx?`<p class="aviso">Ya usó sus ${mx} intentos. Desde su usuario puede comprar otro por ${CPRECIO} pioneros.</p>`:X.ver?`<div class="lfpan"><h4>Le tocó la versión ${n0(X.ver)}</h4><div class="acts"><button type="button" class="sm pri" data-lf="pdf" data-c="${h(c)}" data-b="${b}" data-v="${n0(X.ver)}">Descargar para imprimir</button><button type="button" class="sm" data-lf="clave" data-c="${h(c)}" data-b="${b}">Ver respuestas</button><button type="button" class="sm" data-lf="sort" ${d}>Cambiar de versión</button></div></div><label>Nota (de 0 a 20)<input id="lfNo" inputmode="decimal" maxlength="5" autocomplete="off" placeholder="Ej.: 17.5"></label>`:`<p>Al tocar el botón, la página elige al azar una de las ${LFV} versiones${H.length?' que todavía no dio':''}. La imprimes, la resuelve en papel frente a ti y luego pones aquí su nota.</p>`;
 f.innerHTML=`<h3>Examen ${b} de ${h(short(m.nombre))}</h3><p class="note">Capítulos ${lfLis(ns)} de «${h(LFIS[c].t)}» · ${CNQ} preguntas de 1 punto · aprueba con ${minDe(m)}.</p>${H.length?`<div class="list">${H.map((a,i)=>`<div class="file n"><div><strong>Intento ${i+1}: ${n0(a.nota)} de 20</strong><small>Versión ${n0(a.v)} · ${h(fD(a.f))} · ${h(a.por||'')}</small></div><button type="button" class="sm" data-lf="qnota" ${d} data-v="${i}">Quitar nota</button></div>`).join('')}</div>`:''}${cuerpo}<div class="acts" style="justify-content:flex-end"><button type="button" data-act="close">Cerrar</button>${ok||!lfListo(m,c,b)||H.length>=mx?'':X.ver?`<button type="button" class="pri" data-lf="nota" ${d}>Guardar nota</button>`:`<button type="button" class="pri" data-lf="sort" ${d}>Elegir versión al azar</button>`}</div>`;
 lfDlg(f)}
const lfXset=(m,c,b,o)=>db.doc('cfex/'+lfId(m.id,c,'b'+b)).set({mid:m.id,nombreM:m.nombre,clase:c,k:COMIC[c].k,b,per:String(P),t:Date.now(),...o},{merge:true});
/* reparte: que no repita una versión que ya dio y, de las demás, una de las menos usadas en su clase */
async function lfSort(mid,c,b,bt){const m=mById(mid);if(!m||!lfRev(c)||!lfListo(m,c,b)||lfXok(m,c,b)||lfRepro(m,c,b))return;const X=lfX(m,c,b),no=new Set([...(X.h||[]).map(a=>n0(a.v)),n0(X.ver)]),us={};
 (S.cfex||[]).forEach(x=>{if(x.clase===c&&n0(x.b)===b&&String(x.per)===String(P))[...(x.h||[]).map(a=>n0(a.v)),n0(x.ver)].forEach(v=>{us[v]=(us[v]||0)+1})});
 let L=Array.from({length:LFV},(_,i)=>i+1).filter(v=>!no.has(v));if(!L.length)L=Array.from({length:LFV},(_,i)=>i+1);const mn=Math.min(...L.map(v=>us[v]||0));L=L.filter(v=>(us[v]||0)===mn);
 bt.disabled=true;if(await act(()=>lfXset(m,c,b,{ver:L[Math.floor(Math.random()*L.length)],verT:Date.now()})))lfEx(mid,c,b);else bt.disabled=false}
/* marca (o quita) el libro terminado solo si cambió con esta nota */
const lfCierre=(m,c,antes)=>{const l=libId('clase',c),f=lfFin(m,c);if(f===antes)return Promise.resolve();return db.doc('libest/'+m.id+'_'+l).update({mid:m.id,lib:l,fin:f,finPor:keyN(myKey()),t:Date.now()})};
async function lfNota(mid,c,b,bt){const m=mById(mid),i=$('#lfNo'),v=i?parseFloat(String(i.value).replace(',','.')):NaN;if(!m||!lfRev(c)||!lfX(m,c,b).ver)return;if(!(v>=0&&v<=20)){toast('Escribe una nota de 0 a 20.');i&&i.focus();return}
 if(!lfListo(m,c,b)||lfXok(m,c,b)||lfRepro(m,c,b))return;const X=lfX(m,c,b),nota=r1(v),ok=nota>=minDe(m),h2=[...(X.h||[]),{v:n0(X.ver),nota,f:hoy(),por:bqWho(),t:Date.now()}],q=lfMax(m,c,b)-h2.length;bt.disabled=true;
 if(!await act(async()=>{await lfXset(m,c,b,{h:h2,ver:0});await lfCierre(m,c,false)})){bt.disabled=false;return}
 $('#ed').close();toast(ok?'Nota guardada: ¡aprobó!':'Nota guardada: no aprobó.');const fin=ok&&lfFin(m,c);
 avisar(['m:'+mid],fin?'¡Terminaste el libro de la clase!':'Nota del examen '+b,`Examen ${b} de «${LFIS[c].t}»: tu nota es ${nota}. ${fin?'¡Felicitaciones, completaste todo el libro!':ok?`¡Aprobaste! Ya puedes leer el capítulo ${lfBl(c)[b][0]}.`:q>0?`Necesitas ${minDe(m)}. Te ${q===1?'queda 1 intento':'quedan '+q+' intentos'}: repasa y pide otra versión.`:`Necesitas ${minDe(m)}. Ya no te quedan intentos: puedes comprar otro por ${CPRECIO} pioneros.`}`,'#requisitos');
 if(fin)avisar(instKeys(c),'Libro de clase terminado',`${short(m.nombre)} terminó «${LFIS[c].t}».`,'#requisitos')}
async function lfQnota(mid,c,b,i){const m=mById(mid);if(!m||!lfRev(c)||!lfDos('lfq_'+mid+b+i,'Toca otra vez para quitar esta nota.'))return;const H=lfH(m,c,b).filter((_,j)=>j!==i),an=lfFin(m,c);
 if(await act(async()=>{await lfXset(m,c,b,{h:H});await lfCierre(m,c,an)})){toast('Nota quitada.');lfEx(mid,c,b)}}
async function lfLeido(c,n){const m=cYo(c);if(!m||!lfAbre(m,c,n)||!lfDos('lfl_'+c+n,'¿Leíste todo el capítulo? Toca otra vez para continuar con su ficha.'))return;
 if(await act(()=>db.doc('cprog/'+m.id+'_'+COMIC[c].k+'_'+P).set({mid:m.id,k:COMIC[c].k,per:P,clase:c,leido:{['f'+n]:Date.now()}},{merge:true})))toast('¡Bien! Ahora descarga la ficha y complétala.')}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='lfF')lfAdd(e.target)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lf]');if(!b)return;const {lf:k,id,c,v}=b.dataset,x=b.dataset.b,nb=+x;
 if(k==='leer')lfLeer(c,+v);else if(k==='leido')lfLeido(c,+v);else if(k==='sub')lfSub(c,+v);else if(k==='env')lfEnv(b);else if(k==='quit'){if(LFS){if(v==='p')LFS.pdf='';else LFS.ims.splice(+v,1);lfPrev()}}
 else if(k==='ver')lfVer(id);else if(k==='ok'||k==='dev')lfDec(id,k==='ok',b);else if(k==='av')lfAv(id,c);else if(k==='anu')lfAnu(id);else if(k==='ex')lfEx(id,c,+v);
 else if(k==='sort')lfSort(id,c,nb,b);else if(k==='nota')lfNota(id,c,nb,b);else if(k==='qnota')lfQnota(id,c,nb,+v);else if(k==='pdf')lfPdf(c,x,v);else if(k==='clave')lfPdf(c,x,'c')});
/* libro de clase: el instructor sube el libro (PDF) y las fichas de actividad por capítulo */
const cLib=c=>libOf(libId('clase',c));
function renderLibArch(el,c){const B=cK(c),L=cLib(c),ed=canBook('clase',c),pdf=okFiles(L.pdf),fi=L.fichas||{};
 if(!ed){el.innerHTML=pdf.length||Object.values(fi).some(v=>okFiles(v).length)?'<p class="note">El libro y las fichas de actividad se descargan arriba, en el modo físico.</p>':'';return}
 el.innerHTML=`<div class="cmarch"><p class="note" style="margin:0 0 8px">Aquí subes el libro completo y la ficha de actividad de cada capítulo de «${h(LFIS[c].t)}», de ${h(LFIS[c].a)}. Los conquistadores del modo físico los descargan arriba.</p>
 <div class="cmcap"><span class="capn">&#128214;</span><div><b>Libro completo</b><div class="acts">${pdf.length?pdf.map(fileA).join(''):'<span class="note">Aún no se subió.</span>'}</div></div></div>
 ${B.caps.map((z,j)=>{const f=okFiles(fi[j+1]);return `<div class="cmcap"><span class="capn">${j+1}</span><div><b>Ficha de actividad · ${h(LFIS[c].caps[j][0])}</b><p class="note" style="margin:2px 0 0">Leer: ${h(LFIS[c].caps[j][1])}.</p><div class="acts">${f.length?f.map(fileA).join(''):'<span class="note">Aún no se subió.</span>'}</div></div></div>`}).join('')}
 <div class="acts" style="margin-top:10px"><button class="sm pri" data-act="libarch" data-c="${h(c)}">Editar libro, capítulos y fichas</button><button class="sm" data-act="libedit" data-v="clase" data-c="${h(c)}">Cambiar portadas (virtual y físico)</button></div></div>`}
function openLibArch(c){const B=cK(c),L=cLib(c),id=libId('clase',c),fi=L.fichas||{},f=$('#edf');if(!canBook('clase',c))return;
 f.innerHTML=`<h3>Editar libro: ${h(B.t)}</h3><p class="note">Clase ${h(c)} · ${h(P)}. Los nombres son los de la historieta; aquí también subes el PDF del libro y la ficha de actividad de cada capítulo (PDF o imagen).</p><label for="laT">Nombre del libro<input id="laT" value="${h(B.t)}"></label><label for="laA">Autor<input id="laA" value="${h(B.a||'')}"></label><label for="laD">Descripción<textarea id="laD">${h(L.desc||'')}</textarea></label><label for="laN">Nota para los lectores (reemplaza el aviso de abajo)<textarea id="laN">${h(L.nota||'')}</textarea></label><h4 style="margin:6px 0 0">Nombre de cada capítulo de la historieta</h4>${B.caps.map((z,j)=>`<label for="laC${j+1}">Capítulo ${j+1}<input id="laC${j+1}" value="${h(z[0])}"></label>`).join('')}${filesUI('pdf',L.pdf,'Libro completo (PDF)')}${B.caps.map((z,j)=>filesUI('f'+(j+1),fi[j+1],'Ficha de actividad · capítulo '+(j+1)+': '+LFIS[c].caps[j][0])).join('')}
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]');sb.disabled=true;sb.textContent='Subiendo…';
  const pdf=await filesGet(f,'pdf',L.pdf),nf={};for(let j=1;j<=B.caps.length;j++)nf[j]=await filesGet(f,'f'+j,fi[j]);
  const capt={};B.caps.forEach((z,j)=>{const v=($('#laC'+(j+1)).value||'').trim();if(v)capt[j+1]=v});sb.disabled=false;sb.textContent='Guardar';if(await act(()=>db.doc('libros/'+id).set({tipo:'clase',clase:c,per:P,titulo:$('#laT').value.trim()||B.t,autor:$('#laA').value.trim(),desc:$('#laD').value.trim(),nota:$('#laN').value.trim(),capt,pdf,fichas:nf},{merge:true}))){$('#ed').close();toast('Libro guardado.')}};
 dlgClean(f);$('#ed').showModal()}
/* lector tipo librito: una cara o doble cara (se elige arriba) */
function openComic(c,n,free){const B=cK(c);if(!B)return;const m=cYo(c),stf=cStaff(c),pr=m?cpOf(m.id,B.k):{};free=free||(!m&&stf);
 if(!m&&!stf){toast('Inicia sesión con tu usuario para leer.');return}
 if(m&&!pr.modo){toast('Primero elige si harás el libro en modo virtual o físico.');return}
 if(m&&pr.modo==='fisico'){toast('Elegiste el modo físico: lee el libro.');return}
 if(m&&!free&&!cCapOpen(pr,m,n)){toast('Para leer este capítulo primero aprueba el examen del anterior.');return}
 let d=$('#cmd');if(!d){d=document.createElement('dialog');d.id='cmd';d.className='cmd';d.innerHTML='<div class="cmtop"><b id="cmT"></b><span id="cmN" class="note"></span><button type="button" class="cmdb" id="cmD"></button><button type="button" class="cmx" aria-label="Cerrar">&#10005;</button></div><div class="cmstage"><div class="cmbook" id="cmB"></div></div><div class="cmnav"><button type="button" id="cmP">&#8249; Anterior</button><button type="button" class="pri" id="cmF">Siguiente &#8250;</button></div>';document.body.appendChild(d);
  d.addEventListener('contextmenu',e=>e.preventDefault());d.querySelector('.cmx').onclick=()=>d.close()}
 let cap=n,np=B.caps[cap-1][1],i=1,busy=false,dbl=ls('club-cmdbl')?ls('club-cmdbl')==='1':window.innerWidth>=760;
 const N=()=>np+1,st0=x=>dbl?(x%2?x:x-1):x;
 const pageEl=async ix=>{const w=document.createElement('div');w.className='cmpg';if(ix<=np){w.innerHTML='<span class="note cmld">Cargando…</span><img alt="" draggable="false">';const im=w.querySelector('img');cPage(B.k,cap,ix).then(u=>{if(u){im.src=u;const l=w.querySelector('.cmld');if(l)l.remove()}else w.querySelector('.cmld').textContent='No se pudo cargar la página.'});for(const j of [ix+1,ix+2,ix+3])if(j<=np)cPage(B.k,cap,j);return w}
  const last=cap>=B.caps.length,nx=last?null:B.caps[cap],okC=m?cOk(cpOf(m.id,B.k),String(cap),m):true;w.classList.add('cmend');
  if(m){const s=String(cap),p2=cpOf(m.id,B.k);if(!(p2.leido||{})[s])await act(()=>db.doc('cprog/'+m.id+'_'+B.k+'_'+P).set({mid:m.id,k:B.k,per:P,clase:c,leido:{[s]:Date.now()}},{merge:true}))}
  const blur=nx&&m&&!okC;
  w.innerHTML=`${nx?`<img alt="" draggable="false" class="${blur?'cmblur':''}">`:''}<div class="cmov"><h3>Fin del capítulo ${cap}</h3>${m?(okC?(nx?`<p>¡Capítulo aprobado! Sigue con el capítulo ${cap+1}: «${h(nx[0])}».</p><button type="button" class="pri" data-cmgo="${cap+1}">Seguir leyendo</button>`:'<p>¡Terminaste toda la historieta!</p>'):`<p>${nx?`Necesitas rendir el examen para seguir leyendo el capítulo ${cap+1}: «${h(nx[0])}».`:'Rinde el examen del último capítulo para terminar el libro.'}</p><button type="button" class="pri" data-act="cmex" data-c="${h(c)}" data-v="${cap}">Rendir el examen</button>`):(nx?`<p>Sigue con el capítulo ${cap+1}: «${h(nx[0])}».</p><button type="button" class="pri" data-cmgo="${cap+1}">Capítulo ${cap+1}</button>`:'<p>Fin de la historieta.</p>')}</div>`;
  if(nx)cPage(B.k,cap+1,1).then(u=>{const im=w.querySelector('img');if(u&&im)im.src=u});return w};
 const spread=async ix=>{const sp=document.createElement('div');sp.className='cmsp';const a=await pageEl(ix);a.classList.add(dbl?'l':'s');sp.appendChild(a);
  if(dbl){if(ix+1<=N()){const b=await pageEl(ix+1);b.classList.add('r');sp.appendChild(b)}else{const b=document.createElement('div');b.className='cmpg r cmblank';sp.appendChild(b)}}return sp};
 const hdr=()=>{$('#cmT').textContent=`${B.t} · Cap. ${cap}: ${B.caps[cap-1][0]}`;const j=Math.min(i+(dbl?1:0),np);$('#cmN').textContent=i>np?'Fin del capítulo':dbl&&j>i?`Páginas ${i}-${j} de ${np}`:`Página ${i} de ${np}`;
  $('#cmP').disabled=i<=1;$('#cmF').disabled=i+(dbl?2:1)>N();const D=$('#cmD');D.innerHTML=dbl?'&#128196; Una cara':'&#128214; Doble cara';D.title=dbl?'Ver una página a la vez':'Ver dos páginas, como un libro abierto';$('#cmB').classList.toggle('dbl',dbl)};
 const go=async(to,dir)=>{to=st0(to);if(busy||to<1||to>N())return;busy=true;const bk=$('#cmB'),old=bk.querySelector('.cmsp'),nw=await spread(to);i=to;hdr();
  if(!old||!dir){bk.innerHTML='';bk.appendChild(nw);busy=false;return}
  if(dir>0){nw.classList.add('under');bk.insertBefore(nw,old);const t=old.querySelector(dbl?'.cmpg.r':'.cmpg.s');if(t)t.classList.add('flipout');setTimeout(()=>{old.remove();nw.classList.remove('under');busy=false},560)}
  else{const t=nw.querySelector(dbl?'.cmpg.l':'.cmpg.s');if(t)t.classList.add('flipin');nw.classList.add('top');bk.appendChild(nw);requestAnimationFrame(()=>requestAnimationFrame(()=>t&&t.classList.remove('flipin')));setTimeout(()=>{old.remove();nw.classList.remove('top');busy=false},560)}};
 const loadCap=k2=>{cap=k2;np=B.caps[cap-1][1];i=1;go(1,0)};
 $('#cmP').onclick=()=>go(i-(dbl?2:1),-1);$('#cmF').onclick=()=>go(i+(dbl?2:1),1);
 $('#cmD').onclick=()=>{dbl=!dbl;ls('club-cmdbl',dbl?'1':'0');const t=st0(i);i=0;go(t,0)};
 const bk=$('#cmB');let x0=null;bk.onpointerdown=e=>{x0=e.clientX};bk.onpointerup=e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)dx<0?$('#cmF').click():$('#cmP').click()};
 bk.onclick=e=>{const g=e.target.closest('[data-cmgo]');if(!g)return;const k2=+g.dataset.cmgo;const p3=m?cpOf(m.id,B.k):{};if(m&&!free&&!cCapOpen(p3,m,k2)){toast('Primero aprueba el examen.');return}loadCap(k2)};
 d.onkeydown=e=>{if(e.key==='ArrowRight')$('#cmF').click();else if(e.key==='ArrowLeft')$('#cmP').click()};
 d.addEventListener('close',()=>{render()},{once:true});
 if(!d.open)d.showModal();loadCap(n)}
async function cModo(c,modo){const B=cK(c),m=cYo(c);if(!B||!m)return;const pr=cpOf(m.id,B.k);if(pr.modo){toast('Ya elegiste el modo. Solo el administrador puede cambiarlo.');return}
 const k='cm_'+modo;if(st.conf!==k){st.conf=k;toast(`Toca otra vez para elegir el modo ${modo==='virtual'?'virtual':'físico'}. Después ya no se puede cambiar.`);setTimeout(()=>{if(st.conf===k)st.conf=''},6000);return}st.conf='';
 if(await act(()=>db.doc('cprog/'+m.id+'_'+B.k+'_'+P).set({mid:m.id,k:B.k,per:P,clase:c,modo,modoT:Date.now()},{merge:true})))toast(modo==='virtual'?'Modo virtual elegido. ¡Empieza a leer el capítulo 1!':'Modo físico elegido. ¡Empieza a leer el capítulo 1 de tu libro!')}
async function cReset(mid,c){const B=cK(c);if(!owner||!B)return;const k='cmr_'+mid;if(st.conf!==k){st.conf=k;toast('Toca otra vez para borrar el modo elegido (podrá elegir de nuevo).');setTimeout(()=>{if(st.conf===k)st.conf=''},6000);return}st.conf='';
 if(await act(()=>db.doc('cprog/'+mid+'_'+B.k+'_'+P).set({modo:''},{merge:true})))toast('Listo: ya puede elegir el modo otra vez.')}
async function cBuy(c,cap){const B=cK(c),m=cYo(c);if(!B||!m){toast('Solo el mismo conquistador puede comprar el intento, desde su usuario.');return}const pr=cpOf(m.id,B.k);const xb=/^b(\d+)$/.exec(cap||'');if(xb?!lfRepro(m,c,+xb[1]):!cRepro(pr,m,B.k,cap))return;
 if(dig(m)<CPRECIO){toast(`No alcanzan tus pioneros: el intento cuesta ${CPRECIO} y tienes ${Math.round(dig(m))} digitales.`);return}
 const k='cmb_'+cap;if(st.conf!==k){st.conf=k;toast(`Toca otra vez para comprar un intento más: se descuentan ${CPRECIO} pioneros.`);setTimeout(()=>{if(st.conf===k)st.conf=''},6000);return}st.conf='';
 const lb=xb?'examen '+xb[1]+' en papel':'capítulo '+cap;
 if(await act(()=>db.collection('copo').add({mid:m.id,k:B.k,cap:String(cap),per:P,monto:CPRECIO,txt:(xb?LFIS[c].t:B.t)+', '+lb,fecha:hoy(),t:Date.now()}))){toast(`Intento comprado: −${CPRECIO} pioneros. ${xb?'Pídele el examen a tu instructor.':'Ya puedes rendir el examen.'}`);avisar(instKeys(c),'Intento extra comprado',`${short(m.nombre)} compró otro intento (${CPRECIO} pioneros) para el ${lb} de «${B.t}».`,'#requisitos')}}
/* examen: 20 preguntas al azar, 30 s cada una, sin texto seleccionable */
function cCanvas(t,w,fs,bold,col){const r=window.devicePixelRatio||1,cv=document.createElement('canvas'),x=cv.getContext('2d'),f=`${bold?'700 ':''}${fs}px system-ui,-apple-system,Segoe UI,Roboto,sans-serif`;x.font=f;const words=String(t).split(/\s+/),ls=[];let cur='';words.forEach(wd=>{const tr=cur?cur+' '+wd:wd;if(x.measureText(tr).width>w-4&&cur){ls.push(cur);cur=wd}else cur=tr});if(cur)ls.push(cur);const lh=Math.round(fs*1.32),hh=ls.length*lh+6;
 cv.width=w*r;cv.height=hh*r;cv.style.width=w+'px';cv.style.height=hh+'px';x.scale(r,r);x.font=f;x.fillStyle=col||'#16261d';x.textBaseline='top';ls.forEach((l,j)=>x.fillText(l,2,3+j*lh));cv.setAttribute('aria-hidden','true');return cv}
async function openCExam(c,cap){const B=cK(c),m=cYo(c);if(!B)return;if(!m){toast('El examen lo da el conquistador desde su propio usuario.');return}cap=String(cap);const pr=cpOf(m.id,B.k);
 if(!pr.modo){toast('Primero elige el modo.');return}
 if(pr.modo!=='virtual')return;
 if(!(pr.leido||{})[cap]){toast('Primero lee el capítulo completo, hasta la última página.');return}
 if(cOk(pr,cap,m)){toast('Ya aprobaste este examen.');return}
 const used=cxOf(pr,cap).length,mx=cMax(m.id,B.k,cap);if(used>=mx){toast(`Ya usaste tus ${mx} intentos. Puedes comprar otro por ${CPRECIO} pioneros.`);return}
 const cd=$('#cmd');if(cd&&cd.open)cd.close();
 const d=$('#exd'),b=$('#exb');b.innerHTML='<p class="note">Preparando el examen…</p>';d.showModal();
 let bank=[];try{const x=await dget('cqz/'+B.k+'_'+cap);const dd=x&&x.exists?(typeof x.data==='function'?x.data():x.data):null;(dd&&dd.q||[]).forEach(q=>bank.push(q))}catch(e){}
 if(bank.length<4){b.innerHTML='<p>No se pudieron cargar las preguntas. Revisa tu conexión e inténtalo otra vez.</p><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="exC">Cerrar</button></div>';$('#exC').onclick=()=>d.close();return}
 const shuf=a=>{for(let j=a.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[a[j],a[r]]=[a[r],a[j]]}return a};
 const Q=shuf(bank.slice()).slice(0,CNQ).map(q=>({...q,ord:shuf(['A','B','C','D'].filter((l,j)=>q.o[j]))}));
 const cov=await cPage(B.k,+cap,1),lb='Examen del capítulo '+cap,min=minDe(m);
 let i=0,sc=0,fin=false,tm=null,end=0,started=false;const resp=[];
 const shell=inner=>`<div class="cxw">${cov?`<img class="cxcov" src="${cov}" alt="" draggable="false">`:''}<div class="cxm">${inner}</div></div>`;
 b.innerHTML=shell(`<h3>${h(lb)}</h3><p class="note" style="margin:0">${h(B.t)}</p><p>${Q.length} preguntas al azar · ${CSEG} segundos cada una · nota sobre 20. Necesitas <b>${min}</b> para aprobar.</p><p class="note">Intento ${used+1} de ${mx}. Si sales de la app durante el examen, la pregunta en pantalla cuenta como incorrecta. Al comenzar, el intento ya cuenta.</p><div class="acts" style="justify-content:flex-end"><button type="button" id="exC">Ahora no</button><button type="button" class="pri" id="exGo">Comenzar</button></div>`);
 $('#exC').onclick=()=>d.close();
 const ref=db.doc('cprog/'+m.id+'_'+B.k+'_'+P);
 const tick=()=>{const r=Math.max(0,(end-Date.now())/1000),e=$('#cxT'),bar=$('#cxBar');if(e)e.textContent=Math.ceil(r)+' s';if(bar)bar.style.width=(r/CSEG*100)+'%';if(e)e.classList.toggle('poco',r<=8);if(r<=0)answer('')};
 const show=()=>{const q=Q[i],W=Math.min(520,(b.querySelector('.cxm')||b).clientWidth||320)-8;
  b.innerHTML=shell(`<div class="exh"><b>${h(lb)}</b><span class="extm" id="cxT"></span></div><div class="track cxtr"><i id="cxBar" style="width:100%"></i></div><p class="note" style="margin:0">Pregunta ${i+1} de ${Q.length}</p><div class="cxq" id="cxQ"></div><div class="vote cxo" id="cxO"></div>`);
  const W2=Math.min(520,b.querySelector('.cxm').clientWidth||W)-8;const qc=getComputedStyle($('#cxQ')).color;$('#cxQ').appendChild(cCanvas(q.p,W2,18,true,qc));
  q.ord.forEach((l,j)=>{const bt=document.createElement('button');bt.type='button';bt.dataset.l=l;const lab=String.fromCharCode(65+j)+') '+q.o['ABCD'.indexOf(l)];bt.onclick=()=>answer(l);$('#cxO').appendChild(bt);bt.appendChild(cCanvas(lab,W2-40,15,false,getComputedStyle(bt).color))});
  end=Date.now()+CSEG*1000;tick()};
 let lock=false;
 async function answer(l){if(lock||fin)return;lock=true;clearInterval(tm);const q=Q[i];resp[i]=l;if(l&&await cHash(q.id,l)===q.x)sc++;i++;lock=false;if(i<Q.length){show();tm=setInterval(tick,250)}else finish()}
 async function finish(){if(fin)return;fin=true;clearInterval(tm);document.removeEventListener('visibilitychange',vis);const nota=Math.round(sc/Q.length*20*10)/10,ok=nota>=min;
  const p2=cpOf(m.id,B.k),arr=cxOf(p2,cap).slice();const k2=arr.findIndex(a=>a.id===aid);const rec={id:aid,t:Date.now(),nota,ok};if(k2>=0)arr[k2]=rec;else arr.push(rec);
  const left=mx-arr.length;
  b.innerHTML=shell(`${avImg(ok?'L02':(left>0?'74':'A14'),'avres')}<h3>${ok?'¡Aprobaste!':'Esta vez no alcanzó'}</h3><p class="big ${ok?'plus':'minus'}" style="margin:0">${nota} <small class="note">de 20</small></p><p>${ok?'Ya puedes seguir leyendo la historieta.':left>0?`Necesitas ${min}. Te ${left===1?'queda 1 intento':'quedan '+left+' intentos'}: vuelve a leer el capítulo antes de intentarlo.`:`<b class="minus">Reprobado.</b> Ya no te quedan intentos. Puedes comprar otro intento por ${CPRECIO} pioneros.`}</p><p class="note" id="exS">Guardando tu nota…</p><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="exC">Cerrar</button></div>`);
  $('#exC').onclick=()=>d.close();
  const okS=await act(()=>ref.set({mid:m.id,k:B.k,per:P,clase:c,ex:{[cap]:arr}},{merge:true}));const s=$('#exS');if(s)s.textContent=okS?'Tu nota quedó guardada.':'No se pudo guardar la nota. Avísale a tu instructor.';
  if(okS){const p3={...p2,ex:{...(p2.ex||{}),[cap]:arr}};if(comicDone(m,c))avisar([...instKeys(c),'m:'+m.id],'Libro de clase terminado',`${short(m.nombre)} terminó «${B.t}».`,'#requisitos');else if(!ok&&left<=0)avisar(instKeys(c),'Examen reprobado',`${short(m.nombre)} reprobó el examen del capítulo ${cap} de «${B.t}» (${nota}).`,'#requisitos')}}
 const vis=()=>{if(document.hidden&&started&&!fin){toast('Saliste de la app: esa pregunta cuenta como incorrecta.');answer('')}};
 let aid='';
 $('#exGo').onclick=async()=>{const g=$('#exGo');g.disabled=true;aid=String(Date.now());const arr=cxOf(cpOf(m.id,B.k),cap).concat([{id:aid,t:Date.now(),nota:0,ok:false}]);
  if(!await act(()=>ref.set({mid:m.id,k:B.k,per:P,clase:c,ex:{[cap]:arr}},{merge:true}))){g.disabled=false;return}
  started=true;document.addEventListener('visibilitychange',vis);show();tm=setInterval(tick,250)};
 d.oncancel=e=>{e.preventDefault();if(!started||fin){d.close();return}if(confirm('¿Terminar el examen ahora? Las preguntas sin responder cuentan como incorrectas.')){while(i<Q.length){resp[i]='';i++}finish()}};
 d.addEventListener('close',()=>{clearInterval(tm);document.removeEventListener('visibilitychange',vis);d.oncancel=null;render()},{once:true})}

/* ---------- libro del año y libros de clase ---------- */
const libId=(tipo,c)=>(tipo==='anio'?'anio':SLUG[c])+'_'+P;
const libOf=id=>S.libros.find(x=>x.id===id)||{};
const libClase=id=>{const s=String(id||'').split('_')[0];return Object.keys(SLUG).find(k=>SLUG[k]===s)||''};
const capsOf=id=>S.capitulos.filter(x=>x.lib===id).sort((a,b)=>n0(a.n)-n0(b.n)||(a.fecha||'').localeCompare(b.fecha||''));
const progOf=(mid,cid)=>S.libprog.find(x=>x.id===mid+'_'+cid)||{};
const canBook=(tipo,c)=>admin||can('secretaria')||(tipo==='clase'&&canMark(c));
const exOk=(cap,pr,m)=>!(cap.ex||[]).filter(q=>q.q).length||!!(pr.ex&&pr.ex.ok)||!!(pr.fis&&pr.fis.nota!=null&&pr.fis.nota!==''&&n0(pr.fis.nota)>=minDe(m));
const actHas=cap=>(cap.act||[]).filter(Boolean).length||okFiles(cap.actA).length;
const actOk=(cap,pr)=>!actHas(cap)||!!(pr.act&&pr.act.modo);
const capDone=(cap,m)=>{const pr=progOf(m.id,cap.id);return exOk(cap,pr,m)&&(actOk(cap,pr)||!!libEst(m.id,cap.lib).eval)};
function exState(cap,pr,m){const e=pr.ex||{},fi=pr.fis||{};const ok=exOk(cap,pr,m);
 return `${e.intentos?`<p>Tu mejor nota: <b class="${e.ok?'plus':'minus'}">${h(e.mejor??e.nota)}</b> de 20 (${e.intentos} ${e.intentos===1?'intento':'intentos'})</p>`:''}${fi.nota!=null&&fi.nota!==''?`<p>Examen en físico: <b>${h(fi.nota)}</b></p>`:''}${ok?'<span class="tag ok" style="justify-self:start">Examen aprobado</span>':`<button class="pri" data-act="capex" data-id="${h(cap.id)}" style="justify-self:start">${e.intentos?'Volver a dar el examen':'Comenzar examen del capítulo '+h(cap.n)}</button>`}`}
function renderBook(el,tipo,c){if(!el)return;if(tipo==='clase'&&cK(c)){renderLibArch(el,c);return}const id=libId(tipo,c),L=libOf(id),caps=capsOf(id),ed=canBook(tipo,c),t=hoy();
 const m=actor(),lid=!!myLider()||admin,vis=caps.filter(x=>ed||!x.fecha||x.fecha<=t),nom=tipo==='anio'?'Libro del año '+P:'Libro de la clase '+c;let prev=true,nd=0;const evm=m?libEst(m.id,id):{};
 const cards=vis.map(cap=>{const pr=m?progOf(m.id,cap.id):{};const fut=cap.fecha&&cap.fecha>t;const open=ed||(lid&&!m)||(!!m&&(prev||!!evm.eval));const done=m?capDone(cap,m):false;if(m){if(done)nd++;prev=prev&&done}
  const media=okFiles(cap.media),imgs=media.filter(a=>a.url.startsWith('data:image/')),fls=media.filter(a=>!a.url.startsWith('data:image/'));
  const aQ=(cap.act||[]).filter(Boolean),aA=okFiles(cap.actA),xQ=(cap.ex||[]).filter(q=>q.q),pa=pr.act||{};
  const tag=fut?`<span class="tag p">Se publica el ${h(fD(cap.fecha,{day:'numeric',month:'short'}))}</span>`:m?(done?'<span class="tag ok">Completado</span>':open?'<span class="tag p">En curso</span>':'<span class="tag">Bloqueado</span>'):'';
  const body=`${cap.txt?`<p class="captx">${h(cap.txt)}</p>`:''}${imgs.map(a=>`<img class="capimg" src="${h(a.url)}" alt="">`).join('')}${fls.length?`<div class="acts">${fls.map(fileA).join('')}</div>`:''}
  ${aQ.length||aA.length?`<div class="capb"><b>Actividad del capítulo ${h(cap.n)}</b><p class="note" style="margin:0">Se puede completar en digital (una pregunta a la vez) o descargar, imprimir y completar en físico.</p><div class="acts">${aA.map(fileA).join('')}${m&&aQ.length&&!pa.modo?`<button class="sm pri" data-act="capact" data-id="${h(cap.id)}">Responder en digital (${aQ.length})</button>`:''}${m&&!pa.modo?`<button class="sm" data-act="capfis" data-id="${h(cap.id)}">Completaré en físico</button>`:''}</div>${m&&pa.modo?`<span class="tag ok" style="justify-self:start">${pa.modo==='digital'?'Actividad respondida en digital':pa.rec?'Actividad en físico recibida':'Actividad en físico: ya se avisó al director'}</span>`:''}</div>`:''}
  ${xQ.length?`<div class="capb"><b>Examen del capítulo ${h(cap.n)}</b><p class="note" style="margin:0">${xQ.length} preguntas, ${n0(cap.tiempo)||5} minutos, nota sobre 20. Aparece una pregunta a la vez. El examen no se descarga: también se puede dar en físico con el director.</p>${m?exState(cap,pr,m):''}</div>`:''}
  ${ed?`<div class="acts"><button class="sm" data-act="capedit" data-id="${h(cap.id)}">Editar capítulo</button><button class="sm" data-act="capav" data-id="${h(cap.id)}">Ver avance y notas</button></div>`:''}`;
  const lock=`<p class="note" style="margin:0">${m?'Se abre cuando completes el capítulo anterior: su actividad y su examen aprobado.':'Inicia sesión con tu usuario para leer el capítulo y dar el examen.'}</p>`;
  return `<div class="cap ${done?'done':open?'':'lock'}"><div class="caph"><span class="capn">${h(cap.n)}</span><div><h3>${h(cap.titulo||'Capítulo '+cap.n)}</h3>${cap.fecha&&!fut?`<span class="note">Desde el ${h(fD(cap.fecha))}</span>`:''}</div>${tag}</div>${open?body:lock}</div>`});
 el.innerHTML=`<div class="libw"><div class="libc">${okUrl(L.img)?`<img src="${h(L.img)}" alt="Portada de ${h(L.titulo||nom)}">`:`<div class="libph">${h(L.titulo||nom)}</div>`}${okUrl(L.imgF)?`<span class="note">Libro físico</span><img src="${h(L.imgF)}" alt="Portada del libro físico">`:''}${m&&vis.length?`<div><div class="track"><i style="width:${nd/vis.length*100}%"></i></div><span class="note">${nd} de ${vis.length} capítulos completados</span></div>`:''}</div>
 <div><span class="tag p">${h(nom)}</span><h2 class="libt">${h(L.titulo||'Por anunciar')}</h2>${L.autor?`<p class="note" style="margin:4px 0">${h(L.autor)}</p>`:''}${L.desc?`<p style="white-space:pre-wrap">${h(L.desc)}</p>`:''}
 <p class="note" style="white-space:pre-wrap">${L.nota?h(L.nota):`Para pasar al siguiente capítulo hay que completar la actividad y aprobar el examen del anterior. Nota mínima: ${notaMin('Amigo')} (Amigo, Compañero y Explorador) y ${notaMin('Guía')} (Pionero, Excursionista y Guía).`}</p>
 ${libFisH(tipo,c,id)}${tipo==='anio'&&m&&((vis.length&&nd===vis.length)||certGr('anio',m))?certCard('anio',m):''}${ed?`<div class="acts" style="margin:10px 0 14px"><button class="sm" data-act="libedit" data-v="${tipo}" data-c="${h(c||'')}">Editar libro y portada</button><button class="sm pri" data-act="capnew" data-v="${tipo}" data-c="${h(c||'')}">Añadir capítulo</button></div>`:''}
 <div class="caps">${cards.join('')||empty(ed?'Añade el primer capítulo con su fecha de publicación.':'Aún no hay capítulos publicados.')}</div></div></div>`}
function openLib(tipo,c){const id=libId(tipo,c),L=libOf(id),f=$('#edf');
 f.innerHTML=`<h3>${tipo==='anio'?'Libro del año '+h(P):'Libro de la clase '+h(c)+' ('+h(P)+')'}</h3><label for="lbT">Nombre del libro<input id="lbT" value="${h(L.titulo)}"></label><label for="lbA">Autor<input id="lbA" value="${h(L.autor)}"></label><label for="lbD">Descripción<textarea id="lbD">${h(L.desc)}</textarea></label><label for="lbN">Nota para los lectores (si la dejas vacía se usa el aviso de siempre)<textarea id="lbN">${h(L.nota||'')}</textarea></label>
 <label for="lbI">Portada del libro virtual (foto o imagen)<input id="lbI" type="file" accept="image/*"></label>${okUrl(L.img)?'<label class="ck"><input type="checkbox" id="lbK" checked>Mantener la portada actual</label>':''}<label for="lbIF">Portada del libro físico (el impreso)<input id="lbIF" type="file" accept="image/*"></label>${okUrl(L.imgF)?'<label class="ck"><input type="checkbox" id="lbKF" checked>Mantener la portada del físico actual</label>':''}
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]');sb.disabled=true;let img=$('#lbK')&&!$('#lbK').checked?'':(L.img||''),imgF=$('#lbKF')&&!$('#lbKF').checked?'':(L.imgF||'');const fl=$('#lbI').files[0],fF=$('#lbIF').files[0];if(fl){const u=await up(await shrink(fl,1200));if(u)img=u}if(fF){const u=await up(await shrink(fF,1200));if(u)imgF=u}sb.disabled=false;
  if(await act(()=>db.doc('libros/'+id).set({titulo:$('#lbT').value.trim(),autor:$('#lbA').value.trim(),desc:$('#lbD').value.trim(),nota:$('#lbN').value.trim(),img,imgF,tipo,clase:c||'',per:P},{merge:true}))){$('#ed').close();toast('Libro guardado.')}};
 dlgClean(f);$('#ed').showModal()}
function openCap(tipo,c,cid){const cap=S.capitulos.find(x=>x.id===cid)||{},lib=cap.lib||libId(tipo,c);const C={n:cap.n||capsOf(lib).length+1,fecha:cap.fecha||hoy(),tiempo:cap.tiempo||5,...cap};let Q=(cap.ex||[]).map(q=>({...q}));const f=$('#edf');
 f.innerHTML=`<h3>${cid?'Editar':'Nuevo'} capítulo</h3><div class="cols"><label for="cpN">Número<input id="cpN" type="number" min="1" value="${h(C.n)}"></label><label for="cpD">Se publica el<input id="cpD" type="date" value="${h(C.fecha)}"></label></div>
 <label for="cpT">Título<input id="cpT" value="${h(C.titulo)}" placeholder="Capítulo 1"></label><label for="cpX">Resumen o lectura del capítulo<textarea id="cpX">${h(C.txt)}</textarea></label>
 ${filesUI('media',C.media,'Imágenes, audios, videos o archivos del capítulo')}
 <h4 style="margin:6px 0 0">Actividad</h4><label for="cpAQ">Preguntas de la actividad (una por línea; se responden una por una)<textarea id="cpAQ" style="min-height:80px">${h((C.act||[]).join('\n'))}</textarea></label>${filesUI('actA',C.actA,'Archivo de la actividad (para descargar e imprimir)')}
 <h4 style="margin:6px 0 0">Examen (una pregunta a la vez, nota sobre 20)</h4><label for="cpTm">Tiempo para el examen (minutos)<input id="cpTm" type="number" min="1" value="${h(C.tiempo)}"></label>
 <div id="cqL" class="list"></div><div class="acts"><button type="button" class="sm" id="cqAdd">+ Pregunta</button><button type="button" class="sm" id="cqEq">Repartir 20 puntos por igual</button><button type="button" class="sm" id="cqDf">Repartir según dificultad</button></div><p class="note" id="cqTot" style="margin:0"></p>
 <div class="acts" style="justify-content:space-between"><span>${cid?'<button type="button" class="dan" id="edDel">Eliminar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar capítulo</button></span></div>`;
 const sync=()=>f.querySelectorAll('.cqr').forEach((r,i)=>r.querySelectorAll('[data-q]').forEach(x=>{if(Q[i])Q[i][x.dataset.q]=x.value}));
 const tot=()=>{const s=Q.reduce((a,q)=>a+n0(q.pts),0);$('#cqTot').textContent=Q.length?`${Q.length} preguntas, ${r1(s)} puntos en total. La nota final se calcula sobre 20.`:''};
 const draw=()=>{$('#cqL').innerHTML=Q.map((q,i)=>`<div class="cqr"><div class="price"><b>Pregunta ${i+1}</b><button type="button" class="sm dan" data-qdel="${i}">Quitar</button></div><textarea data-q="q" style="min-height:56px" placeholder="Escribe la pregunta">${h(q.q)}</textarea><div class="cols">${['a','b','c','d'].map(k=>`<input data-q="${k}" value="${h(q[k])}" placeholder="Opción ${k.toUpperCase()}" aria-label="Opción ${k.toUpperCase()}">`).join('')}</div><div class="cols"><label>Respuesta correcta<select data-q="ok">${opts(['A','B','C','D'],q.ok||'A')}</select></label><label>Dificultad<select data-q="dif">${opts(['Fácil','Media','Difícil'],q.dif||'Fácil')}</select></label><label>Puntos<input data-q="pts" type="number" min="0" step="0.5" value="${h(q.pts??'')}"></label></div></div>`).join('')||'<p class="note">Sin preguntas todavía.</p>';tot()};
 f.oninput=e=>{if(e.target.dataset.q){sync();if(e.target.dataset.q==='pts')tot()}};f.onchange=f.oninput;
 f.onclick=e=>{const d=e.target.closest('[data-qdel]');if(d){sync();Q.splice(+d.dataset.qdel,1);draw()}};
 $('#cqAdd').onclick=()=>{sync();Q.push({q:'',a:'',b:'',c:'',d:'',ok:'A',dif:'Fácil',pts:''});draw();const t=f.querySelectorAll('.cqr textarea');if(t.length)t[t.length-1].focus()};
 $('#cqEq').onclick=()=>{sync();Q.forEach(q=>q.pts=r1(20/Q.length));draw()};
 $('#cqDf').onclick=()=>{sync();const w={'Fácil':1,'Media':2,'Difícil':3};const s=Q.reduce((a,q)=>a+(w[q.dif]||1),0);Q.forEach(q=>q.pts=r1((w[q.dif]||1)*20/s));draw()};
 draw();
 f.onsubmit=async e=>{e.preventDefault();sync();const ex=Q.filter(q=>String(q.q||'').trim()&&q.a&&q.b).map(q=>({q:q.q.trim(),a:q.a||'',b:q.b||'',c:q.c||'',d:q.d||'',ok:q.ok||'A',dif:q.dif||'Fácil',pts:n0(q.pts)}));const z=ex.length&&!ex.some(q=>q.pts)?r1(20/ex.length):0;if(z)ex.forEach(q=>q.pts=z);
  const sb=f.querySelector('[type=submit]');sb.disabled=true;
  const d={lib,n:n0($('#cpN').value)||1,fecha:$('#cpD').value,titulo:$('#cpT').value.trim(),txt:$('#cpX').value.trim(),act:$('#cpAQ').value.split('\n').map(s=>s.trim()).filter(Boolean),tiempo:n0($('#cpTm').value)||5,ex,media:await filesGet(f,'media',C.media),actA:await filesGet(f,'actA',C.actA),t:cap.t||Date.now()};
  sb.disabled=false;if(JSON.stringify(d).length>950000){toast('Hay demasiadas fotos en este capítulo. Deja como máximo 4 fotos y sube lo demás como archivo.');return}
  if(await act(()=>cid?db.doc('capitulos/'+cid).set(d):db.collection('capitulos').add(d))){$('#ed').close();toast('Capítulo guardado.')}};
 $('#edX').onclick=()=>$('#ed').close();const del=$('#edDel');if(del)del.onclick=async()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent='¿Seguro? Toca otra vez';return}if(await act(()=>db.doc('capitulos/'+cid).delete())){$('#ed').close();toast('Capítulo eliminado')}};
 dlgClean(f);$('#ed').showModal()}
function openAvance(cid){const cap=S.capitulos.find(x=>x.id===cid);if(!cap)return;const L=libOf(cap.lib),cl=libClase(cap.lib);const ms=S.miembros.filter(x=>pv(x,'unidad')&&(!cl||pv(x,'clase')===cl)).sort(byName);const f=$('#edf');
 f.innerHTML=`<h3>Avance del capítulo ${h(cap.n)}</h3><p class="note">${h(L.titulo||(cl?'Libro de '+cl:'Libro del año'))}${cl?' · clase '+h(cl):''}. Registra la nota del examen dado en físico y marca las actividades en físico que ya recibiste.</p>
 <div class="scroll"><table class="avt"><thead><tr><th>Conquistador</th><th>Actividad</th><th>Examen virtual</th><th>Examen en físico</th></tr></thead><tbody>${ms.map(x=>{const p=progOf(x.id,cid),a=p.act||{},e=p.ex||{},fi=p.fis||{};
  return `<tr><td>${h(short(x.nombre))}</td><td>${a.modo==='digital'?`<details><summary>Digital</summary>${(a.resp||[]).map((r,i)=>`<p class="note" style="margin:4px 0"><b>${i+1}.</b> ${h(r)}</p>`).join('')}</details>`:a.modo==='fisico'?`<label class="ck"><input type="checkbox" data-fr="${h(x.id)}"${a.rec?' checked':''}>Físico recibido</label>`:'—'}</td><td class="num" style="text-align:left">${e.intentos?`${h(e.mejor??e.nota)} <span class="note">(${e.intentos})</span>`:'—'}</td><td><input type="number" min="0" max="20" step="0.5" data-fn="${h(x.id)}" value="${fi.nota!=null?h(fi.nota):''}" aria-label="Nota en físico de ${h(x.nombre)}"></td></tr>`}).join('')||'<tr><td colspan="4" class="note">No hay conquistadores en esta clase.</td></tr>'}</tbody></table></div>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cerrar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]');sb.disabled=true;let n=0;
  const ok=await act(async()=>{for(const i of f.querySelectorAll('[data-fn]')){const mid=i.dataset.fn,p=progOf(mid,cid),old=p.fis&&p.fis.nota!=null?String(p.fis.nota):'';if(i.value===old)continue;const v=i.value===''?null:Math.max(0,Math.min(20,+i.value));
    await db.doc('libprog/'+mid+'_'+cid).update({mid,lib:cap.lib,cap:cid,fis:{nota:v,por:keyN(myKey()),t:Date.now()}});n++;
    if(v!=null){const m=mById(mid);avisar(['m:'+mid],'Nota del examen en físico',`Capítulo ${cap.n}: tu nota es ${v}. ${v>=minDe(m)?'¡Aprobaste! Ya puedes seguir con el siguiente capítulo.':'Necesitas '+minDe(m)+' para aprobar.'}`,cl?'#requisitos':'#libro')}}
   for(const i of f.querySelectorAll('[data-fr]')){const mid=i.dataset.fr,p=progOf(mid,cid);if(!!(p.act&&p.act.rec)===i.checked)continue;await db.doc('libprog/'+mid+'_'+cid).update({mid,lib:cap.lib,cap:cid,act:{rec:i.checked}});n++}});
  sb.disabled=false;if(ok){$('#ed').close();toast(n?'Avance guardado.':'Sin cambios.')}};
 dlgClean(f);$('#ed').showModal()}
/* examen y actividad: una pregunta a la vez */
function openExam(cid){const cap=S.capitulos.find(x=>x.id===cid),m=actor();if(!cap)return;if(!m){toast('Entra con tu usuario de conquistador para dar el examen.');return}
 const Q=(cap.ex||[]).filter(q=>q.q);if(!Q.length)return;const tot=Q.reduce((s,q)=>s+(n0(q.pts)||1),0),secs=Math.max(1,n0(cap.tiempo)||5)*60;let i=0,sc=0,end=0,tm=null,fin=false,started=false;const resp=[],d=$('#exd'),b=$('#exb');
 const tick=()=>{const r=Math.max(0,Math.round((end-Date.now())/1000));const e=$('#exT');if(e){e.textContent=Math.floor(r/60)+':'+pad(r%60);e.classList.toggle('poco',r<=30)}if(r<=0)finish()};
 const show=()=>{const q=Q[i];let pick='';b.innerHTML=`<div class="exh"><b>Examen · capítulo ${h(cap.n)}</b><span class="extm" id="exT"></span></div><div class="track"><i style="width:${i/Q.length*100}%"></i></div><p class="note" style="margin:0">Pregunta ${i+1} de ${Q.length} · ${h(n0(q.pts)||1)} ${(n0(q.pts)||1)===1?'punto':'puntos'}</p><h3>${h(q.q)}</h3><div class="vote">${['a','b','c','d'].filter(k=>q[k]).map(k=>`<button type="button" data-xo="${k.toUpperCase()}"><span><b>${k.toUpperCase()})</b> ${h(q[k])}</span></button>`).join('')}</div><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="exN" disabled>${i<Q.length-1?'Siguiente':'Terminar examen'}</button></div>`;tick();
  b.querySelectorAll('[data-xo]').forEach(x=>x.onclick=()=>{pick=x.dataset.xo;b.querySelectorAll('[data-xo]').forEach(y=>y.classList.toggle('on',y===x));$('#exN').disabled=false});
  $('#exN').onclick=()=>{resp[i]=pick;if(pick===String(q.ok||'A'))sc+=n0(q.pts)||1;i++;i<Q.length?show():finish()}};
 async function finish(){if(fin)return;fin=true;clearInterval(tm);const nota=r1(sc/tot*20),min=minDe(m),ok=nota>=min,pr=progOf(m.id,cid),pe=pr.ex||{};
  b.innerHTML=`${avImg(ok?'63':'A13','avres')}<h3>${ok?'¡Aprobaste!':'Esta vez no alcanzó'}</h3><p class="big ${ok?'plus':'minus'}" style="margin:0">${nota} <small class="note">de 20</small></p><p>${ok?'Muy bien. Ya puedes pasar al siguiente capítulo (si completaste la actividad).':`Necesitas ${min} para aprobar. Vuelve a leer el capítulo e inténtalo otra vez.`}</p><p class="note" id="exS">Guardando tu nota…</p><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="exC">Cerrar</button></div>`;
  $('#exC').onclick=()=>d.close();
  const okS=await act(()=>db.doc('libprog/'+m.id+'_'+cid).update({mid:m.id,lib:cap.lib,cap:cid,ex:{nota,ok:ok||!!pe.ok,mejor:Math.max(nota,n0(pe.mejor)),intentos:n0(pe.intentos)+1,resp,t:Date.now()}}));
  const s=$('#exS');if(s)s.textContent=okS?'Tu nota quedó guardada.':'No se pudo guardar la nota. Avísale a tu instructor.'}
 d.oncancel=e=>{e.preventDefault();if(!started||fin){d.close();return}if(confirm('¿Terminar el examen ahora? Las preguntas sin responder cuentan como incorrectas.'))finish()};
 b.innerHTML=`<h3>Examen del capítulo ${h(cap.n)}${cap.titulo?': '+h(cap.titulo):''}</h3><p>${Q.length} preguntas · ${Math.round(secs/60)} minutos · nota sobre 20.</p><p>Aparece una pregunta a la vez y no se puede regresar. Si se acaba el tiempo, el examen se entrega solo. Necesitas <b>${minDe(m)}</b> para aprobar.</p><div class="acts" style="justify-content:flex-end"><button type="button" id="exC">Ahora no</button><button type="button" class="pri" id="exGo">Comenzar</button></div>`;
 $('#exC').onclick=()=>d.close();$('#exGo').onclick=()=>{started=true;end=Date.now()+secs*1000;tm=setInterval(tick,500);show()};
 d.addEventListener('close',()=>{clearInterval(tm);d.oncancel=null},{once:true});d.showModal()}
function openAct(cid){const cap=S.capitulos.find(x=>x.id===cid),m=actor();if(!cap)return;if(!m){toast('Entra con tu usuario de conquistador para responder.');return}
 const Q=(cap.act||[]).filter(Boolean);if(!Q.length)return;let i=0;const resp=[],d=$('#exd'),b=$('#exb');
 const show=()=>{b.innerHTML=`<div class="exh"><b>Actividad · capítulo ${h(cap.n)}</b><span class="note">${i+1} de ${Q.length}</span></div><div class="track"><i style="width:${i/Q.length*100}%"></i></div><h3>${h(Q[i])}</h3><label for="acR">Tu respuesta<textarea id="acR"></textarea></label><div class="acts" style="justify-content:space-between"><button type="button" id="exC">Salir</button><button type="button" class="pri" id="acN">${i<Q.length-1?'Siguiente':'Enviar mis respuestas'}</button></div>`;
  setTimeout(()=>$('#acR').focus(),30);$('#exC').onclick=()=>d.close();
  $('#acN').onclick=async()=>{const v=$('#acR').value.trim();if(!v){toast('Escribe tu respuesta.');return}resp[i]=v;i++;if(i<Q.length){show();return}
   $('#acN').disabled=true;if(await act(()=>db.doc('libprog/'+m.id+'_'+cid).update({mid:m.id,lib:cap.lib,cap:cid,act:{modo:'digital',resp,t:Date.now()}}))){b.innerHTML=`<h3>¡Actividad enviada!</h3><p>Tu instructor podrá ver tus respuestas.${(cap.ex||[]).length?' Ahora puedes dar el examen del capítulo.':''}</p><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="exC">Cerrar</button></div>`;$('#exC').onclick=()=>d.close()}else $('#acN').disabled=false}};
 d.oncancel=null;show();d.showModal()}

/* ---------- tesorería: comprobantes de Yape y datos editables ---------- */
const yp=()=>{const c=S.config||{},y=S.yape||{};return {tesorero:y.tesorero||c.tesorero||'',yape:y.yape||c.yape||'',titular:y.titular||'',qr:okUrl(y.qr)?y.qr:'qr.png',nota:y.nota||''}};
function renderComp(){const box=$('#cpForm');if(!box)return;const kd=apoKids();$('#cpKl').hidden=!kd.length;if(kd.length)fillSelect($('#cpK'),kd.map(x=>`<option value="${h(x.id)}">${h(x.nombre)}</option>`).join(''));const m=actor()||apoKid(),cu=S.cuotas.filter(inP),c=S.config||{};
 const qi=$('#tsQrImg');if(qi&&qi.getAttribute('src')!==yp().qr)qi.setAttribute('src',yp().qr);
 fillSelect($('#cpC'),cu.map(x=>`<option value="${h(x.concepto)}" data-m="${n0(x.monto)}">${h(x.concepto)} (${soles(x.monto)})</option>`).join('')+`<option value="Inscripción regular" data-m="${n0(c.insReg)||25}">Inscripción regular (${soles(n0(c.insReg)||25)})</option><option value="Inscripción plus" data-m="${n0(c.insPlus)||50}">Inscripción plus (${soles(n0(c.insPlus)||50)})</option><option value="Otro" data-m="">Otro pago</option>`);
 if(!$('#cpM').value){const o=$('#cpC').selectedOptions[0];if(o&&o.dataset.m)$('#cpM').value=o.dataset.m}
 box.hidden=!m;$('#cpNo').hidden=!!m;
 $('#cpMine').innerHTML=m?S.miscomp.filter(inP).sort((a,b)=>n0(b.t)-n0(a.t)).map(cpRow).join(''):'';
 if(!can('tesoreria'))return;const cs=S.comprobantes.filter(inP).sort((a,b)=>(a.estado!=='enviado')-(b.estado!=='enviado')||n0(b.t)-n0(a.t)).slice(0,60);
 $('#cpAdm').innerHTML=cs.map(x=>`<div class="cpr">${okUrl(x.img)?`<img class="cpimg" src="${h(x.img)}" alt="Captura del Yape" data-act="cpz" title="Toca para ampliar">`:''}<div><strong>${h(x.nombreM)}</strong><p class="note" style="margin:2px 0">${h(x.concepto)} · ${soles(x.monto)} · ${h(fT(x.t))}</p>${x.nota?`<p class="note" style="margin:2px 0">${h(x.nota)}</p>`:''}<div class="acts">${x.estado==='enviado'?`<button class="sm pri" data-act="cpok" data-id="${h(x.id)}">Aprobar y registrar el pago</button><button class="sm" data-act="cpno" data-id="${h(x.id)}">No es válido</button>`:`<span class="tag ${x.estado==='aprobado'?'ok':'no'}">${x.estado==='aprobado'?'Aprobado':'Rechazado'}</span>${x.estado==='aprobado'?`<button class="sm" data-act="recibo" data-id="${h(x.id)}">Comprobante</button>`:''}`}${owner?` <button class="sm dan" data-act="cpdel" data-id="${h(x.id)}">Eliminar</button>`:''}</div></div></div>`).join('')||empty('No hay comprobantes enviados en '+P+'.')}
function openYape(){if(!can('tesoreria'))return;const Y={...S.yape},v=yp(),f=$('#edf');
 f.innerHTML=`<h3>Datos de Yape de la tesorería</h3><p class="note">Lo ven todos en la pestaña Tesorería. Cámbialos si cambia el tesorero o el número.</p>
 <label for="ypT">Tesorero(a)<input id="ypT" list="ypTl" value="${h(v.tesorero)}"><datalist id="ypTl">${S.lideres.map(l=>`<option>${h(fullN(l))}</option>`).join('')}</datalist></label>
 <div class="cols"><label for="ypN">Número de Yape<input id="ypN" type="tel" value="${h(v.yape)}"></label><label for="ypH">Titular de la cuenta (como sale en Yape)<input id="ypH" value="${h(v.titular)}"></label></div>
 <label for="ypX">Nota (opcional)<input id="ypX" value="${h(v.nota)}" placeholder="Escribe en el mensaje el nombre del conquistador"></label>
 <label for="ypQ">Código QR de Yape (foto)<input id="ypQ" type="file" accept="image/*"></label>${okUrl(Y.qr)?'<label class="ck"><input type="checkbox" id="ypK" checked>Mantener el QR actual</label>':''}
 <fieldset class="fl"><legend>Firma del tesorero para los comprobantes</legend><p class="note" style="margin:0 0 6px">Firma en una hoja blanca con lapicero oscuro y súbele una foto. La app quita el fondo blanco, la recorta y la deja como PNG transparente. Solo la ven los miembros registrados, en sus comprobantes.</p>
 <div id="ypFv" class="ypfv"><span class="note">Cargando…</span></div><label for="ypF">Subir o cambiar la firma<input id="ypF" type="file" accept="image/*"></label><label class="ck" id="ypFdL" hidden><input type="checkbox" id="ypFd">Quitar la firma</label></fieldset>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();let sig=null;
 const fv=$('#ypFv'),showSig=u=>{fv.innerHTML=u?`<img src="${h(u)}" alt="Firma del tesorero">`:'<span class="note">Aún no hay firma.</span>';$('#ypFdL').hidden=!u};
 firmaTes().then(showSig);
 $('#ypF').onchange=async()=>{const fl=$('#ypF').files[0];if(!fl)return;fv.innerHTML='<span class="note">Limpiando la firma…</span>';try{sig=await sigPng(fl);showSig(sig);$('#ypFd').checked=false}catch(x){sig=null;fv.innerHTML='<span class="note">No se pudo leer la imagen. Prueba con otra foto.</span>'}};
 f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]');sb.disabled=true;
  if($('#ypFd')&&$('#ypFd').checked){await act(()=>db.doc('firmas/tesorero').delete());FIRMA=null}else if(sig){if(await act(()=>db.doc('firmas/tesorero').set({img:sig,t:Date.now(),por:keyN(myKey())})))FIRMA={img:sig}}
  let qr=$('#ypK')&&!$('#ypK').checked?'':(Y.qr||'');const fl=$('#ypQ').files[0];if(fl){const u=await up(await shrink(fl,1000));if(u)qr=u}sb.disabled=false;
  if(await act(()=>db.doc('club/yape').update({tesorero:$('#ypT').value.trim(),yape:$('#ypN').value.trim(),titular:$('#ypH').value.trim(),nota:$('#ypX').value.trim(),qr,t:Date.now()}))){$('#ed').close();toast('Datos de Yape guardados.')}};
 dlgClean(f);$('#ed').showModal()}

/* ---------- render de lo nuevo ---------- */
function renderPre(){const sm=sesM();const ban=$('#perBan');if(ban){let t='',c='';if(soloLector()){t='<b>Estás viendo el periodo '+h(P)+', que ya cerró.</b> Puedes mirar el ranking, las investiduras y lo que se hizo, pero no cambiar nada. Cambia al periodo '+h(perAct())+' para participar.'}else if(sm&&preApertura()){t='<b>Aún no inicia el club de conquistadores '+h(P)+'.</b> La apertura es el '+h(fD(aperturaF(),{day:"numeric",month:"long"}))+'. Mientras tanto puedes leer tu libro del año y tu libro de clase, ver tus clases, tus especialidades, tu perfil y responder el reto del día.'}ban.hidden=!t;ban.innerHTML=t}
 document.body.classList.toggle('pre',bloqPre());
 for(const v of ['asistencia','banca','tienda','album']){const s=$('#v-'+v);if(!s)continue;let x=s.querySelector(':scope>.apert');if(bloqPre()){if(!x){x=document.createElement('div');x.className='panel apert';s.prepend(x)}x.innerHTML='<h2>&#9203; Aún no inicia el club de conquistadores</h2><p>'+(v==='asistencia'?'La asistencia':v==='banca'?'La banca':v==='album'?'El álbum':'La tienda')+' se activa con la apertura del club ('+h(fD(aperturaF(),{day:"numeric",month:"long",year:"numeric"}))+'). Espera a la apertura. Mientras tanto puedes leer tus libros, ver tus clases y responder el reto del día.</p>'}else if(x)x.remove()}
 const ac=$('#v-actividades');if(ac){let x=ac.querySelector(':scope>.aperinfo');if(preApertura()&&aperturaF()){if(!x){x=document.createElement('div');x.className='panel tinted aperinfo';ac.prepend(x)}x.innerHTML='<h3>&#127881; Apertura del club '+h(P)+'</h3><p><b>'+h(fD(aperturaF(),{weekday:"long",day:"numeric",month:"long",year:"numeric"}))+'</b>. Ese día empiezan las reuniones de los domingos.</p>'}else if(x)x.remove()}}
/* investidura: el conquistador necesita al menos el 70% de las reuniones programadas del periodo */
const INV_MIN=.7;
function asPorc(m,per){const dias=[...new Set([...S.asdia.filter(d=>perOf(d)===per).map(d=>d.id),...S.asistencia.filter(x=>perOf(x)===per).map(x=>x.fecha)])].filter(f=>f&&f<=hoy()&&!sinClub(f).length);const ok=dias.filter(f=>S.asistencia.some(x=>x.fecha===f&&perOf(x)===per&&x.regs&&x.regs[m.id]&&x.regs[m.id].ll)).length;return {tot:dias.length,ok,p:dias.length?ok/dias.length:1}}
const invHab=m=>asPorc(m,P).p>=INV_MIN;
function renderAsInv(){const s=$('#v-asistencia');if(!s)return;let x=s.querySelector(':scope>.asinv');if(!x){x=document.createElement('div');x.className='panel tinted asinv';s.insertBefore(x,s.querySelector('.head')?s.querySelector('.head').nextSibling:s.firstChild)}
 const m=sesM(),r=m?asPorc(m,P):null;x.innerHTML='<h3>&#127891; Para investirte</h3><p style="margin:0">El conquistador solo puede investirse si tiene al menos <b>el 70% de asistencia</b> a las reuniones programadas del club en el año.'+(r&&r.tot?` Tú vas con <b>${r.ok} de ${r.tot}</b> reuniones (<b>${Math.round(r.p*100)}%</b>): <span class="tag ${r.p>=INV_MIN?'ok':'no'}">${r.p>=INV_MIN?'Vas bien':'Debes llegar a 70%'}</span>`:'')+'</p>'}
/* ---------- certificados: el diseño del club con el nombre y la fecha escritos encima ---------- */
const certK=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const isoL=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const certDe=m=>{const c=pv(m,'clase');return CLASES.indexOf(c)>=3?'cb-13-15':'cb-10-12'};
const certOff=k=>!!((S.config&&S.config.certOff)||{})[certK(k)];
const certGr=(k,m)=>!!m&&S.libros.some(x=>x.id==='cert_'+m.id+'_'+certK(k)+'_'+P);
const CERTS=[['cb-10-12','Clase bíblica de 10 a 12 años'],['cb-13-15','Clase bíblica de 13 a 15 años'],...CLASES.filter(c=>c!=='Agrupada').map(c=>[c,'Libro de la clase '+c]),['anio','Libro del año 2026']];
function certCard(k,m){if(k==='anio'&&String(P)!=='2026')return '';if(certOff(k)&&!owner)return '';return `<div class="certb"><span class="certi">&#127941;</span><div><b>¡Tu certificado!</b><p class="note" style="margin:2px 0 0">Descárgalo para imprimirlo o guardarlo.</p></div><button class="sm pri" data-act="cert" data-k="${h(k)}" data-id="${h(m.id)}">Descargar certificado</button></div>`}
async function certDraw(k,nombre,iso){const im=await new Promise((res,rej)=>{const x=new Image();x.onload=()=>res(x);x.onerror=()=>rej(new Error('No se pudo cargar el diseño del certificado.'));x.src='img/cert/'+certK(k)+'.jpg'}),W=im.naturalWidth,H=im.naturalHeight,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.drawImage(im,0,0,W,H);
 const fam='"Segoe Script","Lucida Handwriting","Brush Script MT",Georgia,serif',d=new Date(iso+'T12:00:00'),mes=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','setiembre','octubre','noviembre','diciembre'][d.getMonth()];
 g.fillStyle='#14213d';g.textAlign='center';g.textBaseline='alphabetic';let fs=Math.round(W*.036);const fn=s=>`italic 700 ${s}px ${fam}`;g.font=fn(fs);while(g.measureText(nombre).width>W*.5&&fs>16){fs-=2;g.font=fn(fs)}
 g.fillText(nombre,W*.602,H*.447);
 const f2=s=>`italic 600 ${s}px ${fam}`;let f3=Math.round(W*.0195);g.font=f2(f3);const y=H*.641,lug=(S.config&&S.config.ciudad)||'Tacna';
 g.fillText(lug,W*.625,y);g.fillText(String(d.getDate()),W*.716,y);while(g.measureText(mes).width>W*.092&&f3>10){f3-=1;g.font=f2(f3)}g.fillText(mes,W*.813,y);g.font=f2(Math.round(W*.0195));g.fillText(String(d.getFullYear()).slice(2),W*.93,y);return cv}
async function certDl(k,m,iso){try{const cv=await certDraw(k,fullN(m),iso||hoy());cv.toBlob(b=>{const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='Certificado '+short(m.nombre)+' '+certK(k)+'.jpg';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)},'image/jpeg',.93);toast('Se descargó tu certificado.')}catch(e){toast(e.message||'No se pudo crear el certificado.')}}
const cbDone=(mid,per)=>S.libros.find(x=>x.id==='cb_'+mid+'_'+per&&x.tipo==='cb');
function renderCbCert(){const s=$('#cbCert');if(!s)return;const m=sesM(),stf=owner||admin||can('director')||can('secretaria')||isInst(),sel=S.libros.filter(x=>x.tipo==='cb'&&String(x.per)===String(P));
 let o='<h3>&#127941; Certificado de la clase bíblica</h3>';
 if(m){const d=certOff(certDe(m))&&!owner?null:cbDone(m.id,P);o+=d?`<div class="certb"><span class="certi">&#127941;</span><div><b>¡Completaste la clase bíblica!</b><p class="note" style="margin:2px 0 0">Tu instructor lo marcó. Descarga tu certificado.</p></div><button class="sm pri" data-act="cert" data-k="${certDe(m)}" data-id="${h(m.id)}" data-f="${h(isoL(n0(d.t)||Date.now()))}">Descargar certificado</button></div>`:'<p class="note">Cuando termines la clase bíblica, tu instructor lo marca y aquí podrás descargar tu certificado.</p>'}
 if(stf){const pen=S.miembros.filter(x=>pv(x,'unidad')&&!cbDone(x.id,P)).sort(byName);
  o+=`<p class="note">Marca a quien completó la clase bíblica de ${h(P)}. Se le avisa y puede descargar su certificado.</p><div class="acts"><select id="cbcM" aria-label="Conquistador"><option value="">Elige al conquistador</option>${pen.map(x=>`<option value="${h(x.id)}">${h(x.nombre)} · ${h(pv(x,'clase')||'sin clase')}</option>`).join('')}</select><button class="sm pri" data-act="cbcdone">Marcar que completó</button></div>`;
  o+=sel.length?`<div class="list" style="margin-top:10px">${sel.map(d=>{const x=mById(d.mid);return x?`<div class="file n"><div><strong>${h(x.nombre)}</strong><small>Completó el ${h(fD(isoL(n0(d.t)||Date.now())))}</small></div><span class="acts"><button class="sm" data-act="cert" data-k="${certDe(x)}" data-id="${h(x.id)}" data-f="${h(isoL(n0(d.t)||Date.now()))}">Certificado</button>${owner||admin||can('director')?`<button class="sm" data-act="cbcdel" data-id="${h(d.id)}">Quitar</button>`:''}</span></div>`:''}).join('')}</div>`:''}
 s.hidden=!m&&!stf;s.innerHTML=o}
/* ---------- el director configura: billetes y pioneros de la asistencia ---------- */
const ASCFG=[['asTe','Llegó temprano'],['asTa','Llegó tarde'],['asB','Trajo su Biblia'],['asPo','Trajo su polo'],['asCu','Trajo su cuadernillo'],['asAm','Invitó a un amigo'],['asAm3','Su amigo vino 3 domingos seguidos'],['asUc','Unidad completa (a cada uno)'],['asTar','Tarea de la clase'],['asCp','Consejero puntual'],['asCfh','Consejero fuera de hora'],['asCf','Consejero faltó sin permiso'],['asFe','Formación excelente'],['asFr','Formación regular'],['asFm','Formación mala'],['asCd','Mala conducta']];
const ASDEF={asTe:15,asTa:5,asB:5,asPo:5,asCu:5,asAm:10,asUc:5,asTar:15,asAm3:100,asCp:5,asCfh:-5,asCf:-10,asFe:15,asFr:5,asFm:-10,asCd:-20};
function openAsCfg(){if(!(admin||can('director')))return;const f=$('#edf'),c=S.config||{};
 f.innerHTML=`<h3>Pioneros de la asistencia</h3><p class="note">Cuántos pioneros da o quita cada cosa. Usa números negativos para quitar. El cambio vale para las asistencias que se registren desde ahora. Lo que ya se guardó no cambia.</p><div class="cols">${ASCFG.map(([k,l])=>`<label for="ac_${k}">${h(l)}<input id="ac_${k}" type="number" step="5" value="${c[k]===undefined||c[k]===null||c[k]===''?ASDEF[k]:n0(c[k])}"></label>`).join('')}</div>
 <div class="acts" style="justify-content:space-between"><button type="button" id="acR">Volver a los valores de siempre</button><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 $('#acR').onclick=()=>ASCFG.forEach(([k])=>{$('#ac_'+k).value=ASDEF[k]});
 f.onsubmit=async e=>{e.preventDefault();const d={};ASCFG.forEach(([k])=>{d[k]=n0($('#ac_'+k).value)});if(await act(()=>db.doc('club/config').set(d,{merge:true}))){$('#ed').close();toast('Pioneros de la asistencia guardados.')}};
 dlgClean(f);$('#ed').showModal()}
const PCG={cb:['Pioneros de la clase bíblica','Cuánto gana cada conquistador por sábado. Se queda guardado y se usa solo en las clases nuevas; al registrar una clase también puedes poner otro valor solo para ese sábado.',[['cbPa','Por asistir'],['cbBi','Por traer su Biblia'],['cbIn','Por invitar a alguien'],['cbMx','Límite del extra (participación, versículo…)']]],
 rt:['Pioneros del reto del día','Cuánto gana quien acierta la pregunta del día y a quien le aprueban la foto del reto de la semana.',[['qPts','Pregunta del día (si acierta)'],['rPts','Reto de la semana con foto (al aprobarlo)']]],
 es:['Pioneros por especialidad completa','Según el puesto en que cada conquistador completa la especialidad.',[['es1','1.º puesto'],['es2','2.º puesto'],['es3','3.º puesto'],['es4','Los demás']]],
 ru:['Pioneros de los retos de unidad','Cuánto gana cada integrante que participó, cuando la directiva aprueba el reto.',[['ruS','Reto de la semana'],['ruA','Reto de todo el año'],['ruN','Traer un nuevo integrante inscrito']]]};
function openPcf(g){if(!(admin||can('director')))return;const f=$('#edf'),[t,p,L]=PCG[g];
 f.innerHTML=`<h3>${t}</h3><p class="note">${p} Lo que ya se guardó no cambia.</p><div class="cols">${L.map(([k,l])=>`<label for="pc_${k}">${h(l)}<input id="pc_${k}" type="number" inputmode="numeric" step="5" min="0" max="1000" required value="${pcf(k)}"></label>`).join('')}</div>
 <div class="acts" style="justify-content:space-between"><button type="button" id="pcR">Volver a los valores de siempre</button><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#edX').onclick=()=>$('#ed').close();$('#pcR').onclick=()=>L.forEach(([k])=>{$('#pc_'+k).value=PCF[k]});
 f.onsubmit=async e=>{e.preventDefault();const d={};L.forEach(([k])=>{d[k]=Math.min(1000,Math.max(0,Math.round(n0($('#pc_'+k).value))))});if(await act(()=>db.doc('club/config').set(d,{merge:true}))){$('#ed').close();toast(t+': guardado.')}};
 dlgClean(f);$('#ed').showModal()}
/* Ajustes: todo lo que da pioneros, junto */
function renderPcfAdm(){let s=$('#pcfAdm');const ok=admin||can('director'),box=$('#v-ajustes');if(!ok||!box){if(s)s.remove();return}
 if(!s){s=document.createElement('div');s.id='pcfAdm';s.className='panel mt';const h1=box.querySelector('.head');h1.insertAdjacentElement('afterend',s);s.style.marginTop='0';s.style.marginBottom='18px'}
 const V=asV(),b=(k,t,d)=>`<div class="file n"><div><strong>${t}</strong><small>${d}</small></div><button type="button" class="sm" data-act="piocfg" data-v="${k}">Configurar</button></div>`;
 const x=`<h3 style="margin-bottom:12px">Cuántos pioneros se ganan</h3><div class="list">${b('rt','Reto del día',`Pregunta del día ${QPTS()} · Reto de la semana con foto ${RPTS()}`)}${b('cb','Clase bíblica del sábado',`Asistir ${pcf('cbPa')} · Biblia ${pcf('cbBi')} · Invitar ${pcf('cbIn')} · Extra hasta ${pcf('cbMx')}`)}${b('es','Especialidad completa',pzTx(esPz()))}${b('ru','Retos de unidad (a cada integrante)',`De la semana ${pcf('ruS')} · De todo el año ${pcf('ruA')} · Nuevo integrante ${pcf('ruN')}`)}${b('as','Asistencia del domingo',`Temprano ${V.te} · Tarde ${V.ta} · Biblia ${V.b} · Polo ${V.po} · Cuadernillo ${V.cu} y más`)}</div>`;
 if(s.dataset.h!==x){s.dataset.h=x;s.innerHTML=x}}
function openBilCfg(){if(!(admin||can('director')))return;const f=$('#edf');
 f.innerHTML=`<h3>Diseño de los billetes</h3><p class="note">Elige el color y, si quieres, una foto para cada billete. Los billetes son de 10, 20, 50, 100, 200, 500 y 1000 pioneros.</p>${BTN.map(v=>`<div class="bilrow"><div class="bilpv" data-p="${v}">${bill(v)}</div><label for="bc_${v}">Color<input type="color" id="bc_${v}" value="${h(bcol(v).length===7?bcol(v):'#2f7fa3')}"></label><label for="bi_${v}">Foto del billete de ${v}<input type="file" id="bi_${v}" accept="image/*"></label>${bcf(v).img?`<label class="ck"><input type="checkbox" id="bk_${v}" checked>Mantener la foto actual</label>`:''}</div>`).join('')}
 <div class="acts" style="justify-content:space-between"><button type="button" id="bcR">Volver al diseño de siempre</button><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 $('#bcR').onclick=async()=>{if(await act(()=>db.doc('club/config').update({billetes:firebase.firestore.FieldValue.delete()}))){$('#ed').close();toast('Billetes como al inicio.')}};
 f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]');sb.disabled=true;const out={};
  for(const v of BTN){const o={c:$('#bc_'+v).value};let img=bcf(v).img||'';if($('#bk_'+v)&&!$('#bk_'+v).checked)img='';const fl=$('#bi_'+v).files[0];if(fl){const u=await up(await shrink(fl,600));if(u)img=u}if(img)o.img=img;out[v]=o}
  sb.disabled=false;if(await act(()=>db.doc('club/config').set({billetes:out},{merge:true}))){$('#ed').close();toast('Billetes guardados.')}};
 dlgClean(f);$('#ed').showModal()}
function renderCfgBtns(){const ok=admin||can('director');
 const mk=(id,txt,box,fn,before)=>{let b=document.getElementById(id);if(!ok){if(b)b.remove();return}if(!b&&box){b=document.createElement('button');b.type='button';b.id=id;b.className='sm';b.textContent=txt;b.onclick=fn;before?box.insertAdjacentElement('afterend',b):box.insertAdjacentElement('beforebegin',b)}};
 mk('asCfgB','Configurar pioneros',$('#asVals'),openAsCfg,true);
 mk('cbCfgB','Configurar pioneros',$('#cbVn'),()=>openPcf('cb'),true);mk('rtCfgB','Configurar pioneros del reto',$('.qday .head'),()=>openPcf('rt'),true);{const e=$('#rtCfgB');if(e)e.style.marginBottom='14px'}renderPcfAdm();
 const bh=$('#v-banca .head');mk('bilCfgB','Diseño de los billetes',bh,openBilCfg,true);
 if(bh&&$('#bilCfgB')&&$('#asCfgB'))0}
/* director: quiénes pueden usar asistencia, banca y tienda antes de la apertura */
function renderPreLib(){let s=$('#preLib');const ok=(admin||can('director'))&&!!aperturaF()&&preApertura();const box=$('#v-ajustes');if(!ok||!box){if(s)s.remove();return}
 if(!s){s=document.createElement('details');s.id='preLib';s.className='panel';s.style.marginTop='18px';box.appendChild(s)}
 const L=(S.config.preLibres||[]),sel=S.miembros.filter(m=>L.includes(m.id));
 const html=`<summary><b>Habilitar antes de la apertura</b> <span class="tag">${sel.length} habilitado${sel.length===1?'':'s'}</span></summary><p class="note">Hasta el ${h(fD(aperturaF(),{day:'numeric',month:'long'}))} los conquistadores no pueden usar Asistencia, Banca ni Tienda. Marca a los que quieres habilitar desde ya (por ejemplo, para pruebas). El día de la apertura se abre para todos.</p>
 <div class="form"><input id="plQ" placeholder="Buscar por nombre…"></div><div id="plL" class="pllist">${S.miembros.slice().sort(byName).map(m=>`<label class="ck" data-n="${h(String(m.full||m.nombre||'').toLowerCase())}"><input type="checkbox" value="${h(m.id)}"${L.includes(m.id)?' checked':''}>${h(m.full||m.nombre)} <span class="note">${h(pv(m,'unidad')||'')}</span></label>`).join('')}</div><div class="acts"><button type="button" class="pri" id="plG">Guardar</button></div>`;
 if(s.dataset.h===html)return;const op=s.open;s.dataset.h=html;s.innerHTML=html;s.open=op;
 $('#plQ').oninput=e=>{const q=e.target.value.toLowerCase();s.querySelectorAll('#plL label').forEach(l=>l.hidden=!l.dataset.n.includes(q))};
 $('#plG').onclick=async()=>{const ids=[...s.querySelectorAll('#plL input:checked')].map(x=>x.value);if(await act(()=>db.doc('club/config').set({preLibres:ids},{merge:true})))toast(ids.length?'Listo: '+ids.length+' habilitado'+(ids.length===1?'':'s')+' antes de la apertura.':'Listo: nadie habilitado antes de la apertura.')}}
/* espacio para fotos y videos: el Google Drive del club */
let DRC=null;const gb=n=>(n/1073741824).toFixed(n<1073741824?2:1).replace('.',',')+' GB';
async function renderDrvAdm(){let s=$('#drvAdm');const box=$('#v-ajustes');if(!owner||!box||!BK.drive){if(s)s.remove();return}if(s)return;
 s=document.createElement('details');s.id='drvAdm';s.className='panel';s.style.marginTop='18px';box.appendChild(s);s.innerHTML='<summary><b>&#128190; Espacio para fotos y videos (Google Drive)</b> <span class="tag" id="drE"></span></summary><div id="drB"><p class="note">Cargando…</p></div>';
 s.ontoggle=()=>{if(s.open&&!DRC)drvLee()}}
async function drvLee(){try{const d=await db.doc('drvcfg/a').get();DRC=(d.exists&&d.data())||{}}catch(e){$('#drB').innerHTML='<p class="note">No se pudo leer. Prueba otra vez en un momento.</p>';return}drvPinta()}
function drvPinta(m){const c=DRC||{},on=c.on&&BK.drive.vale(c.url),e=$('#drE');e.textContent=on?'Conectado':'No conectado';e.className='tag '+(on?'ok':'');
 $('#drB').innerHTML=`<p class="note">${on?'Los videos, audios, PDF y fotos grandes que suban se guardan en el Google Drive del club y se siguen viendo en la página. Si Drive falla, se guardan como antes.':'Mientras no esté conectado, todo se guarda en la base de datos, como siempre.'}</p>${on?'<div id="drQ"><p class="note">Mirando cuánto espacio queda…</p></div>':''}
 <form class="form" id="drF"><label for="drU">Enlace del programa del club<input id="drU" type="url" placeholder="https://script.google.com/macros/s/…/exec" value="${h(c.url||'')}" required></label><label for="drM">Peso máximo de cada archivo<select id="drM">${[20,50,100,150].map(x=>`<option value="${x}"${x===(+c.max||50)?' selected':''}>${x} MB</option>`).join('')}</select></label><p class="note" id="drT" role="status">${h(m||'')}</p><div class="acts"><button type="submit" class="pri">${on?'Guardar y probar':'Conectar y probar'}</button>${on?'<button type="button" id="drX">Desconectar</button>':''}</div></form>`;
 if(on)BK.drive.estado(c.url).then(q=>{const x=$('#drQ');if(x)x.innerHTML=q.total?`<p><b>${gb(q.usado)}</b> usados de ${gb(q.total)}</p><div class="drvb"><i style="width:${Math.min(100,q.usado/q.total*100).toFixed(1)}%"></i></div>`:`<p><b>${gb(q.usado)}</b> usados</p>`}).catch(x=>{const y=$('#drQ');if(y)y.innerHTML=`<p class="aviso">No se pudo conectar: ${h(x.message)}</p>`});
 const x=$('#drX');if(x)x.onclick=async()=>{if(!x.dataset.s){x.dataset.s=1;x.textContent='¿Desconectar? Toca otra vez';return}if(await act(()=>db.doc('drvcfg/a').set({on:false},{merge:true}))){DRC={...DRC,on:false};BK.drive.olvida();drvPinta('Desconectado: lo nuevo se guarda como antes. Lo que ya está en Drive se sigue viendo.')}};
 $('#drF').onsubmit=async e=>{e.preventDefault();const u=$('#drU').value.trim(),max=+$('#drM').value,t=$('#drT'),sb=e.target.querySelector('[type=submit]');if(!BK.drive.vale(u)){t.textContent='Ese enlace no es del programa del club: empieza con https://script.google.com/macros/s/ y termina en /exec.';return}
  sb.disabled=true;let r='';try{t.textContent='Probando: subir…';const ref='blobs/'+Array.from(crypto.getRandomValues(new Uint8Array(20)),n=>'ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'[n%55]).join(''),tx='Prueba del Club Emanuel '+Date.now(),fl=new File([tx],'prueba.txt',{type:'text/plain'});
   const n=await BK.drive.subir(fl,ref,null,{url:u});try{await db.doc(ref).set({n:fl.name,type:fl.type,size:fl.size,...n,t:Date.now()})}catch(x){BK.drive.anular(ref,n,u).catch(()=>{});throw x}
   t.textContent='Probando: abrir…';const v=await (await BK.drive.leer(ref,'text/plain',null,{url:u})).text();t.textContent='Probando: borrar…';await BK.drive.borrar(ref,u);if(v!==tx)throw new Error('el archivo no volvió igual.');
   await db.doc('drvcfg/a').set({url:u,on:true,max,t:Date.now()});DRC={url:u,on:true,max};BK.drive.olvida();r='¡Conectado! Subir, abrir y borrar funcionan.'}catch(x){t.textContent='No se conectó: '+(x&&x.message||'prueba otra vez.');sb.disabled=false;return}drvPinta(r)}}
function renderCertAdm(){let s=$('#certAdm');if(!owner){if(s)s.remove();return}const box=$('#v-ajustes');if(!box)return;if(!s){s=document.createElement('div');s.id='certAdm';s.className='panel';s.style.marginTop='18px';box.appendChild(s)}
 const off=(S.config&&S.config.certOff)||{},gr=S.libros.filter(x=>x.tipo==='cert'&&String(x.per)===String(P)),ms=S.miembros.slice().sort(byName);
 s.innerHTML=`<h3>&#127941; Certificados</h3><p class="note">Solo tú manejas esto. Desactiva un certificado y los conquistadores dejan de verlo. También puedes otorgar cualquiera a un conquistador sin que haya terminado, o ver cómo queda.</p>
 <div class="list">${CERTS.map(([k,l])=>`<div class="file n"><label class="ck" style="margin:0"><input type="checkbox" data-act="certtog" data-k="${h(k)}"${off[certK(k)]?'':' checked'}>${h(l)}</label><span class="acts"><button type="button" class="sm" data-act="certprev" data-k="${h(k)}">Ver cómo queda</button></span></div>`).join('')}</div>
 <h4 style="margin-top:14px">Otorgar un certificado (${h(P)})</h4><div class="acts"><select id="cgM" aria-label="Conquistador"><option value="">Conquistador</option>${ms.map(x=>`<option value="${h(x.id)}">${h(x.nombre)}</option>`).join('')}</select><select id="cgK" aria-label="Certificado"><option value="">Certificado</option>${CERTS.map(([k,l])=>`<option value="${h(k)}">${h(l)}</option>`).join('')}</select><button type="button" class="sm pri" data-act="certgrant">Otorgar</button></div>
 ${gr.length?`<div class="list" style="margin-top:10px">${gr.map(x=>{const m=mById(x.mid),l=(CERTS.find(c=>certK(c[0])===x.k)||[0,x.k])[1];return `<div class="file n"><div><strong>${h(m?m.nombre:x.mid)}</strong><small>${h(l)}</small></div><button type="button" class="sm" data-act="certgdel" data-id="${h(x.id)}">Quitar</button></div>`}).join('')}</div>`:''}`}
let autoPrepRun=false;
async function autoPrep(){if(!owner||!db||autoPrepRun||!S.miembros.length||!(S.privados||[]).length)return;const T=perAct(),ps=periodos(),i=ps.indexOf(T);if(i<1||((S.config||{}).prepAuto||{})[T])return;autoPrepRun=true;
 try{const from=ps[i-1];
  if(S.miembros.some(m=>m.p&&m.p[T]&&(m.p[T].unidad||m.p[T].clase))){await db.doc('club/config').set({prepAuto:{[T]:Date.now()}},{merge:true});return}
  const rango=u=>{const t=String((S.unidades.find(x=>x.nombre===u)||{}).edad||'').match(/(\d+)(?:\D+(\d+))?/);return t?[+t[1],+(t[2]||t[1])]:null},cabe=(r,e)=>!!r&&e>=r[0]&&e<=r[1];
  const unidadPor=(m,u)=>{const nac=priv(m.id).nac;if(!nac)return u;const e=+T-(+String(nac).slice(0,4));if(!(e>0))return u;if(cabe(rango(u),e))return u;const g=UGEN(u),c=unidades().filter(x=>UGEN(x)===g&&cabe(rango(x),e)&&!uLlena(x,T,m.id));return c.length?c.sort((x,y)=>asMs(x,T).length-asMs(y,T).length)[0]:u};
  let n=0;for(const m of S.miembros){const u=pvAt(m,'unidad',from),c=pvAt(m,'clase',from);if(!u&&!c)continue;const nc=nextCl(m,c,T),nu=u?unidadPor(m,u):u;
   await db.doc('miembros/'+m.id).set({p:{[T]:{unidad:nu,clase:nc,saldo:0}}},{merge:true});n++}
  await db.doc('club/config').set({prepAuto:{[T]:Date.now()}},{merge:true});toast('Se preparó el periodo '+T+' solo: '+n+' conquistadores subieron de clase y, si les tocaba por edad, de unidad.')}
 catch(e){console.warn('autoPrep',e);autoPrepRun=false}}
function renderPerAdm(){let s=$('#perAdm');const ok=owner||admin||can('director'),box=$('#v-ajustes'),old=periodos().filter(x=>String(x)<perAct());if(!ok||!box||!old.length){if(s)s.remove();return}if(!s){s=document.createElement('div');s.id='perAdm';s.className='panel';s.style.marginTop='18px';box.appendChild(s)}
 s.innerHTML=`<h3>&#128274; Periodos cerrados</h3><p class="note">Cuando empieza un periodo nuevo, el anterior queda solo para mirar: nadie puede comprar ni editar. Aquí puedes dejar abierta solo la parte de las clases para que los conquistadores terminen sus requisitos.</p>${old.map(per=>`<label class="ck"><input type="checkbox" data-act="habcl" data-per="${h(per)}"${String((S.config||{}).habClases||'').split(',').map(x=>x.trim()).includes(String(per))?' checked':''}>Dejar abiertas las clases de ${h(per)}</label>`).join('')}`}
let autoInvRun=false;
async function autoInv(){if(!owner||!db||autoInvRun||!S.miembros.length||!(S.investidura||[]).length)return;const T=perAct(),ps=periodos(),ix=ps.indexOf(T),pa=(S.config||{}).prepAuto||{};if(ix<1||!pa[T]||pa['inv'+T])return;autoInvRun=true;const from=ps[ix-1];
 try{let n=0;for(const m of S.miembros){const o=m.p&&m.p[T];if(!o||!o.clase||o.clase==='Agrupada')continue;const nc=nextCl(m,pvAt(m,'clase',from),T);if(CLASES.indexOf(nc)>CLASES.indexOf(o.clase)){await db.doc('miembros/'+m.id).set({p:{[T]:{clase:nc}}},{merge:true});n++}}
  await db.doc('club/config').set({prepAuto:{['inv'+T]:Date.now()}},{merge:true});if(n)toast(n+' conquistadores se corrigieron de clase en '+T+' según su última investidura.')}catch(e){console.warn('inv',e);autoInvRun=false}}
let autoAgrRun=false;
async function autoAgr(){if(!owner||!db||autoAgrRun||!(S.privados||[]).length||!S.miembros.length)return;const T=perAct();if(((S.config||{}).prepAuto||{})['agr'+T]||!((S.config||{}).prepAuto||{})[T])return;autoAgrRun=true;
 try{let n=0;for(const m of S.miembros){const o=m.p&&m.p[T];if(!o||!o.clase||o.clase==='Agrupada')continue;const nac=priv(m.id).nac;if(nac&&(+T-(+String(nac).slice(0,4)))>=16){await db.doc('miembros/'+m.id).set({p:{[T]:{clase:'Agrupada'}}},{merge:true});n++}}
  await db.doc('club/config').set({prepAuto:{['agr'+T]:Date.now()}},{merge:true});if(n)toast(n+' conquistadores de 16 años o más pasaron a la clase Agrupada.')}catch(e){console.warn('agr',e);autoAgrRun=false}}
function renderBilGal(){const box=$('#v-banca');if(!box)return;let s=$('#bilGal');if(!s){s=document.createElement('details');s.id='bilGal';s.className='panel';s.style.marginTop='18px';s.innerHTML=`<summary style="cursor:pointer;font-weight:800">Así son los billetes del club (anverso y reverso)</summary><div class="bilg">${BTN.map(v=>`<figure><img loading="lazy" src="img/bill/${v}.jpg" alt="Billete de ${v} pioneros, anverso"><img loading="lazy" src="img/bill/${v}b.jpg" alt="Billete de ${v} pioneros, reverso"></figure>`).join('')}</div>`;box.appendChild(s)}}
function renderNuevo(){for(const fn of [saludMig,renderBilGal,autoInv,autoAgr,renderPerAdm,autoPrep,renderCertAdm,renderPreLib,renderDrvAdm,renderAlb,renderFpRev,renderCfgBtns,renderVis,claveSync,renderCbCert,renderAsInv,renderPre,()=>renderBook($('#lbBody'),'anio'),()=>renderBook($('#rqLib'),'clase',st.rqClase||CLASES[0]),renderComic,renderPlanes,renderCumples,insSync,autoAvisos,renderPlanEsp,renderEspMes,renderCarp,renderConc,uAuto,renderMsgs,renderAvisos,renderComp,renderRkEv,renderPerfil,renderFam,()=>guGo(),()=>renderInsc(S.config||{}),renderEsCat,renderCfBox])try{fn()}catch(e){console.error(e)}}

/* ---------- consejeros: solo su unidad ---------- */
const consU=()=>{const l=myLider();return l&&perms().includes('consejero')?(l.unidad||''):''};
const canUnit=u=>admin||can('secretaria')||(!!consU()&&consU()===u);
function openMemCons(id){const x=mById(id);if(!x)return;if(admin){openEd('miembros',id);return}if(!canUnit(pv(x,'unidad')))return;const f=$('#edf');
 f.innerHTML=`<h3>Editar a ${h(x.nombre)}</h3><p class="note">Como consejero(a) puedes editar a los integrantes de tu unidad.</p>
 <label for="mcN">Nombre completo<input id="mcN" value="${h(fullN(x))}"></label><label for="mcC">Clase (${h(P)})<select id="mcC">${opts(['',...CLASES],pv(x,'clase'))}</select></label>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 f.onsubmit=async e=>{e.preventDefault();const n=$('#mcN').value.trim();if(!n)return;if(await act(async()=>{await db.doc('miembros/'+id).update({nombre:n});await updM(id,{clase:$('#mcC').value})})){$('#ed').close();toast('Datos guardados.')}};
 $('#edX').onclick=()=>$('#ed').close();dlgClean(f);$('#ed').showModal()}

/* ---------- reto del día: una pregunta bíblica y un reto con foto ---------- */
const QPTS=()=>pcf('qPts'),RPTS=()=>pcf('rPts'); /* se cambian en Configurar pioneros */
const seedSh=(n,seed)=>{const a=[...Array(n).keys()];let x=(seed>>>0)||1;for(let i=n-1;i>0;i--){x=(Math.imul(x,1103515245)+12345)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function qBank(){if(qBank.c&&qBank.k===S.quiz.length)return qBank.c;const seen=new Set(),out=[];
 S.quiz.slice().sort((a,b)=>String(a.id).localeCompare(String(b.id))).forEach(q=>{if(!q.q)return;const k=norm(q.q);if(seen.has(k))return;seen.add(k);out.push({id:q.id,q:q.q,a:q.a,b:q.b,c:q.c,d:q.d,ok:String(q.ok||'A'),tema:q.tema||''})});
 (window.PREG_BIBLIA||[]).forEach((r,i)=>{const k=norm(r[0]);if(seen.has(k))return;seen.add(k);const ord=seedSh(4,i*7+3),o={id:'b'+String(i+1).padStart(3,'0'),q:r[0],tema:r[5]||'Biblia'};ord.forEach((src,j)=>{o['abcd'[j]]=r[1+src];if(src===0)o.ok='ABCD'[j]});out.push(o)});
 qBank.c=out;qBank.k=S.quiz.length;return out}
const yr=()=>+hoy().slice(0,4);
const dayQ=()=>{const B=qBank();if(!B.length)return null;const p=seedSh(B.length,yr());return B[p[dayN()%B.length]]};
const rtSem=()=>Math.floor((dayN()+3)/7);
const rtSemF=()=>{const d=new Date(hoy()+'T12:00:00');d.setDate(d.getDate()-((d.getDay()+6)%7));return isoD(d)};
const dayR=()=>{const R=window.RETOS_DIA||[];if(!R.length)return '';const p=seedSh(R.length,yr()*3+1);return R[p[rtSem()%R.length]]};
const QSEG=10;
function qdTick(){clearInterval(st.qdIv);const w=$('#qdT');if(!w)return;const q=dayQ(),who=buyer(),f=hoy();if(!q||!who)return;const t0=+ls('club-qd-'+who.id+'-'+f)||0;if(!t0)return;st.qdIv=setInterval(()=>{const w=$('#qdT');if(!w){clearInterval(st.qdIv);return}const left=QSEG-(Date.now()-t0)/1000;if(left<=0){clearInterval(st.qdIv);qdVence();return}w.firstElementChild.style.width=(left/QSEG*100)+'%';w.lastElementChild.textContent=Math.ceil(left)+' s'},100)}
async function qdVence(){const who=buyer(),q=dayQ(),f=hoy();if(!who||!q)return;const rid=who.id+'_'+f+'_'+q.id;if(S.respuestas.some(x=>x.mid===who.id&&x.fecha===f))return;await act(()=>db.doc('respuestas/'+rid).set({mid:who.id,qid:q.id,fecha:f,op:'-',ok:false,pts:0,tiempo:true,per:P,t:Date.now()}));toast('Se acabó el tiempo. Mañana hay otra pregunta.')}
const canRev=m=>admin||can('secretaria')||isInst()||(!!consU()&&!!m&&consU()===pv(m,'unidad'));
function renderReto(){const box=$('#qDay');if(!box)return;{const e=$('#qdPts');if(e)e.textContent=QPTS()===RPTS()?`Cada respuesta correcta y cada reto aprobado suman ${QPTS()} pioneros.`:`Cada respuesta correcta suma ${QPTS()} pioneros y cada reto aprobado, ${RPTS()}.`}const sbH=albHoyGana(actor());const who=buyer(),kid=actor(),f=hoy(),q=dayQ(),rt=dayR();
 const r=q&&who&&S.respuestas.find(x=>x.id===who.id+'_'+f+'_'+q.id);const ok=q?String(q.ok||'A'):'A';
 const t0=who?+ls('club-qd-'+who.id+'-'+f)||0:0,venc=!r&&t0&&Date.now()-t0>=QSEG*1000,abierta=!r&&!venc&&t0>0;
 const qbr=`<svg viewBox="0 0 120 120" width="128" height="128" aria-hidden="true"><circle cx="60" cy="60" r="57" fill="none" stroke="#e2b100" stroke-width="2"/><circle cx="60" cy="60" r="51" fill="none" stroke="#e2b100" stroke-width="1"/>${Array.from({length:12},(_,k)=>{const t=k*Math.PI/6,r1=k%3?46:42,r2=51;return `<line x1="${(60+Math.sin(t)*r1).toFixed(1)}" y1="${(60-Math.cos(t)*r1).toFixed(1)}" x2="${(60+Math.sin(t)*r2).toFixed(1)}" y2="${(60-Math.cos(t)*r2).toFixed(1)}" stroke="#e2b100" stroke-width="${k%3?1.4:2.4}"/>`}).join('')}<polygon points="60,14 67,53 106,60 67,67 60,106 53,67 14,60 53,53" fill="#f6c244"/><circle cx="60" cy="57" r="5.5" fill="#06382c"/><path d="M57.5 60h5l1.6 12h-8.2z" fill="#06382c"/></svg>`;
 const qlock=q&&!r&&!venc&&!abierta?`<button type="button" class="qdbar qcard" data-act="qopen"><span class="qcp">+${QPTS()} puntos</span>${qbr}<span class="qcb">Pregunta del día</span><span class="qcg"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Toca para girar</span><small>&#9201; Al girarla, tendrás ${QSEG} segundos para responder.</small>${sbH?'<small class="sbhoy">&#127873; ¡Hoy, si aciertas, también ganas un sobre de figuritas!</small>':''}</button>`:'';
 const qc=qlock||(q&&(venc||(r&&r.tiempo))?`<div class="item qd rtq"><span class="tag p">&#10067; Pregunta del día</span><p class="minus" style="font-weight:800">Se acabó el tiempo. Mañana hay otra pregunta.</p></div>`:'')||(q?`<div class="item qd rtq qopen"><div class="price"><span class="tag ok">&#10067; Pregunta del día</span><b>+${QPTS()} <small style="font-size:15px">pioneros</small></b></div><h3>${h(q.q)}</h3>
  <div class="vote">${['A','B','C','D'].filter(k=>q[k.toLowerCase()]).map(k=>{const cls=r?(k===ok?'okk':k===r.op?'bad':''):'';return `<button class="${cls}" data-act="qans" data-id="${h(q.id)}" data-v="${k}"${r?' disabled':''}><span><b>${k})</b> ${h(q[k.toLowerCase()])}</span></button>`}).join('')}</div>
  ${r?`<p class="${r.ok?'plus':'minus'}" style="font-weight:800">${r.ok?`¡Correcto! Ganaste ${h(r.pts)} pioneros.`:'Esta vez no. Mañana hay otra pregunta.'}</p>${r.sobre?`<div class="acts"><b>&#127873; ¡Ganaste un sobre de figuritas!</b><button type="button" class="pri sm" onclick="location.hash='#album'">Ir a canjearlo</button></div>`:''}`:''}${abierta?`<div id="qdT" class="qdt"><i></i><span>${QSEG} s</span></div>`:''}${q.tema?`<span class="note">Tema: ${h(q.tema)}</span>`:''}</div>`:'');
 const mine=kid&&(S.retos||[]).find(x=>x.id===kid.id+'_'+rtSemF());
 const st0=mine?(mine.estado==='aprobado'?`<p class="plus" style="font-weight:800">¡Reto aprobado! Ganaste ${h(mine.pts==null?RPTS():n0(mine.pts))} pioneros.</p>`:mine.estado==='rechazado'?`<p class="minus" style="font-weight:800">No fue aprobado${mine.nota?': '+h(mine.nota):''}. Mañana hay otro reto.</p>`:'<p class="note"><span class="tag p">En revisión</span> Tu consejero revisará tu foto.</p>'):'';
 const rc=rt?`<div class="item qd rtr"><div class="price"><span class="tag p">&#128248; Reto de esta semana</span><b>+${RPTS()} <small style="font-size:15px">pioneros</small></b></div><h3>${h(rt)}</h3>
  ${mine?`${okUrl(mine.img)?`<img class="rtimg" src="${h(mine.img)}" alt="Tu foto del reto">`:''}${st0}`:kid?`<label class="btn pri rtup">&#128247; Subir mi foto<input type="file" accept="image/*" data-retoup hidden></label><p class="note">Solo el conquistador sube su foto. Tu consejero la revisa y, al aprobarla, ganas ${RPTS()} pioneros.</p>`:`<p class="note">Entra con tu usuario de conquistador para subir tu foto.</p>`}</div>`:'';
 box.innerHTML=(qc+rc)||empty('Aún no hay reto ni pregunta para hoy.');qdTick();
 const hoyR=S.respuestas.filter(x=>x.fecha===f&&x.ok);$('#qdHoy').textContent=hoyR.length?`Hoy acertaron la pregunta: ${[...new Set(hoyR.map(x=>short((mById(x.mid)||{}).nombre||'')))].join(', ')}`:'';
 const gal=(S.retos||[]).filter(x=>x.fecha===rtSemF()&&x.estado==='aprobado'&&okUrl(x.img));
 $('#rtGal').innerHTML=gal.length?`<h3>Fotos del reto de esta semana</h3><div class="rtg">${gal.map(x=>{const m=mById(x.mid);return `<figure><img src="${h(x.img)}" alt="Foto de ${h(m?m.nombre:x.nombreM)}"><figcaption>${h(m?short(m.nombre):x.nombreM)}</figcaption></figure>`}).join('')}</div>`:'';
 const pend=(S.retos||[]).filter(x=>x.estado==='enviado'&&canRev(mById(x.mid))).sort((a,b)=>n0(b.t)-n0(a.t));
 const ra=$('#rtAdm');ra.hidden=!pend.length;ra.innerHTML=pend.length?`<h3>Retos por revisar (${pend.length})</h3><p class="note">Al aprobar, el conquistador gana ${RPTS()} pioneros.</p><div class="rtg">${pend.map(x=>{const m=mById(x.mid);return `<figure>${okUrl(x.img)?`<img src="${h(x.img)}" alt="Foto del reto">`:''}<figcaption><b>${h(m?m.nombre:x.nombreM)}</b><small>${h(fD(x.fecha))} · ${h(x.reto||'')}</small><span class="acts"><button class="sm pri" data-act="rtok" data-id="${h(x.id)}">Aprobar</button><button class="sm" data-act="rtno" data-id="${h(x.id)}">No aprobar</button></span></figcaption></figure>`}).join('')}</div>`:''}

/* firma del tesorero: foto -> PNG transparente recortado (fondo claro fuera, trazo oscuro) */
async function sigPng(file){const bm=await createImageBitmap(file);const k=Math.min(1,1400/Math.max(bm.width,bm.height));const W=Math.round(bm.width*k),H=Math.round(bm.height*k);
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.drawImage(bm,0,0,W,H);const im=g.getImageData(0,0,W,H),d=im.data;
 let sum=0;for(let i=0;i<d.length;i+=4)sum+=.299*d[i]+.587*d[i+1]+.114*d[i+2];const bg=Math.min(250,sum/(d.length/4));const th=bg*.82;
 let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,l=.299*d[i]+.587*d[i+1]+.114*d[i+2];let a=l>=th?0:Math.min(255,Math.round((th-l)/th*255*1.8));
  if(a<40)a=0;d[i+3]=a;if(a){const dk=Math.min(1,l/th);d[i]=Math.round(d[i]*dk*.6);d[i+1]=Math.round(d[i+1]*dk*.6);d[i+2]=Math.round(d[i+2]*dk*.6+40*(1-dk));if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
 if(x1<0)throw new Error('vacía');g.putImageData(im,0,0);const p=Math.round(Math.max(x1-x0,y1-y0)*.04)+4;x0=Math.max(0,x0-p);y0=Math.max(0,y0-p);x1=Math.min(W-1,x1+p);y1=Math.min(H-1,y1+p);
 const cw=x1-x0+1,ch=y1-y0+1,s2=Math.min(1,560/cw,220/ch),o=document.createElement('canvas');o.width=Math.round(cw*s2);o.height=Math.round(ch*s2);const og=o.getContext('2d');og.imageSmoothingQuality='high';og.drawImage(cv,x0,y0,cw,ch,0,0,o.width,o.height);return o.toDataURL('image/png')}
let FIRMA;async function firmaTes(){if(FIRMA!==undefined)return FIRMA&&FIRMA.img||'';try{const d=await db.doc('firmas/tesorero').get();FIRMA=d.exists?d.data():null}catch(x){FIRMA=null}return FIRMA&&FIRMA.img||''}
/* ---------- comprobante (recibo) de un pago validado ---------- */
const UNI=['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const DEC=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],CEN=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
function letras(n){n=Math.floor(n);if(n===0)return 'cero';if(n===100)return 'cien';if(n<30)return UNI[n];if(n<100)return DEC[Math.floor(n/10)]+(n%10?' y '+UNI[n%10]:'');if(n<1000)return CEN[Math.floor(n/100)]+(n%100?' '+letras(n%100):'');if(n<1e6){const k=Math.floor(n/1000);return (k===1?'mil':letras(k)+' mil')+(n%1000?' '+letras(n%1000):'')}return String(n)}
const enLetras=v=>{const s=Math.floor(n0(v)),c=Math.round((n0(v)-s)*100),t=letras(s);return t.charAt(0).toUpperCase()+t.slice(1)+' con '+String(c).padStart(2,'0')+'/100 soles'};
const cpNum=x=>String(perOf(x)||P)+'-'+String(x.id).slice(0,6).toUpperCase();
const cpRow=x=>`<div class="file n"><div><strong>${h(x.concepto)} · ${soles(x.monto)}</strong><small>${h(fT(x.t))}${x.estado==='rechazado'&&x.nota?' · '+h(x.nota):''}</small></div><span class="acts"><span class="tag ${x.estado==='aprobado'?'ok':x.estado==='rechazado'?'no':'p'}">${x.estado==='aprobado'?'Validado':x.estado==='rechazado'?'No válido':'Pendiente · en revisión'}</span>${x.estado==='aprobado'?`<button class="sm pri" data-act="recibo" data-id="${h(x.id)}">&#128196; Descargar boleta</button>`:''}</span></div>`;
/* cada pago que registra la tesorería (Yape, efectivo o inscripción) genera su boleta, que también ve el apoderado o el conquistador */
async function cpEmite(pid,p,apo){const ya=(S.comprobantes||[]).find(c=>c.id==='pg'+pid);if(ya)return ya;const ap=apo||((S.apoderados||[]).find(x=>(x.hijos||[]).includes(p.mid))||{}).id||'';
 const d={mid:p.mid,apo:ap,nombreM:p.nombreM||'',concepto:p.concepto||'',monto:n0(p.monto),metodo:p.metodo||'',estado:'aprobado',per:p.per||P,t:p.t||Date.now(),tr:Date.now(),por:keyN(myKey())||'Tesorería',origen:'tesoreria',pid};
 await db.doc('comprobantes/pg'+pid).set(d);return {id:'pg'+pid,...d}}
async function openRecibo(id,ob){const x=ob||[...(S.miscomp||[]),...(S.comprobantes||[])].find(c=>c.id===id);if(!x)return;if(!['aprobado','Pagado'].includes(x.estado)){toast('La boleta aparece cuando la tesorería valida tu pago.');return}
 const m=mById(x.mid),c=S.config||{},club=c.nombre||'Club Emanuel',logo=new URL('logo.png',location.href).href,y=yp();const w0=FIRMA===undefined?window.open('','_blank'):null;if(w0)w0.document.write('<p style="font:16px system-ui;padding:20px">Preparando el comprobante…</p>');const fir=await firmaTes();
 const html=`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Boleta de pago ${h(cpNum(x))} · ${h(club)}</title><style>
 *{box-sizing:border-box}body{font:14px/1.45 system-ui,"Segoe UI",Roboto,Arial,sans-serif;color:#14211b;margin:0;background:#eef2ee}.btns{position:sticky;top:0;display:flex;gap:8px;justify-content:flex-end;padding:10px;background:#1d4d36}.btns button{font:700 14px system-ui;border:0;border-radius:8px;padding:10px 16px;cursor:pointer;background:#e2b100;color:#2a2100}.btns button+button{background:#fff;color:#1d4d36}
 .rc{max-width:720px;margin:24px auto;background:#fff;border:2px solid #1d4d36;border-radius:14px;padding:26px 30px;position:relative;overflow:hidden}
 header{display:grid;grid-template-columns:70px 1fr auto;gap:16px;align-items:center;border-bottom:3px solid #1d4d36;padding-bottom:14px}header img{width:70px;height:70px;object-fit:contain}header h1{margin:0;font-size:20px;color:#1d4d36}header p{margin:2px 0 0;color:#55635b;font-size:12px}
 .no{border:2px solid #1d4d36;border-radius:10px;text-align:center;padding:8px 14px}.no b{display:block;font-size:13px;letter-spacing:.06em;color:#1d4d36}.no span{font-size:18px;font-weight:800;color:#c8102e}
 table{width:100%;border-collapse:collapse;margin-top:16px}td{padding:9px 6px;border-bottom:1px dashed #cfd8d2;vertical-align:top}td:first-child{width:36%;color:#55635b;font-weight:700}.mt{font-size:22px;font-weight:800;color:#1d4d36}
 .ok{position:absolute;right:30px;top:330px;transform:rotate(-14deg);border:4px solid #1f8a4c;color:#1f8a4c;font-weight:900;font-size:26px;padding:4px 16px;border-radius:10px;opacity:.85;letter-spacing:.08em}
 .fir{display:flex;justify-content:center;margin-top:30px;text-align:center;font-size:13px}.fir>div{width:300px}.fir img{display:block;margin:0 auto -14px;max-width:240px;max-height:96px;position:relative}.fir .ln{border-top:1px solid #14211b;padding-top:6px}.fir .sp{height:70px}.nt{margin-top:22px;font-size:11px;color:#7a877f;text-align:center}
 @media print{body{background:#fff}.btns{display:none}.rc{margin:0 auto;border-width:2px}}@media(max-width:560px){.rc{margin:10px;padding:18px}header{grid-template-columns:50px 1fr}.no{grid-column:1/-1}.ok{top:auto;bottom:120px}}
 </style></head><body><div class="btns"><button onclick="print()">Imprimir o guardar en PDF</button><button onclick="close()">Cerrar</button></div>
 <div class="rc"><header><img src="${h(logo)}" alt=""><div><h1>${h(club)}</h1><p>Club de Conquistadores · Iglesia Adventista del Séptimo Día${c.sub?' · '+h(c.sub):''}</p><p>Tesorería del club</p></div><div class="no"><b>BOLETA DE PAGO</b><span>N° ${h(cpNum(x))}</span></div></header>
 <div class="ok">PAGADO</div>
 <table><tr><td>Fecha de pago</td><td>${h(new Date(n0(x.t)).toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric'}))}</td></tr><tr><td>Recibimos de</td><td><b>${h(m?fullN(m):x.nombreM||'')}</b>${m&&pv(m,'unidad')?'<br><small>Unidad '+h(pv(m,'unidad'))+(pv(m,'clase')?' · Clase '+h(pv(m,'clase')):'')+'</small>':''}</td></tr>
 <tr><td>Por concepto de</td><td>${h(x.concepto||'')}</td></tr><tr><td>Medio de pago</td><td>${x.metodo&&x.metodo!=='Yape'?h(x.metodo==='Efectivo'?'Efectivo (pago en físico)':x.metodo):'Yape'+(y.titular?' · a nombre de '+h(y.titular):'')}</td></tr>
 <tr><td>La suma de</td><td class="mt">${soles(x.monto)}</td></tr><tr><td>Son</td><td>${h(enLetras(x.monto))}</td></tr>
 <tr><td>Validado por</td><td>${h(x.por||'Tesorería')}${x.tr?' · '+h(fT(x.tr)):''}</td></tr></table>
 <div class="fir"><div>${fir?`<img src="${fir}" alt="Firma del tesorero">`:'<div class="sp"></div>'}<div class="ln">${h(y.tesorero||'Tesorero(a)')}<br><small>Tesorero(a) del club</small></div></div></div>
 <p class="nt">Boleta interna del club, emitida al validar el pago. No reemplaza a una boleta o factura electrónica de SUNAT.</p></div></body></html>`;
 const w=w0||window.open('','_blank');if(!w){fileDl(html,`comprobante-${cpNum(x)}.html`,'text/html;charset=utf-8');toast('Se descargó tu comprobante. Ábrelo para imprimirlo o guardarlo en PDF.');return}
 w.document.open();w.document.write(html);w.document.close()}

/* ---------- mi perfil ---------- */
function renderPerfil(){const el=$('#pfBox');if(!el)return;const m=actor(),l=m?null:myLider(),on=!!(m||l||owner);
 const tab=$('#pfTab'),btn=$('#pfBtn');if(tab)tab.hidden=!on;if(btn)btn.hidden=!on;
 if(!on){el.innerHTML=empty('Inicia sesión con tu usuario para ver tu perfil.');return}
 if(!m){const ps=perms().map(k=>PERML[k]||k);
  el.innerHTML=`<div class="panel pfh"><div class="pfa">${l?av(l,'xl'):'<span class="av xl">D</span>'}</div><div class="pfi"><span class="pfk">Mi perfil</span><h2>${h(l?fullN(l):'Dirección del club')}</h2><p>${h(l?(l.cargo||l.rol||'Líder'):'Director del club')}</p><div class="chips">${l&&l.unidad?`<span class="chip">Unidad ${h(l.unidad)}</span>`:''}${l&&l.clase?`<span class="chip">${pin(l.clase)}Clase ${h(l.clase)}</span>`:''}${owner?'<span class="chip t">Acceso total</span>':ps.map(p=>`<span class="chip t">${h(p)}</span>`).join('')}</div></div></div>${l?'<div class="panel" id="pfUnif" style="margin-top:16px"><p class="note">Cargando tu uniforme…</p></div>':''}`;if(l)fillUnif($('#pfUnif'),l,1);return}
 const c=pv(m,'clase'),u=pv(m,'unidad'),cu=pv(m,'cargoU'),lg=ulogo(u);
 const esA=S.especialidades.filter(e=>e.mid===m.id),esP=esA.filter(inP);
 const inv=S.investidura.filter(i=>i.mid===m.id&&i.estado==='Investido').sort((a,b)=>String(perOf(a)).localeCompare(String(perOf(b))));
 const pr=c?progreso(m,c):null,advT=c?String((tarjeta(c).find(i=>/^Avanzada/.test(i.s))||{}).s||'').replace(/^Avanzada:?\s*/,''):'';
 const rk=S.miembros.filter(x=>pv(x,'unidad')).sort((a,b)=>rec(b)-rec(a)).findIndex(x=>x.id===m.id)+1;
 const qOk=S.respuestas.filter(r=>r.mid===m.id&&r.ok&&inP(r)).length,rOk=(S.retos||[]).filter(r=>r.mid===m.id&&r.estado==='aprobado'&&inP(r)).length;
 const exs=(S.espexam||[]).filter(x=>x.mid===m.id&&x.nota!=null);
 const byY={};esA.forEach(e=>{const y=perOf(e)||'';(byY[y]=byY[y]||[]).push(e)});
 const bar=(t,v)=>`<div class="row"><span>${t}</span><div class="track"><i style="width:${v*100}%"></i></div><span class="num">${Math.round(v*100)}%</span></div>`;
 el.innerHTML=`<div class="panel pfh" style="--cc:${c?CC[c]:'var(--gold)'}"><div class="pfa">${av(m,'xl')}${lg?`<img class="pful" src="${h(lg)}" alt="Unidad ${h(u)}">`:''}</div><div class="pfi"><span class="pfk">Mi perfil · ${h(P)}</span><h2>${h(fullN(m))}</h2>${cdaB(m.id)}<div class="chips">${u?`<span class="chip">Unidad ${h(u)}</span>`:''}${c?`<span class="chip">${pin(c)}Clase ${h(c)}</span>`:''}${cu?`<span class="chip t">${h(cu)}</span>`:''}</div></div></div>
 ${fpPanel(m)}
 <div class="panel" id="pfUnif" style="margin-bottom:16px"><p class="note">Cargando tu uniforme…</p></div>
 <div class="eskpi pfkp"><div><b>${rec(m)}</b><span>pioneros recolectados en ${h(P)}</span></div><div><b>${sal(m)}</b><span>pioneros para usar en la banca</span></div><div><b>${rk?rk+'°':'—'}</b><span>en el ranking del club</span></div><div><b>${esP.length}</b><span>especialidades en ${h(P)}</span></div><div><b>${inv.length}</b><span>clases obtenidas</span></div></div>
 <div class="grid2" style="align-items:start"><div class="panel"><h3>Mis especialidades conseguidas</h3>${Object.keys(byY).sort((p,q)=>p==='ant'?1:q==='ant'?-1:q.localeCompare(p)).map(y=>{const l=byY[y].slice().sort((p,q)=>String(q.fecha||'').localeCompare(String(p.fecha||'')));return `<h4>${y==='ant'?'Años anteriores':h(y)} · ${l.length}</h4>${y==='ant'?'<p class="note">Registradas en el sistema de la Asociación (SGC).</p>':''}<div class="pfes">${l.map(e=>`<div class="pfe">${espLogo(e.nombre)||areaLogo(e.area)||'<i class="esdot" style="background:var(--line)"></i>'}<div><b>${h(e.nombre)}${e.av?' <small class="tag">Aventureros</small>':''}</b><small>${[e.inst?'con '+h(e.inst):'',e.fecha?h(fD(e.fecha)):'',e.club?'Club '+h(e.club):''].filter(Boolean).join(' · ')}</small></div></div>`).join('')}</div>`}).join('')||empty('Aún no tienes especialidades. ¡Empieza una en “Desarrolla una especialidad conmigo”!')}</div>
 <div class="panel"><h3>Mis clases</h3>${inv.length?`<div class="chips">${inv.map(i=>`<span class="chip">${pin(i.clase)}${h(i.clase)}${i.tipo==='Avanzada'?' (avanzada)':''} · ${h(perOf(i))}</span>`).join('')}</div>`:'<p class="note">Aún no tienes clases investidas.</p>'}
 ${pr?`<h4>Avance de ${h(c)} en ${h(P)}</h4><div class="rows">${bar('Clase regular',pr.reg?pr.regD/pr.reg:0)}${advT?bar('Avanzada',pr.adv?pr.advD/pr.adv:0):''}</div><p class="note">${pr.regD} de ${pr.reg} requisitos regulares${advT?` y ${pr.advD} de ${pr.adv} de la avanzada (${h(advT)})`:''}.</p>`:''}</div></div>
 <div class="grid2" style="align-items:start;margin-top:16px"><div class="panel"><h3>Reto del día y exámenes</h3><div class="stats sm"><div><b>${qOk}</b><span>preguntas acertadas</span></div><div><b>${rOk}</b><span>retos aprobados</span></div></div>${exs.length?`<h4>Exámenes de especialidades</h4><div class="list">${exs.map(x=>`<div class="file n"><div><strong>${h(x.nombre)}</strong><small>${h(fT(x.t))}</small></div><b class="num">${x.nota}/20</b></div>`).join('')}</div>`:''}<a class="btn sm" href="#preguntas" style="margin-top:12px">Ir al reto del día</a></div>
 <div class="panel"><h3>Mis pagos</h3><div class="list">${(S.miscomp||[]).slice().sort((a,b)=>n0(b.t)-n0(a.t)).map(cpRow).join('')||empty('Aún no enviaste comprobantes de Yape.')}</div><a class="btn sm" href="#tesoreria" style="margin-top:12px">Ir a Tesorería</a></div></div>`;fillUnif($('#pfUnif'),m)}

/* ---------- subasta física (en vivo): la directiva sube el precio y vende al que levantó la mano ---------- */
const canSF=()=>admin||can('secretaria');
function sfOpts(pr){const g={};S.miembros.slice().sort(byName).forEach(m=>{const u=pv(m,'unidad')||'Sin unidad';(g[u]=g[u]||[]).push(m)});
 return '<option value="">Elige quién levantó la mano</option>'+Object.keys(g).sort().map(u=>`<optgroup label="${h(u)}">${g[u].map(m=>{const d=dispo(m);return `<option value="${h(m.id)}"${d<pr?' disabled':''}>${h(m.nombre)} · ${d}${d<pr?' (no le alcanza)':''}</option>`}).join('')}</optgroup>`).join('')}
function renderSF(pic){const el=$('#sfList');if(!el)return;const c=canSF(),keep={};el.querySelectorAll('select[id^=sfw_]').forEach(x=>keep[x.id]=x.value);$('#sfNew').hidden=!c;
 const sf=S.subasta.filter(x=>inP(x)&&x.tipo==='fisica'&&x.estado!=='retirada').sort((a,b)=>(a.estado==='vendida')-(b.estado==='vendida')||n0(b.t)-n0(a.t));
 el.innerHTML=sf.map(s=>{const pr=n0(s.precio??s.base),vend=s.estado==='vendida';return `<div class="item sfl${vend?' off':''}"><div class="ic">${pic(s.img,vend?n0(s.monto):pr)}</div><div class="price"><h3>${h(s.titulo)}</h3><span class="tag ${vend?'no':'ok'}">${vend?'Vendido':'En subasta'}</span></div>${s.desc?`<p>${h(s.desc)}</p>`:''}
 <div class="sfp"><b class="num">${vend?n0(s.monto):pr}</b> <small>pioneros${vend?'':' · base '+n0(s.base)}</small></div>
 ${vend?`<p>Se vendió a <b>${h(s.ganador)}</b>; se descontó de su banca como "Gasto en subasta".</p>`:c?`<div class="acts">${[10,20,30].map(n=>`<button type="button" class="sm" data-act="sfup" data-id="${h(s.id)}" data-n="${n}">+${n}</button>`).join('')}<button type="button" class="sm" data-act="sfup" data-id="${h(s.id)}" data-n="-10">−10</button></div>
 <label>Vendido a<select id="sfw_${h(s.id)}">${sfOpts(pr)}</select></label><div class="acts"><button type="button" class="pri" data-act="sfsell" data-id="${h(s.id)}">Vender y descontar</button><button type="button" class="sm" data-act="edit" data-col="subasta" data-id="${h(s.id)}">Editar</button><label class="btn sm">Foto<input type="file" accept="image/*" data-img="subasta/${h(s.id)}" hidden></label><button type="button" class="sm dan" data-act="sfdel" data-id="${h(s.id)}">Quitar</button></div>`:'<p class="note">Levanta la mano para pujar. Solo puedes comprar si te alcanzan tus pioneros.</p>'}</div>`}).join('')||empty(c?'Agrega el primer lote con "Nuevo lote".':'No hay subasta física en este momento.');
 for(const k in keep){const x=$('#'+CSS.escape(k));if(x&&[...x.options].some(o=>o.value===keep[k]&&!o.disabled))x.value=keep[k]}}
function sfNew(){if(!canSF())return;const fm=$('#edf');fm.innerHTML=`<h3>Nuevo lote de subasta física</h3><label>Qué se subasta<input name="titulo" required></label><label>Precio base en pioneros<input name="base" type="number" min="0" step="5" value="50" required></label><label>Descripción (opcional)<textarea name="desc"></textarea></label><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Agregar lote</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();fm.onsubmit=async ev=>{ev.preventDefault();const b=n0(fm.elements.base.value);if(await act(()=>db.collection('subasta').add({tipo:'fisica',titulo:fm.elements.titulo.value.trim(),desc:fm.elements.desc.value.trim(),base:b,precio:b,estado:'abierta',per:P,t:Date.now()}))){$('#ed').close();toast('Lote agregado.')}};$('#ed').showModal()}
async function sfUp(id,n){const s=S.subasta.find(x=>x.id===id);if(!s||!canSF())return;const v=Math.max(n0(s.base),n0(s.precio??s.base)+n);await act(()=>db.doc('subasta/'+id).update({precio:v}))}
async function sfSell(id,b){const s=S.subasta.find(x=>x.id===id);if(!s||!canSF())return;const mid=($('#sfw_'+CSS.escape(id))||{}).value,m=mById(mid),pr=n0(s.precio??s.base);
 if(!m){toast('Elige a quién se le vendió.');return}if(dispo(m)<pr){toast(`A ${short(m.nombre)} no le alcanza: tiene ${dispo(m)} pioneros disponibles.`);return}
 if(!b.dataset.s){b.dataset.s=1;b.textContent=`¿Vender a ${short(m.nombre)} por ${pr}? Toca otra vez`;return}b.disabled=true;
 if(await act(async()=>{await ajustar(m.id,-pr,'Gasto en subasta: '+s.titulo,true);await db.doc('subasta/'+id).update({estado:'vendida',ganador:m.nombre||'',gid:m.id,monto:pr})}))toast(`Vendido a ${short(m.nombre)}: se descontaron ${pr} pioneros.`)}
async function sfDel(id,b){if(!canSF())return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Quitar? Toca otra vez';return}await act(()=>db.doc('subasta/'+id).update({estado:'retirada'}))}
/* ---------- tu unidad: consejería, rincón de unidad, retos de unidad y ranking general ---------- */
const UGEN0={Gaviotas:'F',Cisnes:'F',Panteras:'F',Tigres:'M',Lobos:'M',Leopardos:'M',Pumas:'M'};
const UGEN=u=>{const g=String((S.unidades.find(x=>x.nombre===u)||{}).genero||'');return /^f/i.test(g)?'F':/^mas/i.test(g)?'M':(UGEN0[u]||'X')};
const consDe=u=>S.lideres.filter(l=>l.unidad===u).sort((a,b)=>n0(a.orden)-n0(b.orden)||String(a.nombre).localeCompare(String(b.nombre),'es'));
const telDe=id=>((S.contactos||[]).find(c=>c.id===id)||{}).tel||'';
const myCl=()=>{const m=actor();if(m)return pv(m,'clase')||'';const l=myLider();return l?l.clase||'':''};
const myUnit=()=>{const m=actor();if(m)return pv(m,'unidad')||'';const l=myLider();return l?l.unidad||'':''};
const uCf=(k,d)=>{const v=(S.config||{})[k];return v===undefined||v===null||v===''?d:n0(v)};
const uMin=()=>uCf('uniMin',4),uMax=()=>uCf('uniMax',6),uLid=()=>uCf('uniLid',2);
const uPlazo=()=>String((S.config||{}).uniPlazo||'');
const uLlena=(u,per,mid)=>!!u&&unidades().includes(u)&&asMs(u,per).filter(x=>x.id!==mid).length>=uMax();
const uLlenaT=u=>`La unidad ${u} ya está completa: el máximo es ${uMax()} conquistadores. Elige otra unidad.`;
const uLidLlena=(u,lid)=>!!u&&unidades().includes(u)&&S.lideres.filter(l=>l.unidad===u&&l.id!==lid).length>=uLid();
const uLidT=u=>`La unidad ${u} ya tiene ${uLid()} ${uLid()===1?'líder':'líderes'}, que es el máximo.`;
function uCfgHtml(){if(!owner)return '';return `<div class="panel mt"><h3>&#128273; Reglas de las unidades</h3><p class="note">Solo tú ves y cambias esto. Cuando una unidad llega al máximo, la página ya no deja registrar a nadie más en ella.</p><dl class="kv"><dt>Mínimo</dt><dd>${uMin()} conquistadores</dd><dt>Máximo</dt><dd>${uMax()} conquistadores</dd><dt>Líderes</dt><dd>Hasta ${uLid()} por unidad (${uMax()+uLid()} personas en total)</dd><dt>Plazo</dt><dd>${uPlazo()?'Hasta el '+h(fD(uPlazo(),{day:'numeric',month:'long',year:'numeric'}))+' para llegar al mínimo':'Sin fecha fijada'}</dd></dl><p class="note">${uPlazo()?`Pasado el plazo, cuando entres a la página, las unidades que no lleguen a ${uMin()} se unen solas a la que corresponde: mismo género, con sitio y edades más cercanas. Pasan todos: conquistadores y consejeros.`:'Pon una fecha de plazo y las unidades que no lleguen al mínimo se unirán solas a la que corresponde.'}</p>${(S.config||{}).uniFus?`<p class="aviso">Último cambio (${h(fT(S.config.uniFus.t))}): ${h((S.config.uniFus.fuera||[]).map(x=>x.de+' pasó a '+x.a).join(', '))}. <button type="button" class="sm" data-act="unideshacer">Deshacer</button></p>`:''}<div class="acts"><button type="button" class="sm pri" data-act="unicfg">Editar reglas</button><button type="button" class="sm" data-act="univer">Ver qué unidades se unirían</button></div></div>`}
function openUniCfg(){if(!owner)return;const f=$('#edf');
 f.innerHTML=`<h3>Reglas de las unidades</h3><div class="cols"><label for="ucMi">Mínimo de conquistadores<input id="ucMi" type="number" min="1" max="20" required value="${uMin()}"></label><label for="ucMa">Máximo de conquistadores<input id="ucMa" type="number" min="1" max="20" required value="${uMax()}"></label></div><div class="cols"><label for="ucLi">Máximo de líderes<input id="ucLi" type="number" min="1" max="10" required value="${uLid()}"></label><label for="ucPl">Plazo para llegar al mínimo (opcional)<input id="ucPl" type="date" value="${h(uPlazo())}"></label></div><p class="note">Quienes ya están en una unidad no se mueven aunque pase del máximo.</p><p class="minus" id="ucE" role="alert"></p><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const mi=n0($('#ucMi').value),ma=n0($('#ucMa').value),li=n0($('#ucLi').value);if(mi<1||li<1||ma<mi){$('#ucE').textContent='El máximo no puede ser menor que el mínimo.';return}if(await act(()=>db.doc('club/config').set({uniMin:mi,uniMax:ma,uniLid:li,uniPlazo:$('#ucPl').value},{merge:true}))){$('#ed').close();toast('Reglas de las unidades guardadas.')}};
 dlgClean(f);$('#ed').showModal()}
const ytS=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const bibS=r=>'https://www.biblegateway.com/passage/?search='+encodeURIComponent(r)+'&version=RVR1960';
const VERS={'Isaías 40:31':'Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.','Filipenses 4:13':'Todo lo puedo en Cristo que me fortalece.','Josué 1:9':'Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.','2 Corintios 12:9':'Y me ha dicho: Bástate mi gracia; porque mi poder se perfecciona en la debilidad.','Efesios 6:10':'Por lo demás, hermanos míos, fortaleceos en el Señor, y en el poder de su fuerza.','Proverbios 16:3':'Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.','1 Corintios 16:13':'Velad, estad firmes en la fe; portaos varonilmente, y esforzaos.'};
const CANTICOS=['Himno de los Conquistadores','Fiel Conquistador','Mi Farol','Rumbo a aquel hogar','Por la gracia de Dios','Su gran ley','Caminando voy','Hazme tu siervo','La Ley del Conquistador','Somos conquistadores','Conquistadores en marcha','El Voto del Conquistador'];
/* dinámicas para el rincón de unidad: g = F (damas), M (varones) o X (todas) */
const DINAM=[
 {n:'Nudo humano',g:'X',obj:'Trabajo en equipo y comunicación.',como:'En círculo, cada uno toma con cada mano la mano de dos compañeros distintos que no estén a su lado. Sin soltarse, deben desenredarse hasta formar un círculo. Al final: ¿quién guio?, ¿qué nos ayudó?',mat:'Ninguno'},
 {n:'Lazarillo de confianza',g:'X',obj:'Confianza y cuidado del otro.',como:'En parejas, uno con los ojos vendados y el otro lo guía solo con la voz por un recorrido sencillo. Luego cambian. Cierre con Salmo 32:8.',mat:'Pañoletas para vendar'},
 {n:'Teléfono malogrado bíblico',g:'X',obj:'Escuchar con atención.',como:'El consejero dice al oído un versículo corto; pasa de uno en uno hasta el último, que lo dice en voz alta. Comparan y lo memorizan juntos.',mat:'Un versículo'},
 {n:'Rompecabezas del versículo',g:'X',obj:'Memorizar el versículo de la unidad.',como:'El versículo de la unidad escrito en tarjetas, una palabra por tarjeta. Por tiempos, la unidad lo ordena. Repiten hasta hacerlo en menos de 30 segundos.',mat:'Tarjetas de papel'},
 {n:'¿Quién soy? (personajes bíblicos)',g:'X',obj:'Conocer personajes de la Biblia.',como:'Uno lleva en la frente un papel con un personaje bíblico. Hace preguntas de sí o no hasta adivinar quién es.',mat:'Papeles y cinta'},
 {n:'Telaraña de gratitud',g:'X',obj:'Unidad y agradecimiento.',como:'En círculo, quien tiene el ovillo dice por qué agradece a Dios o a un compañero y lanza el ovillo sin soltar la punta. Se forma una telaraña: "juntos somos más fuertes".',mat:'Un ovillo de lana'},
 {n:'Captura la bandera',g:'M',obj:'Estrategia, velocidad y juego limpio.',como:'Dos equipos, cada uno con una pañoleta-bandera en su campo. Gana quien traiga la bandera del otro sin ser tocado. Cierre: Efesios 6:10, la armadura de Dios.',mat:'Dos pañoletas, conos'},
 {n:'Relevo de nudos',g:'M',obj:'Repasar nudos bajo presión.',como:'En fila, cada uno corre a la soga, hace el nudo que le toca (llano, as de guía, ballestrinque) y vuelve. Gana la unidad más rápida con todos los nudos bien hechos.',mat:'Una soga por equipo'},
 {n:'Rescate en camilla',g:'M',obj:'Primeros auxilios y fuerza en equipo.',como:'Con dos palos y una frazada arman una camilla y trasladan a un "herido" por un recorrido. El consejero revisa que lo lleven con cuidado.',mat:'Dos palos, una frazada'},
 {n:'Torre más alta',g:'M',obj:'Planificar y construir en equipo.',como:'Con periódicos y cinta, la unidad construye en 10 minutos la torre más alta que se sostenga sola. Cierre: la casa sobre la roca (Mateo 7:24).',mat:'Periódicos y cinta'},
 {n:'Reto de fuerza y versículo',g:'M',obj:'Disciplina física y memoria.',como:'Por cada palabra del versículo que digan bien, el equipo hace una sentadilla. Al fallar, el siguiente continúa. Termina cuando todos lo recitan completo.',mat:'Ninguno'},
 {n:'Mímica de historias bíblicas',g:'F',obj:'Creatividad y conocer la Biblia.',como:'En grupos de dos o tres representan sin hablar una historia bíblica (Ester, Rut, Débora, Dorcas); las demás adivinan.',mat:'Papeles con las historias'},
 {n:'Cadena de oración con notas',g:'F',obj:'Orar unas por otras.',como:'Cada una escribe un pedido de oración en un papel, se mezclan y cada una ora por el pedido que le tocó durante la semana.',mat:'Papeles y lapiceros'},
 {n:'Collage de la unidad',g:'F',obj:'Identidad y trabajo en equipo.',como:'Con revistas, colores y fotos arman un afiche que represente a la unidad, su versículo y su lema.',mat:'Revistas, goma, cartulina'},
 {n:'Coreografía del grito',g:'F',obj:'Integración y entusiasmo.',como:'Crean o mejoran el grito de la unidad con movimientos y lo presentan en la formación.',mat:'Ninguno'},
 {n:'Búsqueda del tesoro bíblico',g:'F',obj:'Manejo de la Biblia.',como:'Pistas escondidas con citas bíblicas; cada cita lleva a la siguiente pista. Gana el equipo que llega primero al "tesoro".',mat:'Pistas, Biblias'}];
/* domingos */
const isoD=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return isoD(d)};
const domDesde=s=>{const d=pd(s);d.setDate(d.getDate()+((7-d.getDay())%7));return isoD(d)};
const apertura=y=>{const a=String((S.config||{}).apertura||'');return a.startsWith(String(y))?a:y+'-02-14'};
function rinTrims(){const y=+P,t=new Date(),cy=t.getFullYear(),out=[];
 if(y===cy){const s=new Date(t);s.setDate(t.getDate()-t.getDay());const e=new Date(cy,Math.floor(t.getMonth()/3)*3+3,0);const ds=[];for(let d=new Date(s);d<=e;d.setDate(d.getDate()+7))ds.push(isoD(d));out.push({k:'act',l:'Este trimestre',ds});return out}
 if(y<cy)return out;let f=domDesde(apertura(y));for(let q=1;q<=4;q++){const ds=[];for(let i=0;i<13&&f<=y+'-12-31';i++){ds.push(f);f=addD(f,7)}if(ds.length)out.push({k:'t'+q,l:'Trimestre '+q,ds})}return out}
const rinId=(u,f)=>slugU(u)+'_'+f;
function rinAuto(u,f,i){const cs=consDe(u),ms=S.miembros.filter(m=>pv(m,'unidad')===u).sort(byName),info=S.unidades.find(x=>x.nombre===u)||{};
 const cap=ms.find(m=>pv(m,'cargoU')==='Capitán'),cpl=ms.find(m=>pv(m,'cargoU')==='Capellán'),hs=[...u].reduce((s,c)=>s+c.charCodeAt(0),0);
 const enc=cs.length?cs[i%cs.length]:null,g=UGEN(u),ds=DINAM.filter(d=>d.g==='X'||d.g===g),din=ds[(hs+i*5)%ds.length];
 const can=(i%4===0&&info.cancion)?info.cancion:CANTICOS[(hs+i)%CANTICOS.length],ofn=ms.length?ms[(hs+i)%ms.length]:null;
 return {enc:enc?enc.nombre:'',cap:cap?short(cap.nombre):(info.capitan||''),oi:cpl?short(cpl.nombre)+' (capellán)':(enc?short(enc.nombre)+' (consejero)':''),can,canUrl:'',din:din.n,of:ofn?short(ofn.nombre):'',nota:''}}
const rinGet=(u,f,i)=>{const a=rinAuto(u,f,i),s=(S.uplan||[]).find(x=>x.id===rinId(u,f));return s?{...a,...Object.fromEntries(Object.entries(s).filter(([,v])=>v!==''&&v!=null)),ed:1}:a};
function renderRin(u){const el=$('#unRin');if(!el)return;const ts=rinTrims();if(!ts.length){el.innerHTML=empty('No hay rincón de unidad para este periodo.');$('#unRinSel').innerHTML='';return}
 const restr=!(owner||admin||myLider()),AL=ts.flatMap(t=>t.ds).sort(),nowF=domDesde(hoy()),prevF=AL.filter(x=>x<nowF).pop(),nextF=AL.find(x=>x>nowF),okF=f=>!restr||f===prevF||f===nowF||f===nextF;if(restr){const tt=ts.find(t=>t.ds.some(okF));if(tt)st.rinT=tt.k}
 if(!ts.some(t=>t.k===st.rinT))st.rinT=ts[0].k;const T=ts.find(t=>t.k===st.rinT),ed=canUnit(u),hoyS=hoy();
 $('#unRinSel').innerHTML=ts.length>1&&!restr?`<div class="seg">${ts.map(t=>`<button type="button" class="${t.k===st.rinT?'on':''}" data-act="rint" data-v="${t.k}">${t.l}</button>`).join('')}</div>`:'';
 el.innerHTML=T.ds.map((f,i)=>{if(!okF(f))return '';const p=rinGet(u,f,i),d=DINAM.find(x=>x.n===p.din);const pas=f<hoyS;
  return `<article class="rin${pas?' pas':''}${f===domDesde(hoyS)?' now':''}"><header><b>Domingo ${h(fD(f,{day:'numeric',month:'long'}))}</b>${p.ed?'<span class="tag">Editado</span>':''}${ed?`<button type="button" class="sm" data-act="rined" data-v="${h(u)}" data-f="${f}" data-i="${i}">Editar</button>`:''}</header>
  <dl class="udl"><dt>Encargado</dt><dd>${h(p.enc||'Sin consejero')}${p.cap?` <span class="note">con el capitán ${h(p.cap)}</span>`:''}</dd>
  <dt>Oración inicial</dt><dd>${h(p.oi||'—')}</dd>
  <dt>Cántico</dt><dd><a href="${h(p.canUrl||ytS(p.can+' conquistadores'))}" target="_blank" rel="noopener">&#9654; ${h(p.can)}</a></dd>
  <dt>Dinámica</dt><dd>${d?`<details><summary>${h(d.n)}</summary><p><b>Para qué:</b> ${h(d.obj)}</p><p>${h(d.como)}</p><p class="note">Material: ${h(d.mat)} · <a href="${h(ytS('dinámica '+d.n+' jóvenes'))}" target="_blank" rel="noopener">ver ideas en YouTube</a></p></details>`:h(p.din)}</dd>
  ${dfRin(u,f,i,p,ed)}
  <dt>Oración final</dt><dd>${h(p.of||'—')}</dd>${p.nota?`<dt>Nota</dt><dd>${h(p.nota)}</dd>`:''}</dl></article>`}).join('');
 const g=UGEN(u),ds=DINAM.filter(d=>d.g==='X'||d.g===g);
 if(!DFI)loadDf().then(d=>{if(d&&$('#unRin').dataset.u===u)renderRin(u)});el.dataset.u=u;$('#unDin').innerHTML=dfPanel(u)+`<details><summary>&#128161; Sugerencias de dinámicas para ${g==='F'?'damas':g==='M'?'varones':'la unidad'} (${ds.length})</summary><div class="dins">${ds.map(d=>`<div class="item"><h3>${h(d.n)}</h3><p><b>${h(d.obj)}</b></p><p>${h(d.como)}</p><p class="note">Material: ${h(d.mat)} · <a href="${h(ytS('dinámica '+d.n+' jóvenes'))}" target="_blank" rel="noopener">ideas en YouTube</a></p></div>`).join('')}</div></details>`}
function openRin(u,f,i){if(!canUnit(u))return;const p=rinGet(u,f,+i),cs=consDe(u),ms=S.miembros.filter(m=>pv(m,'unidad')===u).sort(byName),fm=$('#edf');
 const dl=(id,arr)=>`<datalist id="${id}">${arr.map(x=>`<option>${h(x)}</option>`).join('')}</datalist>`,ppl=[...cs.map(l=>l.nombre),...ms.map(m=>short(m.nombre))];
 const fl=[['enc','Encargado (consejero)','dlP'],['cap','Capitán','dlP'],['oi','Oración inicial','dlP'],['can','Cántico','dlC'],['canUrl','Enlace del cántico (YouTube, opcional)'],['din','Dinámica','dlD'],['of','Oración final','dlP'],['nota','Nota (opcional)']];
 fm.innerHTML=`<h3>Rincón de unidad · ${h(u)} · ${h(fD(f,{day:'numeric',month:'long'}))}</h3>${fl.map(([k,l,d])=>`<label>${h(l)}<input name="${k}" value="${h(p[k]||'')}"${d?` list="${d}"`:''}></label>`).join('')}${dl('dlP',ppl)}${dl('dlC',CANTICOS)}${dl('dlD',DINAM.map(d=>d.n))}
 <div class="acts" style="justify-content:space-between"><span>${p.ed?'<button type="button" class="dan" id="rinRes">Volver a lo automático</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#edX').onclick=()=>$('#ed').close();const rs=$('#rinRes');if(rs)rs.onclick=async()=>{if(await act(()=>db.doc('uplan/'+rinId(u,f)).delete())){$('#ed').close();toast('Se volvió al plan automático.')}};
 fm.onsubmit=async ev=>{ev.preventDefault();const d={u,f,per:P,t:Date.now()};fl.forEach(([k])=>d[k]=fm.elements[k].value.trim());
  if(await act(()=>db.doc('uplan/'+rinId(u,f)).set(d,{merge:true}))){$('#ed').close();toast('Rincón de unidad guardado.')}};$('#ed').showModal()}
/* actividades de la unidad (uplan/act_…): lo que planifica para cada trimestre; las anota el consejero o la directiva y la unidad recibe el aviso */
const UACT=['Salida','Visita','Servicio a la comunidad','Compartir','Reunión de unidad','Otra'],TRIM=['enero a marzo','abril a junio','julio a setiembre','octubre a diciembre'];
const triDe=f=>Math.floor((+String(f).slice(5,7)-1)/3),horaTx=t=>/^\d\d:\d\d$/.test(t||'')?new Date('2027-01-01T'+t).toLocaleTimeString('es-PE',{hour:'numeric',minute:'2-digit',hour12:true}):'';
const uActs=u=>(S.uplan||[]).filter(x=>x.act&&x.u===u&&String(x.per)===String(P)).sort((a,b)=>(a.f+(a.h||'99')).localeCompare(b.f+(b.h||'99')));
const uActTx=a=>{const p=s=>String(s||'').trim().replace(/\.*$/,'')+'. ';return p(a.tit+': '+fD(a.f,{weekday:'long',day:'numeric',month:'long'})+(a.h?', '+horaTx(a.h):''))+(a.lug?p('Lugar: '+a.lug):'')+(a.d?p(a.d):'')+`Actividad de la unidad ${a.u}.`};
function renderUAct(u){const el=$('#unAct');if(!el)return;const ed=canUnit(u),ver=ed||!!myLider()||(!!actor()&&myUnit()===u),box=$('#unActBox');if(box)box.hidden=!ver;if(!ver){el.innerHTML='';return}
 const L=uActs(u),h0=hoy(),y=+P,cy=+h0.slice(0,4),q=y>cy?0:y<cy?-1:triDe(h0);$('#unActH').innerHTML=ed&&q>=0?`<button type="button" class="pri sm" data-act="uacted" data-id="" data-v="${h(u)}">Añadir actividad</button>`:'';
 const falta=q>=0&&!L.some(a=>triDe(a.f)===q);
 el.innerHTML=(falta?`<div class="aviso" style="margin-bottom:12px">${ed?`&#128197; La unidad todavía no planificó nada de <b>${TRIM[q]}</b>. Anota las salidas, visitas o servicios que harán.`:`Tu unidad aún no publicó sus actividades de ${TRIM[q]}.`}</div>`:'')+TRIM.map((t,k)=>{const l=L.filter(a=>triDe(a.f)===k);if(!l.length)return '';
  return `<h4 class="uatr">${t[0].toUpperCase()+t.slice(1)} <span class="tag">${l.length}</span></h4><div class="rins">${l.map(a=>`<article class="rin${a.f<h0?' pas':''}${a.f>=h0&&a===L.find(z=>z.f>=h0)?' now':''}"><header><b>${h(fD(a.f,{weekday:'long',day:'numeric',month:'long'}))}</b>${ed?`<button type="button" class="sm" data-act="uacted" data-id="${h(a.id)}" data-v="${h(u)}">Editar</button>`:''}</header><h3>${h(a.tit)}</h3><p style="margin:4px 0"><span class="tag">${h(a.tp||'Otra')}</span></p><dl class="udl">${a.h?`<dt>Hora</dt><dd>${h(horaTx(a.h))}</dd>`:''}${a.lug?`<dt>Lugar</dt><dd>${h(a.lug)}</dd>`:''}${a.d?`<dt>Qué haremos</dt><dd style="white-space:pre-wrap">${h(a.d)}</dd>`:''}</dl></article>`).join('')}</div>`}).join('')}
function openUAct(u,id){if(!canUnit(u))return;const x=id?(S.uplan||[]).find(z=>z.id===id&&z.act):null,a=x||{},f=$('#edf'),h0=hoy(),mi=P+'-01-01';if(id&&!x)return;
 f.innerHTML=`<h3>${id?'Editar actividad':'Nueva actividad'} de ${h(u)}</h3><label for="uaT">Qué actividad es<input id="uaT" maxlength="80" required placeholder="Visita al asilo" value="${h(a.tit||'')}"></label><div class="cols"><label for="uaP">Tipo<select id="uaP">${opts(UACT,a.tp||'Salida')}</select></label><label for="uaF">Fecha<input type="date" id="uaF" required min="${id&&a.f<h0?mi:(h0>mi?h0:mi)}" max="${h(P)}-12-31" value="${h(a.f||'')}"></label></div><div class="cols"><label for="uaH">Hora (opcional)<input type="time" id="uaH" value="${h(a.h||'')}"></label><label for="uaL">Lugar (opcional)<input id="uaL" maxlength="80" value="${h(a.lug||'')}"></label></div><label for="uaD">Qué se va a hacer y qué deben llevar (opcional)<textarea id="uaD" maxlength="600">${h(a.d||'')}</textarea></label><label class="ck"><input type="checkbox" id="uaA" checked>Avisar a la unidad</label>
 <div class="acts" style="justify-content:space-between"><span>${id?'<button type="button" class="dan" id="uaX">Borrar</button>':''}</span><span class="acts"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></span></div>`;
 $('#edX').onclick=()=>$('#ed').close();const av=(t,o)=>avisar(unKeys(u,P),t,uActTx(o),'#unidad','sis','Unidad '+u);
 const X=$('#uaX');if(X)X.onclick=async()=>{if(!X.dataset.s){X.dataset.s=1;X.textContent='¿Borrar? Toca otra vez';return}const av1=$('#uaA').checked;if(await act(()=>db.doc('uplan/'+id).delete())){$('#ed').close();toast('Actividad borrada.');if(av1&&a.f>=h0)av('Se canceló una actividad de tu unidad',a)}};
 f.onsubmit=async e=>{e.preventDefault();const d={act:1,u,tit:$('#uaT').value.trim(),tp:$('#uaP').value,f:$('#uaF').value,h:$('#uaH').value,lug:$('#uaL').value.trim(),d:$('#uaD').value.trim(),per:String(P),t:Date.now()};if(!d.tit||!d.f)return;const av1=$('#uaA').checked,k=id||'act_'+slugU(u)+'_'+Date.now().toString(36);
  if(await act(()=>db.doc('uplan/'+k).set(d))){$('#ed').close();toast(av1&&d.f>=h0?'Actividad guardada. Se avisó a la unidad.':'Actividad guardada.');if(av1&&d.f>=h0)av(id?'Cambió una actividad de tu unidad':'Nueva actividad de tu unidad',d)}};
 dlgClean(f);$('#ed').showModal()}
/* retos de unidad: uno por semana desde la apertura, más retos del año que se pueden completar cuando quieran */
const RETOS_SEM=[['Foto oficial con uniforme','Tómense una foto de toda la unidad con el uniforme completo.'],['Grito y banderín','Preparen el grito de la unidad y preséntenlo con su banderín.'],['Visita a 3 familias','Visiten al menos a 3 padres de familia de la unidad y oren con ellos.'],['Versículo de la unidad','Todos recitan de memoria el versículo de la unidad.'],['Compartir de unidad','Organicen un compartir sencillo como unidad.'],['Limpieza de la iglesia','Ayuden a limpiar un ambiente de la iglesia.'],['Visita a un integrante','Visiten en su casa a un integrante de la unidad.'],['Caminata de unidad','Caminen juntos al menos 2 km, con su consejero.'],['Proyecto ecológico','Planten un árbol o limpien un parque.'],['Carta a un misionero','Escriban juntos una carta a un misionero o pastor.'],['Banderín nuevo','Elaboren o renueven el banderín de la unidad.'],['Visita a un enfermo','Visiten a un hermano enfermo o anciano y oren por él.'],['Culto en familia','Hagan un culto en la casa de una familia de la unidad.'],['Reto de nudos','Toda la unidad hace 5 nudos básicos.'],['Detalle para mamá','Preparen un detalle para las mamás de la unidad.'],['Invita a un amigo','Cada integrante invita a un amigo al club.'],['Primeros auxilios','Practiquen un vendaje o la posición lateral de seguridad.'],['Lectura bíblica en unidad','Lean juntos un capítulo de la Biblia y comenten.'],['Ayuda a un vecino','Ayuden a un vecino: barrer, cargar, regar.'],['Detalle para papá','Preparen un detalle para los papás de la unidad.'],['Mural de la unidad','Elaboren un periódico mural o afiche.'],['Día sin pantallas','Un día sin redes; compartan lo que hicieron.'],['Víveres para una familia','Recolecten víveres para una familia necesitada (ADRA).'],['Cocina en unidad','Preparen juntos un plato sencillo.'],['Testimonios','Compartan testimonios en una reunión de unidad.'],['Visita a 3 familias (2)','Visiten al menos a 3 padres de familia de la unidad.'],['Orden cerrado','Practiquen orden cerrado 30 minutos.'],['Reciclaje','Recolecten material reciclable y entréguenlo.'],['Canto especial','Presenten un canto especial en la iglesia.'],['Servicio en el templo','Ayuden en la recepción o el diaconado un sábado.'],['Visita a un integrante (2)','Visiten a otro integrante de la unidad.'],['Grupo pequeño','Participen juntos en un grupo pequeño de la iglesia.'],['Excursión de unidad','Salida a un lugar natural con permiso de los padres.'],['Botiquín de la unidad','Armen un botiquín o mochila de emergencia.'],['Mensajes de esperanza','Entreguen tarjetas con versículos en su barrio.'],['Juegos con los niños','Organicen juegos para los niños de la iglesia.'],['Pionero adventista','Investiguen a un pionero adventista y preséntenlo.'],['Sábado de uniforme','Usen el uniforme completo el sábado y tómense foto.'],['Visita a 3 familias (3)','Visiten al menos a 3 padres de familia de la unidad.'],['Huerto en macetas','Siembren una maceta o un mini huerto.'],['Navidad solidaria','Preparen regalos o víveres para una familia en Navidad.'],['Visita a un integrante (3)','Visiten a otro integrante de la unidad.'],['Gracias, consejeros','Preparen un detalle para sus consejeros e instructores.'],['Foto de cierre','Foto de cierre del año con el uniforme completo.']];
const RETOS_ANUAL=[['Unidad completa 4 domingos','Todos asisten 4 domingos seguidos.'],['Biblia todo un mes','Todos traen su Biblia los domingos de un mes.'],['Año bíblico al día','Toda la unidad al día en la lectura bíblica.'],['Una especialidad cada uno','Cada integrante aprueba al menos una especialidad.'],['Uniforme completo','Toda la unidad con el uniforme completo.'],['Nuevo integrante','Traigan un nuevo conquistador a la unidad. Vale cuando ya está inscrito. Se puede repetir con cada integrante nuevo.'],['Campamento','Participen juntos en un campamento.'],['Desfile o marcha','Participen juntos en un desfile o marcha.'],['Campaña evangelística','Ayuden en una campaña evangelística.'],['Visita a un asilo u orfanato','Visiten un asilo u orfanato con su consejero.'],['Campaña de limpieza o salud','Participen en una campaña de limpieza o salud.'],['Proyecto misionero','Realicen un proyecto misionero propio.'],['Sábado con ADRA','Un sábado de servicio con ADRA.'],['Libro de la unidad al día','El secretario tiene el libro de la unidad al día.'],['Banda de especialidades','Todos con su banda de especialidades.'],['Investidos en su clase','Toda la unidad completa su clase en el año.']];
const RETOS_DIC26=[['2026-12-13','Apoyo más amor en Navidad','Participen en la actividad "Apoyo, más amor en Navidad" y tómense una foto.'],['2026-12-20','Visita a un integrante','Visiten en su casa a un integrante de la unidad y oren con su familia.'],['2026-12-27','Compartir de fin de año','Hagan un compartir de unidad para cerrar el año.']];
/* cuánto da cada reto: se cambia en Ajustes > Cuántos pioneros se ganan */
const RETO_NI='a'+pad(RETOS_ANUAL.findIndex(r=>r[0]==='Nuevo integrante')+1);
const retoPts=k=>pcf(k===RETO_NI?'ruN':String(k||'').startsWith('a')?'ruA':'ruS');
function canAprU(u){if(owner)return true;const l=myLider();if(!l||!can('director'))return false;const cg=String(l.cargo||'').trim();if(!/asociad/i.test(cg))return /^director\b/i.test(cg);const g=UGEN(u);return /directora/i.test(cg)?g!=='M':g!=='F'}
function retosP(){const y=+P;if(y===2026)return RETOS_DIC26.map(([f,t,d],i)=>({k:'d'+(i+1),f,t,d,sem:1}));if(y<2027)return [];
 let f=domDesde(apertura(y));const out=RETOS_SEM.map(([t,d],i)=>{const r={k:'s'+pad(i+1),f,t,d,sem:1};f=addD(f,7);return r}).filter(r=>r.f<=y+'-12-31');
 return [...out,...RETOS_ANUAL.map(([t,d],i)=>({k:'a'+pad(i+1),f:'',t,d,sem:0}))]}
const retoEv=(u,k)=>(S.uretoev||[]).filter(e=>e.u===u&&e.k===k&&inP(e)).sort((a,b)=>n0(b.t)-n0(a.t))[0];
const retoOk=u=>(S.uretoev||[]).filter(e=>e.u===u&&inP(e)&&e.estado==='aprobado');
const canRetoSub=u=>admin||can('secretaria')||(consU()===u)||(!!actor()&&pv(actor(),'unidad')===u);
const canRetoFoto=u=>admin||can('secretaria')||can('director')||myUnit()===u;
const EVST={enviado:['En revisión','tag'],aprobado:['Completado','tag ok'],observado:['Observado','tag no']};
function renderRetos(u){const el=$('#unRet');if(!el)return;const rs=retosP();if(!rs.length){el.innerHTML=empty('No hay retos de unidad en este periodo.');return}
 const hs=hoy(),cur=rs.filter(r=>r.sem&&r.f<=hs).slice(-1)[0],sub=canRetoSub(u),adm=canAprU(u),dv=owner||admin||can('director')||can('secretaria');
 const card=r=>{const e=retoEv(u,r.k),est=e&&EVST[e.estado],act=!r.sem||(r.f<=hs);
  return `<div class="item reto${cur&&r.k===cur.k?' now':''}${!act?' fut':''}"><div class="price"><h3>${h(r.t)}</h3>${est?`<span class="${est[1]}">${est[0]}</span>`:r.sem?`<span class="tag">${r.f<=hs?(cur&&r.k===cur.k?'Esta semana':'Pasado'):'Desde '+h(fD(r.f,{day:'numeric',month:'short'}))}</span>`:'<span class="tag">Todo el año</span>'}</div><p>${h(r.d)}</p>
  <p class="note">${retoPts(r.k)} pioneros para cada integrante que participe.${e?` · ${e.part?e.part.length:0} participantes · ${h(fD(new Date(n0(e.t)).toISOString().slice(0,10),{day:'numeric',month:'short'}))}`:''}${e&&e.estado==='observado'&&e.obs?` · <b>Observación:</b> ${h(e.obs)}`:''}</p>
  <div class="acts">${e&&canRetoFoto(u)?`<button type="button" class="sm" data-act="retofoto" data-id="${h(e.id)}">Ver foto</button>`:''}${sub&&act&&(!e||e.estado==='observado'||(r.k===RETO_NI&&e.estado==='aprobado'))?`<button type="button" class="pri sm" data-act="retosub" data-v="${h(u)}" data-k="${r.k}">${e&&e.estado==='aprobado'?'Trajimos a otro integrante':'Subir foto del reto'}</button>`:''}${adm&&e&&e.estado==='enviado'?`<button type="button" class="sm" data-act="retook" data-id="${h(e.id)}">Aprobar y dar pioneros</button><button type="button" class="sm dan" data-act="retobs" data-id="${h(e.id)}">Observar</button>`:''}</div></div>`};
 const sem=rs.filter(r=>r.sem),an=rs.filter(r=>!r.sem),vis=sem.filter(r=>dv?r.f<=addD(hs,21):r.f<=hs).slice(-6).reverse();
 const okN=retoOk(u).length;
 el.innerHTML=`<div class="stats" style="margin:0 0 12px"><div><b>${okN}</b><span>retos completados</span></div><div><b>${retoOk(u).reduce((s,e)=>s+(e.part||[]).length*(e.pts==null?retoPts(e.k):n0(e.pts)),0)}</b><span>pioneros ganados</span></div><div><b>${rs.length}</b><span>retos en ${h(P)}</span></div></div>
 <div class="cards">${(vis.length?vis:(dv?sem.slice(0,3):[])).map(card).join('')||empty('El primer reto de la unidad se descubre cuando llegue su semana.')}</div>${an.length?`<details class="mt"><summary><b>Retos de todo el año (${an.length})</b>: se completan cuando la unidad quiera</summary><div class="cards" style="margin-top:10px">${an.map(card).join('')}</div></details>`:''}${dv&&sem.length>6?`<details class="mt"><summary><b>Calendario completo (${sem.length} retos semanales)</b></summary><div class="cards" style="margin-top:10px">${sem.map(card).join('')}</div></details>`:''}`}
function openRetoSub(u,k){const r=retosP().find(x=>x.k===k);if(!r||!canRetoSub(u))return;const ms=S.miembros.filter(m=>pv(m,'unidad')===u).sort(byName),fm=$('#edf');
 fm.innerHTML=`<h3>Reto de unidad: ${h(r.t)}</h3><p class="note">${h(r.d)} La foto solo la ven la directiva y tu unidad.</p><label>Foto del reto<input type="file" accept="image/*" name="foto" required></label><fieldset class="fl"><legend>¿Quiénes participaron? (cada uno gana ${retoPts(k)} pioneros al aprobarse)</legend>${ms.map(m=>`<label class="ck"><input type="checkbox" name="pt" value="${h(m.id)}" checked>${h(short(m.nombre))}</label>`).join('')}</fieldset><label>Comentario (opcional)<textarea name="nota"></textarea></label><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Enviar para aprobación</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();
 fm.onsubmit=async ev=>{ev.preventDefault();const fi=fm.elements.foto.files[0];if(!fi){toast('Sube la foto del reto.');return}const part=[...fm.querySelectorAll('[name=pt]:checked')].map(x=>x.value);if(!part.length){toast('Marca quiénes participaron.');return}
  const b=fm.querySelector('[type=submit]');b.disabled=true;const img=await imgData(fi,1280),id=slugU(u)+'_'+P+'_'+k+'_'+Date.now(),por=(actor()||myLider()||{}).nombre||'Director';
  const ok=await act(async()=>{await db.doc('uretofoto/'+id).set({u,img,per:P,t:Date.now()});await db.doc('uretoev/'+id).set({u,k,titulo:r.t,part,nota:fm.elements.nota.value.trim(),estado:'enviado',por,per:P,t:Date.now()})});b.disabled=false;
  if(ok){$('#ed').close();toast('Reto enviado. La directiva lo revisará.')}};$('#ed').showModal()}
async function retoFoto(id){const e=(S.uretoev||[]).find(x=>x.id===id);if(!e||!canRetoFoto(e.u))return;const d=$('#cvd'),b=$('#cvb');b.innerHTML='<p class="note cvload">Cargando foto…</p>';d.onclick=ev=>{if(ev.target===d||ev.target.closest('[data-cvclose]'))d.close()};if(!d.open)d.showModal();
 try{const s=await db.doc('uretofoto/'+id).get();const im=s.exists?s.data().img:'';b.innerHTML=`<header class="cvh"><div><span class="cvk">Reto de unidad · ${h(e.u)}</span><h3>${h(e.titulo)}</h3><span>${(e.part||[]).map(x=>h(short((mById(x)||{}).nombre||''))).join(', ')}</span></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header>${im?`<img src="${h(im)}" alt="Foto del reto ${h(e.titulo)}" style="width:100%;border-radius:12px">`:'<p class="note">Sin foto.</p>'}${e.nota?`<p>${h(e.nota)}</p>`:''}`}catch(x){b.innerHTML='<p class="note cvload">No tienes permiso para ver esta foto.</p><button type="button" class="sm" data-cvclose>Cerrar</button>'}}
async function retoOkAct(id,b){const e=(S.uretoev||[]).find(x=>x.id===id);if(!e||e.estado!=='enviado'||!canAprU(e.u))return;if(!b.dataset.s){b.dataset.s=1;b.textContent=`¿Dar ${retoPts(e.k)} a ${(e.part||[]).length}? Toca otra vez`;return}b.disabled=true;
 const pts=retoPts(e.k),ok=await act(async()=>{for(const mid of e.part||[])await ajustar(mid,pts,'Reto de unidad: '+e.titulo);await db.doc('uretoev/'+id).update({estado:'aprobado',pts,apr:(myLider()||{}).nombre||'Director',ta:Date.now()})});if(ok)toast(`Reto aprobado: ${pts} pioneros a ${(e.part||[]).length} integrantes.`)}
async function retoObs(id){const e=(S.uretoev||[]).find(x=>x.id===id);if(!e||!canAprU(e.u))return;const o=prompt('¿Qué deben corregir? (se le mostrará a la unidad)');if(o===null)return;if(await act(()=>db.doc('uretoev/'+id).update({estado:'observado',obs:o.trim()})))toast('Reto observado.')}
/* consejería arriba de la unidad, con su teléfono de contacto */
function consHtml(u){const cs=consDe(u),signed=!!(owner||ses||myId),adm=admin||can('secretaria');
 return `<div class="ucons"><span class="grk">&#129517; ${cs.length>1?'Consejeros':'Consejero(a)'} de la unidad</span>${cs.length?`<div class="ucl">${cs.map(l=>{const t=signed?telDe(l.id):'';return `<div class="ucr">${av(l,'m')}<div><b>${h(fullN(l))}</b><span class="note">${h(l.cargo||'Consejero(a)')}</span>${t?`<a class="utel" href="tel:${h(t.replace(/[^\d+]/g,''))}">&#128222; ${h(t)}</a>`:''}${adm?`<button type="button" class="sm" data-act="ctel" data-id="${h(l.id)}">${t?'Cambiar teléfono':'Poner teléfono'}</button>`:''}</div></div>`}).join('')}</div>`:'<p class="note" style="margin:0">Esta unidad aún no tiene consejero asignado.</p>'}${!signed&&cs.length?'<p class="note" style="margin:6px 0 0">Inicia sesión para ver el número de contacto.</p>':''}</div>`}
async function setTel(id){const l=S.lideres.find(x=>x.id===id);if(!l)return;const t=prompt('Teléfono de contacto de '+l.nombre+' (déjalo vacío para quitarlo):',telDe(id));if(t===null)return;
 if(await act(()=>t.trim()?db.doc('contactos/'+id).set({tel:t.trim(),t:Date.now()}):db.doc('contactos/'+id).delete()))toast('Teléfono guardado.')}
/* ficha de la unidad: versículo y canción desplegables, clases y edades según sus integrantes */
function uFicha(u,info,ms){const cls=CLASES.filter(c=>ms.some(m=>pv(m,'clase')===c)),g=UGEN(u);
 const vt=info.versiculoT||VERS[String(info.versiculo||'').trim()]||'';
 return `<dl class="udl">${info.versiculo?`<dt>Versículo</dt><dd><details class="udx"><summary>${h(info.versiculo)}</summary>${vt?`<p class="vers">“${h(vt)}”</p>`:''}<a href="${h(bibS(info.versiculo))}" target="_blank" rel="noopener">Leer en la Biblia</a></details></dd>`:''}
 ${info.cancion?`<dt>Canción</dt><dd><details class="udx"><summary>${h(info.cancion)}</summary><a href="${h(info.cancionUrl||ytS(info.cancion+' conquistadores'))}" target="_blank" rel="noopener">&#9654; Escucharla en YouTube</a>${info.letra?`<p class="letra">${h(info.letra)}</p>`:'<p class="note">La directiva puede pegar la letra en "Editar unidad".</p>'}</details></dd>`:''}
 <dt>Género</dt><dd>${g==='F'?'Femenino (damas)':g==='M'?'Masculino (varones)':h(info.genero||'Mixto')}</dd>
 <dt>Edades</dt><dd>${h(info.edad||'Por definir')}</dd><dt>Clases</dt><dd>${cls.length?h(cls.join(', ')):h(info.clases||'Por definir')}${cls.length&&info.clases&&cls.join(', ')!==info.clases?' <span class="note">(según sus integrantes)</span>':''}</dd>
 ${info.capitan?`<dt>Capitán(a)</dt><dd>${h(info.capitan)}</dd>`:''}</dl>`}
/* pestaña General: ranking de todas las unidades */
function renderUGen(){const el=$('#unGen');if(!el)return;const us=unidades();
 const rows=us.map(u=>{const ms=S.miembros.filter(x=>pv(x,'unidad')===u);return {u,n:ms.length,pts:ms.reduce((s,x)=>s+rec(x),0),esp:S.especialidades.filter(e=>inP(e)&&ms.some(x=>x.id===e.mid)).length,ret:retoOk(u).length,cs:consDe(u)}}).sort((a,b)=>b.pts-a.pts||b.ret-a.ret);
 const mx=Math.max(1,...rows.map(r=>r.pts)),top=rows[0],bajo=rows.filter(r=>r.n<uMin()),sobre=owner||admin||myLider()?rows.filter(r=>r.n>uMax()):[];
 el.innerHTML=`<div class="panel ugtop">${top?`<span class="grk">&#127942; Mejor unidad de ${h(P)}</span><div class="ulhead">${ulogo(top.u)?`<img class="ulg" src="${h(ulogo(top.u))}" alt="">`:''}<div><h2>Unidad ${h(top.u)}</h2><p class="note">${top.pts} pioneros recolectados · ${top.n} integrantes · ${top.esp} especialidades · ${top.ret} retos de unidad</p></div></div>`:''}</div>
 ${bajo.length?`<div class="aviso" style="margin:14px 0">&#9888; ${bajo.map(r=>`<b>${h(r.u)}</b> (${r.n})`).join(', ')}: ${bajo.length>1?'tienen':'tiene'} menos de ${uMin()} integrantes, el mínimo por unidad.${uPlazo()?' Tienen plazo hasta el '+h(fD(uPlazo(),{day:'numeric',month:'long',year:'numeric'}))+'.':''}</div>`:''}
 ${sobre.length?`<div class="aviso" style="margin:14px 0">&#9888; ${sobre.map(r=>`<b>${h(r.u)}</b> (${r.n})`).join(', ')}: ${sobre.length>1?'pasan':'pasa'} del máximo de ${uMax()} conquistadores. No se puede añadir a nadie más.</div>`:''}
 <div class="panel"><h3>Ranking de unidades</h3><div class="ugt" role="table"><div class="ugr ugh" role="row"><span>#</span><span>Unidad</span><span>Pioneros</span><span>Integrantes</span><span>Especialidades</span><span>Retos</span><span>Consejería</span></div>${rows.map((r,i)=>`<div class="ugr" role="row"><span class="pos">${i+1}°</span><span class="ugu">${ulogo(r.u)?`<img src="${h(ulogo(r.u))}" alt="">`:''}<button type="button" class="lnk" data-act="unsel" data-v="${h(r.u)}">${h(r.u)}</button></span><span><div class="track"><i style="width:${r.pts/mx*100}%"></i></div><b class="num">${r.pts}</b></span><span class="num${r.n<uMin()||r.n>uMax()?' bad':''}">${r.n}/${uMax()}</span><span class="num">${r.esp}</span><span class="num">${r.ret}</span><span class="note">${r.cs.length?h(r.cs.map(l=>short(l.nombre)).join(', ')):'—'}</span></div>`).join('')}</div></div>${uCfgHtml()}`}
/* ---------- uniforme y banda de especialidades virtuales (guía visual del club, Reglamento de Uniformes DSA Perú 2020) ---------- */
const UNIP=[['camisa','Camisa caqui'],['inferior','Pantalón verde petróleo','Falda verde petróleo'],['calzado','Zapatos negros'],['correa','Correa con hebilla dorada'],['panoleta','Pañoleta amarilla'],['sujetador','Sujetador de la pañoleta'],['gorra','Gorra del club'],['derecha','Insignias de la manga derecha (CLUB y emblema)'],['izquierda','Insignias de la manga izquierda (mundial y campo)'],['nombre','Tira con el nombre'],['banda','Banda de especialidades']];
const UNIF={};let uniP;
const loadUni=()=>uniP||(uniP=window.UNIFX?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src='uniforme/uniforme.js?v=20261213d';s.onload=ok;s.onerror=()=>{uniP=null;ko()};document.head.appendChild(s)}));
async function unifGet(id){if(UNIF[id]!==undefined)return UNIF[id];try{const d=await db.doc('uniformes/'+id).get();UNIF[id]=d.exists?d.data():{}}catch(x){UNIF[id]=null}return UNIF[id]}
const unifNorm=u=>({...u,inferior:u.inferior??u.pantalon,calzado:u.calzado??u.zapatos,gorra:u.gorra??u.gorro,per:u.per||(u.sexo==='f'?'d':'v')});
const unifEd=id=>admin||can('secretaria')||!!(ses&&ses.id===id);
const unifSee=()=>!!(owner||(ses&&!/^[av]$/.test(ses.tipo||'')));
const CLN={'Amigo':'AMIGO','Compañero':'COMPAÑERO','Explorador':'EXPLORADOR','Pionero':'PIONERO','Excursionista':'EXCURSIONISTA','Guía':'GUÍA','Agrupada':'AGRUPADA'};
const RIBB={'Amigo':'#146db4','Compañero':'#db2624','Explorador':'#178439','Pionero':'#949797','Excursionista':'#902357','Guía':'#ffcc14','Agrupada':'#0f5c6e'};
const AREAC={'Actividades misioneras y comunitarias':'#164c95','Actividades profesionales':'#852968','Actividades agropecuarias':'#8a5a2b','Ciencia y salud':'#5b3f9e','Estudio de la naturaleza':'#f8f0ca','Habilidades domésticas':'#dd841b','Artes y habilidades manuales':'#2c7992','Actividades recreativas':'#197453','ADRA':'#b21e24'};
const nom1=p=>String(p.nombre||'').trim().split(/\s+/)[0]||'';
/* clases (pines y barras) en orden oficial: los conquistadores por su investidura; los líderes las marcan */
function unifCls(p,lid,u){if(lid)return {reg:CLASES.filter(c=>(u.reg||[]).includes(c)),adv:CLASES.filter(c=>(u.adv||[]).includes(c))};
 const iv=S.investidura.filter(i=>i.mid===p.id&&i.estado==='Investido');const o=t=>CLASES.filter(c=>iv.some(i=>i.clase===c&&(i.tipo||'Regular')===t));return {reg:o('Regular'),adv:o('Avanzada')}}
/* especialidades y maestrías agrupadas por área (orden de los libros oficiales); cada maestría encabeza su grupo */
function unifEsp(id,mas){const seen=new Set(),out=[];[...S.especialidades.filter(e=>e.mid===id&&e.nombre&&!e.av),...(mas||[]).map(nombre=>({nombre}))].forEach(e=>{const n=espCanon(e.nombre),k=slugU(n);if(seen.has(k))return;seen.add(k);out.push({n,a:e.area||areaDe(n)||'',m:/^maestr/i.test(n)})});
 const ai=a=>{const i=AREAS.indexOf(a);return i<0?99:i};return out.sort((x,y)=>ai(x.a)-ai(y.a)||(y.m-x.m)||x.n.localeCompare(y.n,'es'))}
/* filas de la banda: cada área empieza fila; maestría centrada y más grande; especialidades de 3 en 3 */
function bandRows(es){const rows=[];let a=null,cur=null;es.forEach(e=>{if(e.a!==a||e.m||!cur||cur.it.length===3||cur.m){a=e.a;if(e.m){rows.push({m:1,it:[e]});cur=null;return}cur={it:[]};rows.push(cur)}cur.it.push(e)});return rows}
let bandN=0;
function bandSvg(p,u,cls,rows,o={}){const id='bc'+(++bandN),top=!o.back;let y=top?18:16,s='';
 if(top){s+=`<rect x="23" y="18" width="54" height="36" fill="#d71626" stroke="#fff" stroke-width=".7"/><rect x="41" y="18" width="18" height="36" fill="#fff"/>`;
  const nm=nom1(p).toUpperCase(),fs=Math.min(9,74/Math.max(4,nm.length*.66));s+=`<rect x="10" y="64" width="80" height="16" fill="#fff" stroke="#241e21"/><text x="50" y="${72+fs*.36}" text-anchor="middle" fill="#241e21" font-family="DejaVu Sans,Verdana,sans-serif" font-weight="bold" font-size="${fs.toFixed(1)}">${h(nm)}</text>`;y=89;
  cls.forEach(c=>{s+=`<rect x="12" y="${y}" width="76" height="15" fill="${RIBB[c]}" stroke="#ffce32" stroke-width=".9"/><text x="50" y="${y+10}" text-anchor="middle" fill="${c==='Pionero'||c==='Guía'?'#241e21':'#fff'}" font-family="DejaVu Sans,Verdana,sans-serif" font-weight="bold" font-size="7">${CLN[c]}</text>`;y+=18});y+=8}
 else{s+=`<text x="50" y="30" text-anchor="middle" fill="#f6f4df" font-family="DejaVu Sans,Verdana,sans-serif" font-weight="bold" font-size="8" letter-spacing="1">ATRÁS</text>`;y=44}
 const pat=(e,cx,cy,r)=>{const lg=espLogoUrl(e.n),tip=h(e.n)+(e.a?' · '+h(e.a):'');return `<g class="bsp" data-tip="${tip}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${AREAC[e.a]||'#2c7992'}" stroke="#ffce32" stroke-width="${e.m?2:1.3}"/>${lg?`<image href="${h(lg)}" x="${cx-r+1.4}" y="${cy-r+1.4}" width="${2*r-2.8}" height="${2*r-2.8}" clip-path="url(#${id})" preserveAspectRatio="xMidYMid slice"/>`:`<text x="${cx}" y="${cy+4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">${h(ini(e.n))}</text>`}</g>`};
 const lim=o.fix?o.fix-110:1e9;let shown=0;
 for(const r of rows){const rh=r.m?40:32;if(y+rh>lim)break;
  if(r.m){s+=pat(r.it[0],50,y+18,18);y+=40}else{const xs=r.it.length===1?[50]:r.it.length===2?[35.5,64.5]:[21,50,79];r.it.forEach((e,i)=>s+=pat(e,xs[i],y+12.5,12.5));y+=32}shown+=r.it.length}
 const H=o.fix||Math.max(top?567:420,y+(top?100:50));
 const c2=top?UNIFX.c2.replace('translate(50 504)',`translate(50 ${H-63})`):'';
 return {shown,H,g:`<defs><clipPath id="${id}" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath><linearGradient id="${id}g"><stop stop-color="#112a25"/><stop offset=".42" stop-color="#235342"/><stop offset="1" stop-color="#102d27"/></linearGradient></defs><path d="M0 0H100V${H-44}L50 ${H}L0 ${H-44}Z" fill="url(#${id}g)" stroke="#241e21" stroke-width="2"/><path d="M4 3V${H-47}L50 ${H-7}L96 ${H-47}V3" fill="none" stroke="#7d9981"/>${s}${c2}`}}
/* figura armada por capas: brazos, piernas, inferior, calzado, camisa, correa, mangas, nombre, logros, banda, pañoleta, sujetador, rostro, gorra */
function unifSvg(p,u,lid){const k=(lid?'l':'c')+(u.per==='d'?'d':'v'),C=UNIFX.ch[k],has=x=>!!u[x],cl=unifCls(p,lid,u),exc=!lid&&(u.exc||[]).length>0;let s=C.defs;
 const L=(n,on)=>C[n+(on?'1':'0')]||'';
 s+=C.brazos+(C.piernas||'')+L('inferior',has('inferior'))+L('calzado',has('calzado'))+L('camisa',has('camisa'))+L('correa',has('correa'));
 if(has('camisa')){s+=has('derecha')?C.derecha:C.derecha_gris;s+=has('izquierda')?C.izquierda:C.izquierda_gris;
  if(has('nombre')){const nm=nom1(p).toUpperCase(),fs=Math.min(6,58/Math.max(4,nm.length*.64));s+=`<rect x="92" y="318" width="66" height="10" fill="#f6f4df" stroke="#103e33" stroke-width="1.4"/><text x="125" y="${323+fs*.36}" text-anchor="middle" fill="#103e33" font-family="DejaVu Sans,Verdana,sans-serif" font-weight="bold" font-size="${fs.toFixed(1)}">${h(nm)}</text>`}
  const n=cl.reg.length;cl.reg.forEach((c,i)=>s+=`<g class="bsp" data-tip="Clase ${h(c)}">`+UNIFX.pinT.replace('translate(X Y)',`translate(${235-6*(n-1)+12*i} 341)`).replace('FILL',UNIFX.pin[CLASES.indexOf(c)])+'</g>');
  const pos=q=>q===1?[235]:q===2?[223.5,246.5]:[212,235,258],a=cl.adv;
  a.forEach((c,i)=>{const r=i<3?0:1,q=r?a.length-3:Math.min(3,a.length),x=pos(q)[r?i-3:i],y=r?315:324;s+=`<g class="bsp" data-tip="Avanzada de ${h(c)}"><rect x="${x-11}" y="${y-3.6}" width="22" height="7.2" fill="${RIBB[c]}" stroke="#241e21" stroke-width=".45"/><rect x="${x-3.66}" y="${y-3.6}" width="7.32" height="7.2" fill="#ffe22a" stroke="#241e21" stroke-width=".35"/></g>`});
  if(exc){const y=!a.length?324:a.length<=3?315:306;s+=`<g class="bsp" data-tip="Conquistador del año ${h((u.exc||[]).join(', '))}"><g transform="translate(235 ${y})"><rect x="-18" y="-4" width="36" height="8" fill="#23438e" stroke="#241e21" stroke-width=".5"/><rect x="-15" y="-4" width="30" height="8" fill="#fff"/><rect x="-12.5" y="-4" width="25" height="8" fill="#c62326"/><rect x="-11" y="-4" width="22" height="8" fill="#ffe526"/></g></g>`}}
 if(has('banda')){const b=bandSvg(p,u,cl.reg,bandRows(unifEsp(p.id,lid&&u.esp)),{fix:567});s+=`<g transform="translate(73 251) rotate(-39) scale(.52)">${b.g}</g>`}
 if(has('panoleta'))s+=C.panoleta1+L('sujetador',has('sujetador'));else s+=C.panoleta0;
 const f=C.face;s+=u.img?`<image href="${u.img}" x="60" y="10" width="240" height="240"/>`:`<image href="uniforme/${k}.png" x="${f[0]}" y="${f[1]}" width="${f[2]}" height="${f[3]}"/>`;if(has('gorra'))s+=C.gorra;
 return `<svg class="unsv" viewBox="20 0 320 900" role="img" aria-label="Uniforme de ${h(nom1(p))}"><g stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`}
/* banda extendida (una o dos secciones) con el nombre de cada especialidad al pasar el cursor */
function unifBanda(p,u,lid,ed){const es=unifEsp(p.id,lid&&u.esp),mio=!!(ses&&ses.id===p.id),cl=unifCls(p,lid,u),rows=bandRows(es),two=u.secc==2;
 const sv=(b,lbl)=>`<figure class="bndx"><svg viewBox="-3 -3 106 ${b.H+6}" style="aspect-ratio:106/${b.H+6}" role="img" aria-label="${lbl}"><g stroke-linecap="round" stroke-linejoin="round">${b.g}</g></svg><figcaption>${lbl}</figcaption></figure>`;
 let html;if(two){const f=bandSvg(p,u,cl.reg,rows,{fix:567});let k=0,c=0;for(const r of rows){if(c+r.it.length>f.shown)break;c+=r.it.length;k++}
  const b=bandSvg(p,u,[],rows.slice(k),{back:1});html=sv(f,'Adelante')+sv(b,'Atrás')}else html=sv(bandSvg(p,u,cl.reg,rows),'Banda');
 const nm=es.filter(e=>e.m).length;
 return `<div class="bnds">${html}</div><p class="note">${es.length?`${es.length-nm} ${es.length-nm===1?'especialidad':'especialidades'}${nm?` y ${nm} ${nm===1?'maestría':'maestrías'}`:''}, agrupadas por área. Pasa el cursor (o toca) cada oblea para ver su nombre.${mio&&!lid?' Se agregan solas cada vez que apruebas una.':''}`:mio&&!lid?'Todavía no hay especialidades: cada una que apruebes aparecerá aquí sola, agrupada por área.':lid&&ed?'Todavía no hay especialidades en esta banda. Agrégalas arriba.':'Todavía no tiene especialidades en su banda.'}</p>`}
/* título, editor (solo líderes) y banda; se vuelve a dibujar solo al agregar o quitar una especialidad */
function unifBn(p,u,ed,lid){const mio=!!(ses&&ses.id===p.id),es=lid&&ed?(u.esp||[]).slice().sort((x,y)=>x.localeCompare(y,'es')):[];
 return `<div class="unbn"><h4 style="margin-top:18px">&#127895; ${mio?'Mi banda de especialidades':'Banda de especialidades'}</h4>${lid&&ed?`<div class="unea"><input data-une list="espAllDl" placeholder="Escribe una especialidad" aria-label="Especialidad para agregar a la banda"><button type="button" class="pri sm" data-act="uneadd" data-id="${h(p.id)}">Agregar a la banda</button></div>${espDl()}${es.length?`<details class="unes"><summary>Quitar una especialidad</summary><div class="chips">${es.map(n=>`<button type="button" class="sm" data-act="unedel" data-id="${h(p.id)}" data-v="${h(n)}" aria-label="Quitar ${h(n)}">${h(n)} &times;</button>`).join('')}</div></details>`:''}`:''}${unifBanda(p,u,lid,ed)}</div>`}
async function unifEspSet(b,del){const box=b.closest('.unbn'),el=box&&box.parentElement,id=b.dataset.id,x=el&&el._un;if(!x||!x.lid||x.p.id!==id||!unifEd(id))return;const cur=((UNIF[id]||{}).esp||[]).slice();let esp;
 if(del)esp=cur.filter(n=>n!==b.dataset.v);
 else{const n=espCanon(box.querySelector('[data-une]').value);if(!n){toast('Escribe la especialidad.');return}if(!areaDe(n)){toast('Elige una especialidad de la lista.');return}if(cur.some(y=>slugU(y)===slugU(n))){toast('Esa especialidad ya está en la banda.');return}esp=[...cur,n]}
 b.disabled=true;const ok=await act(()=>db.doc('uniformes/'+id).set({esp,t:Date.now()},{merge:true}));b.disabled=false;if(!ok)return;
 UNIF[id]={...(UNIF[id]||{}),esp};x.u.esp=esp;const fg=el.querySelector('.unsv');if(fg)fg.outerHTML=unifSvg(x.p,x.u,true);box.outerHTML=unifBn(x.p,x.u,true,true);
 if(del){const d=el.querySelector('.unes');if(d)d.open=true}else{const i=el.querySelector('[data-une]');if(i)i.focus()}toast(del?'Se quitó de la banda.':'Agregada a la banda.')}
function unifHtml(p,u,ed,lid){const cl=unifCls(p,lid,u),tiene=UNIP.filter(([k])=>u[k]).length,lbl=(x)=>u.per==='d'&&x[2]?x[2]:x[1];
 const list=`<div class="unck">${UNIP.map(x=>ed?`<label class="ck"><input type="checkbox" data-un="${x[0]}"${u[x[0]]?' checked':''}>${h(lbl(x))}</label>`:`<span class="${u[x[0]]?'ok':'no'}">${u[x[0]]?'&#10003;':'&#10007;'} ${h(lbl(x))}</span>`).join('')}</div>`;
 const sel=ed?`<div class="cols"><label>Figura<select data-uns="per">${opts(lid?['Consejero','Consejera']:['Conquistador','Conquistadora'],u.per==='d'?(lid?'Consejera':'Conquistadora'):(lid?'Consejero':'Conquistador'))}</select></label><label>Banda<select data-uns="secc">${opts(['Una sección','Dos secciones (adelante y atrás)'],u.secc==2?'Dos secciones (adelante y atrás)':'Una sección')}</select></label></div>`:'';
 const av0=ed&&u.ls?`<label>Avatar<select data-unc>${[['',u.propia?'El suyo':'General (aún no tiene uno propio)'],...(u.propia?[['0','General']]:[]),...u.ls.map(z=>[z.id,'De la lista: '+z.n])].map(([k,t])=>`<option value="${h(k)}"${(u.cara||'')===k?' selected':''}>${h(t)}</option>`).join('')}</select></label>`:'';
 const lc=ed&&lid?`<h4 style="margin-top:12px">${ses&&ses.id===p.id?'Mis clases investidas':'Clases investidas'}</h4><div class="unck">${CLASES.map(c=>`<label class="ck"><input type="checkbox" data-unr="${h(c)}"${(u.reg||[]).includes(c)?' checked':''}>${h(c)}</label><label class="ck"><input type="checkbox" data-una="${h(c)}"${(u.adv||[]).includes(c)?' checked':''}>Avanzada de ${h(c)}</label>`).join('')}</div>`:'';
 const ex=ed&&!lid&&(admin||can('secretaria'))?`<label class="ck"><input type="checkbox" data-unx${(u.exc||[]).includes(String(P))?' checked':''}>&#9733; Conquistador del año ${h(P)} (barra de excelencia; la otorga la dirección)</label>`:'';
 return `<div class="unw"><div class="unfig">${unifSvg(p,u,lid)}<p class="note">${tiene} de ${UNIP.length} piezas${cl.reg.length?` · pines: ${cl.reg.join(', ')}`:''}${cl.adv.length?` · barras: ${cl.adv.length}`:''}. ${lid?'':'Las clases y las especialidades se colocan solas.'}</p></div>
 <div class="unin"><h4>${ses&&ses.id===p.id?'¿Qué partes del uniforme tienes?':'Partes del uniforme que tiene'}</h4><p class="note">Lo que falta se ve en gris en la figura.</p>${list}${sel}${av0}${lc}${ex}${ed?`<div class="acts"><button type="button" class="pri sm" data-act="unsave" data-id="${h(p.id)}"${lid?' data-l="1"':''}>Guardar uniforme</button></div>`:''}</div></div>
 ${unifBn(p,u,ed,lid)}`}
async function fillUnif(el,p,lid){if(!el)return;if(!unifSee()){el.innerHTML='';return}
 try{await loadUni()}catch(x){el.innerHTML='<p class="note">No se pudo cargar el uniforme.</p>';return}
 const u0=await unifGet(p.id);if(u0===null){el.innerHTML='<p class="note">No se pudo cargar el uniforme.</p>';return}const u=unifNorm({...u0,per:u0.per||(u0.sexo?'':perAuto(p,lid))});u.img=await caraGet(u0.cara||p.id);u.propia=!!await caraGet(p.id);const jef=admin||can('secretaria');u.ls=jef?await caraLista():null;
 el.innerHTML=`<h3>&#128085; ${ses&&ses.id===p.id?'Mi uniforme':'Uniforme de '+h(nom1(p))}</h3><p class="note">Uniforme de gala según la guía visual del club y el Reglamento de Uniformes DSA Perú: pines de clase en la tapa del bolsillo izquierdo, barras de las avanzadas encima y la barra de excelencia arriba.</p>${unifHtml(p,u,unifEd(p.id),lid)}`;el.dataset.id=p.id;el.dataset.l=lid?'1':'';el._un={p,u,lid}}
async function unifSave(id,b){const box=b.closest('.unw').parentElement,lid=!!b.dataset.l,q=x=>box.querySelector(x);
 const d={t:Date.now()};UNIP.forEach(([k])=>{const c=q(`[data-un="${k}"]`);if(c)d[k]=c.checked});
 const pe=q('[data-uns="per"]');if(pe)d.per=/a$/.test(pe.value)?'d':'v';const sc=q('[data-uns="secc"]');if(sc)d.secc=/^Dos/.test(sc.value)?2:1;
 if(lid){d.reg=[...box.querySelectorAll('[data-unr]:checked')].map(x=>x.dataset.unr);d.adv=[...box.querySelectorAll('[data-una]:checked')].map(x=>x.dataset.una)}
 const x=q('[data-unx]');if(x){const ex=new Set(((UNIF[id]||{}).exc)||[]);x.checked?ex.add(String(P)):ex.delete(String(P));d.exc=[...ex].sort()}
 const uc=q('[data-unc]');if(uc)d.cara=uc.value;
 b.disabled=true;const ok=await act(()=>db.doc('uniformes/'+id).set(d,{merge:true}));b.disabled=false;
 if(ok){UNIF[id]={...(UNIF[id]||{}),...d};fillUnif(box,lid?S.lideres.find(l=>l.id===id):mById(id),lid);toast('Uniforme guardado.')}}
function openUnif(mid){const m0=mById(mid),lid=!m0,m=m0||S.lideres.find(l=>l.id===mid);if(!m||!unifSee())return;const de=lid?m.unidad:pv(m,'unidad');const d=$('#cvd'),b=$('#cvb');b.innerHTML=`<header class="cvh">${av(m,'l')}<div><span class="cvk">Uniforme y banda virtual</span><h3>${h(fullN(m))}</h3><span>${h([lid?(/^consejer/i.test(m.cargo||'consejero')?'Consejero(a)':m.cargo):'',de?'Unidad '+de:''].filter(Boolean).join(' · '))}</span></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header><div id="unDlg"><p class="note">Cargando…</p></div>`;
 d.onclick=e=>{if(e.target===d||e.target.closest('[data-cvclose]'))d.close()};if(!d.open)d.showModal();fillUnif($('#unDlg'),m,lid)}
/* globo con el nombre de la oblea, al pasar el cursor o al tocar */
{let tipEl;const show=(t,x,y,g)=>{if(!tipEl){tipEl=document.createElement('div');tipEl.className='btip'}const host=(g&&g.closest('dialog[open]'))||document.body;if(tipEl.parentNode!==host)host.appendChild(tipEl);tipEl.textContent=t;tipEl.style.left=x+'px';tipEl.style.top=y+'px';tipEl.hidden=false};
 const at=e=>{const g=e.target.closest&&e.target.closest('.bsp[data-tip]');if(!g){if(tipEl)tipEl.hidden=true;return}const r=g.getBoundingClientRect();show(g.dataset.tip,r.left+r.width/2,r.top,g)};
 document.addEventListener('mouseover',at);document.addEventListener('click',at);addEventListener('scroll',()=>{if(tipEl)tipEl.hidden=true},{passive:true})}
/* ---------- carpetas: examen en línea con preguntas al azar ---------- */
const myEx=(mid,cid)=>(S.espexam||[]).find(x=>x.id===mid+'_'+cid);
/* un intento para todos; más los que compró (copo esp_{conquistador}_{carpeta}_{n}) y los que le regaló su instructor (gr) */
const exCo=(mid,cid)=>(S.copo||[]).filter(o=>o.mid===mid&&o.k==='esp'&&o.cap===cid).length;
const exUs=r=>r?n0(r.int)||1:0;
const exMx=(mid,cid)=>1+exCo(mid,cid)+n0((myEx(mid,cid)||{}).gr);
const exAp=(r,m)=>!!r&&r.nota!=null&&r.nota>=minDe(m);
const exPue=(m,cid)=>{const r=myEx(m.id,cid);return !r||(!exAp(r,m)&&exUs(r)<exMx(m.id,cid))};
const exAnt=r=>(r&&r.ant||[]).filter(x=>x&&x.nota!=null).map(x=>x.nota);
const exBt=cid=>`<button type="button" class="pri" data-act="exbuy" data-id="${h(cid)}">Comprar otro intento · ${CPRECIO} pioneros</button>`;
async function exBuy(cid){const m=sesM(),c=S.espcarp.find(x=>x.id===cid);if(c&&!carpAb(c)){toast(carpNo(c));return}if(!m||!c){toast('Solo el mismo conquistador puede comprar el intento, desde su usuario.');return}const r=myEx(m.id,cid);if(!r||exAp(r,m)||exPue(m,cid)||!c.exOn)return;
 if(dig(m)<CPRECIO){toast(`No alcanzan tus pioneros: el intento cuesta ${CPRECIO} y tienes ${Math.round(dig(m))} digitales.`);return}
 const k='exb_'+cid;if(st.conf!==k){st.conf=k;toast(`Toca otra vez para comprar un intento más: se descuentan ${CPRECIO} pioneros.`);setTimeout(()=>{if(st.conf===k)st.conf=''},6000);return}st.conf='';
 if(await act(()=>db.doc('copo/esp_'+m.id+'_'+cid+'_'+(exCo(m.id,cid)+1)).set({mid:m.id,k:'esp',cap:cid,per:P,monto:CPRECIO,txt:c.nombre,fecha:hoy(),t:Date.now()}))){toast(`Intento comprado: −${CPRECIO} pioneros. Repasa la carpeta y vuelve a rendir el examen.`);
  for(const q of ['#exd','#cvd'])if($(q).open)$(q).close();openCarpView(cid);avisar([...dirKeys(),...instKeys(pv(m,'clase'))],'Intento extra comprado',`${short(m.nombre)} compró otro intento (${CPRECIO} pioneros) para el examen de «${c.nombre}».`,'#especialidades')}}
/* el instructor regala otro intento: la nota anterior no se borra, queda como anterior */
async function exRegala(id,b){const r=(S.espexam||[]).find(x=>x.id===id),m=r&&mById(r.mid);if(!r||!m)return;const ap=exAp(r,m);if(!ap&&exPue(m,r.carp)){toast('Ya tiene un intento disponible.');return}
 if(!confirm(`¿Darle otro intento gratis a ${short(m.nombre)}? Su nota anterior queda guardada.`))return;
 if(await act(()=>db.doc('espexam/'+id).update({gr:n0(r.gr)+1,...(ap?{nota:null,ant:[...(r.ant||[]),{nota:r.nota,t:n0(r.t)}]}:{})}))){toast('Listo: ya puede rendir el examen otra vez.');avisar(['m:'+r.mid],'Otro intento para tu examen',`Tu instructor te dio otro intento para el examen de «${r.nombre}».`,'#especialidades')}}
const bancoOf=c=>(c.banco||[]).filter(q=>q&&q.q);
function carpExBlock(c,sx){const nB=bnN(c),n=Math.min(nB,n0(c.exN)||10),t=n0(c.exT)||15,on=c.exOn&&nB;
 if(sx){const rs=(S.espexam||[]).filter(x=>x.carp===c.id).sort((a,b)=>n0(b.nota)-n0(a.nota));
  return `<section class="cvg cvq"><h4>&#128221; Examen en línea <span class="tag ${on?'ok':''}">${on?'Habilitado':'No habilitado'}</span></h4><p class="note" style="margin:0 0 8px">${nB} ${nB===1?'pregunta':'preguntas'} en el banco. A cada conquistador le salen ${n||'…'} al azar, con ${t} minutos.</p><div class="acts"><button type="button" class="sm pri" data-act="carpbanco" data-id="${h(c.id)}">Banco de preguntas y examen</button></div>
  ${rs.length?`<h4 style="margin-top:12px">Resultados</h4><div class="list">${rs.map(x=>{const m=mById(x.mid);return `<div class="file n"><div><strong>${h(m?m.nombre:x.nombreM)}</strong><small>${m&&exPue(m,c.id)?'Tiene otro intento disponible':x.nota==null?'Empezó y no terminó':h(fT(x.t))}${exUs(x)>1?' · intento '+exUs(x):''}${exAnt(x).length?' · antes: '+exAnt(x).join(', '):''}</small></div><span class="acts">${x.nota!=null?`<b class="num ${x.nota>=minDe(m)?'plus':'minus'}">${x.nota}/20</b>`:''}<button type="button" class="sm" data-act="exreset" data-id="${h(x.id)}">Dar otro intento</button></span></div>`}).join('')}</div>`:''}</section>`}
 if(!on)return '';const m=actor(),r=m&&myEx(m.id,c.id);
 if(!carpAb(c))return `<section class="cvg cvq"><h4>&#128221; Examen en línea</h4><p style="margin:0">${r&&r.nota!=null?`Tu nota: <b class="num ${exAp(r,m)?'plus':'minus'}">${r.nota}/20</b>. `:''}${h(carpNo(c))}</p></section>`;
 return `<section class="cvg cvq"><h4>&#128221; Examen en línea</h4>${r?exAp(r,m)?`<p style="margin:0">Tu nota: <b class="num plus">${r.nota}/20</b>. ¡Aprobaste!</p>`:`<p style="margin:0 0 8px">${r.nota!=null?`Tu nota: <b class="num minus">${r.nota}/20</b>. Necesitas ${minDe(m)} para aprobar.`:exAnt(r).length&&exPue(m,c.id)?`Tu nota anterior: <b class="num">${exAnt(r).slice(-1)[0]}/20</b>.`:'Ya empezaste este examen y no se terminó.'} ${exPue(m,c.id)?`<b>Tienes otro intento.</b> ${n} preguntas al azar · ${t} minutos.`:`Puedes comprar otro intento por ${CPRECIO} pioneros${r.nota==null?' o, si se cortó por un problema, pedírselo a tu instructor':''}.`}</p>${exPue(m,c.id)?`<button type="button" class="pri" data-act="carpex" data-id="${h(c.id)}">Rendir el examen otra vez</button>`:exBt(c.id)}`:`<p style="margin:0 0 8px">${n} preguntas al azar · ${t} minutos · nota sobre 20. Tienes un intento; si no apruebas, puedes comprar otro por ${CPRECIO} pioneros.</p><button type="button" class="pri" data-act="carpex" data-id="${h(c.id)}">Rendir el examen</button>`}</section>`}
async function aiModel(cfg){if(!aiMod){const {initializeApp,getApps}=await import(`https://www.gstatic.com/firebasejs/${AIV}/firebase-app.js`);const B=await import(`https://www.gstatic.com/firebasejs/${AIV}/firebase-ai.js`);
 const app=getApps().find(a=>a.name==='ia')||initializeApp(firebase.app().options,'ia');aiMod={B,ai:B.getAI(app,{backend:new B.GoogleAIBackend()})}}return aiMod.B.getGenerativeModel(aiMod.ai,cfg)}
async function aiQs(nombre,txt,n){const model=await aiModel({model:AIM,generationConfig:{responseMimeType:'application/json',temperature:.5,maxOutputTokens:8192}});
 const p=`Eres instructor del Club de Conquistadores (Iglesia Adventista). Escribe ${n} preguntas de opción múltiple, en español sencillo para niños de 10 a 15 años, para evaluar la especialidad "${nombre}".${txt?` Básate SOLO en esta información:\n"""\n${txt.slice(0,20000)}\n"""`:' Usa lo que se enseña en esa especialidad.'}\nCada pregunta tiene 4 opciones y una sola correcta; reparte la letra correcta entre A, B, C y D. Responde SOLO con un arreglo JSON de objetos con las claves q, a, b, c, d y ok (ok es "A", "B", "C" o "D").`;
 const r=await model.generateContent(p);const t=r.response.text().trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim();const arr=JSON.parse(t);
 return (Array.isArray(arr)?arr:(arr.preguntas||[])).filter(q=>q&&q.q&&q.a&&q.b).map(q=>{const ok=String(q.ok||'A').trim().toUpperCase().slice(0,1);return {q:String(q.q),a:String(q.a),b:String(q.b),c:String(q.c||''),d:String(q.d||''),ok:/[ABCD]/.test(ok)?ok:'A'}}).slice(0,n)}
async function openBanco(id){const c=S.espcarp.find(x=>x.id===id);if(!c)return;let B;try{B=JSON.parse(JSON.stringify(await bnGet(c)))}catch(e){toast('No se pudieron abrir las preguntas. Revisa tu conexión.');return}const f=$('#edf');
 const row=(q,i)=>`<div class="bq" data-i="${i}"><div class="bqh"><b>${i+1}.</b><textarea data-bk="q" aria-label="Pregunta ${i+1}" placeholder="Escribe la pregunta">${h(q.q)}</textarea><button type="button" class="sm dan" data-bdel="${i}" aria-label="Quitar la pregunta ${i+1}">&times;</button></div><div class="bqo">${['a','b','c','d'].map(k=>`<label class="bqk"><input type="radio" name="bok${i}" value="${k.toUpperCase()}"${String(q.ok||'A')===k.toUpperCase()?' checked':''} aria-label="La ${k.toUpperCase()} es la correcta"><input data-bk="${k}" value="${h(q[k]||'')}" placeholder="Opción ${k.toUpperCase()}${k>'b'?' (opcional)':''}"></label>`).join('')}</div></div>`;
 const sync=()=>f.querySelectorAll('.bq').forEach(el=>{const q=B[+el.dataset.i];el.querySelectorAll('[data-bk]').forEach(x=>q[x.dataset.bk]=x.value);const ok=el.querySelector('input[type=radio]:checked');q.ok=ok?ok.value:'A'});
 const draw=()=>{$('#bqL').innerHTML=B.map(row).join('')||'<p class="note">Aún no hay preguntas. Añade una o genéralas con IA.</p>';$('#bqN').textContent=B.length};
 f.innerHTML=`<h3>Examen en línea: ${h(c.nombre)}</h3><p class="note">Mientras más preguntas haya, más distinto es cada examen: a cada conquistador le salen algunas al azar. Marca el círculo de la respuesta correcta.</p>
 <div class="cols"><label for="bxN">Preguntas por examen<input type="number" id="bxN" min="1" max="60" value="${n0(c.exN)||10}"></label><label for="bxT">Tiempo (minutos)<input type="number" id="bxT" min="1" max="120" value="${n0(c.exT)||15}"></label></div>
 <label class="ck"><input type="checkbox" id="bxOn"${c.exOn?' checked':''}>Habilitar: los conquistadores pueden rendir el examen en línea</label>
 <details class="bqai"><summary>&#10024; Generar preguntas con IA</summary><label for="bxTx">Pega aquí la información del tema (diapositivas, apuntes, requisitos…)<textarea id="bxTx" style="min-height:120px" placeholder="Si lo dejas vacío, la IA usa lo que se enseña en la especialidad."></textarea></label><div class="acts" style="align-items:end"><label for="bxQ" style="max-width:140px">¿Cuántas?<input type="number" id="bxQ" min="5" max="40" value="20"></label><button type="button" class="pri sm" id="bxGo">Generar preguntas</button></div><p class="note" style="margin:0">Revisa siempre las preguntas de la IA antes de habilitar el examen.</p></details>
 <h4 style="margin:4px 0 0">Banco de preguntas (<span id="bqN"></span>)</h4><div id="bqL" class="bql"></div><button type="button" class="sm" id="bqAdd">+ Añadir pregunta</button>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 draw();
 f.onclick=e=>{const d=e.target.closest('[data-bdel]');if(d){sync();B.splice(+d.dataset.bdel,1);draw()}};
 $('#bqAdd').onclick=()=>{sync();B.push({q:'',a:'',b:'',c:'',d:'',ok:'A'});draw();const t=f.querySelectorAll('.bq textarea');if(t.length)t[t.length-1].focus()};
 $('#bxGo').onclick=async()=>{const b=$('#bxGo');sync();b.disabled=true;b.textContent='Generando…';try{const qs=await aiQs(c.nombre,$('#bxTx').value.trim(),Math.max(5,Math.min(40,n0($('#bxQ').value)||20)));if(!qs.length)throw 0;B.push(...qs);draw();toast(`Se agregaron ${qs.length} preguntas. Revísalas antes de guardar.`)}catch(x){console.warn(x);toast('No se pudo generar con IA. Intenta otra vez o escríbelas a mano.')}b.disabled=false;b.textContent='Generar preguntas'};
 f.onsubmit=async e=>{e.preventDefault();sync();const banco=B.map(q=>({q:String(q.q).trim(),a:String(q.a||'').trim(),b:String(q.b||'').trim(),c:String(q.c||'').trim(),d:String(q.d||'').trim(),ok:q.ok||'A'})).filter(q=>q.q&&q.a&&q.b&&q[q.ok.toLowerCase()]);
  if(banco.length<B.length&&!confirm(`${B.length-banco.length} preguntas están incompletas (sin texto, sin dos opciones o con la correcta vacía) y no se guardarán. ¿Continuar?`))return;
  if(await act(async()=>{await db.doc('espban/'+id).set({q:banco,t:Date.now()});await db.doc('espcarp/'+id).update({banco:[],bn:banco.length,exN:Math.max(1,n0($('#bxN').value)||10),exT:Math.max(1,n0($('#bxT').value)||15),exOn:$('#bxOn').checked})})){$('#ed').close();toast('Examen guardado.')}};
 $('#edX').onclick=()=>$('#ed').close();dlgClean(f);$('#ed').showModal()}
function openCarpExam(id){const c=S.espcarp.find(x=>x.id===id),m=actor();if(!c)return;if(!m){toast('Entra con tu usuario de conquistador para rendir el examen.');return}if(!carpAb(c)){toast(carpNo(c));return}if(!exPue(m,id)){toast(exAp(myEx(m.id,id),m)?'Ya aprobaste este examen.':'Ya usaste tu intento. Puedes comprar otro en la carpeta.');return}
 const nB=bnN(c);if(!nB)return;const nQ=Math.min(nB,n0(c.exN)||10);let Q=[];const arma=B=>{Q=seedSh(B.length,(Date.now()^(Math.random()*1e9))>>>0).slice(0,Math.min(B.length,nQ)).map(i=>B[i])};
 const secs=Math.max(1,n0(c.exT)||15)*60,ref=db.doc('espexam/'+m.id+'_'+id);let i=0,sc=0,end=0,tm=null,fin=false,started=false;const resp=[],d=$('#exd'),b=$('#exb');
 const tick=()=>{const r=Math.max(0,Math.round((end-Date.now())/1000));const e=$('#exT');if(e){e.textContent=Math.floor(r/60)+':'+pad(r%60);e.classList.toggle('poco',r<=30)}if(r<=0)finish()};
 const show=()=>{const q=Q[i];let pick='';b.innerHTML=`<div class="exh"><b>Examen · ${h(c.nombre)}</b><span class="extm" id="exT"></span></div><div class="track"><i style="width:${i/Q.length*100}%"></i></div><p class="note" style="margin:0">Pregunta ${i+1} de ${Q.length}</p><h3>${h(q.q)}</h3><div class="vote">${['a','b','c','d'].filter(k=>q[k]).map(k=>`<button type="button" data-xo="${k.toUpperCase()}"><span><b>${k.toUpperCase()})</b> ${h(q[k])}</span></button>`).join('')}</div><div class="acts" style="justify-content:flex-end"><button type="button" class="pri" id="exN" disabled>${i<Q.length-1?'Siguiente':'Terminar examen'}</button></div>`;tick();
  b.querySelectorAll('[data-xo]').forEach(x=>x.onclick=()=>{pick=x.dataset.xo;b.querySelectorAll('[data-xo]').forEach(y=>y.classList.toggle('on',y===x));$('#exN').disabled=false});
  $('#exN').onclick=()=>{resp[i]=pick;if(pick===String(q.ok||'A'))sc++;i++;i<Q.length?show():finish()}};
 async function finish(){if(fin)return;fin=true;clearInterval(tm);const nota=r1(sc/Q.length*20),min=minDe(m),ok=nota>=min,fi=myFi(m.id,id),hoja=okFiles(c.hoja).length||(c.req||[]).length,comp=ok&&fi&&fi.estado==='aprobada'&&Array.isArray(fi.pz),pos=(espFin(P)[id]||[]).length+1;
  b.innerHTML=`${avImg(ok?'63':'A13','avres')}<h3>${ok?'¡Aprobaste!':'Esta vez no alcanzó'}</h3><p class="big ${ok?'plus':'minus'}" style="margin:0">${nota} <small class="note">de 20</small></p><p>${sc} de ${Q.length} respuestas correctas. ${ok?comp?`¡Completaste la especialidad! Quedaste en el <b>${pos}.º puesto</b> y ganaste <b>${n0(fi.pz[Math.min(pos,4)-1])} pioneros</b>.`:hoja?fi&&fi.estado==='aprobada'?'¡Muy bien!':fi?'¡Muy bien! Cuando aprueben tu ficha, habrás completado la especialidad.':'¡Muy bien! Ahora envía tu ficha para completar la especialidad.':'¡Muy bien! Tu instructor registrará la especialidad.':`Necesitas ${min} para aprobar. ${exPue(m,id)?'Todavía tienes otro intento: repasa la carpeta antes de usarlo.':`Repasa la carpeta y, si quieres, compra otro intento por ${CPRECIO} pioneros.`}`}</p><p class="note" id="exS">Guardando tu nota…</p><div class="acts" style="justify-content:flex-end">${ok||exPue(m,id)?'':exBt(id)}<button type="button" class="pri" id="exC">Cerrar</button></div>`;
  $('#exC').onclick=()=>d.close();const okS=await act(()=>ref.update({nota,aciertos:sc,tot:Q.length,resp,t:Date.now()}));
  const s=$('#exS');if(s)s.textContent=okS?'Tu nota quedó guardada y se avisó a tu instructor.':'No se pudo guardar la nota. Avísale a tu instructor.';
  if(okS)avisar([...dirKeys(),...instKeys(pv(m,'clase'))],'Examen de especialidad',`${m.nombre} rindió el examen en línea de «${c.nombre}»: ${nota}/20 (${ok?'aprobado':'desaprobado'}).`,'#especialidades')}
 d.oncancel=e=>{e.preventDefault();if(!started||fin){d.close();return}if(confirm('¿Terminar el examen ahora? Las preguntas sin responder cuentan como incorrectas.'))finish()};
 b.innerHTML=`<h3>Examen de ${h(c.nombre)}</h3><p>${nQ} preguntas al azar · ${Math.round(secs/60)} minutos · nota sobre 20.</p><p>Aparece una pregunta a la vez y no se puede regresar. Si se acaba el tiempo, el examen se entrega solo. <b>${myEx(m.id,id)?'Este es tu intento '+(exUs(myEx(m.id,id))+1)+'.':'Tienes un solo intento;'}</b> ${myEx(m.id,id)?'':`si no apruebas, puedes comprar otro por ${CPRECIO} pioneros. `}Necesitas <b>${minDe(m)}</b> para aprobar.</p><div class="acts" style="justify-content:flex-end"><button type="button" id="exC">Ahora no</button><button type="button" class="pri" id="exGo">Comenzar</button></div>`;
 $('#exC').onclick=()=>d.close();
 $('#exGo').onclick=async()=>{const g=$('#exGo');g.disabled=true;const r0=myEx(m.id,id);if(!await act(()=>r0?ref.update({nota:null,int:exUs(r0)+1,ant:[...(r0.ant||[]),{nota:r0.nota??null,t:n0(r0.t)}],resp:[],aciertos:0,per:P,t:Date.now()}):ref.set({mid:m.id,nombreM:fullN(m),carp:id,nombre:c.nombre,nota:null,int:1,per:P,t:Date.now()}))){g.disabled=false;return}
  /* recién con el intento empezado se pueden leer las preguntas */
  const trae=async()=>{b.innerHTML='<p class="note" role="status">Preparando tu examen…</p>';let B=[];try{B=await bnGet(c)}catch(e){console.warn(e)}if(!B.length){b.innerHTML='<h3>No se pudo cargar el examen</h3><p>Tu intento no se perdió. Revisa tu conexión a internet y vuelve a probar sin cerrar esta ventana.</p><div class="acts"><button type="button" class="pri" id="exRe">Probar otra vez</button></div>';$('#exRe').onclick=trae;return}arma(B);started=true;end=Date.now()+secs*1000;tm=setInterval(tick,500);show()};trae()};
 d.addEventListener('close',()=>{clearInterval(tm);d.oncancel=null;if(started&&!fin)finish()},{once:true});d.showModal()}

/* ---------- eventos de lo nuevo ---------- */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
 if(a==='unicfg')openUniCfg();else if(a==='univer')openUnrem('');else if(a==='unideshacer')uDeshacer(b);else if(a==='piocfg')b.dataset.v==='as'?openAsCfg():openPcf(b.dataset.v);else if(a==='exbuy')exBuy(id);else if(a==='redcfg')openRedCfg();else if(a==='plc'){st.plSel=1;st.plC=b.dataset.v;render()}
 else if(a==='pltri')openPlanT(b.dataset.v);
 else if(a==='pec'){st.peC=b.dataset.v;render()}
 else if(a==='penew')openPlanEsp('');else if(a==='peedit')openPlanEsp(id);
 else if(a==='carpnew')openCarp('');else if(a==='carpedit'){if($('#cvd').open)$('#cvd').close();openCarp(id)}
 else if(a==='carpopen'){if($('#cvd').open)$('#cvd').close();openCarpView(id)}
 else if(a==='espreq')openEspReq(b.dataset.n);else if(a==='confeti')confeti();else if(a==='cumcard')openCumCard(id);else if(a==='uacted')openUAct(b.dataset.v,id);else if(a==='dfhj')dfBajaHoja(+b.dataset.n,b);else if(a==='dfpdf')dfPdf(b);else if(a==='dfver')openDinCat(null,+b.dataset.n);else if(a==='dfcat')openDinCat(b.dataset.f?{u:b.dataset.v,f:b.dataset.f}:null);else if(a==='plv'){if(b.dataset.v==='esp'){location.hash='#planesp';return}st.plV=b.dataset.v;if(location.hash!=='#plan')location.hash='#plan';renderPlanes()}else if(a==='pcf'){st.pcF=b.dataset.v;renderPlanClub()}else if(a==='pcnew'||a==='pcinfo')openPCInfo();else if(a==='pccopy')pcCopy();else if(a==='pcadd')openPC(null);else if(a==='pced')openPC(+b.dataset.i);else if(a==='pcprint')pcPrint();else if(a==='pgmv'){st.pgF=addD(st.pgF||proxDom(),+b.dataset.v);renderProg()}else if(a==='pged')openProg();else if(a==='pgres'){if(confirm('¿Volver al programa automático de este domingo?'))act(()=>db.doc('programa/'+st.pgF).delete())}else if(a==='pgprint')progPrint();else if(a==='sfnew')sfNew();else if(a==='sfup')sfUp(id,n0(b.dataset.n));else if(a==='sfsell')sfSell(id,b);else if(a==='sfdel')sfDel(id,b);else if(a==='rint'){st.rinT=b.dataset.v;renderUnidad()}else if(a==='rined')openRin(b.dataset.v,b.dataset.f,b.dataset.i);else if(a==='retosub')openRetoSub(b.dataset.v,b.dataset.k);else if(a==='retofoto')retoFoto(id);else if(a==='retook')retoOkAct(id,b);else if(a==='retobs')retoObs(id);else if(a==='ctel')setTel(id);else if(a==='unif')openUnif(id);else if(a==='unsave')unifSave(id,b);else if(a==='uneadd'||a==='unedel')unifEspSet(b,a==='unedel');else if(a==='espcat')goEspCat(b.dataset.a);
 else if(a==='carpon')carpOn(id);
 else if(a==='carpbanco'){if($('#cvd').open)$('#cvd').close();openBanco(id)}
 else if(a==='carpex'){if($('#cvd').open)$('#cvd').close();openCarpExam(id)}
 else if(a==='exreset')exRegala(id,b)
 else if(a==='recibo')openRecibo(id);
 else if(a==='memcons')openMemCons(id);
 else if(a==='rtok'){const r=(S.retos||[]).find(x=>x.id===id);if(!r)return;b.disabled=true;if(await act(()=>db.doc('retos/'+id).update({estado:'aprobado',pts:RPTS(),por:keyN(myKey()),tr:Date.now()}))){toast('Reto aprobado: +'+RPTS()+' pioneros.');avisar(['m:'+r.mid],'Reto aprobado',`¡Tu foto del reto del día fue aprobada! Ganaste ${RPTS()} pioneros.`,'#preguntas')}else b.disabled=false}
 else if(a==='rtno'){const r=(S.retos||[]).find(x=>x.id===id);if(!r)return;const mot=prompt('¿Por qué no se aprueba? (se le enviará al conquistador)','La foto no corresponde al reto de hoy.');if(mot===null)return;if(await act(()=>db.doc('retos/'+id).update({estado:'rechazado',nota:mot,por:keyN(myKey()),tr:Date.now()}))){toast('Reto marcado como no aprobado.');avisar(['m:'+r.mid],'Reto no aprobado',`Tu foto del reto del día no fue aprobada: ${mot}`,'#preguntas')}}
 else if(a==='pfgo'){location.hash='#perfil'}
 else if(a==='cvver')viewFile(b.dataset.v,b.dataset.n);
 else if(/^cf(send|ok|no|del)$/.test(a))cfAct(a,id,b);
 else if(a==='certesp')openCert('esp');else if(a==='certcla')openCert('cla');
 else if(a==='cvquiero'){const c=S.espcarp.find(x=>x.id===id),m=actor();if(!c)return;if(!m){toast('Entra con tu usuario de conquistador para avisar a tu instructor.');return}
  b.disabled=true;const ok=await avisar([...dirKeys(),...instKeys(pv(m,'clase'))],'Quiere rendir una especialidad',`${m.nombre}${pv(m,'clase')?' ('+pv(m,'clase')+')':''} quiere rendir la evaluación de la especialidad «${c.nombre}». Coordina con él o ella el examen y la ficha.`,'#especialidades');
  if(ok){b.textContent='¡Listo! Ya se avisó a tu instructor';toast('Se avisó a tu instructor y a la dirección.')}else{b.disabled=false;toast('No se pudo enviar el aviso.')}}
 else if(a==='esinf')espOpts('pdf');else if(a==='escsv')espOpts('csv');
 else if(a==='rqall'){const o=b.dataset.v==='1';st.rqOpen=st.rqOpen||{};document.querySelectorAll('#rqList details.rqs').forEach(x=>{x.open=o;st.rqOpen[x.dataset.rqs]=o})}
 else if(a==='evnew')openEval('');else if(a==='evedit')openEval(id);
 else if(a==='libedit')openLib(b.dataset.v,b.dataset.c);
 else if(a==='capnew')openCap(b.dataset.v,b.dataset.c,'');
 else if(a==='capedit')openCap('','',id);
 else if(a==='cert'){const m=mById(id);if(!m)return;certDl(b.dataset.k,m,b.dataset.f||'')}
 else if(a==='cbcdone'){const mid=($('#cbcM')||{}).value;if(!mid){toast('Elige al conquistador.');return}if(await act(()=>db.doc('libros/cb_'+mid+'_'+P).set({tipo:'cb',mid,per:P,t:Date.now(),por:keyN(myKey())}))){avisar(['m:'+mid],'¡Completaste la clase bíblica!','Ya puedes descargar tu certificado en la pestaña Clase bíblica.','#clasebiblica');toast('Marcado. El conquistador ya puede descargar su certificado.')}}
 else if(a==='habcl'){if(!(owner||admin||can('director')))return;const per=b.dataset.per,cur=String((S.config||{}).habClases||'').split(',').map(x=>x.trim()).filter(Boolean).filter(x=>x!==per);if(b.checked)cur.push(per);await act(()=>db.doc('club/config').set({habClases:cur.join(',')},{merge:true}))}
 else if(a==='certtog'){if(!owner)return;const k=certK(b.dataset.k);await act(()=>db.doc('club/config').set({certOff:{[k]:!b.checked}},{merge:true}))}
 else if(a==='certgrant'){if(!owner)return;const mid=($('#cgM')||{}).value,k=($('#cgK')||{}).value;if(!mid||!k){toast('Elige al conquistador y el certificado.');return}if(await act(()=>db.doc('libros/cert_'+mid+'_'+certK(k)+'_'+P).set({tipo:'cert',mid,k:certK(k),per:P,t:Date.now(),por:'owner'}))){avisar(['m:'+mid],'Tienes un certificado','Ya puedes descargarlo en la pestaña del libro o de la clase bíblica.','#inicio');toast('Certificado otorgado.')}}
 else if(a==='certgdel'){if(!owner)return;await act(()=>db.doc('libros/'+id).delete())}
 else if(a==='certprev'){certDl(b.dataset.k,{id:'x',nombre:'Nombre del conquistador'},hoy())}
 else if(a==='cbcdel'){if(!(owner||admin||can('director')))return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Quitar? Toca otra vez';return}await act(()=>db.doc('libros/'+id).delete())}
 else if(a==='boleta'){if(!can('tesoreria'))return;const p=S.pagos.find(x=>x.id===id);if(!p){toast('No encontré ese pago.');return}let c;try{c=await cpEmite(id,p)}catch(e){fail(e);return}openRecibo(null,c)}
 else if(a==='formedit')openForm();
 else if(a==='capav')openAvance(id);
 else if(a==='capex')openExam(id);
 else if(a==='capact')openAct(id);
 else if(a==='capfis'){const cap=S.capitulos.find(x=>x.id===id),m=actor();if(!cap)return;if(!m){toast('Entra con tu usuario de conquistador.');return}
  if(!confirm('¿Vas a completar la actividad en físico (impresa)? Se le avisará al director para que la reciba.'))return;const cl=libClase(cap.lib),L=libOf(cap.lib);
  if(await act(()=>db.doc('libprog/'+m.id+'_'+id).update({mid:m.id,lib:cap.lib,cap:id,act:{modo:'fisico',rec:false,t:Date.now()}}))){toast('Listo. Ya se avisó al director.');
   avisar([...dirKeys(),...(cl?instKeys(cl):[])],'Actividad en físico',`${m.nombre} completará en físico la actividad del capítulo ${cap.n} de ${L.titulo?'«'+L.titulo+'»':(cl?'el libro de '+cl:'el libro del año')}. Márcala como recibida cuando te la entregue.`,'#mensajes')}}
 else if(a==='fisrec'){const p=S.libprog.find(x=>x.id===id);if(p&&await act(()=>db.doc('libprog/'+id).update({act:{rec:true}}))){toast('Marcada como recibida.');avisar(['m:'+p.mid],'Actividad recibida','El director recibió tu actividad en físico. ¡Gracias!','')}}
 else if(a==='play'){b.disabled=true;try{const u=await BK.blobURL(b.dataset.v);const v=/\.(mp4|webm|mov|m4v)$/i.test(b.dataset.n||'');const el=document.createElement(v?'video':'audio');el.controls=true;el.src=u;el.className='media';b.replaceWith(el);el.play().catch(()=>{})}catch(x){b.disabled=false;toast(x&&x.cod?'No se pudo abrir: '+x.message:'No se pudo abrir el archivo. Inicia sesión.')}}
 else if(a==='msrep'){const k=b.dataset.v,sel=$('#msTo');if(![...sel.options].some(o=>o.value==='k:'+k))sel.add(new Option(keyN(k),'k:'+k));sel.value='k:'+k;$('#msS').value=/^Re:/.test(b.dataset.s||'')?b.dataset.s:'Re: '+(b.dataset.s||'');$('#msT').focus();$('#msT').scrollIntoView({behavior:'smooth',block:'center'})}
 else if(a==='msgo'){const v=$('#msTo').value,s=$('#msS').value.trim(),t=$('#msT').value.trim();if(!t){toast('Escribe el mensaje.');return}const r=resolveTo(v);if(!r.para.filter(x=>x!==myKey()).length){toast('No hay a quién enviar en ese grupo.');return}
  b.disabled=true;const ok=await avisar(r.para,s||'Mensaje',t,'','msg',r.grupo);b.disabled=false;if(ok){$('#msS').value='';$('#msT').value='';toast('Mensaje enviado.')}else toast('No se pudo enviar el mensaje.')}
 else if(a==='yapeedit')openYape();
 else if(a==='cpz')b.classList.toggle('z');
 else if(a==='cpok'){const c=S.comprobantes.find(x=>x.id===id);if(!c)return;b.disabled=true;const cu=S.cuotas.find(x=>inP(x)&&x.concepto===c.concepto);
  if(await act(async()=>{await db.collection('pagos').add({mid:c.mid,nombreM:c.nombreM||'',cid:cu?cu.id:'',concepto:c.concepto||'',monto:n0(c.monto),fecha:hoy(),metodo:'Yape',estado:'Pagado',comp:id,per:c.per||P,t:Date.now()});
   await db.doc('comprobantes/'+id).update({estado:'aprobado',por:keyN(myKey()),tr:Date.now()});
   if(/inscrip/i.test(c.concepto||''))await db.doc('privados/'+c.mid).update({p:{[c.per||P]:{inscripcion:'Pagada',plan:/plus/i.test(c.concepto)?'Plus':'Regular'}}})})){
   toast('Pago registrado.');avisar(['m:'+c.mid,...(c.apo?['a:'+c.apo]:[])],'Pago confirmado',`Tu pago de ${c.concepto} por ${soles(c.monto)} se registró correctamente. Ya puedes descargar tu comprobante en Tesorería o en Mi perfil. ¡Gracias!`,'#tesoreria')}else b.disabled=false}
 else if(a==='cpdel'){if(!owner)return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Eliminar? Toca otra vez';setTimeout(()=>{if(b.isConnected){b.dataset.s='';b.textContent='Eliminar'}},4000);return}if(await act(()=>db.doc('comprobantes/'+id).delete()))toast('Comprobante eliminado.')}
 else if(a==='cpno'){const c=S.comprobantes.find(x=>x.id===id);if(!c)return;const mot=prompt('¿Por qué no es válido? (se le enviará al conquistador)','No encontramos este Yape en la cuenta del club.');if(mot===null)return;
  if(await act(()=>db.doc('comprobantes/'+id).update({estado:'rechazado',nota:mot,por:keyN(myKey()),tr:Date.now()}))){toast('Comprobante marcado como no válido.');avisar(['m:'+c.mid,...(c.apo?['a:'+c.apo]:[])],'Comprobante no válido',`Tu comprobante de ${c.concepto} (${soles(c.monto)}) no es válido: ${mot} Si ya pagaste, comunícate con la tesorería.`,'#tesoreria')}}
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.rqs){st.rqOpen=st.rqOpen||{};st.rqOpen[d.dataset.rqs]=d.open}},true);
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.evsel!==undefined&&t.matches('[data-evsel]')){st.evSel=t.value;render()}});
$('#avBtn').onclick=()=>{location.hash='#mensajes'};
$('#cpC').onchange=()=>{const o=$('#cpC').selectedOptions[0];$('#cpM').value=o&&o.dataset.m||''};
$('#cpGo').onclick=async()=>{const m=actor()||apoKid(),f=$('#cpF').files[0];if(!m){toast('Entra con tu usuario de conquistador.');return}if(!f){toast('Elige la foto o captura de tu Yape.');return}
 const b=$('#cpGo');b.disabled=true;toast('Subiendo la captura…');const url=await up(await shrink(f,1400));if(!url){b.disabled=false;return}
 const d={mid:m.id,nombreM:fullN(m),concepto:$('#cpC').value,monto:n0($('#cpM').value),img:url,estado:'enviado',per:P,t:Date.now(),...(esApo()?{apo:ses.id}:{})};
 const ok=await act(()=>db.collection('comprobantes').add(d));b.disabled=false;
 if(ok){$('#cpF').value='';toast('Comprobante enviado. Te llegará un aviso cuando la tesorería lo revise.');avisar(tesKeys(),'Nuevo comprobante de Yape',`${m.nombre} envió su Yape de ${d.concepto} (${soles(d.monto)}).`,'#tesoreria')}};
$('#esN').addEventListener('change',()=>{const a=areaDe($('#esN').value);if(a)$('#esA').value=a});

/* ---------- asistente del club (IA) ---------- */
const AIV='12.0.0',AIM='gemini-3.5-flash-lite';let aiChat=null,aiFail=false,aiBusy=false,aiMod=null,aiCtx='';
const AISYS='Eres el asistente del Club de Conquistadores Emanuel (Iglesia Adventista del Séptimo Día, Tacna, Perú). Responde siempre en español, breve, claro y amable: te escriben conquistadores (niños de 10 a 15 años), padres y líderes.\nReglas:\n1. Para cualquier dato del club (quién es instructor o consejero, fechas de actividades como la clausura o el campamento, planes de trabajo, libro del año, especialidades, cuotas, inscripción, unidades) usa SIEMPRE los DATOS DEL CLUB de abajo y busca en todas sus secciones antes de responder. Da nombres completos y fechas exactas.\n2. Para temas generales (Conquistadores, la Biblia, especialidades, nudos, campamento, ideales) puedes usar tu conocimiento general.\n3. Si un dato del club no aparece en los datos, dilo con sencillez y sugiere preguntar a la directiva. No inventes fechas, montos ni nombres.\n4. Nunca pidas ni des contraseñas, datos de salud ni teléfonos de familias.\n\nDATOS DEL CLUB:\n';
function clubCtx(){const c=S.config||{},Y=yp(),L=[],cut=(s,n)=>String(s||'').replace(/\s+/g,' ').slice(0,n);
 L.push(`Club: ${c.nombre||'Club Emanuel'} (${c.sub||'Club de Conquistadores'}). ${c.about||''}`);
 if(c.direccion)L.push('Dirección: '+c.direccion);if(c.horario)L.push('Reuniones: '+c.horario);if(c.telefonos)L.push('Teléfonos de contacto del club: '+c.telefonos);if(c.facebook)L.push('Facebook: '+c.facebook);
 L.push(`Tesorería: ${Y.tesorero||'tesorero del club'}. Pagos por Yape${Y.yape?' al número '+Y.yape:''}${Y.titular?' a nombre de '+Y.titular:''}. Después de yapear, el conquistador sube la captura en la pestaña Tesorería y le llega un aviso cuando se registra.`);
 L.push(`Inscripción regular S/ ${n0(c.insReg)||25}: incluye ${INS_REG.join(', ')}. Inscripción plus S/ ${n0(c.insPlus)||50}: todo lo de la regular más el polo del club.`);
 if(c.pagosNota)L.push('Nota de pagos: '+c.pagosNota);if(c.aviso)L.push('Aviso: '+c.aviso);
 S.cuotas.filter(inP).forEach(x=>L.push(`Cuota ${x.concepto}: S/ ${n0(x.monto)}${x.vence?', vence el '+x.vence:''}`));
 S.info.forEach(i=>L.push(`${i.titulo}: ${cut(i.contenido,800)}`));S.faq.forEach(q=>L.push(`Pregunta frecuente: ${q.p} Respuesta: ${q.r}`));
 L.push('Hoy es '+hoy()+'. Periodo (año) '+P+'.');
 L.push('\nDIRECTIVA Y LÍDERES (nombre completo: cargo, clase que enseña, unidad que acompaña):');
 S.lideres.slice().sort((a,b)=>n0(a.orden)-n0(b.orden)).forEach(l=>L.push(`- ${fullN(l)}: ${[l.cargo||l.rol,l.clase&&'instructor(a) de la clase '+l.clase,l.unidad&&'consejero(a) de la unidad '+l.unidad].filter(Boolean).join('; ')}`));
 L.push('\nCLASES (instructor y conquistadores de '+P+'):');
 CLASES.forEach(k=>{const ins=S.lideres.filter(l=>l.clase===k).map(fullN);const ms=S.miembros.filter(m=>pv(m,'unidad')&&pv(m,'clase')===k).map(m=>m.nombre);L.push(`- Clase ${k}: instructor(es) ${ins.join(', ')||'sin asignar'}; ${ms.length} conquistadores${ms.length?' ('+ms.join(', ')+')':''}.`)});
 L.push('\nUNIDADES:');unidades().forEach(u=>{const i=S.unidades.find(x=>x.nombre===u)||{};const cons=S.lideres.filter(l=>l.unidad===u).map(fullN);
  L.push(`- Unidad ${u}: `+[i.lema&&'lema '+i.lema,i.versiculo&&'versículo '+i.versiculo,i.cancion&&'canción '+i.cancion,i.edad&&'edades '+i.edad,i.genero,i.capitan&&'capitán(a) '+i.capitan,i.clases&&'clases '+i.clases,cons.length&&'consejeros '+cons.join(', '),S.miembros.filter(m=>pv(m,'unidad')===u).length+' integrantes'].filter(Boolean).join('; '))});
 L.push('\nACTIVIDADES Y FECHAS (calendario):');
 S.eventos.filter(e=>inP(e)||(e.fecha||'')>=hoy()).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||'')).forEach(e=>L.push(`- ${e.fecha||'sin fecha'}${e.hora?' '+e.hora:''}: ${e.titulo}${e.lugar?' en '+e.lugar:''}${e.tipo==='Importante'?' (importante)':''}. ${cut(e.desc,240)}${e.premio?' Premio '+e.premio+' pioneros.':''}${(e.fecha||'')<hoy()?' (ya se realizó)':''}`));
 const pls=CLASES.map(k=>{const d=planOf(k);return TRI.map(([t,n,ms])=>{const x=d[t]||{};const it=(x.items||[]).map(id=>(tarjeta(k).find(q=>q.id===id)||{}).t).filter(Boolean);return x.txt||it.length||x.cuad?`- ${k}, ${n} (${ms}): ${cut(x.txt,300)}${it.length?' Requisitos: '+cut(it.join('; '),300):''}${x.cuad?' Materiales: '+x.cuad:''}`:''}).filter(Boolean).join('\n')}).filter(Boolean);
 if(pls.length)L.push('\nPLAN DE TRABAJO DE CLASES '+P+':\n'+pls.join('\n'));
 const pe=S.planesp.filter(inP);if(pe.length){L.push('\nPLAN DE ESPECIALIDADES '+P+':');pe.forEach(p=>L.push(`- ${p.nombre} (${p.cat||'todo el club'}): del ${p.desde||'?'} al ${p.hasta||'?'}${p.resp?', instructor '+p.resp:''}. ${cut(p.desc,200)}`))}
 const ev=S.espeval.filter(inP);if(ev.length){L.push('\nESPECIALIDADES EVALUADAS:');ev.forEach(E=>{const rs=evRes(E).filter(x=>x.ap);L.push(`- ${E.nombre} (${E.fecha}): ${rs.length} aprobados. Primeros: ${rs.slice(0,3).map(x=>x.pos+'° '+x.m.nombre+' '+x.prom).join(', ')||'ninguno'}`)})}
 const lb=libOf(libId('anio'));const lc=capsOf(libId('anio'));L.push(`\nLIBRO DEL AÑO ${P}: ${lb.titulo||'por anunciar'}${lb.autor?' de '+lb.autor:''}. ${cut(lb.desc,300)}${lc.length?' Capítulos: '+lc.map(x=>`${x.n}. ${x.titulo||''} (desde ${x.fecha||'?'})`).join('; '):''}`);
 CLASES.forEach(k=>{const b=libOf(libId('clase',k));if(b.titulo)L.push(`Libro de la clase ${k}: ${b.titulo}${b.autor?' de '+b.autor:''}. ${capsOf(libId('clase',k)).length} capítulos.`)});
 CLASES.forEach(k=>{const s=S.sesiones.filter(x=>x.clase===k).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||''))[0];if(s){const it=tarjeta(k);L.push(`Lo último trabajado en ${k} (${s.fecha}): ${cut((s.items||[]).map(id=>(it.find(q=>q.id===id)||{}).t).filter(Boolean).join('; '),300)}${s.tarea?' Tarea: '+cut(s.tarea,200):''}`)}});
 const cb=S.clasebiblica.filter(inP).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).slice(0,3);if(cb.length)L.push('Clases bíblicas recientes: '+cb.map(x=>`${x.fecha} ${x.tema||''}`).join('; '));
 L.push('\nLos rankings se hacen con los pioneros RECOLECTADOS en el año: gastar o comprar no baja puestos. Aparte está lo que cada uno tiene disponible para usar en la banca.\nRanking de unidades por pioneros recolectados: '+unitTotals().map(([u,v],i)=>`${i+1}° ${u} ${v}`).join(', '));
 L.push('Mejores conquistadores por pioneros recolectados: '+S.miembros.filter(m=>pv(m,'unidad')).sort((a,b)=>rec(b)-rec(a)).slice(0,5).map(m=>`${m.nombre} ${rec(m)}`).join(', '));
 L.push('Clases: '+CLASES.join(', ')+`. Nota mínima para aprobar exámenes y especialidades: ${notaMin('Amigo')} (Amigo, Compañero, Explorador) y ${notaMin('Guía')} (Pionero, Excursionista, Guía). La moneda del club son los pioneros (billetes de 5, 10, 20, 50 y 100). Se ganan con asistencia los domingos, clase bíblica los sábados, actividades, especialidades evaluadas (1° 150, 2° 100, 3° 75, demás aprobados 50) y la pregunta del día; se usan en la tienda y en subastas.`);
 return L.join('\n').slice(0,40000)}
async function aiStart(){if(aiFail)return null;const ctx=clubCtx();if(aiChat&&ctx===aiCtx)return aiChat;
 try{if(!aiMod){const {initializeApp,getApps}=await import(`https://www.gstatic.com/firebasejs/${AIV}/firebase-app.js`);const B=await import(`https://www.gstatic.com/firebasejs/${AIV}/firebase-ai.js`);
   const app=getApps().find(a=>a.name==='ia')||initializeApp(firebase.app().options,'ia');aiMod={B,ai:B.getAI(app,{backend:new B.GoogleAIBackend()})}}
  let hist=[];if(aiChat){try{hist=await aiChat.getHistory()}catch(e){hist=[]}}
  const model=aiMod.B.getGenerativeModel(aiMod.ai,{model:AIM,systemInstruction:AISYS+ctx,generationConfig:{maxOutputTokens:700,temperature:.3}});aiChat=model.startChat({history:hist.slice(-12)});aiCtx=ctx}
 catch(e){aiFail=true;console.warn('IA no disponible',e)}return aiChat}
const STOPW=new Set(['cual','cuales','como','quien','quienes','cuando','donde','esta','este','estan','para','club','sobre','tiene','tienen','hace','puedo','puede','son','eres','hola','dime','saber','quiero','favor','porfa']);
function localAns(q){const w=norm(q).split(/\s+/).filter(x=>x.length>3&&!STOPW.has(x));if(!w.length)return '';const c=S.config||{},Y=yp();
 const next=S.eventos.filter(e=>(e.fecha||'')>=hoy()).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||''))[0];
 const docs=[...S.faq.map(x=>[x.p+' '+x.r,x.r]),...S.info.map(x=>[x.titulo+' '+x.contenido,x.titulo+': '+x.contenido]),
  ['inscripcion inscribirse costo precio cuanto cuesta plus regular polo',`Inscripción regular S/ ${n0(c.insReg)||25} (${INS_REG.join(', ')}). Inscripción plus S/ ${n0(c.insPlus)||50}: lo mismo más el polo del club. Se paga por Yape${Y.yape?' al '+Y.yape:''} y se sube la captura en Tesorería.`],
  ['yape pagar pago tesorero tesorera numero',`Pagos por Yape${Y.yape?' al '+Y.yape:''}${Y.tesorero?' (tesorería: '+Y.tesorero+')':''}. Después sube la captura en la pestaña Tesorería.`],
  ['direccion lugar reuniones horario hora',[c.direccion&&'Dirección: '+c.direccion,c.horario&&'Reuniones: '+c.horario].filter(Boolean).join('. ')],
  ['actividad actividades proxima evento salida',next?`La próxima actividad: ${next.titulo}, ${fD(next.fecha)}${next.hora?' a las '+next.hora:''}${next.lugar?' en '+next.lugar:''}.`:''],
  ['ranking unidad primera ganando puntos pioneros','Ranking de unidades: '+unitTotals().slice(0,3).map(([u,v],i)=>`${i+1}° ${u} (${v})`).join(', ')],
  ['libro lectura capitulo capitulos',(l=>`Libro del año ${P}: ${l.titulo||'por anunciar'}. Está en la pestaña Libro del año.`)(libOf(libId('anio')))]];
 S.eventos.forEach(e=>{const k=norm(e.titulo);docs.push([`${k} ${k} ${norm(e.desc)} fecha`,`${e.titulo}: ${fD(e.fecha,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}${e.hora?' a las '+e.hora:''}${e.lugar?' en '+e.lugar:''}.${(e.fecha||'')<hoy()?' (ya se realizó)':''}`])});
 CLASES.forEach(k=>{const n=norm(k),ins=S.lideres.filter(l=>l.clase===k).map(fullN);docs.push([`${n} ${n} ${n} clase instructor instructora profesor profesora ensena`,ins.length?`La clase ${k} la enseña ${ins.join(' y ')}.`:`La clase ${k} aún no tiene instructor asignado en la página.`]);
  const d=planOf(k);const t=TRI.map(([x,nm])=>d[x]&&d[x].txt?`${nm}: ${d[x].txt}`:'').filter(Boolean).join(' · ');if(t)docs.push([`${n} ${n} plan trabajo trimestre`,`Plan de ${k}: ${t}`])});
 S.lideres.forEach(l=>{docs.push([`${norm(fullN(l))} ${norm(fullN(l))} ${norm(l.cargo)}`,`${fullN(l)}: ${[l.cargo||l.rol,l.clase&&'clase '+l.clase,l.unidad&&'unidad '+l.unidad].filter(Boolean).join(', ')}.`])});
 unidades().forEach(u=>{const i=S.unidades.find(x=>x.nombre===u)||{};const cons=S.lideres.filter(l=>l.unidad===u).map(fullN);const un=norm(u);
  docs.push([`${un} ${un} ${un} unidad consejeros consejera versiculo cancion capitan edades clases lema`,`Unidad ${u}: `+[cons.length&&'consejería: '+cons.join(', '),i.versiculo&&'versículo '+i.versiculo,i.cancion&&'canción «'+i.cancion+'»',i.capitan&&'capitán(a) '+i.capitan,i.edad&&'edades '+i.edad,i.genero,i.clases&&'clases '+i.clases,i.lema&&'lema '+i.lema].filter(Boolean).join('; ')+'.'])});
 docs.push(['lideres directiva director directora directores asociados quien dirige','Directiva: '+S.lideres.filter(l=>/director|tesorer|secretari|capell|anciano/i.test(l.cargo||'')).map(l=>`${fullN(l)} (${l.cargo})`).join('; ')+'.']);
 S.planesp.filter(inP).forEach(p=>{const k=norm(p.nombre);docs.push([`${k} ${k} especialidad plan fecha limite`,`${p.nombre}: del ${fD(p.desde)} al ${fD(p.hasta)}${p.resp?', con '+p.resp:''}.`])});
 let best=null,bs=0;docs.forEach(([k,a])=>{if(!a)return;const n=' '+norm(k)+' ';const s=w.filter(x=>n.includes(x)).length;if(s>bs){bs=s;best=a}});return bs?best:''}
function chatAdd(who,t){const d=document.createElement('div');d.className='cm2 '+who;d.innerHTML=h(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');$('#chatLog').appendChild(d);$('#chatLog').scrollTop=1e9;return d}
async function chatAsk(q){if(aiBusy||!q)return;aiBusy=true;chatAdd('yo',q);const w=chatAdd('ia','Pensando…');w.classList.add('wait');
 let t='';try{const c=await aiStart();if(c){const r=await c.sendMessage(q);t=r.response.text()}}catch(e){console.warn(e);aiChat=null;if(/quota|429|exhaust/i.test(String(e&&e.message)))t='El asistente recibió muchas preguntas. Intenta en un minuto.'}
 if(!t){const l=localAns(q);t=l?l:'No encontré esa información del club. Pregúntale a la directiva o revisa las pestañas Tu club y Actividades.'}
 w.classList.remove('wait');w.innerHTML=h(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');$('#chatLog').scrollTop=1e9;aiBusy=false}
$('#chatBtn').onclick=()=>{const c=$('#chat');c.hidden=!c.hidden;if(!c.hidden){if(!$('#chatLog').children.length)chatAdd('ia','¡Hola! Soy el asistente del Club Emanuel. Pregúntame sobre inscripción, actividades y fechas, instructores, unidades, el libro del año, especialidades o lo que quieras del club.');setTimeout(()=>$('#chatI').focus(),50)}};
$('#chatX').onclick=()=>{$('#chat').hidden=true};
$('#chatQ').onclick=e=>{const b=e.target.closest('button');if(b)chatAsk(b.textContent)};
$('#chatF').onsubmit=e=>{e.preventDefault();const q=$('#chatI').value.trim();$('#chatI').value='';chatAsk(q)};

/* ---------- portada: ingreso, inscripción y pago ---------- */
/* lo que puede leer un apoderado (igual que en las reglas de Firestore) */
const APOC=['info','eventos','unidades','tienda','preguntas','faq','quiz','espcat','elecciones','subasta','lideres','especialidades','miembros','asistencia','clasebiblica','participa','respuestas','investidura','cuotas','tarjetas','sesiones','reqinfo','avance','planes','planesp','espcarp','espeval','libros','capitulos','reqopo','copo','movimientos','planclub','programa','reqapr'];
const WEB='https://club-emanuel.web.app';
function esApo(){return !!(ses&&ses.tipo==='a')}
/* apoderado general (solo mira): entra con el nombre y apellido de su hijo; la clave es un código que solo existe si el nombre es de un conquistador */
function esVis(){return !!(ses&&ses.tipo==='v')}
const vNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
async function vHash(s){return sha('club-fam|'+vNorm(s))}
function vVariantes(m){const f=vNorm(m.full||m.nombre).split(' ').filter(Boolean),o=new Set([f.join(' '),vNorm(m.nombre)]);f.slice(1).forEach(w=>o.add(f[0]+' '+w));if(f.length>2)o.add(f[0]+' '+f.slice(-2).join(' '));return [...o].filter(x=>x.split(' ').length>=2)}
let vSyncD='';
async function claveSync(){if(!owner||!db||vSyncD==='run'||!(S.miembros||[]).length)return;const key=S.miembros.map(m=>m.id+(m.full||m.nombre)).join('|');if(vSyncD===key)return;vSyncD='run';
 try{const pares=[];for(const m of S.miembros)for(const v of vVariantes(m))pares.push([await vHash(v),m.id]);const dig=await sha(pares.map(x=>x.join(':')).sort().join(','));
  const me=await db.doc('claves/_meta').get();if(me.exists&&me.data().d===dig){vSyncD=key;return}
  for(let i=0;i<pares.length;i+=400){const bt=db.batch();pares.slice(i,i+400).forEach(([hh,mid])=>bt.set(db.doc('claves/'+hh),{mid}));await bt.commit()}
  await db.doc('claves/_meta').set({d:dig,t:Date.now()});vSyncD=key}catch(e){console.warn('claves',e);vSyncD=''}}
function renderVis(){const on=esVis();document.body.classList.toggle('vis',on);if(!on)return;document.querySelectorAll('#tabs a').forEach(x=>x.classList.toggle('vok',VV.includes((x.getAttribute('href')||'').slice(1))));const r=$('#roleTag');if(r){r.hidden=false;r.textContent='Apoderado (solo ver)'}}
async function entrarVis(){const e=$('#ptVe'),g=$('#ptVg'),n=vNorm(($('#ptVn').value||'')+' '+($('#ptVa').value||''));e.textContent='';
 if(!vNorm($('#ptVm').value)||!vNorm($('#ptVq').value)){e.textContent='Escribe tu nombre y tu apellido.';return}
 if(n.split(' ').length<2||!vNorm($('#ptVn').value)||!vNorm($('#ptVa').value)){e.textContent='Escribe el nombre y el apellido de tu hijo o hija.';return}
 if(!FB){e.textContent='Esta forma de entrar solo funciona en la página del club.';return}
 g.disabled=true;let uid='';
 try{const u='fam'+Math.random().toString(36).slice(2,10),p=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);uid=await BK.signupVisitor(u,p);const dbb=await BK.use('db');const hh=await vHash(n);const d=await dbb.doc('claves/'+hh).get();
  if(!d.exists||!d.data().mid){await BK.deleteSelf();await BK.logout();g.disabled=false;e.textContent='No encontramos a ese conquistador. Revisa que el nombre y el apellido estén como en el club.';return}
  await dbb.doc('roles/'+uid).set({tipo:'v',ref:d.data().mid,h:hh,ap:(($('#ptVp').value||'')+' '+$('#ptVm').value.trim()+' '+$('#ptVq').value.trim()).slice(0,80)});
  ses={u,tipo:'v',id:d.data().mid,n:'Familia de '+($('#ptVn').value.trim().split(' ')[0]||'')};ls('club-ses',JSON.stringify(ses));history.replaceState(null,'','#inicio');location.reload()}
 catch(x){g.disabled=false;try{await BK.deleteSelf();await BK.logout()}catch(y){}e.textContent='No se pudo entrar. Intenta de nuevo en un momento.'}}
$('#ptVb').onclick=()=>{$('#ptVf').hidden=!$('#ptVf').hidden};$('#ptVg').onclick=entrarVis;
function apoKids(){return esApo()?((S.apoMe&&S.apoMe.hijos)||[]).map(id=>mById(id)).filter(Boolean):[]}
function apoKid(){const k=apoKids(),s=$('#cpK');return k.find(x=>s&&x.id===s.value)||k[0]||null}
const digs=s=>String(s||'').replace(/\D/g,'');
const waL=(t,x)=>{const d=digs(t);return `https://wa.me/${d.length===9?'51'+d:d}${x?'?text='+encodeURIComponent(x):''}`};
const telK=t=>digs(t).slice(-9);
let ptIns=false;
function dentro(){return !!(ses||owner||myLider()||(myId&&S.miembros.find(m=>m.uid===myId)))}
function portFondo(ft,sh,o){o=o||{};const ok=okUrl(o.img)&&!o.img.startsWith('#'),k=ok?o.img.length+o.img.slice(-40):'';if((ft.dataset.k||'')!==k){ft.dataset.k=k;ft.style.backgroundImage=ok?`url("${o.img.replace(/"/g,'')}")`:'';ft.classList.toggle('on',ok)}
 ft.style.backgroundPosition=o.pos||'center';sh.style.opacity=o.osc===undefined||o.osc===null?.28:n0(o.osc)/100}
function renderPort(){const fuera=authReady?!dentro():!ses&&ls('club-own')!=='1';const on=fuera||ptIns;document.body.classList.toggle('port-on',on);if(!on)return;
 const p=$('#port');p.classList.toggle('ptx',ptIns);$('#ptBk').textContent=fuera?'Volver al ingreso':'Volver a la app';portFondo($('#ptFt'),$('#ptSh'),S.port);$('#ptI').hidden=$('#instBtn').hidden;
 const c=S.config||{},y=yp(),q=$('#ptQi');if(q.getAttribute('src')!==y.qr)q.setAttribute('src',y.qr);$('#ptYn').textContent=y.yape||'';$('#ptYt').textContent=[y.titular||y.tesorero,y.nota].filter(Boolean).join('. ');$('#ptCp').hidden=!y.yape;
 const r=n0(c.insReg)||25,pl=n0(c.insPlus)||50,k=r+'|'+pl;if($('#ptPl').dataset.k!==k){$('#ptPl').dataset.k=k;$('#ptPl').innerHTML=`<label><input type="radio" name="ptT" value="Regular" checked><b>Regular</b><strong>S/ ${r}</strong><span>${h(INS_REG.join(', '))}.</span></label><label><input type="radio" name="ptT" value="Plus"><b>Plus, con polo</b><strong>S/ ${pl}</strong><span>Todo lo de la regular y el polo del club.</span></label>`}
 const tl=String(c.telefonos||'').split(/[,;/]+/).map(x=>x.trim()).filter(Boolean);$('#ptOl').innerHTML='Pídele una nueva al director o al tesorero'+(tl.length?': '+tl.map(t=>`<a href="${h(waL(t,'Hola, olvidé mi contraseña de la página del Club Emanuel.'))}" target="_blank" rel="noopener">${h(t)}</a>`).join(', '):'')+'.'}
function abrirIns(){$('#ptR').hidden=false;$('#ptOk').hidden=true;const a=S.apoMe;if(esApo()&&a)[['A','nombre'],['P','apellido'],['E','correo'],['T','telefono']].forEach(([k,c])=>{const i=$('#pr'+k);if(!i.value)i.value=a[c]||''});
 ptIns=true;renderPort();$('#ptP2').scrollTop=0}
function cerrarIns(){ptIns=false;renderPort();if(!document.body.classList.contains('port-on'))$('#port').classList.remove('ptx')}
const rad=n=>{const x=document.querySelector(`#ptR input[name=${n}]:checked`);return x?x.value:''};
$('#prK').innerHTML=opts(['',...CLASES]);
$('#ptV').onclick=()=>{const c=$('#ptC'),v=c.type==='password';c.type=v?'text':'password';$('#ptV').textContent=v?'Ocultar':'Ver';$('#ptV').setAttribute('aria-label',v?'Ocultar la contraseña':'Mostrar la contraseña')};
$('#ptO').onclick=()=>{$('#ptOl').hidden=!$('#ptOl').hidden};
$('#ptCp').onclick=async()=>{try{await navigator.clipboard.writeText(digs(yp().yape));toast('Número copiado.')}catch(e){toast('Número de Yape: '+yp().yape)}};
/* solo el dueño puede leer las contraseñas: así una cuenta de Google ajena no entra */
async function esDueno(){try{await db.doc('credenciales/_').get();return true}catch(e){return (e&&e.code)!=='permission-denied'}}
async function entrarGoogle(eEl){eEl.textContent='';try{await BK.loginGoogle()}catch(x){eEl.textContent='No se pudo entrar con Google.';return}
 if(!await esDueno()){await BK.logout();eEl.textContent='Esa cuenta de Google no es la del director. Entra con tu usuario del club.';return}ls('club-ses','');ls('club-own','1');location.reload()}
$('#ptG').hidden=!FB;$('#ptG').onclick=()=>entrarGoogle($('#ptE'));
async function entrar(u,p,eEl,sb,fin){u=u.trim().toLowerCase();p=p.trim();eEl.textContent='';
 if(FB){sb.disabled=true;
  try{const us=await BK.login(u,p);if(!u.includes('@')){const d=await db.doc('cuentas/'+u).get();const c=d.exists?d.data():{};
    if(c.tipo==='a'){const r=await db.doc('roles/'+us.uid).get();if(!r.exists){await BK.logout();sb.disabled=false;eEl.textContent='Tu acceso está desactivado. Habla con la tesorería del club.';return}}
    ses={u,tipo:c.tipo,id:c.ref,n:c.n||u};ls('club-ses',JSON.stringify(ses));if(c.tipo==='m')ls('club-yo',c.ref);if(c.tipo==='a')history.replaceState(null,'','#familia')}else{ls('club-ses','')}location.reload()}
  catch(x){sb.disabled=false;const k=x&&x.code||'';eEl.textContent=/network/i.test(k)?'Sin conexión. Intenta de nuevo.':/too-many/.test(k)?'Demasiados intentos. Espera unos minutos.':'Usuario o contraseña incorrectos.'}return}
 const c=S.cuentas.find(x=>x.id===u);
 if(!c||(await sha(c.s+p))!==c.h){eEl.textContent='Usuario o contraseña incorrectos.';return}
 ses={u,tipo:c.tipo,id:c.ref,n:c.n};ls('club-ses',JSON.stringify(ses));if(c.tipo==='m'){yo=c.ref;ls('club-yo',yo)}st.rqClase='';st.rqSel=st.plSel=0;st.unSel='';if(c.tipo==='a')location.hash='#familia';if(fin)fin();toast('¡Hola, '+short(c.n)+'!');subMine();render()}
$('#ptF').onsubmit=e=>{e.preventDefault();entrar($('#ptU').value,$('#ptC').value,$('#ptE'),e.target.querySelector('[type=submit]'))};
$('#ptR').onchange=e=>{const t=e.target;if(t.name==='ptM'){const y=t.value==='Yape';$('#ptQr').style.display=$('#prYl').style.display=y?'':'none';$('#ptEf').hidden=y}};
$('#ptR').onsubmit=async e=>{e.preventDefault();const g=k=>$('#pr'+k).value.trim().replace(/\s+/g,' '),er=$('#prEr'),b=$('#prGo');er.textContent='';
 const sal0=g('S');const d={nombre:g('N'),nac:g('B'),clase:$('#prK').value,apNom:g('A'),apApe:g('P'),apoderado:g('A')+' '+g('P'),parentesco:$('#prV').value,correo:g('E').toLowerCase(),telefono:g('T'),via:$('#prW').value,plan:rad('ptT')||'Regular',metodo:rad('ptM')||'Yape',nuevo:rad('ptN')==='1',seguro:'Pendiente',inscripcion:'Pendiente',estado:'Nueva',t:Date.now()};
 if(d.nombre.split(' ').length<2){er.textContent='Escribe nombres y apellidos del conquistador.';$('#prN').focus();return}
 if(digs(d.telefono).length<9){er.textContent='Revisa el número de WhatsApp: debe tener 9 dígitos.';$('#prT').focus();return}
 const yf=$('#prY').files[0];if(d.metodo==='Yape'&&!yf){er.textContent='Adjunta la captura del Yape para que el tesorero pueda aprobarlo.';return}
 if(!db){er.textContent='No hay conexión con el club. Intenta en un momento.';return}
 b.disabled=true;b.textContent='Enviando…';
 try{if(d.metodo==='Yape')try{d.yapeImg=await imgData(yf,1000)}catch(x){throw new Error('No se pudo leer la captura. Prueba con otra foto (JPG o PNG).')}
  const rref=await Promise.race([db.collection('registro').add(d),new Promise((_,j)=>setTimeout(()=>j(new Error('La conexión está lenta. Revisa tu internet antes de volver a enviar.')),25000))]);
  if(sal0&&rref&&rref.id)try{await db.doc('salud/reg_'+rref.id).set({t:sal0.slice(0,1400),ts:Date.now()})}catch(x){console.warn('salud',x)}
  const y=yp();$('#ptOk').innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#2b6a50"/><path d="M18 33l10 10 19-21" fill="none" stroke="#f2d13c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>Registro enviado</h2><p>El tesorero revisará el pago de <b>${h(d.nombre)}</b>. Cuando lo apruebe, te enviará tu usuario y contraseña por ${d.via==='Correo'?'correo a <b>'+h(d.correo)+'</b>':'WhatsApp al <b>'+h(d.telefono)+'</b>'}.</p>${y.yape?`<a class="btn b2" style="text-decoration:none" href="${h(waL(y.yape,`Hola. Soy ${d.apoderado}. Registré en la página el pago de la inscripción ${d.plan} de ${d.nombre} (${d.metodo}). Por favor, revísalo.`))}" target="_blank" rel="noopener">Avisar al tesorero por WhatsApp</a>`:''}<button type="button" class="b1" data-act="ptback">${dentro()?'Volver a la app':'Volver al ingreso'}</button><button type="button" class="ln" data-act="ptins">Inscribir a otro hijo</button>`;
  ['N','B','S','Y'].forEach(k=>$('#pr'+k).value='');$('#prK').value='';$('#prX').checked=false;$('#ptR').hidden=true;$('#ptOk').hidden=false;$('#ptP2').scrollTop=0}
 catch(x){er.textContent=x&&x.code==='permission-denied'?'No se pudo enviar. Revisa los datos e intenta de nuevo.':(x&&x.message)||'No se pudo enviar.'}
 b.disabled=false;b.textContent='Enviar registro de pago'};
/* foto del fondo de la portada (solo el director) */
async function portImg(file){const bm=await createImageBitmap(file);let k=Math.min(1,1920/Math.max(bm.width,bm.height)),q=.8,out='';const cv=document.createElement('canvas');
 for(let i=0;i<10;i++){cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);out=cv.toDataURL('image/jpeg',q);if(out.length<680000)break;k*=.86;q=Math.max(.6,q-.05)}return out}
function openPortEd(){if(!owner)return;const T={pos:'center',osc:28,...(S.port||{})},f=$('#edf');
 f.innerHTML=`<h3>Foto de la portada</h3><p class="note">Es el fondo de la página de ingreso. La ve cualquiera que abra el enlace: si salen niños, pide permiso a sus padres.</p>
 <div class="ptprev"><div class="pt-bg"></div><i></i></div>
 <label for="peI">Elegir foto (mejor horizontal)<input id="peI" type="file" accept="image/*"></label>
 <div class="cols"><label for="peP">Parte que se ve<select id="peP">${[['center','Centro'],['center top','Arriba'],['center bottom','Abajo'],['left center','Izquierda'],['right center','Derecha']].map(([v,l])=>`<option value="${v}"${T.pos===v?' selected':''}>${l}</option>`).join('')}</select></label><label for="peO">Oscurecer la foto<input id="peO" type="range" min="0" max="75" step="5" value="${n0(T.osc)}"></label></div>
 <p class="note" id="peM"></p><div class="acts" style="justify-content:flex-end"><button type="button" id="peX">Usar el dibujo original</button><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 const bg=f.querySelector('.pt-bg');bg.appendChild(document.querySelector('#port .pt-esc').cloneNode(true));bg.insertAdjacentHTML('beforeend','<div class="pt-ft" id="peF"></div><div class="pt-sh" id="peS"></div>');
 const sync=()=>{portFondo($('#peF'),$('#peS'),T);$('#peX').hidden=!T.img};
 $('#peI').onchange=async e=>{const fl=e.target.files[0];if(!fl)return;$('#peM').textContent='Preparando la foto…';try{T.img=await portImg(fl);$('#peM').textContent=''}catch(x){$('#peM').textContent='No se pudo leer esa imagen. Prueba con JPG o PNG.'}sync()};
 $('#peP').onchange=e=>{T.pos=e.target.value;sync()};$('#peO').oninput=e=>{T.osc=n0(e.target.value);sync()};$('#peX').onclick=()=>{T.img='';sync()};$('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();if(await act(()=>db.doc('club/portada').set({img:T.img||'',pos:T.pos,osc:n0(T.osc),t:Date.now()}))){$('#ed').close();toast('Portada guardada.')}};
 sync();dlgClean(f);$('#ed').showModal()}

/* ---------- apoderados: aprobación del pago, usuario y envío ---------- */
const apoCr=id=>S.credenciales.find(c=>c.tipo==='a'&&c.ref===id);
const apoN=a=>[a.nombre,a.apellido].filter(Boolean).join(' ');
const apoBusca=(tel,mail)=>S.apoderados.find(a=>(telK(tel).length===9&&telK(a.telefono)===telK(tel))||(mail&&String(a.correo||'').toLowerCase()===String(mail).toLowerCase()));
const apoCred=(id,a)=>genCred('a',id,{id,nombre:String(a.nombre||'').split(' ')[0]+' '+(a.apellido||'')});
const apoMsg=(a,c,ex)=>`Hola, ${String(a.nombre||'').split(' ')[0]}. ${ex||'Te enviamos tu acceso a la página del Club Emanuel.'}\n\nTu usuario de apoderado:\nUsuario: ${c.u||c.usuario}\nContraseña: ${c.clave}\n\nIngresa aquí: ${WEB}\nGuarda estos datos y no los compartas.`;
function envDlg(tit,a,msg,c){const f=$('#edf'),mail=a.correo?`mailto:${encodeURIComponent(a.correo)}?subject=${encodeURIComponent('Club Emanuel: '+tit)}&body=${encodeURIComponent(msg.replace(/\n/g,'\r\n'))}`:'',cor=a.via==='Correo'&&mail;
 const w=digs(a.telefono).length>=9?`<a class="btn${cor?'':' pri'}" href="${h(waL(a.telefono,msg))}" target="_blank" rel="noopener">Enviar por WhatsApp</a>`:'',m=mail?`<a class="btn${cor||!w?' pri':''}" href="${h(mail)}">Enviar por correo</a>`:'';
 f.innerHTML=`<h3>${h(tit)}</h3><p>Para <b>${h(apoN(a))}</b>${a.telefono?', '+h(a.telefono):''}${a.correo?', '+h(a.correo):''}</p>${c?`<div class="cred"><span>Usuario</span><code>${h(c.u||c.usuario)}</code><span>Contraseña</span><code>${h(c.clave)}</code></div>`:''}<p class="note">Se abre el mensaje ya escrito: solo tienes que tocar Enviar.</p><div class="acts">${cor?m+w:w+m}<button type="button" id="enC">Copiar mensaje</button></div><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Listo</button></div>`;
 $('#enC').onclick=async()=>{try{await navigator.clipboard.writeText(msg);toast('Mensaje copiado.')}catch(e){toast('No se pudo copiar.')}};$('#edX').onclick=()=>$('#ed').close();f.onsubmit=e=>e.preventDefault();f.oninput=f.onchange=null;if(!$('#ed').open)$('#ed').showModal()}
function openApr(id){if(!can('tesoreria'))return;const r=S.registro.find(x=>x.id===id)||{},rid=r.id||Array.from(crypto.getRandomValues(new Uint8Array(8))).map(x=>x.toString(16).padStart(2,'0')).join(''),f=$('#edf'),c=S.config||{};
 const pN=r.apNom||String(r.apoderado||'').split(' ')[0]||'',pA=r.apApe||String(r.apoderado||'').split(' ').slice(1).join(' ');
 const m0=r.mid?mById(r.mid):S.miembros.find(x=>r.nombre&&(norm(fullN(x))===norm(r.nombre)||norm(x.nombre)===norm(r.nombre)));const per0=c.periodo&&periodos().includes(c.periodo)?c.periodo:P;
 f.innerHTML=`<h3>${r.id?'Aprobar pago y crear usuario':'Dar usuario a un apoderado'}</h3>${okUrl(r.yapeImg)?`<img class="cpimg" src="${h(r.yapeImg)}" alt="Captura del Yape" data-act="cpz" title="Toca para ampliar">`:r.metodo==='Efectivo'?'<p class="aviso" style="margin:0">Dijo que paga en efectivo. Aprueba solo si ya recibiste el dinero.</p>':''}
 <fieldset class="fl"><legend>Conquistador</legend><label for="aqM">Vincular con<select id="aqM"><option value="">${h(r.nombre?'Crear: '+r.nombre:'Elige un conquistador')}</option>${S.miembros.slice().sort(byName).map(x=>`<option value="${h(x.id)}"${m0&&m0.id===x.id?' selected':''}>${h(fullN(x))}</option>`).join('')}</select></label><p class="note" id="aqI" style="margin:0"></p>
 <div class="cols" id="aqNw"><label for="aqU">Unidad<select id="aqU">${opts(['',...unidades()],r.unidad||'')}</select></label><label for="aqK">Clase<select id="aqK">${opts(['',...CLASES],r.clase||'')}</select></label></div></fieldset>
 <fieldset class="fl"><legend>Pago</legend><label class="ck"><input type="checkbox" id="aqG">Registrar el pago de la inscripción</label><div id="aqPg"><div class="cols"><label for="aqP">Periodo<select id="aqP">${opts(periodos(),per0)}</select></label><label for="aqT">Inscripción<select id="aqT">${opts(['Regular','Plus'],r.plan||'Regular')}</select></label></div><div class="cols"><label for="aqS">Monto (S/)<input id="aqS" type="number" min="0" step="0.5"></label><label for="aqO">Medio<select id="aqO">${opts(['Yape','Efectivo'],r.metodo||'Yape')}</select></label></div></div></fieldset>
 <fieldset class="fl"><legend>Apoderado</legend><div class="cols"><label for="aqN">Nombre<input id="aqN" required value="${h(pN)}"></label><label for="aqA">Apellido<input id="aqA" required value="${h(pA)}"></label></div><div class="cols"><label for="aqW">WhatsApp<input id="aqW" type="tel" value="${h(r.telefono)}"></label><label for="aqE">Correo<input id="aqE" type="email" value="${h(r.correo)}"></label></div><p class="note" id="aqY" style="margin:0"></p></fieldset>
 <p class="minus" id="aqX" role="alert"></p><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">${r.id?'Aprobar y crear usuario':'Crear usuario'}</button></div>`;
 let tocG=false;const mon=()=>{$('#aqS').value=$('#aqT').value==='Plus'?n0(c.insPlus)||50:n0(c.insReg)||25};
 const ya=()=>{const p=((priv($('#aqM').value).p||{})[$('#aqP').value])||{};return ['Pagada','Exonerada'].includes(p.inscripcion)};
 const sy=()=>{const mid=$('#aqM').value,pr=priv(mid);$('#aqNw').style.display=mid||!r.nombre?'none':'';if(!tocG)$('#aqG').checked=!!r.id&&!ya();$('#aqPg').style.display=$('#aqG').checked?'':'none';
  $('#aqI').textContent=mid?['El apoderado verá el avance y los pagos de este conquistador. Confirma que sea su familia.',(pr.apoderado||pr.telefono)&&'Contacto registrado: '+[pr.apoderado,pr.telefono].filter(Boolean).join(', ')+'.',ya()&&'Su inscripción '+$('#aqP').value+' ya figura pagada.'].filter(Boolean).join(' '):r.nombre&&r.nuevo===false?'Dijo que ya está en el club, pero no encontré ese nombre. Búscalo en la lista.':'';
  const a=apoBusca($('#aqW').value,$('#aqE').value),cr=a&&apoCr(a.id);$('#aqY').textContent=a?`Ya tiene usuario${cr?' ('+cr.usuario+')':''}: ${apoN(a)}. Se le añadirá este conquistador y el mensaje irá al contacto que ya tenía guardado.`:'Se le creará un usuario y una contraseña automáticamente.'};
 f.oninput=null;f.onchange=e=>{if(e.target.id==='aqG')tocG=true;if(e.target.id==='aqT')mon();sy()};mon();sy();
 $('#edX').onclick=()=>$('#ed').close();
 f.onsubmit=async e=>{e.preventDefault();const sb=f.querySelector('[type=submit]'),er=$('#aqX'),v=k=>$('#aq'+k).value.trim();er.textContent='';
  let mid=v('M');const nuevo=!mid;if(nuevo&&!r.nombre){er.textContent='Elige el conquistador.';return}if(digs(v('W')).length<9&&!v('E')){er.textContent='Pon un WhatsApp o un correo para enviarle el usuario.';return}
  const per=v('P'),plan=v('T'),pago=$('#aqG').checked,monto=n0(v('S')),nomM=nuevo?r.nombre:fullN(mById(mid)),D={N:v('N'),A:v('A'),W:v('W'),E:v('E').toLowerCase(),U:v('U'),K:v('K'),O:v('O')};if(nuevo&&uLlena(D.U,per)){er.textContent=uLlenaT(D.U);return}sb.disabled=true;sb.textContent='Guardando…';
  /* cada paso usa un código fijo de la ficha: si algo falla y se repite, no se duplica */
  try{if(nuevo){mid='r'+rid;await db.doc('miembros/'+mid).set({nombre:r.nombre,unidad:D.U,t:Date.now(),p:{[per]:{unidad:D.U,clase:D.K,saldo:0}}})}
   const pr=priv(mid),dp={};[['apoderado',D.N+' '+D.A],['telefono',D.W],['nac',r.nac]].forEach(([k,x])=>{if(x&&!pr[k])dp[k]=x});if(pago)dp.p={[per]:{inscripcion:'Pagada',plan}};
   if(Object.keys(dp).length)await db.doc('privados/'+mid).update(dp);
   if(pago){const cu=S.cuotas.find(x=>perOf(x)===per&&/^inscripci/i.test(x.concepto||''));await db.doc('pagos/ins'+rid).set({mid,nombreM:nomM,cid:cu?cu.id:'',concepto:'Inscripción '+plan.toLowerCase(),monto,fecha:hoy(),metodo:D.O,estado:'Pagado',per,t:Date.now()})}
   let a=apoBusca(D.W,D.E),cred=a&&apoCr(a.id);const aid=a?a.id:'p'+rid;
   if(pago)await cpEmite('ins'+rid,{mid,nombreM:nomM,concepto:'Inscripción '+plan.toLowerCase(),monto,metodo:D.O,per,t:Date.now()},aid);
   if(a)await db.doc('apoderados/'+aid).update({hijos:[...new Set([...(a.hijos||[]),mid])]});
   else{a={nombre:D.N,apellido:D.A,telefono:D.W,correo:D.E,parentesco:r.parentesco||'',via:r.via||'WhatsApp',hijos:[mid],t:Date.now()};await db.doc('apoderados/'+aid).set(a)}
   if(!cred||a.inactivo){cred=await apoCred(aid,a);if(a.inactivo)await db.doc('apoderados/'+aid).update({inactivo:false})}
   if(r.id)try{await db.doc('salud/reg_'+r.id).update({mid})}catch(x){}
   if(r.id)await db.doc('registro/'+r.id).update({estado:'Aprobada',...(pago?{inscripcion:'Pagada'}:{}),mid,apo:aid,por:keyN(myKey()),tr:Date.now()});
   if(pago)avisar(['a:'+aid,...(nuevo?[]:['m:'+mid])],'Inscripción confirmada',`La inscripción ${plan} ${per} de ${nomM} por ${soles(monto)} quedó registrada. Tu boleta ya está en Tesorería. ¡Gracias!`,'#tesoreria');
   envDlg('Usuario de apoderado listo',a,apoMsg(a,cred,pago?`La tesorería del Club Emanuel aprobó la inscripción ${plan} ${per} de ${nomM} (${soles(monto)}).`:`Ya puedes ver en la página del Club Emanuel el avance de ${nomM}.`),cred)}
  catch(x){console.warn(x);sb.disabled=false;sb.textContent=r.id?'Aprobar y crear usuario':'Crear usuario';er.textContent='No se pudo terminar: '+(x&&x.message||x)+' Vuelve a intentar; no se duplicará nada.'}};
 dlgClean(f);$('#ed').showModal()}
function openApoEd(id){const a=S.apoderados.find(x=>x.id===id);if(!a||!can('tesoreria'))return;const f=$('#edf');
 f.innerHTML=`<h3>Editar apoderado</h3><div class="cols"><label for="aeN">Nombre<input id="aeN" required value="${h(a.nombre)}"></label><label for="aeA">Apellido<input id="aeA" required value="${h(a.apellido)}"></label></div><div class="cols"><label for="aeW">WhatsApp<input id="aeW" type="tel" value="${h(a.telefono)}"></label><label for="aeE">Correo<input id="aeE" type="email" value="${h(a.correo)}"></label></div>
 <fieldset class="fl"><legend>Conquistadores a su cargo</legend>${(a.hijos||[]).map(x=>`<label class="ck"><input type="checkbox" data-hj="${h(x)}" checked>${h(fullN(mAny(x))||x)}</label>`).join('')}<label for="aeH">Añadir<select id="aeH"><option value="">Ninguno</option>${S.miembros.filter(x=>!(a.hijos||[]).includes(x.id)).sort(byName).map(x=>`<option value="${h(x.id)}">${h(fullN(x))}</option>`).join('')}</select></label></fieldset>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();f.onsubmit=async e=>{e.preventDefault();const hj=[...f.querySelectorAll('[data-hj]:checked')].map(x=>x.dataset.hj);if($('#aeH').value)hj.push($('#aeH').value);
  if(await act(()=>db.doc('apoderados/'+id).update({nombre:$('#aeN').value.trim(),apellido:$('#aeA').value.trim(),telefono:$('#aeW').value.trim(),correo:$('#aeE').value.trim().toLowerCase(),hijos:hj}))){$('#ed').close();toast('Apoderado guardado.')}};
 $('#ed').showModal()}
function renderApo(){const el=$('#tsApo');if(!el||!can('tesoreria'))return;
 el.innerHTML=S.apoderados.slice().sort((x,y)=>apoN(x).localeCompare(apoN(y),'es')).map(a=>{const c=apoCr(a.id);return `<div class="apr"><div><strong>${h(apoN(a))}</strong> ${a.inactivo?'<span class="tag no">Sin acceso</span>':c?`<code>${h(c.usuario)}</code>`:'<span class="tag p">Sin usuario</span>'}<p class="note">${h([(a.hijos||[]).map(x=>(mAny(x)||{}).nombre).filter(Boolean).join(', ')||'Sin conquistadores',a.telefono,a.correo].filter(Boolean).join(' · '))}</p></div><div class="acts">${c&&!a.inactivo?`<button class="sm" data-act="apoenv" data-id="${h(a.id)}">Enviar usuario</button>`:''}<button class="sm" data-act="apocla" data-id="${h(a.id)}">${a.inactivo?'Devolver acceso':c?'Nueva contraseña':'Crear usuario'}</button><button class="sm" data-act="apoed" data-id="${h(a.id)}">Editar</button>${a.inactivo?'':`<button class="sm dan" data-act="apoqui" data-id="${h(a.id)}">Quitar acceso</button>`}</div></div>`}).join('')||empty('Aún no hay apoderados con usuario. Se crean al aprobar un registro de pago.')}

/* ---------- mi familia (apoderado) ---------- */
function renderFam(){const el=$('#faBox');if(!el||!esApo())return;const ks=apoKids();$('#faHi').textContent=`Hola, ${short(ses.n||'')}. Aquí ves el avance y los pagos de tus hijos en ${P}.`;
 const bar=(t,v)=>`<div class="row"><span>${t}</span><div class="track"><i style="width:${v*100}%"></i></div><span class="num">${Math.round(v*100)}%</span></div>`;const rk=S.miembros.filter(x=>pv(x,'unidad')).sort((a,b)=>rec(b)-rec(a));
 el.innerHTML=ks.map(m=>{const c=pv(m,'clase'),u=pv(m,'unidad'),pr=c?progreso(m,c):null,i=rk.findIndex(x=>x.id===m.id)+1,as=S.asistencia.filter(a=>inP(a)&&a.unidad===u&&(a.v!==2||a.estado==='aprob')),si=as.filter(a=>{const r=(a.regs||{})[m.id];return r&&(r.ll||n0(r.pts)>0)}).length,es=S.especialidades.filter(e=>e.mid===m.id&&inP(e)&&e.nombre),pp=((((S.famPriv||{})[m.id]||{}).p||{})[P])||{};
  return `<div class="famp"><div class="panel pfh" style="--cc:${c?CC[c]:'var(--gold)'}"><div class="pfa">${av(m,'xl')}</div><div class="pfi"><h2>${h(fullN(m))}</h2><div class="chips">${u?`<span class="chip">Unidad ${h(u)}</span>`:'<span class="chip">Unidad por asignar</span>'}${c?`<span class="chip">${pin(c)}Clase ${h(c)}</span>`:''}</div></div></div>
  <div class="eskpi pfkp"><div><b>${rec(m)}</b><span>pioneros recolectados</span></div><div><b>${i?i+'°':'—'}</b><span>en el ranking del club</span></div><div><b>${si}${as.length?'/'+as.length:''}</b><span>domingos asistidos</span></div><div><b>${es.length}</b><span>especialidades</span></div></div>
  <div class="grid2" style="align-items:start"><div class="panel"><h3>Avance de clase</h3>${pr?`<div class="rows">${bar('Clase regular',pr.reg?pr.regD/pr.reg:0)}${pr.adv?bar('Avanzada',pr.advD/pr.adv):''}</div><p class="note">${pr.regD} de ${pr.reg} requisitos regulares de ${h(c)}.</p>`:'<p class="note">Aún no tiene clase asignada.</p>'}${es.length?`<h4>Especialidades</h4><div class="chips">${es.map(e=>`<span class="chip t">${h(e.nombre)}</span>`).join('')}</div>`:''}</div>
  <div class="panel"><h3>Inscripción ${h(P)}</h3><div class="chips"><span class="tag ${['Pagada','Exonerada'].includes(pp.inscripcion)?'ok':'p'}">Inscripción ${h((pp.inscripcion||'pendiente').toLowerCase())}</span>${pp.plan?`<span class="tag">Plan ${h(pp.plan)}</span>`:''}<span class="tag ${pp.seguro==='Inscrito'?'ok':'p'}">Seguro ${h((pp.seguro||'pendiente').toLowerCase())}</span></div><div class="list" style="margin-top:12px">${(S.miscomp||[]).filter(x=>x.mid===m.id).sort((a,b)=>n0(b.t)-n0(a.t)).slice(0,5).map(cpRow).join('')}</div><a class="btn sm" href="#tesoreria" style="margin-top:12px">Pagar una cuota</a></div></div></div>`}).join('')||empty('Aún no tienes conquistadores vinculados. Habla con la tesorería del club.');
 const ev=S.eventos.filter(e=>(e.fecha||'')>=hoy()).sort((a,b)=>(a.fecha||'').localeCompare(b.fecha||'')).slice(0,4);$('#faEv').innerHTML=ev.map(e=>`<div class="file n"><div><strong>${h(e.titulo)}</strong><small>${h([fD(e.fecha,{weekday:'long',day:'numeric',month:'long'}),e.hora,e.lugar].filter(Boolean).join(', '))}</small></div></div>`).join('')||empty('No hay actividades próximas.')}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id,ap=()=>S.apoderados.find(x=>x.id===id);
 if(a==='ptins')abrirIns();else if(a==='ptback')cerrarIns();else if(a==='ptedit')openPortEd();else if(a==='apr')openApr(id||'');else if(a==='apoed')openApoEd(id);
 else if(a==='aprno'){const r=S.registro.find(x=>x.id===id);if(!r)return;const mot=prompt('¿Por qué no es válido? (se lo enviarás al apoderado)','No encontramos este pago en la cuenta del club.');if(mot===null)return;
  if(await act(()=>db.doc('registro/'+id).update({estado:'Rechazada',nota:mot,por:keyN(myKey()),tr:Date.now()}))){const pA={nombre:r.apNom||r.apoderado||'',apellido:r.apApe||'',telefono:r.telefono,correo:r.correo,via:r.via};envDlg('Registro no válido',pA,`Hola, ${String(pA.nombre).split(' ')[0]}. Revisamos el registro de pago de ${r.nombre} en el Club Emanuel y no pudimos aprobarlo: ${mot} Si ya pagaste, respóndenos por aquí o regístralo de nuevo en ${WEB}`)}}
 else if(a==='apoenv'){const x=ap(),c=x&&apoCr(id);if(c)envDlg('Usuario de apoderado',x,apoMsg(x,c),c)}
 else if(a==='apocla'){const x=ap();if(!x)return;b.disabled=true;let c=null;if(await act(async()=>{c=await apoCred(id,x);if(x.inactivo)await db.doc('apoderados/'+id).update({inactivo:false})}))envDlg('Contraseña nueva lista',x,apoMsg(x,c),c);b.disabled=false}
 else if(a==='apoqui'){const x=ap();if(!x||!confirm(`¿Quitar el acceso de ${apoN(x)}? Ya no podrá entrar. Puedes devolvérselo después.`))return;const cu=S.cuentas.find(c=>c.tipo==='a'&&c.ref===id);
  if(await act(async()=>{if(cu&&cu.uid)await db.doc('roles/'+cu.uid).delete();await db.doc('apoderados/'+id).update({inactivo:true})}))toast('Acceso quitado.')}
});

/* ---------- 100 dinámicas físicas (fichas del PDF del club): catálogo, ficha y una recomendada por día ---------- */
var DFI=null,dfP=null,dfPick=null,dfF={s:-1,q:'',sal:true};
const dfPad=n=>String(n).padStart(3,'0');
function loadDf(){return DFI?Promise.resolve(DFI):dfP||(dfP=dget('dindat/fichas').then(d=>{if(!d||!d.exists)throw 0;return DFI=JSON.parse(d.data().j)}).catch(()=>{dfP=null;return null}))}
const dfSalon=x=>/sal[oó]n/i.test(x.l);
/* recomendada de la fecha: solo las que se hacen en salón, distinta por unidad y sin repetirse hasta dar toda la vuelta */
function dfDia(f,u){if(!DFI)return null;const L=DFI.f.filter(dfSalon),k=Math.floor(Date.parse(f+'T00:00:00Z')/864e5),s=[...(u||'')].reduce((a,c)=>a+c.charCodeAt(0),0);return L[((k*13+s)%L.length+L.length)%L.length]}
const dfN=n=>DFI&&DFI.f.find(x=>x.n===+n)||null;
/* descargas: el documento completo solo el dueño (correo del director; lo exigen las reglas). Los demás, solo la hoja recomendada de hoy o del domingo */
const dfRec=n=>{const us=[...new Set([myUnit(),($('#unRin')||{dataset:{}}).dataset.u||''])].filter(Boolean);return us.some(u=>[hoy(),domDesde(hoy())].some(f=>(dfDia(f,u)||{}).n===+n))};
const dfPuede=n=>owner||dfRec(n);
const dfHoja=n=>dget('dindat/h'+dfPad(n)).then(d=>{const i=d&&d.exists&&d.data().img;if(!/^data:image\/jpeg;base64,/.test(i||''))throw 0;return i});
const dfBaja=(u,n)=>{const l=document.createElement('a');l.href=u;l.download=n;document.body.appendChild(l);l.click();l.remove()};
async function dfBajaHoja(n,b){const x=dfN(n);if(!x||!dfPuede(n))return;b.disabled=true;try{dfBaja(await dfHoja(n),'Dinámica '+dfPad(n)+' - '+x.t.replace(/[¿?:"]/g,'')+'.jpg')}catch(e){toast('No se pudo descargar la hoja. Revisa tu conexión.')}b.disabled=false}
async function dfPdf(b){if(!owner)return;b.disabled=true;const t0=b.textContent;b.textContent='Preparando…';try{const ps=[];let tot=1;for(let k=0;k<tot;k++){const d=await dget('dinpdf/p'+k);if(!d.exists)throw 0;const v=d.data();tot=v.n;const s=atob(v.d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);ps.push(u)}const url=URL.createObjectURL(new Blob(ps,{type:'application/pdf'}));dfBaja(url,'100 dinámicas para conquistadores.pdf');setTimeout(()=>URL.revokeObjectURL(url),60000)}catch(e){toast('No se pudo descargar el PDF. Revisa tu conexión.')}b.textContent=t0;b.disabled=false}
const dfMeta=x=>`${h(x.d)} · ${h(x.g)} · ${h(x.l)}`;
function dfRin(u,f,i,p,ed){if(!DFI)return '';const x=dfN(p.df)||dfDia(f,u);if(!x)return '';return `<dt>En el salón</dt><dd><button type="button" class="lnk" data-act="dfver" data-n="${x.n}">${h(x.t)}</button> <span class="note">ficha ${dfPad(x.n)} · ${h(x.d)}${p.df?' · elegida':' · recomendada'}</span>${ed?` <button type="button" class="sm" data-act="dfcat" data-v="${h(u)}" data-f="${f}">Cambiar</button>`:''}</dd>`}
function dfPanel(u){if(!DFI)return '';const x=dfDia(hoy(),u);return `<div class="dfhoy"><img src="dinamicas/img/${dfPad(x.n)}.webp" alt="" loading="lazy" width="150" height="150"><div><span class="dfk">Dinámica física de hoy</span><h3 data-avt="dinamica fisica de hoy">${h(x.t)}</h3><p>${h(x.q)}</p><p class="note">${dfMeta(x)} · Material: ${h(x.m)}</p><div class="acts"><button type="button" class="pri" data-act="dfver" data-n="${x.n}">Ver la ficha</button><button type="button" data-act="dfcat">Ver las 100 dinámicas</button><button type="button" data-act="dfhj" data-n="${x.n}">Descargar esta hoja</button>${owner?'<button type="button" data-act="dfpdf">Descargar todo (PDF)</button>':''}</div></div></div>`}
function dfHead(t,s,back){return `<header class="cvh">${back?'<button type="button" class="cvx0" style="margin:0" data-dfback aria-label="Volver a la lista">&#8249;</button>':''}<div><span class="cvk">${s}</span><h3>${t}</h3></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header>`}
function dfList(){const q=norm(dfF.q);return DFI.f.filter(x=>(dfF.s<0||x.s===dfF.s)&&(!dfF.sal||dfSalon(x))&&(!q||norm([x.t,x.q,x.pr,x.m,x.b,x.n].join(' ')).includes(q)||String(x.n)===dfF.q.trim().replace(/^0+/,'')))}
function dfGrid(){const L=dfList(),g=$('#dfG');if(!g)return;$('#dfC').textContent=L.length===1?'1 dinámica':L.length+' dinámicas';g.innerHTML=L.map(x=>`<button type="button" class="dfc" data-dfn="${x.n}"><img src="dinamicas/img/${dfPad(x.n)}.webp" alt="" loading="lazy" width="150" height="150"><b>${h(x.t)}</b><span>${h(x.d)} · ${h(x.l)}</span></button>`).join('')||empty('No hay dinámicas con ese filtro.')}
async function openDinCat(pick,n){const d=$('#cvd'),b=$('#cvb');b.innerHTML=dfHead('100 dinámicas','Cargando…');d.onclick=e=>{if(e.target===d||e.target.closest('[data-cvclose]'))d.close()};if(!d.open)d.showModal();
 if(!await loadDf()){b.innerHTML=dfHead('100 dinámicas','Sin conexión')+'<p>No se pudieron cargar las fichas. Revisa tu conexión e inténtalo otra vez.</p>';return}
 dfPick=pick||null;d.onclick=e=>{const t=e.target;if(t===d||t.closest('[data-cvclose]')){d.close();return}const c=t.closest('[data-dfn]');if(c){dfFicha(+c.dataset.dfn);return}if(t.closest('[data-dfback]')){dfLista();return}
  const s=t.closest('[data-dfs]');if(s){dfF.s=+s.dataset.dfs;b.querySelectorAll('[data-dfs]').forEach(z=>z.setAttribute('aria-pressed',String(+z.dataset.dfs===dfF.s)));dfGrid();return}
  const h0=t.closest('[data-dfhoja]');if(h0){const i=$('#dfH'),ver=()=>{i.hidden=!i.hidden;h0.textContent=i.hidden?'Ver la hoja original':'Ocultar la hoja';if(!i.hidden)i.scrollIntoView({block:'nearest'})};if(i.src)ver();else dfHoja(+h0.dataset.dfhoja).then(u=>{i.src=u;ver()}).catch(()=>toast('No se pudo cargar la hoja. Revisa tu conexión.'));return}
  const bj=t.closest('[data-dfbj]');if(bj){dfBajaHoja(+bj.dataset.dfbj,bj);return}const pd=t.closest('[data-dfpdf]');if(pd){dfPdf(pd);return}
  const us=t.closest('[data-dfuse]');if(us)dfUsar(+us.dataset.dfuse,us)};
 n?dfFicha(n):dfLista()}
function dfLista(){const b=$('#cvb');b.innerHTML=dfHead('100 dinámicas para conquistadores',dfPick?`Elige una para el ${h(fD(dfPick.f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))} · ${h(dfPick.u)}`:'Para hacer en el salón o al aire libre')+`<div class="dfbar"><label>Buscar<input id="dfQ" type="search" value="${h(dfF.q)}" placeholder="Título, material o cita"></label><label class="ck"><input type="checkbox" id="dfS"${dfF.sal?' checked':''}>Solo para salón</label>${owner?'<button type="button" class="sm" data-dfpdf>Descargar todo (PDF)</button>':''}</div>
 <div class="dftem" role="group" aria-label="Temas"><button type="button" class="sm" data-dfs="-1" aria-pressed="${dfF.s<0}">Todos los temas</button>${DFI.temas.map((t,i)=>`<button type="button" class="sm" data-dfs="${i}" aria-pressed="${dfF.s===i}">${h(t)}</button>`).join('')}</div><p class="note" id="dfC" aria-live="polite"></p><div class="dfg" id="dfG"></div>`;
 $('#dfQ').oninput=e=>{dfF.q=e.target.value;dfGrid()};$('#dfS').onchange=e=>{dfF.sal=e.target.checked;dfGrid()};dfGrid();b.scrollTop=0}
function dfFicha(n){const x=dfN(n),b=$('#cvb');if(!x)return;const u=myUnit(),pk=dfPick||(u&&canUnit(u)?{u,f:domDesde(hoy())}:null),k=dfPad(n),ult=DFI.f.length;
 b.innerHTML=dfHead(h(x.t),`Ficha ${k} · ${h(DFI.temas[x.s])}`,1)+`<div class="dff"><div class="dftop"><img src="dinamicas/img/${k}.webp" alt="" width="220" height="220"><div><p class="dfq">${h(x.q)}</p><dl class="udl"><dt>Para qué</dt><dd>${h(x.pr)}</dd><dt>Duración</dt><dd>${h(x.d)}</dd><dt>Grupo</dt><dd>${h(x.g)}</dd><dt>Lugar</dt><dd>${h(x.l)}</dd><dt>Materiales</dt><dd>${h(x.m)}</dd></dl></div></div>
 <h4>Paso a paso</h4><ol>${x.p.map(p=>`<li>${h(p)}</li>`).join('')}</ol><p class="dfr"><b>Regla clave:</b> ${h(x.r)}</p>
 <div class="dfdos"><div><h4>Consejo para el líder</h4><p>${h(x.c)}</p></div><div><h4>Variante</h4><p>${h(x.v)}</p></div></div>
 <h4>Preguntas para conversar</h4><ul>${x.pg.map(p=>`<li>${h(p)}</li>`).join('')}</ul>
 <div class="dfref"><b>Reflexión · <a href="${h(bibS(x.b))}" target="_blank" rel="noopener">${h(x.b)}</a></b><p>${h(x.rf)}</p></div>
 <div class="acts">${pk?`<button type="button" class="pri" data-dfuse="${n}">Usar el ${h(fD(pk.f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' '))}</button>`:''}${dfPuede(n)?`<button type="button" data-dfbj="${n}">Descargar esta hoja</button><button type="button" data-dfhoja="${n}">Ver la hoja original</button>`:''}</div>
 <img id="dfH" alt="Hoja original de la ficha ${k}" hidden>
 <div class="acts dfnav">${n>1?`<button type="button" data-dfn="${n-1}">&#8249; Anterior</button>`:'<span></span>'}${n<ult?`<button type="button" data-dfn="${n+1}">Siguiente &#8250;</button>`:''}</div></div>`;b.scrollTop=0}
async function dfUsar(n,b){const x=dfN(n),u=myUnit(),pk=dfPick||{u,f:domDesde(hoy())};if(!x||!pk.u||!canUnit(pk.u))return;b.disabled=true;
 const ok=await act(()=>db.doc('uplan/'+rinId(pk.u,pk.f)).set({u:pk.u,f:pk.f,per:P,df:n,t:Date.now()},{merge:true}));b.disabled=false;if(ok){$('#cvd').close();toast(`«${x.t}» quedó para el ${fD(pk.f,{weekday:'long',day:'numeric',month:'long'}).replace(', ',' ')}.`)}}

/* ---------- avatar propio en el uniforme (colección caras: solo con sesión) ---------- */
const CARA={};
async function caraGet(id){if(!id||id==='0')return '';if(CARA[id]!==undefined)return CARA[id];try{const d=await db.doc('caras/'+id).get(),i=d.exists&&d.data().img;CARA[id]=/^data:image\/(webp|png|jpeg);base64,[\w+/=]+$/.test(i||'')?i:''}catch(x){return ''}return CARA[id]}
var caraLs=null;
async function caraLista(){if(caraLs)return caraLs;try{const d=await db.doc('caras/_lista').get();caraLs=d.exists?d.data().x||[]:[]}catch(x){return []}return caraLs}
/* figura de dama o varón cuando nadie la eligió: por la unidad o el cargo */
function perAuto(p,lid){return lid?(/(directora|consejera|instructora|secretaria|tesorera)/i.test(p.cargo||p.rol||'')||(p.unidad&&UGEN(p.unidad)==='F')?'d':'v'):UGEN(pv(p,'unidad'))==='F'?'d':'v'}

/* ---------- guía del club: el personaje de tu clase te explica cada pestaña ---------- */
const GUN=['Mateo','Lucía','Thiago','Valeria','Diego','Camila','Gabriel','Elena'];
var guO=ls('club-guia')==='0',guT=null,guIv=null,guV='',guJ=0,guOn=false;
function guK(){if(document.body.classList.contains('port-on'))return 0;const m=sesM();if(m){const i=CLASES.indexOf(pv(m,'clase'));return i<0||i>5?0:i}const l=myLider();if(l)return perAuto(l,1)==='d'?7:6;if(esApo())return 7;return 6}
function guTips(v){const m=sesM(),l=myLider(),yoN=h(nom1(m||l||(ses&&ses.n?{nombre:ses.n}:{nombre:''}))),g=GUN[guK()],cl=m&&pv(m,'clase'),edU=!!(myUnit()&&canUnit(myUnit())),T={
 _port:[['saludo','¡Hola! ¿Ya eres del club? Escribe tu usuario y tu contraseña.'],['explica','¿Quieres inscribir a tu hijo? Toca «Inscripción y pago».']],
 _ins:[['explica','Elige el tipo de inscripción, haz el pago y llena los datos. El tesorero lo revisa y te da tu usuario.']],
 inicio:[['saludo',`¡Hola${yoN?', '+yoN:''}! Soy ${g}. Toca una pestaña de arriba y te cuento para qué sirve.`],['explica','Aquí ves lo que viene en el club y el ranking de pioneros.']],
 familia:[['saludo',`¡Hola${yoN?', '+yoN:''}! Aquí ves el avance, la asistencia y los pagos de tus hijos.`],['explica','Para inscribir a otro hijo, usa el botón de arriba.']],
 perfil:[['explica','Este es tu perfil. Marca las piezas del uniforme que ya tienes y mira cómo te queda.'],['idea','Tus clases y especialidades se colocan solas en el uniforme.']],
 club:[['explica','Aquí está dónde nos reunimos, la directiva y quién está en cada clase.']],
 libro:[['explica','Este es el libro del año. Lee cada capítulo y, al terminar, da su examen.'],['piensa','Lee con calma: el examen sale de lo que acabas de leer.']],
 plan:[['senala','Elige arriba qué plan quieres ver: el del club, el del domingo u otro.']],
 planesp:[['explica','Aquí ves qué especialidades se trabajan y hasta cuándo.']],
 mensajes:[['explica','Aquí te llegan los avisos. También puedes escribir a la directiva y a tus instructores.']],
 ranking:[['celebra','¡El ranking! Suma pioneros con tu asistencia, tus requisitos y los retos. Si gastas, no bajas de puesto.']],
 miembros:[['explica','Cambia aquí la unidad y la clase de cada conquistador. Lo demás se actualiza solo.']],
 unidad:edU?[['explica',`Entra a ${h(myUnit())}. En su rincón de unidad hay una dinámica para el salón en cada domingo.`],['idea','¿No te convence la recomendada? Toca «Ver las 100 dinámicas» y elige otra.']]:[['explica','Esta es tu unidad: sus integrantes, sus cargos y el rincón de cada domingo.'],['bien','Los retos de unidad dan pioneros a todos los que participan.']],
 banca:[['explica','Esta es la banca. Cada pionero que ganas o gastas queda anotado aquí.']],
 tienda:[['senala','Pide con tus pioneros. El director aprueba el pedido y se descuenta de tu billetera.']],
 actividades:[['explica','Aquí están las salidas y reuniones que vienen, y las que ya hicimos.']],
 asistencia:[['explica','Aquí queda tu asistencia de los domingos y quiénes son los más puntuales.']],
 requisitos:m?[['explica',cl?`Tu clase es ${h(cl)}. Tócala arriba para ver tus requisitos y lo que ya avanzaste.`:'Toca una clase de arriba para ver sus requisitos.'],['piensa','Abre un requisito para ver qué te piden. Más abajo está el libro de tu clase.']]:[['senala','Toca una clase de arriba para ver sus requisitos y el avance de cada conquistador.']],
 clasebiblica:[['explica','Aquí están el tema, el material y la asistencia de la clase bíblica de los sábados.']],
 especialidades:[['explica','Aquí ves las especialidades conseguidas, por unidad y por conquistador.'],['idea','Busca una que te guste y abre su carpeta para empezar.']],
 elecciones:[['senala','Cada cuenta vota una sola vez por elección. Piénsalo bien antes de votar.']],
 tesoreria:can('tesoreria')||owner?[['explica','Revisa aquí los comprobantes de Yape y las inscripciones por aprobar.']]:[['explica','Paga con Yape, sube tu captura y el tesorero la revisa.']],
 archivos:[['explica','Descarga aquí tus guías y cuadernillos. También puedes entregar tu avance.']],
 preguntas:[['piensa','Cada día hay una pregunta de la Biblia y un reto con foto. ¿Te animas?'],['celebra','Cada respuesta correcta y cada reto aprobado suman pioneros.']],
 informes:[['explica','Aquí está el resumen del periodo y los informes de la directiva.']],
 ajustes:[['explica','Desde aquí das usuarios, contraseñas y permisos.']]},X={
 _port:[['bien','¡Qué bueno verte por aquí! Cada domingo es una nueva aventura.']],
 inicio:[['celebra','¡Qué alegría que estés aquí! Este club es tu segunda familia.'],['idea','¿Ves las caritas junto a cada título? Tócalas y un amigo te explica de qué trata.'],['bien','Dios tiene grandes planes para ti. ¡Vamos paso a paso!']],
 familia:[['bien','Gracias por acompañar a tus hijos. Su crecimiento también es tu logro.'],['idea','Revisa los avisos: ahí llegan las actividades y lo que necesitan llevar.']],
 perfil:[['celebra',`¡Mira todo lo que has logrado${yoN?', '+yoN:''}! Cada pieza cuenta tu historia.`],['bien','No te compares con nadie: tu camino es único y valioso.']],
 club:[['bien','Somos muchos, pero cada uno es importante. ¡Tú también!'],['idea','¿Conoces a toda la directiva? Ellos están para ayudarte.']],
 libro:[['idea','Un capítulo por semana es un buen ritmo. ¡Tú puedes!'],['bien','Leer es como viajar sin moverte. Disfruta cada página.']],
 plan:[['explica','El plan te muestra lo que viene cada domingo. Así llegas listo.'],['bien','Un club que se organiza llega más lejos.']],
 planesp:[['idea','Elige una especialidad que te emocione y empieza hoy mismo.']],
 mensajes:[['bien','Una palabra amable puede alegrar el día de alguien. ¡Escribe con cariño!'],['idea','Activa las notificaciones para no perderte nada.']],
 ranking:[['bien','No importa el puesto: lo que vale es que des lo mejor de ti.'],['idea','Llegar temprano con tu Biblia ya suma pioneros. ¡Pruébalo el domingo!']],
 miembros:[['bien','Cada nombre de esta lista es un tesoro del club. Gracias por cuidarlos.']],
 unidad:[['celebra','¡Juntos somos más fuertes! Tu unidad te necesita.'],['bien','Un buen compañero ayuda, anima y nunca deja a nadie atrás.']],
 banca:[['idea','Ahorrar pioneros también es una aventura: piensa bien antes de gastar.'],['bien','Cada pionero que ganas es fruto de tu esfuerzo. ¡Bien hecho!']],
 tienda:[['piensa','¿Qué te gustaría tener? Revisa bien antes de pedir.'],['celebra','¡Lo que pides aquí lo ganaste con tu esfuerzo!']],
 actividades:[['celebra','¡Se vienen aventuras! Prepara tu mochila y tu mejor sonrisa.'],['idea','Revisa la fecha y lo que debes llevar. Así no se te olvida nada.']],
 asistencia:[['bien','Llegar a tiempo es una forma de decir «me importas».'],['idea','Trae tu Biblia, tu polo y tu cuadernillo: cada uno suma pioneros.']],
 requisitos:[['bien','Cada requisito que cumples te acerca a tu investidura. ¡No te rindas!'],['celebra','¡Paso a paso se llega lejos! Tu instructor está para ayudarte.']],
 clasebiblica:[['bien','La Palabra de Dios es lámpara a tus pies. ¡Qué bueno que estás aquí!']],
 especialidades:[['celebra','¡Cada parche en tu banda cuenta una aventura!'],['bien','Aprender algo nuevo siempre vale la pena.']],
 elecciones:[['bien','Elegir bien también es servir. Piensa en quién ayudará más al club.']],
 tesoreria:[['bien','Gracias por cumplir con tus pagos: así el club puede seguir creciendo.']],
 archivos:[['idea','Guarda tus cuadernillos en orden. ¡Te servirán mucho!']],
 preguntas:[['bien','Equivocarse también enseña. ¡Mañana hay otra pregunta!'],['idea','Si tienes una duda, escríbela en el buzón. Ninguna pregunta es tonta.']],
 informes:[['bien','Cada número de aquí es el esfuerzo de todo el club. ¡Gracias!']],
 ajustes:[['bien','Gracias por cuidar el club detrás de escena.']]};return (T[v]||T.inicio).concat(X[v]||(T[v]?[]:X.inicio))}
function guSrc(p){return `img/guia/${guK()+1}_${p}.webp`}
function guPose(p){const i=$('#guI');if(!i)return;const s=guSrc(p);if(i.getAttribute('src')===s)return;const n=new Image();n.onload=()=>{i.src=s;i.alt=''};n.src=s}
var guLast=0;
function guSay(p,t){if(guO)return;guLast=Date.now();guPose(p);$('#guX').innerHTML=`<b>${GUN[guK()]}</b>${t}`;$('#guia').classList.add('habla');clearTimeout(guT);clearInterval(guIv);guT=setTimeout(guCalla,Math.max(6500,t.length*85))}
/* al cerrar el mensaje se queda acompañando: saluda, piensa o anima */
function guCalla(){clearTimeout(guT);clearInterval(guIv);$('#guia').classList.remove('habla');let k=0;const L=['saludo','piensa','bien','explica'];guPose('saludo');guIv=setInterval(()=>{if(!document.hidden&&!guO)guPose(L[++k%L.length])},14000)}
function guVista(){const b=document.body.classList;return b.contains('port-on')?($('#port').classList.contains('ptx')?'_ins':'_port'):(VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):(esApo()?'familia':'inicio'))}
function guGo(force){const G=$('#guia');if(!G||!authReady)return;if(ses&&((ses.tipo==='m'&&!sesM())||(ses.tipo==='l'&&!myLider()))&&!document.body.classList.contains('port-on'))return;G.hidden=false;G.classList.toggle('off',guO);const v=guVista(),id=v+'|'+guK();if(!force&&id===guV)return;guV=id;guJ=0;if(guO){guPose('saludo');return}
 const k='club-gu-'+v+(v[0]==='_'?'':'-'+(myKey()||'')),t=guTips(v)[0];if(!force&&ls(k)===hoy()){guCalla();guPose(t[0]);return}ls(k,hoy());guSay(t[0],t[1])}
function guIni(){const G=$('#guia');if(!G)return;$('#guB').onclick=()=>{if(guO){guO=false;ls('club-guia','1');guGo(true);return}const L=guTips(guVista());if(G.classList.contains('habla'))guJ++;guJ%=L.length;guSay(L[guJ][0],L[guJ][1])};
 $('#guC').onclick=()=>guCalla();$('#guQ').onclick=()=>{guCalla();clearInterval(guIv);guO=true;ls('club-guia','0');G.classList.add('off')};
 addEventListener('hashchange',()=>setTimeout(guGo,60));new MutationObserver(()=>guGo()).observe(document.body,{attributes:true,attributeFilter:['class']});new MutationObserver(()=>guGo()).observe($('#port'),{attributes:true,attributeFilter:['class']});
 let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-y0)<12)return;G.classList.toggle('baja',y>y0&&y>80&&innerWidth<900&&!G.classList.contains('habla'));y0=y},{passive:true});
 document.addEventListener('focusin',e=>G.classList.toggle('teclea',innerWidth<900&&e.target.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea')));document.addEventListener('focusout',()=>G.classList.remove('teclea'));guGo()}

/* ---------- avatares de ayuda: junto a cada título, un personaje explica de qué trata (img/av, textos en avatares.js) ---------- */
const AVR=()=>window.AVD||{};
const avSrc=id=>'img/av/'+id+'.webp';
const avImg=(id,cls)=>AVR()[id]?`<img class="${cls||'avim'}" src="${avSrc(id)}" alt="" loading="lazy">`:'';
const avN=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim().replace(/^[^a-z0-9¿¡]+/,'');
/* el rol de quien mira (fichas R01 a R14): elige el mensaje y los avisos que le tocan */
function avRoles(){if(owner)return ['R12'];const m=sesM();if(m){const c={'Capitán':'R02','Secretario':'R03','Tesorero':'R04','Capellán':'R05','Primeros auxilios':'R06'}[pv(m,'cargoU')];return c?[c,'R01']:['R01']}
 const l=myLider();if(l){const p=perms(),r=[];if(p.includes('director'))r.push(/asociad/i.test(l.cargo||'')?'R11':'R12');if(p.includes('tesoreria'))r.push('R10');if(p.includes('secretaria'))r.push('R09');if(p.includes('requisitos'))r.push('R08');if(p.includes('consejero'))r.push('R07');return r.length?r:['R07']}
 return esApo()?['R13']:['R14']}
const avPara=id=>{const a=AVR()[id];if(!a)return false;if(owner||admin||!a.g)return true;const r=avRoles();return a.g.some(x=>r.includes(x))};
const avDice=id=>{const a=AVR()[id];if(!a)return '';for(const k of avRoles())if(a.r&&a.r[k])return a.r[k];return a.d};
const AVCLS=()=>{const c=st.rqClase||(sesM()&&pv(sesM(),'clase'))||'';const i=CLASES.indexOf(c);return i<0||i>5?[]:[String(10+i)]};
const AVROL=()=>{const r=avRoles();return r.filter(x=>x!=='R14')};
/* [pestaña, título (sin tildes, en minúsculas), avatares (el primero explica la sección), consejo] */
const AVRULES=[
 ['familia',/^mi familia/,['07','R13','L05'],'Aquí ves el avance, la asistencia y los pagos de tus hijos.'],
 ['familia',/proximas actividades/,['38','75'],'Consulta las próximas actividades para preparar sus materiales.'],
 ['perfil',/^mi uniforme|^uniforme de/,['06','N01'],'Las piezas grises te indican qué te falta para completar el uniforme.'],
 ['perfil',/^mis especialidades|banda/,['16','L04'],'Cada especialidad aprobada aparece en tu banda, agrupada por área.'],
 ['perfil',/^mis clases/,()=>['09',...AVCLS(),'L08'],'Tus clases investidas y la que estás cursando.'],
 ['perfil',/^mis pagos/,['45','A33','L05'],'Tus pagos y comprobantes del club.'],
 ['perfil',/^mis pedidos/,['42','A28'],'Lo que pediste en la tienda y su estado.'],
 ['perfil',/^reto del dia y examenes/,['25','20','A30'],'Tus respuestas del reto del día y tus exámenes.'],
 ['perfil',/./,()=>['05',...AVROL()],'Tus datos, tu clase y tu unidad. Si ves un error, avisa a tu consejero. Desliza para ver lo que puedes hacer en la página.'],
 ['inicio',/te toca|le toca|quien esta a cargo/,['03','36'],'Revisa tu responsabilidad y la hora antes de ir al club.'],
 ['inicio',/^conquistadores del ano/,['34','E11'],'Conoce a quienes destacaron por su constancia y servicio.'],
 ['inicio',/^cumpleanos/,['51'],'¡Que no se te pase saludar a tus compañeros!'],
 ['inicio',/^banca del club/,['41','E10'],'Aquí ves los pioneros en circulación. Tu billetera muestra tu saldo personal.'],
 ['inicio',/^lo que viene/,['38','75','E02'],'Consulta las próximas actividades para preparar tus materiales.'],
 ['inicio',/^ranking de unidades/,['33'],'Mira cómo avanza tu unidad.'],
 ['inicio',/^los que mas tienen/,['33','E10'],'Los que más pioneros juntaron en el periodo.'],
 ['inicio',/^nuestros ideales/,['04'],'Repasa el Voto, la Ley, el Lema y el Blanco.'],
 ['club',/^club emanuel/,['27','N04','E13'],'Quiénes somos y qué buscamos como club.'],
 ['club',/^donde encontrarnos/,['E05','27','E15'],'Consulta el lugar y horario de la próxima reunión.'],
 ['club',/^directiva y lideres/,()=>['27',...AVROL(),'R07','R08','R09','R10','R11','R12'].filter((x,i,a)=>a.indexOf(x)===i),'Identifica a tu consejero y al instructor de tu clase. Desliza para ver qué hace cada cargo.'],
 ['club',/^conquistadores por clase/,['09','10','11','12','13','14','15'],'Busca tu clase y conoce a tu grupo.'],
 ['club',/^sobre el club/,['27','36','N04'],'Descubre los objetivos del año y cómo se organiza un domingo.'],
 ['libro',/libro del ano/,['19','A10','A11','A12','L02','L03'],'Elige tu modalidad con cuidado y lee el capítulo antes del examen.'],
 ['libro',/examen/,['20','A13','A14','A15'],'En cada examen del libro tienes dos intentos. Revisa las preguntas antes de salir.'],
 ['libro',/./,['19','A10','A11','A12','A15','L02','L03'],'Elige tu modalidad con cuidado y lee el capítulo antes del examen.'],
 ['ranking',/^ranking del club/,['33','E10','65'],'Aquí cuenta todo lo que recolectaste en el año, aunque ya lo hayas gastado.'],
 ['ranking',/^ranking de unidades/,['33','L07'],'El total de cada unidad suma los pioneros que recolectaron todos sus integrantes.'],
 ['ranking',/^mas especialidades/,['21','L04'],'Quiénes tienen más parches en su banda.'],
 ['ranking',/^mejores notas/,['34','20'],'El promedio de las especialidades evaluadas, sobre 20.'],
 ['unidad',/quien esta a cargo|le toca/,['03','36','30'],'Revisa quién está a cargo y la hora antes de ir al club.'],
 ['unidad',/formacion del club|ubicacion en la columna/,['36','N04','N03'],'Cómo forma cada unidad el domingo.'],
 ['unidad',/^ranking de (la )?unidad/,['33','L07'],'Mira qué unidad va primera y cuánto le falta a la tuya.'],
 ['unidad',/^integrantes/,['28','A38'],'Encuentra a tus compañeros y sus funciones.'],
 ['unidad',/^cargos de la unidad/,['29','R02','R03','R04','R05','R06'],'Descubre qué tarea te corresponde. Desliza para ver cada cargo.'],
 ['unidad',/^actividades de la unidad/,['30','68','31'],'Mira qué día sale tu unidad, la hora y qué debes llevar.'],
 ['unidad',/rincon de unidad/,['30','68','69','67','A37'],'Consulta quién dirige la oración, el cántico y la dinámica.'],
 ['unidad',/dinamica fisica de hoy/,['31','A39','67'],'Consulta la actividad recomendada y prepara los materiales.'],
 ['unidad',/retos de unidad/,['32','A31','L07'],'Sube la evidencia de tu unidad y espera la revisión.'],
 ['miembros',/^miembros del club/,['47','R09','R11','R12'],'La unidad, la clase, el seguro y la inscripción de cada conquistador.'],
 ['requisitos',/^clases$/,()=>['09',...AVCLS(),'R01','R08'],'Toca tu clase para ver sus requisitos, el plan y el libro.'],
 ['requisitos',/^requisitos por aprobar/,['R11','R12','A03','L01'],'El instructor marca; tú apruebas. Si se cumplió en su fecha, suma pioneros.'],
 ['requisitos',/^lo trabajado/,['17','A08','A09'],'Consulta la actividad del domingo y la tarea pendiente.'],
 ['requisitos',/^requisitos y cuadernillos/,['R01','R08','A01','A02','A03','A04','A05','A06','A07','L01','E12'],'Muestra tu trabajo al instructor y espera la aprobación de la dirección.'],
 ['requisitos',/^avance de/,['59','A03','L01','L08'],'El requisito cuenta en tu avance cuando la dirección lo aprueba.'],
 ['requisitos',/^libro de clase/,['18','A10','A11','A12','A14','L02','L03'],'Busca tu capítulo y lee antes de rendir el examen.'],
 ['requisitos',/especialidades que se necesitan|especialidades$/,['16','22','L04'],'Las especialidades obligatorias y las que puedes elegir en tu clase.'],
 ['requisitos',/^clase (amigo|companero|explorador|pionero|excursionista|guia)$/,()=>[...AVCLS(),'39','L08'],'Quiénes ya fueron investidos en esta clase.'],
 ['plan',/^club emanuel 20|plan (del club|anual)|^plan .*20\d\d/,['35','36','E15'],'Elige el mes y revisa lo que viene.'],
 ['plan',/anuncios/,['71','38'],'Las actividades que se acercan.'],
 ['plan',/^programa del|^domingo, /,['36','68','69','E15'],'El horario del domingo y quién está a cargo de cada parte.'],
 ['plan',/^plan de trabajo:/,()=>['35',...AVCLS(),'A09','A02'],'Lo que se trabajará cada trimestre. Así los papás saben qué aprenden sus hijos.'],
 ['planesp',/^plan de trabajo de especialidades/,['16','23','21'],'Qué especialidades se desarrollan, en qué fechas y hasta cuándo.'],
 ['mensajes',/^avisos y mensajes/,['08','55','71'],'Revisa tus avisos y escribe a quien corresponda.'],
 ['mensajes',/^notificaciones/,['71','08'],'Activa los avisos para enterarte a tiempo.'],
 ['mensajes',/^escribir un mensaje/,['56','E14'],'Escribe claro y comparte solo lo necesario.'],
 ['banca',/^banca de pioneros/,['41','E10','A27'],'Aquí está tu saldo. Cada pionero que ganas por asistir, cumplir requisitos o ayudar se guarda en tu billetera.'],
 ['banca',/^caja/,['R10','41'],'Abona o cobra pioneros con su motivo. Todo queda registrado.'],
 ['banca',/^los que mas pioneros/,['E10','65'],'Los que más pioneros consiguieron este mes. ¡El próximo puedes ser tú!'],
 ['banca',/^mis pedidos/,['42','A28'],'Lo que pediste en la tienda y su estado. El director lo aprueba y se descuenta de tu billetera.'],
 ['banca',/^billeteras/,['41','E10'],'Lo que cada uno recolectó y lo que le queda para usar, en billetes de 10, 20, 50, 100, 200, 500 y 1000 pioneros.'],
 ['banca',/^movimientos/,['41','R10'],'Cada pionero que entra o sale queda anotado con su motivo.'],
 ['banca',/^pedidos de la tienda/,['42','R10','A28'],'Los pedidos por aprobar. Al aprobar, se cobran los pioneros de la billetera.'],
 ['tienda',/^tienda del club|^subasta del club/,['42','A27','A28'],'Elige un premio y pídelo con tus pioneros. Revisa tu saldo antes: si no te alcanza, sigue sumando el domingo.'],
 ['tienda',/subasta fisica/,['43','A29'],'Levanta la mano para pujar. Solo puedes comprar si te alcanzan tus pioneros.'],
 ['tienda',/subasta virtual/,['43','A29','66'],'Cuenta solo los pioneros disponibles para tu próxima oferta.'],
 ['tienda',/^album del club/,['44','E13','62'],'Abre tu álbum y toca un número para conseguir su figurita.'],
 ['actividades',/^actividades$/,['38','E02','E05','E09','76'],'Revisa qué llevar y dónde será la próxima actividad.'],
 ['actividades',/^investidura/,['39','L08'],'Quiénes se invisten este periodo, por clase.'],
 ['asistencia',/^asistencia de los domingos/,['37','R03','A20','A21','A22','A23','N02'],'Tu secretario registra la llegada el mismo domingo.'],
 ['asistencia',/asistencia de la directiva|qr de la directiva|marcar mi llegada|escanea el qr/,['R09','A24','A26','N03'],'Al llegar, escanea el QR si eres líder.'],
 ['asistencia',/^permisos/,['A25','R11','R12'],'Avisa con tiempo si no podrás venir.'],
 ['asistencia',/^tarea de la clase/,['N02','R08'],'El instructor marca quién cumplió la tarea.'],
 ['asistencia',/^comportamiento/,['N05','N04'],'Respeta y ayuda a todos por igual.'],
 ['asistencia',/por aprobar|pioneros por cobrar/,['A22','R10','R04'],'El registro y el cobro son pasos distintos: tesorería aprueba y el tesorero de unidad cobra.'],
 ['asistencia',/^los mas puntuales/,['37','A21','E15'],'Domingos asistidos en el periodo.'],
 ['asistencia',/^historial/,['37'],'Consulta las asistencias guardadas.'],
 ['clasebiblica',/^clase biblica/,['24','R08','68'],'Consulta el tema del sábado y prepara tu Biblia. Tu asistencia a la clase bíblica también suma pioneros.'],
 ['clasebiblica',/^clases realizadas/,['24','68'],'Las clases que ya se dieron, con su tema y quiénes asistieron.'],
 ['clasebiblica',/^acumulado por clase/,['24','E10'],'Asistencias y pioneros de clase bíblica. No se borra: va sumando.'],
 ['especialidades',/mas especialidades tienen/,['21','L04','65'],'Quiénes tienen más parches en su banda.'],
 ['especialidades',/^especialidades conseguidas/,['21','L04','22'],'Consulta los parches que ya has conseguido.'],
 ['especialidades',/^especialidad del mes/,['20','A17','A18','A19'],'Revisa la ficha, el examen y la actividad práctica.'],
 ['especialidades',/desarrolla una especialidad/,['23','A16','A17','A18','A19','E12'],'Abre una carpeta habilitada y revisa tu ficha antes de enviarla.'],
 ['especialidades',/^registrar especialidad/,['16','R09','L04'],'La secretaría registra. El conquistador no se acredita parches.'],
 ['especialidades',/^examenes de especialidades/,['20','A19','A13'],'Un intento por examen. Si no apruebas, puedes comprar otro por 100 pioneros.'],
 ['concursos',/^concursos/,['58','57','61'],'Inscríbete, prepárate y gana pioneros según tu puesto.'],
 ['elecciones',/^elecciones/,['40','A32'],'Elige con cuidado. Tu cuenta solo puede votar una vez.'],
 ['tesoreria',/^tesoreria/,['45','R10'],'Cuotas, pagos e inscripciones del club. Paga con Yape y sube tu captura: el tesorero la revisa.'],
 ['tesoreria',/^ya pague por yape/,['45','A33','A34','L05'],'Sube la captura de tu Yape y espera la revisión. Cuando el tesorero la apruebe, te llega un aviso.'],
 ['tesoreria',/^inscribir a un conquistador/,['02','E07','A35','R13'],'Elige la inscripción y envía tu registro después del pago.'],
 ['tesoreria',/^comprobantes de yape/,['R10','A33','L05'],'Al aprobar, el pago queda registrado y le llega un aviso.'],
 ['tesoreria',/^inscripciones por aprobar/,['02','R10','73'],'Al aprobar se registra el pago y se crea el usuario del apoderado.'],
 ['tesoreria',/^apoderados con usuario/,['R13','E01','72'],'Envíales su usuario y cuida sus contraseñas.'],
 ['tesoreria',/^pagos del periodo/,['45','R10','L05'],'Todos los pagos registrados en el periodo.'],
 ['tesoreria',/quien ya pago/,['45','R10'],'Marca el pago de cada conquistador por concepto.'],
 ['archivos',/^archivos y cuadernillos/,['46','E06'],'Guías, tarjetas, formatos y cuadernillos para descargar.'],
 ['archivos',/^entregar mi cuadernillo/,['46','E06','E03'],'Comprueba que el archivo se vea bien antes de enviarlo.'],
 ['archivos',/^entregas de los conquistadores/,['R08','E03'],'El instructor revisa las entregas.'],
 ['preguntas',/^reto del dia/,['25','A30','A31','58'],'Responde la pregunta y sube tu foto del día.'],
 ['preguntas',/^dudas frecuentes/,['26','50'],'Lo que más preguntan los conquistadores y sus padres.'],
 ['preguntas',/^banco de preguntas/,['58','57','61'],'Para repasar clase bíblica, ideales, especialidades y concursos.'],
 ['preguntas',/^buzon de dudas/,['26','E08','56'],'Escribe tu pregunta al director o a tu consejero.'],
 ['preguntas',/^respuestas/,['26','55'],'Las respuestas a las dudas que enviaron.'],
 ['informes',/^informes del club/,['48'],'El resumen del periodo y los informes de la directiva.'],
 ['ajustes',/^ajustes del club/,['49','R12','A40','72'],'Accesos, periodos e información general.'],
 ['ajustes',/^solicitudes de acceso/,['49','66'],'Líderes y conquistadores que pidieron entrar con su cuenta.'],
 ['ajustes',/^nuevo periodo/,['49','R12','E15'],'Prepara el periodo a partir del anterior.'],
 ['ajustes',/usuarios, contrasenas/,['E01','72','A40'],'Cada persona entra con su usuario. Las contraseñas son personales.']];
const avIds=r=>{const ids=(typeof r[2]==='function'?r[2]():r[2]).filter(x=>AVR()[x]);return ids.filter((x,i)=>i===0||avPara(x))};
var avT=0,avS=null;
function avDeco(){avT=0;const v=document.querySelector('.view.on');if(!v||!window.AVD||document.body.classList.contains('port-on'))return;const vid=v.id.slice(2),used=new Set();
 v.querySelectorAll('h2,h3').forEach(hd=>{if(hd.closest('dialog')||!hd.offsetParent)return;const tx=avN(hd.dataset.avt||hd.textContent);
  const i=AVRULES.findIndex((r,k)=>!used.has(k)&&r[0]===vid&&r[1].test(tx));if(i<0)return;used.add(i);const ids=avIds(AVRULES[i]),b=hd.querySelector('.avq');if(!ids.length)return;
  if(b&&b.dataset.avr===String(i)&&b.dataset.id===ids[0])return;if(b)b.remove();
  hd.insertAdjacentHTML('beforeend',`<button type="button" class="avq" data-avr="${i}" data-id="${ids[0]}" title="¿De qué trata?" aria-label="¿De qué trata? Te lo explica ${h(AVR()[ids[0]].p)}">${avImg(ids[0],'')}</button>`);hd.classList.add('avh');const im=hd.querySelector('.avq img');if(im){const f=()=>{if(im.naturalWidth>im.naturalHeight*.8)im.parentElement.classList.add('ancho')};im.complete?f():im.addEventListener('load',f,{once:true})}})}
function avOpen(i,hd){const r=AVRULES[i];if(!r)return;const ids=avIds(r);if(!ids.length)return;const t=hd?[...hd.childNodes].filter(n=>!(n.classList&&n.classList.contains('avq'))).map(n=>n.textContent).join('').trim():'';avS={ids,k:0,a:r[3],t};avShow()}
function avShow(){const c=$('#avc');if(!c||!avS)return;const id=avS.ids[avS.k],a=AVR()[id];if(!a)return;const n=avS.ids.length,first=avS.k===0;
 c.innerHTML=`<button type="button" class="avx" data-avc="x" aria-label="Cerrar">&times;</button><img src="${avSrc(id)}" alt="${h(a.p)}"><div class="avb"><small>${h(first&&avS.t?avS.t:a.t)} · ${h(a.p)}</small><p class="avd">${h(avDice(id))}</p>${first&&avS.a?`<p class="note">${h(avS.a)}</p>`:''}${a.x?`<details class="avdt"><summary>Qué puede y qué no puede hacer</summary><pre>${h(a.x)}</pre></details>`:''}${n>1?`<div class="avn"><button type="button" data-avc="p" aria-label="Anterior">&lsaquo;</button><span>${avS.k+1} de ${n}${first?' · desliza para ver más':''}</span><button type="button" data-avc="n" aria-label="Siguiente">&rsaquo;</button></div>`:''}</div>`;
 c.hidden=false;try{if(c.showPopover){c.popover='manual';if(!c.matches(':popover-open'))c.showPopover()}}catch(x){}requestAnimationFrame(()=>c.classList.add('on'));
 if(n>1)[1,-1].forEach(d=>{const j=(avS.k+d+n)%n,im=new Image();im.src=avSrc(avS.ids[j])})}
function avClose(){const c=$('#avc');if(!c||c.hidden)return;c.classList.remove('on');try{if(c.hidePopover&&c.matches(':popover-open'))c.hidePopover()}catch(x){}c.hidden=true;avS=null}
function avIni(){const c=$('#avc');if(!c||!window.AVD)return;
 document.addEventListener('click',e=>{const t=e.target,q=t.closest('.avq');if(q){e.preventDefault();e.stopPropagation();avOpen(+q.dataset.avr,q.parentElement);return}
  const hd=t.closest('.avh');if(hd&&!t.closest('a,button,input,select,label,summary')&&!hd.closest('summary')){const b=hd.querySelector('.avq');if(b){avOpen(+b.dataset.avr,hd);return}}
  if(c.hidden)return;const k=t.closest('[data-avc]');if(k&&c.contains(k)){const n=avS?avS.ids.length:0;if(k.dataset.avc==='x')avClose();else if(n){avS.k=(avS.k+(k.dataset.avc==='n'?1:-1)+n)%n;avShow()}return}
  if(!c.contains(t))avClose()},true);
 document.addEventListener('keydown',e=>{if(c.hidden)return;if(e.key==='Escape')avClose();else if(avS&&avS.ids.length>1&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){const n=avS.ids.length;avS.k=(avS.k+(e.key==='ArrowRight'?1:-1)+n)%n;avShow()}});
 let x0=null;c.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});c.addEventListener('touchend',e=>{if(x0===null||!avS)return;const dx=e.changedTouches[0].clientX-x0;x0=null;const n=avS.ids.length;if(Math.abs(dx)>45&&n>1){avS.k=(avS.k+(dx<0?1:-1)+n)%n;avShow()}},{passive:true});
 addEventListener('hashchange',()=>{avClose();setTimeout(avDeco,80)});
 new MutationObserver(()=>{if(!avT)avT=setTimeout(avDeco,150)}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
 document.addEventListener('toggle',()=>{if(!avT)avT=setTimeout(avDeco,150)},true);avDeco();avHabla()}
/* el guía de abajo comenta la parte que miras: al pasar el mouse (computadora) o al detenerte al deslizar (celular); y cada cierto tiempo comenta solo */
function avTit(hd){return [...hd.childNodes].filter(n=>!(n.classList&&n.classList.contains('avq'))).map(n=>n.textContent).join('').replace(/^[^\p{L}\p{N}¿¡]+/u,'').trim()}
let avHd=null,avPz=0;
function avComenta(hd){const G=$('#guia');if(!hd||hd===avHd||guO||!G||G.hidden||!$('#avc').hidden)return;const b=hd.querySelector('.avq');if(!b)return;const r=AVRULES[+b.dataset.avr];if(!r)return;
 const ids=avIds(r),d=AVR()[ids[0]],t=r[3]||(d&&d.d)||'';if(!t)return;avHd=hd;const P=['explica','senala','idea','piensa'];guSay(P[avPz++%P.length],`<i>${h(avTit(hd))}.</i> ${h(t)}`)}
function avCerca(el){while(el&&el.nodeType===1&&!el.classList.contains('view')){if(el.classList.contains('avh'))return el;const k=el.querySelector(':scope>.avh,:scope>*>.avh');if(k)return k;el=el.parentElement}return null}
function avHabla(){let tm=null;
 if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.addEventListener('mouseover',e=>{const t=e.target;if(!t.closest||!t.closest('.view.on')||t.closest('#guia,#avc,dialog'))return;clearTimeout(tm);tm=setTimeout(()=>avComenta(avCerca(t)),650)},{passive:true});
 else addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const lim=innerHeight*.5,hs=[...document.querySelectorAll('.view.on .avh')].filter(x=>{const r=x.getBoundingClientRect();return r.top>50&&r.top<lim&&x.offsetParent});avComenta(hs[0])},900)},{passive:true});
 addEventListener('hashchange',()=>{avHd=null});
 /* comenta solo: otra frase de la pestaña cada ~35 s mientras nadie lo usa */
 setInterval(()=>{const G=$('#guia');if(guO||!G||G.hidden||document.hidden||G.classList.contains('habla')||!$('#avc').hidden||Date.now()-guLast<35000)return;const L=guTips(guVista());if(!L.length)return;guJ=(guJ+1)%L.length;avHd=null;guSay(L[guJ][0],L[guJ][1])},5000)}

/* ---------- data ---------- */
render();
const status=$('#status');
const noDb=()=>{status.textContent=FB?'No se pudo conectar con la base de datos del club. Revisa tu internet y recarga.':'Para ver y guardar los datos del club, abre esta página con tu cuenta de claude.ai.';status.classList.add('on')};
document.body.classList.toggle('fb',FB);
const timer=setTimeout(()=>{if(!db)noDb()},10000);
(async()=>{
 try{user=await BK?.use?.('user');if(user){owner=admin=!!((await user.canEdit())||(await user.isOwner()));myId=await user.id();try{const p=await user.me();myName=(p&&p.name)||''}catch(e){}}}catch(e){}
 document.body.classList.toggle('admin',admin);authReady=true;render();guIni();avIni();if(isGuest())setTimeout(()=>window.__splashOff&&window.__splashOff(),900);
 try{assets=await BK?.use?.('assets')}catch(e){}
 try{db=await BK?.use?.('db')}catch(e){db=null}
 if(FB&&!myId){ls('club-own','');if(ses){ses=null;ls('club-ses','');render()}}
 if(FB&&owner&&db){ls('club-own','1');esDueno().then(ok=>{if(!ok){ls('club-own','');BK.logout().then(()=>location.reload())}})}
 if(!db){clearTimeout(timer);noDb();return}
 let first=true;
 const on=(col,q)=>q.onSnapshot(s=>{S[col]=s.docs.map(d=>({...d.data(),id:d.id}));if(col==='miembros'||col==='lideres'){S[col].forEach(x=>{x.full=x.nombre;x.nombre=nombreCorto(x.nombre)});S[col+'Inh']=S[col].filter(x=>x.inactivo);S[col]=S[col].filter(x=>!x.inactivo)}if(first&&!s.metadata.fromCache){first=false;clearTimeout(timer);status.classList.remove('on');setTimeout(()=>window.__splashOff&&window.__splashOff(),900)}render()},()=>{});
 for(const c of FB&&!myId?[]:(esApo()||esVis())?COLS.filter(x=>APOC.includes(x)||(esVis()&&VX.includes(x))):COLS){const q=c==='movimientos'?db.collection(c).orderBy('t','desc').limit(600):db.collection(c);on(c,q)}
 onCol=on;subAdm();subMine();subYape();
 db.doc('club/portada').onSnapshot(d=>{S.port=d.exists?d.data():{};render()},()=>{});
 db.doc('club/config').onSnapshot(d=>{if(FB&&!myId){clearTimeout(timer);status.classList.remove('on')}S.config=d.exists?{...d.data()}:{};if(!perChosen||!periodos().includes(P)){P=perAct()}render()},()=>{});
})();


/* ---------- especialidades que pide cada clase (grilla del club) y pines de clase ---------- */
const ADVN={'Amigo':'Amigo de la naturaleza','Compañero':'Compañero de excursionismo','Explorador':'Explorador de campo y bosque','Pionero':'Pionero de nuevas fronteras','Excursionista':'Excursionista en el bosque','Guía':'Guía de exploración'};
const AGR='Actividades agropecuarias',AMC='Actividades misioneras y comunitarias',AHM='Artes y habilidades manuales',HDO='Habilidades domésticas',CYS='Ciencia y salud',ENA='Estudio de la naturaleza',ARE='Actividades recreativas',APR='Actividades profesionales';
const CESP={
 'Amigo':{reg:[{t:'Elige al menos una',o:['Natación principiante I','Educación física','Nudos y amarras','Seguridad básica en el agua']},{t:'Elige al menos una',o:['Felinos','Perros','Mamíferos','Semillas','Aves mascotas']},{t:'Completa',o:['Campamento I']},{t:'Completa una de esta área',a:[AHM]}],
  adv:[{t:'Completa',o:['Arte de acampar']},{t:'Elige una de estas áreas y completa una',a:[AMC,AGR]}]},
 'Compañero':{reg:[{t:'Elige al menos una',o:['Natación principiante II','Campamento II']},{t:'Elige al menos una',o:['Anfibios','Aves','Aves domésticas','Ganadería','Reptiles','Moluscos','Árboles','Arbustos']},{t:'Completa una de esta área',a:[AHM]}],
  adv:[{t:'Completa',o:['Caminata con mochila']},{t:'Elige una de estas áreas y completa una',a:[HDO,CYS,AGR,AMC]}]},
 'Explorador':{reg:[{t:'Elige al menos una',o:['Astronomía','Cactus','Climatología','Flores','Rastreo de animales']},{t:'Elige al menos una',o:['Campamento III','Primeros auxilios básico']},{t:'Completa una de esta área',a:[AHM]}],
  adv:[{t:'Elige al menos una',o:['Modales cristianos','Vida familiar']},{t:'Elige una de estas áreas y completa una',a:[HDO,CYS,AGR,AMC]}]},
 'Pionero':{reg:[{t:'Completa una de esta área',a:[ENA]},{t:'Completa',o:['Rescate básico']},{t:'Elige una de estas áreas y completa una',a:[AMC,APR,AGR]}],
  adv:[{t:'Completa',o:['Civismo cristiano']},{t:'Completa',o:['Orientación']},{t:'Completa una de esta área',a:[ARE]},{t:'Completa',o:['Fogatas y cocina al aire libre']}]},
 'Excursionista':{reg:[{t:'Completa',o:['Temperancia']},{t:'Completa',o:['Aventurero para Cristo']},{t:'Completa una de esta área',a:[ENA]},{t:'Completa',o:['Construcciones rústicas']},{t:'Elige una de estas áreas y completa una',a:[HDO,CYS,AGR,AMC]}],
  adv:[{t:'Completa',o:['Testificación de menores']},{t:'Completa',o:['Orden cerrado']},{t:'Completa',o:['Vida silvestre']}]},
 'Guía':{reg:[{t:'Solo de manera opcional',o:['Nutrición','Educación física'],opt:1},{t:'Elige al menos una',o:['Ecología','Conservación ambiental','Animales en peligro de extinción']},{t:'Elige una especialidad para una maestría',libre:1},{t:'Elige una de estas áreas y completa una',a:[ARE,CYS,HDO,APR]}],
  adv:[{t:'Completa',o:['Mayordomía']},{t:'Completa una especialidad para esa maestría',libre:1},{t:'Completa',o:['Liderazgo al aire libre']},{t:'Completa',o:['Presupuesto familiar']}]}};
const PINC={'Amigo':'#1f4fb4','Compañero':'#d8341f','Explorador':'#13703a','Pionero':'#f4f4f2','Excursionista':'#6a2c8c','Guía':'#f2d20a'};
const PINB={'Pionero':'#8a8f96'};
function classPin(c,adv,on){const col=PINC[c]||'#888',st=c==='Pionero'||c==='Guía'?'#b8902a':'#fff';const ttl=adv?'Barra de la clase avanzada '+ADVN[c]:'Pin de la clase '+c;
 if(adv){const b=PINB[c]||col,mid=c==='Guía'?'#f2d20a':'#f3c614';return `<svg class="cpin bar${on?' on':''}" viewBox="0 0 120 40" role="img" aria-label="${h(ttl)}"><rect x="1" y="1" width="118" height="38" rx="5" fill="#2a2a2a"/><rect x="4" y="4" width="37" height="32" rx="2" fill="${b}"/><rect x="41.5" y="4" width="37" height="32" fill="${mid}"/><rect x="79" y="4" width="37" height="32" rx="2" fill="${b}"/><rect x="4" y="4" width="112" height="8" fill="#fff" opacity=".18"/></svg>`}
 return `<svg class="cpin${on?' on':''}" viewBox="0 0 64 64" role="img" aria-label="${h(ttl)}"><circle cx="32" cy="32" r="31" fill="#c9a227"/><circle cx="32" cy="32" r="27" fill="${col}"/><path d="M15 21h34L32 50z" fill="none" stroke="${st}" stroke-width="2.6" stroke-linejoin="round"/><path d="M20.5 24.5h23L32 43.5z" fill="none" stroke="${st}" stroke-width="1.4" stroke-linejoin="round"/><ellipse cx="25" cy="20" rx="12" ry="6" fill="#fff" opacity=".16"/></svg>`}
const VEC={'Amigo':['Compañero','Explorador'],'Compañero':['Amigo','Explorador'],'Explorador':['Amigo','Compañero','Pionero'],'Pionero':['Excursionista','Guía'],'Excursionista':['Pionero','Guía'],'Guía':['Pionero','Excursionista']};
const AREAKW=[[/artes y habilidades manuales/,AHM],[/misioneras/,AMC],[/agr[ií]colas|agropecuarias/,AGR],[/dom[eé]sticas/,HDO],[/ciencia y salud|salud y ciencias/,CYS],[/naturaleza/,ENA],[/profesionales/,APR],[/recreativas/,ARE]];
function espInfo(c,i){const t=String(i.t||''),tl=t.toLowerCase();if(!/especialidad/i.test(t))return null;const G=CESP[c]||{},gs=[...(G.reg||[]),...(G.adv||[])];
 const nz=x=>slugU(x);const names=[...new Set(gs.flatMap(g=>g.o||[]))].filter(n=>nz(t).includes(nz(n))||(n==='Educación física'&&/aptitud f/i.test(t))||(n==='Aventurero para Cristo'&&/aventurero para cristo/i.test(t)));
 const areas=/especialidad (nueva )?(en|para)\b/i.test(t)||/en (actividades|naturaleza|artes|habilidades)/i.test(t)?AREAKW.filter(([re])=>re.test(tl)).map(([,a])=>a):[];
 if(!names.length&&!areas.length)return null;
 // sugerencias: lo que piden o planifican las clases vecinas en la misma área
 const sug=new Map();areas.forEach(a=>{(VEC[c]||[]).forEach(v=>{const g2=CESP[v]||{};[...(g2.reg||[]),...(g2.adv||[])].forEach(g=>{(g.o||[]).forEach(n=>{if((areaDe(n)||'')===a)sug.set(n,(sug.get(n)||[]).concat(v))});if((g.a||[]).includes(a))sug.set('@'+a,(sug.get('@'+a)||[]).concat(v))})});
  S.planesp.filter(inP).forEach(p=>{const pc=p.cat||'';if((pc===c||(VEC[c]||[]).includes(pc))&&(p.area||areaDe(p.nombre))===a&&p.nombre)sug.set(p.nombre,(sug.get(p.nombre)||[]).concat(pc===c?'plan':pc))});
  S.espcarp.filter(x=>x.on!==false&&(x.area||areaDe(x.nombre))===a&&x.nombre).forEach(x=>{if(!sug.has(x.nombre))sug.set(x.nombre,['casa'])})});
 return {names,areas,sug}}
function espHint(c,i,el){const e=espInfo(c,i);if(!e)return '';const sx=staffEx();const chip=(n,ex)=>`<span class="cese s${sx?' esck':''}"${sx?` role="button" tabindex="0" data-act="espreq" data-n="${h(n)}" title="Ver requisitos de la especialidad"`:''}>${espPh(n,'emlg s')}<b>${h(n)}</b>${ex?`<i class="note">${h(ex)}</i>`:''}</span>`;
 const sg=[...e.sug.entries()].filter(([n])=>!n.startsWith('@')),comp=[...e.sug.entries()].filter(([n])=>n.startsWith('@'));
 const lab=v=>[...new Set(v)].map(x=>x==='plan'?'en el plan':x==='casa'?'se puede en casa':'también '+x).join(', ');
 return `<div class="esph">${e.names.length?`<div class="cesg">${e.names.map(n=>chip(n)).join('')}</div>`:''}${e.areas.length?`<div class="cesg">${e.areas.map(a=>`<span class="cese area${sx?' esck':''}"${sx?` role="button" tabindex="0" data-act="espcat" data-a="${h(a)}" title="Ver las especialidades de esta área"`:''}>${areaLogo(a)}<b>${h(a)}</b>${comp.find(([k])=>k==='@'+a)?`<i class="note">también ${h([...new Set(comp.find(([k])=>k==='@'+a)[1])].join(' y '))}</i>`:''}</span>`).join('')}</div>`:''}${sg.length?`<p class="note" style="margin:6px 0 2px">&#128161; Sugerencias para trabajar junto con otras clases:</p><div class="cesg">${sg.slice(0,8).map(([n,v])=>chip(n,lab(v))).join('')}</div>`:''}</div>`}
const espDe=mid=>S.especialidades.filter(e=>e.mid===mid&&e.nombre);
function cespEval(g,mine,used){if(g.libre)return {ok:null,hit:[]};
 if(g.o){const hit=g.o.filter(n=>mine.some(e=>slugU(espCanon(e.nombre))===slugU(n)));hit.forEach(n=>used.add(slugU(n)));return {ok:hit.length>0,hit}}
 const e=mine.find(e=>g.a.includes(e.area||areaDe(e.nombre))&&!used.has(slugU(espCanon(e.nombre))));if(e)used.add(slugU(espCanon(e.nombre)));return {ok:!!e,hit:e?[espCanon(e.nombre)]:[]}}
function renderClaseEsp(sel){const el=$('#rqEsp');if(!el)return;const sx=staffEx();const c=st.rqClase,G=CESP[c];if(!G){el.innerHTML='';return}
 const mine=sel?espDe(sel.id):[],used=new Set();const inv=t=>sel&&S.investidura.some(i=>i.mid===sel.id&&i.clase===c&&i.estado==='Investido'&&(i.tipo||'Regular')===t);
 const blk=(gs,adv)=>{let ok=0,n=0;const rows=gs.map(g=>{const r=sel?cespEval(g,mine,used):{ok:null,hit:[]};if(!g.opt&&!g.libre){n++;if(r.ok)ok++}
  const it=g.o?`<div class="cesg">${g.o.map(x=>{const d=r.hit.includes(x);return `<span class="cese${d?' ok':''}${sx?' esck':''}"${sx?` role="button" tabindex="0" data-act="espreq" data-n="${h(x)}" title="Ver requisitos"`:''}>${espPh(x,'emlg s')}<b>${h(x)}</b>${d?'<i class="cesk" aria-label="Completada">&#10003;</i>':''}</span>`}).join('')}</div>`
   :g.a?`<div class="cesg">${g.a.map(a=>`<span class="cese area${sx?' esck':''}"${sx?` role="button" tabindex="0" data-act="espcat" data-a="${h(a)}" title="Ver las especialidades de esta área"`:''}>${areaLogo(a)}<b>${h(a)}</b></span>`).join('')}${r.hit.length?`<span class="cese ok">${espPh(r.hit[0],'emlg s')}<b>${h(r.hit[0])}</b><i class="cesk" aria-label="Completada">&#10003;</i></span>`:''}</div>`
   :`<p class="note" style="margin:4px 0 0">La elige el conquistador con su instructor (lo verifica el instructor).</p>`;
  return `<div class="cesr${r.ok?' ok':''}${g.opt?' opt':''}"><span class="cest">${r.ok?'&#10003; ':''}${h(g.t)}:</span>${it}</div>`}).join('');
  const got=inv(adv?'Avanzada':'Regular');
  return `<div class="cesb${adv?' adv':''}"><div class="cesh">${classPin(c,adv,!sel||got||(n&&ok===n))}<div><b>${adv?'Clase avanzada: '+h(ADVN[c]):'Clase regular: '+h(c)}</b><span class="note">${sel?(got?'&#127941; ¡'+(adv?'Barra':'Pin')+' obtenido! Ya fue investido.':`${ok} de ${n} especialidades listas`+(n&&ok===n?' · ¡ya puede recibir su '+(adv?'barra':'pin')+'!':'')):(adv?'Al completar la avanzada recibe esta barra.':'Al completar la clase recibe este pin.')}</span></div></div>${rows}</div>`};
 const staff=admin||isInst()||can('secretaria');
 el.innerHTML=`<div class="panel cesp" style="--cc:${CC[c]}"><div class="head"><div><span class="grk">&#127941; Especialidades de la clase</span><h2>${pin(c)}${h(c)}: especialidades que se necesitan</h2><p>Según la programación anual de especialidades del Club Emanuel. ${sel?'Marcadas con &#10003; las que '+h(short(sel.nombre))+' ya tiene registradas.':'Elige a un conquistador abajo para ver cuáles ya tiene.'}</p></div>${staff?`<div class="acts"><button type="button" class="sm pri" data-act="certcla">&#127891; Certificados de clase</button></div>`:''}</div>
 <div class="grid2">${blk(G.reg,false)}${blk(G.adv,true)}</div></div>`}

/* ---------- certificados imprimibles (plantillas oficiales del club en PDF) ---------- */
const CERTF={esp:'material/certificados-especialidades.pdf',cla:'material/certificados-clases.pdf'};
const certPage=(kind,x)=>kind==='esp'?((OFI.find(r=>r[0]===x)||[])[3]||0):x;
const claPage=(c,tipo)=>{const i=CLASES.indexOf(c);return i<0?0:(tipo==='Avanzada'?8+i:1+i)};
const certPos=(kind,p)=>kind==='esp'?{n:[487,935,163],fs:25,d:[[590,734],[740,769],[798,907],[953,987]],dy:446}
 :{n:[345,930,p===7||p===14?298:312],fs:25,d:[[568,713],[718,748],[776,886],[934,966]],dy:p<=6?453:(p===7||p===14?459:472)};
let certFontOk=false;async function certFont(){if(certFontOk)return;if(!document.querySelector('link[data-carlito]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.carlito=1;l.href='https://fonts.googleapis.com/css2?family=Carlito:ital,wght@1,400;1,700&display=swap';document.head.appendChild(l);await new Promise(r=>{l.onload=r;l.onerror=r;setTimeout(r,4000)})}
 try{await Promise.all([document.fonts.load('italic 700 30px Carlito'),document.fonts.load('italic 400 30px Carlito')])}catch(e){}certFontOk=true}
async function certImgs(kind,items,place,fecha,prog){await certFont();const L=await pdfLib();const doc=await L.getDocument({url:new URL(CERTF[kind],location.href).href}).promise;const cache={},out=[],S2=2;
 const d=pd(fecha)||new Date(),mes=d.toLocaleDateString('es-PE',{month:'long'}),yy=String(d.getFullYear()).slice(2);
 for(const [k,it] of items.entries()){prog(k+1,items.length);let base=cache[it.page];
  if(!base){const p=await doc.getPage(it.page),v=p.getViewport({scale:S2});base=document.createElement('canvas');base.width=v.width;base.height=v.height;await p.render({canvasContext:base.getContext('2d'),viewport:v}).promise;cache[it.page]=base}
  const cv=document.createElement('canvas');cv.width=base.width;cv.height=base.height;const x=cv.getContext('2d');x.drawImage(base,0,0);const P2=certPos(kind,it.page);x.fillStyle='#1b1b1b';x.textAlign='center';x.textBaseline='alphabetic';
  let fs=P2.fs;const w=(P2.n[1]-P2.n[0])*S2;do{x.font=`italic 700 ${fs*S2}px Carlito, Calibri, "Nunito Sans", sans-serif`;fs-=1}while(x.measureText(it.name).width>w&&fs>12);
  x.fillText(it.name,(P2.n[0]+P2.n[1])/2*S2,P2.n[2]*S2);
  x.font=`italic 400 ${17*S2}px Carlito, Calibri, "Nunito Sans", sans-serif`;[place,String(d.getDate()),mes,yy].forEach((t,j)=>{const [a,b]=P2.d[j];x.fillText(t,(a+b)/2*S2,P2.dy*S2)});
  out.push({src:cv.toDataURL('image/jpeg',.88),name:it.name,t:it.t});if(k%4===3)await new Promise(r=>setTimeout(r,0))}
 return out}
function openCert(kind){const f=$('#edf'),hoy=new Date(),iso=hoy.getFullYear()+'-'+pad(hoy.getMonth()+1)+'-'+pad(hoy.getDate());
 const pers=memberOpts('',S.miembros);
 f.innerHTML=`<h3>&#127891; Certificados de ${kind==='esp'?'especialidades':'clase'}</h3><p class="note">Se llenan solos con el nombre de los que ${kind==='esp'?'aprobaron la especialidad':'aprobaron o fueron investidos en la clase'}, el lugar y la fecha. Las firmas quedan para firmar a mano.</p>
 <div class="cols"><label for="ctPara">Para<select id="ctPara"><option value="">Todo el club</option><optgroup label="Por unidad">${unidades().map(u=>`<option value="u:${h(u)}">Unidad ${h(u)}</option>`).join('')}</optgroup>${pers}</select></label>
 <label for="ctPer">Periodo<select id="ctPer"><option value="${h(P)}">${h(P)}</option><option value="">Todos los periodos</option></select></label></div>
 <div class="cols">${kind==='esp'?`<label for="ctE">Especialidad (opcional)<input id="ctE" list="espAllDl" placeholder="Todas"></label>${espDl()}`:`<label for="ctC">Clase<select id="ctC"><option value="">Todas</option>${CLASES.map(c=>`<option>${h(c)}</option>`).join('')}</select></label><label for="ctT">Tipo<select id="ctT"><option value="">Regular y avanzada</option><option>Regular</option><option>Avanzada</option></select></label>`}</div>
 <div class="cols"><label for="ctL">Lugar<input id="ctL" value="${h(S.config.ciudad||'Tacna')}"></label><label for="ctF">Fecha del certificado<input type="date" id="ctF" value="${iso}"></label></div>
 <label for="ctS">Tamaño<select id="ctS"><option value="a4">Hoja A4 horizontal (uno por hoja)</option><option value="18">18 × 12 cm, tamaño real para pegar en la ficha (dos por hoja)</option></select></label>
 <p class="note" id="ctN"></p>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Preparar certificados</button></div>`;
 const pick=()=>{const pa=$('#ctPara').value,per=$('#ctPer').value;const okM=id=>{const m=mById(id);return !pa||(pa.startsWith('u:')?m&&pv(m,'unidad')===pa.slice(2):id===pa)};const nm=(id,n0)=>{const m=mById(id);return (m&&fullN(m))||n0||''};
  const out=[],skip=new Set(),seen=new Set();
  if(kind==='esp'){const q=$('#ctE').value.trim()?slugU(espCanon($('#ctE').value)):'';
   S.especialidades.filter(e=>e.mid&&okM(e.mid)&&(!per||perOf(e)===per)).forEach(e=>{const n=espCanon(e.nombre);if(q&&slugU(n)!==q)return;const r=espOfi(n);if(!r){skip.add(n);return}const k=e.mid+'|'+r[0];if(seen.has(k))return;seen.add(k);out.push({page:r[3],name:nm(e.mid,e.nombreM),t:n,u:pv(mById(e.mid)||{},'unidad')})})}
  else{const c=$('#ctC').value,tp=$('#ctT').value;S.investidura.filter(i=>i.mid&&okM(i.mid)&&['Aprobado','Investido'].includes(i.estado)&&(!per||perOf(i)===per)&&(!c||i.clase===c)&&(!tp||(i.tipo||'Regular')===tp)).forEach(i=>{const tipo=i.tipo||'Regular',k=i.mid+'|'+i.clase+'|'+tipo;if(seen.has(k))return;seen.add(k);const p=claPage(i.clase,tipo);if(p)out.push({page:p,name:nm(i.mid,i.nombreM),t:tipo==='Avanzada'?ADVN[i.clase]:i.clase,u:pv(mById(i.mid)||{},'unidad')})})}
  out.sort((a,b)=>String(a.u).localeCompare(String(b.u),'es')||a.name.localeCompare(b.name,'es')||a.t.localeCompare(b.t,'es'));return {out,skip:[...skip]}};
 const upd=()=>{const {out,skip}=pick();$('#ctN').innerHTML=`<b>${out.length}</b> ${out.length===1?'certificado':'certificados'} para imprimir.${skip.length?` <br>Sin plantilla oficial (no están en el catálogo): ${h(skip.join(', '))}.`:''}`};
 f.oninput=upd;f.onchange=upd;upd();
 f.onsubmit=async e=>{e.preventDefault();const {out}=pick();if(!out.length){toast('No hay certificados con esos filtros.');return}
  const w=window.open('','_blank');if(!w){toast('Permite las ventanas emergentes para ver los certificados.');return}
  w.document.write('<!doctype html><meta charset="utf-8"><title>Certificados</title><body style="font:16px system-ui;padding:40px;color:#333"><h2 id="m">Preparando certificados…</h2><p>No cierres esta ventana.</p></body>');
  const sb=f.querySelector('[type=submit]');sb.disabled=true;
  try{const imgs=await certImgs(kind,out,$('#ctL').value.trim()||'Tacna',$('#ctF').value,(i,n)=>{try{w.document.getElementById('m').textContent=`Preparando certificado ${i} de ${n}…`}catch(x){}});
   const sm=$('#ctS').value==='18';
   const css=sm?`@page{size:A4 portrait;margin:10mm 15mm}.c{width:180mm;height:120mm;display:block;margin:0 auto 12mm;page-break-inside:avoid}.c:nth-of-type(2n){page-break-after:always}`
    :`@page{size:A4 landscape;margin:8mm}.c{width:100%;max-height:190mm;object-fit:contain;display:block;margin:0 auto;page-break-after:always}`;
   w.document.open();w.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Certificados de ${kind==='esp'?'especialidades':'clase'} - Club Emanuel</title><style>body{margin:0;background:#888}${css}.bar{position:sticky;top:0;background:#123;color:#fff;padding:10px 16px;font:15px system-ui;display:flex;gap:12px;align-items:center}.bar button{font:inherit;padding:6px 14px;border-radius:8px;border:0;background:#ffd400;cursor:pointer}@media screen{.c{margin:16px auto;box-shadow:0 4px 18px #0005;background:#fff;max-width:1100px}}@media print{.bar{display:none}body{background:#fff}}</style></head><body><div class="bar"><b>${imgs.length} ${imgs.length===1?'certificado':'certificados'}</b><button onclick="print()">Imprimir o guardar en PDF</button></div>${imgs.map(x=>`<img class="c" src="${x.src}" alt="Certificado de ${h(x.name)}: ${h(x.t)}">`).join('')}</body></html>`);w.document.close();$('#ed').close()}
  catch(x){console.error(x);try{w.document.getElementById('m').textContent='No se pudieron preparar los certificados. Revisa tu conexión e intenta otra vez.'}catch(y){}}
  sb.disabled=false};
 $('#edX').onclick=()=>$('#ed').close();dlgClean(f);$('#ed').showModal()}

/* ---------- ficha de la especialidad: se sube una sola vez y la aprueba el instructor ---------- */
const myFi=(mid,cid)=>(S.espfichas||[]).find(x=>x.id===mid+'_'+cid);
const fiEst={enviada:['Enviada: falta revisar',''],aprobada:['Aprobada','ok'],observada:['No aprobada','no']};
function carpFichaBlock(c,sx){
 if(sx){const rs=(S.espfichas||[]).filter(x=>x.carp===c.id).sort((a,b)=>(b.estado==='enviada')-(a.estado==='enviada')||n0(a.t)-n0(b.t));
  return `<section class="cvg cvfi"><h4>&#128228; Fichas entregadas <span class="tag">${rs.length}</span></h4>${rs.length?`<div class="list">${rs.map(x=>{const m=mById(x.mid),ex=myEx(x.mid,c.id),e=fiEst[x.estado]||fiEst.enviada;
   return `<div class="file n"><div><strong>${h(m?m.nombre:x.nombreM)}</strong><small>${h(fT(x.t))} · <span class="tag ${e[1]}">${e[0]}</span>${ex&&ex.nota!=null?` · examen <b class="num ${ex.nota>=minDe(m)?'plus':'minus'}">${ex.nota}/20</b>`:' · sin examen'}${x.nota?' · '+h(x.nota):''}</small><span class="acts" style="margin-top:4px">${(x.files||[]).map((a,j)=>dlA(a.url,a.n,'btn sm',fileIc+'Archivo '+(j+1))).join('')}</span></div>
   <span class="acts">${x.estado!=='aprobada'?`<button type="button" class="sm pri" data-act="cfok" data-id="${h(x.id)}">Aprobar</button>`:''}${x.estado==='enviada'?`<button type="button" class="sm" data-act="cfno" data-id="${h(x.id)}">No aprobar</button>`:''}<button type="button" class="sm" data-act="cfdel" data-id="${h(x.id)}">Dar otro intento</button></span></div>`}).join('')}</div>`:'<p class="note" style="margin:0">Aún nadie entregó su ficha.</p>'}</section>`}
 const m=actor();if(!okFiles(c.hoja).length&&!(c.req||[]).length)return '';
 if(!m)return `<section class="cvg cvfi"><h4>&#128228; Entrega tu ficha</h4><p class="note" style="margin:0">Entra con tu usuario de conquistador para subir tu ficha completa.</p></section>`;
 const r=myFi(m.id,c.id);if(r){const e=fiEst[r.estado]||fiEst.enviada;return `<section class="cvg cvfi"><h4>&#128228; Tu ficha <span class="tag ${e[1]}">${e[0]}</span></h4><p style="margin:0">${r.estado==='aprobada'?'¡Felicitaciones! Tu instructor aprobó tu ficha'+(myEx(m.id,c.id)?'':'. Si hay examen, ríndelo también')+'.':r.estado==='observada'?'Tu instructor la revisó y no fue aprobada'+(r.nota?': '+h(r.nota):'')+'. Habla con él o ella.':'La enviaste el '+h(fT(r.t))+'; tu instructor o la directiva la revisará.'}</p></section>`}
 if(!carpAb(c))return `<section class="cvg cvfi"><h4>&#128228; Entrega tu ficha</h4><p class="note" style="margin:0">${h(carpNo(c))}</p></section>`;
 return `<section class="cvg cvfi"><h4>&#128228; Entrega tu ficha</h4><ol class="cvsteps"><li>Descarga la ficha (arriba) e imprímela o complétala en la computadora.</li><li>Complétala con todos los requisitos.</li><li>Súbela aquí en PDF o en fotos claras de cada hoja.</li></ol>
 <label for="cfF">Tu ficha completa<input type="file" id="cfF" multiple accept="application/pdf,image/*"></label><p class="note">&#9888;&#65039; Solo tienes <b>un intento</b>: revisa que esté completa antes de enviarla. Puedes descargar la ficha las veces que quieras.</p><button type="button" class="pri" data-act="cfsend" data-id="${h(c.id)}">Enviar mi ficha</button></section>`}
function renderCfBox(){const b=$('#cfBox');if(!b)return;const c=S.espcarp.find(x=>x.id===b.dataset.id);if(c)b.innerHTML=carpFichaBlock(c,staffEx())+carpPodio(c,staffEx())}
async function cfAct(a,id,b){
 if(a==='cfsend'){const c=S.espcarp.find(x=>x.id===id),m=actor();if(!c||!m)return;if(!carpAb(c)){toast(carpNo(c));return}const fs=[...($('#cfF')||{}).files||[]];if(!fs.length){toast('Elige el archivo de tu ficha (PDF o fotos).');return}
  if(!confirm(`¿Enviar tu ficha de ${c.nombre}? Solo tienes un intento.`))return;b.disabled=true;const files=[];
  for(const fl of fs){b.textContent='Subiendo '+fl.name+'…';const url=await up(/^image\//.test(fl.type)?await shrink(fl,1800):fl);if(!url){b.disabled=false;b.textContent='Enviar mi ficha';return}files.push({n:fl.name,url})}
  const ok=await act(()=>db.doc('espfichas/'+m.id+'_'+c.id).set({mid:m.id,nombreM:m.nombre,carp:c.id,nombre:c.nombre,area:c.area||areaDe(c.nombre),files,estado:'enviada',per:P,t:Date.now()}));
  if(ok){toast('¡Ficha enviada! Tu instructor la revisará.');avisar([...dirKeys(),...instKeys(pv(m,'clase'))],'Ficha de especialidad entregada',`${m.nombre} entregó su ficha de «${c.nombre}». Revísala en Especialidades, «Desarrolla una especialidad conmigo».`,'#especialidades')}else{b.disabled=false;b.textContent='Enviar mi ficha'}renderCfBox()}
 else if(a==='cfok'){const x=(S.espfichas||[]).find(y=>y.id===id);if(!x)return;const m=mById(x.mid);b.disabled=true;
  const cc=S.espcarp.find(k=>k.id===x.carp)||{},exq=!!(cc.exOn&&bnN(cc)),lis=!exq||exAp(myEx(x.mid,x.carp),m),pos=(espFin(P)[x.carp]||[]).length+1,pz=esPz();
  const ok=await act(()=>db.doc('espfichas/'+id).update({estado:'aprobada',por:keyN(myKey()),tr:Date.now(),pz,exq}));
  if(ok){const n=espCanon(x.nombre);if(!S.especialidades.some(e=>e.mid===x.mid&&slugU(espCanon(e.nombre))===slugU(n))){const hoy=new Date();await act(()=>db.collection('especialidades').add({mid:x.mid,nombreM:m?m.nombre:x.nombreM,nombre:n,area:x.area||areaDe(n),fecha:hoy.getFullYear()+'-'+pad(hoy.getMonth()+1)+'-'+pad(hoy.getDate()),per:P,t:Date.now()}))}
   toast(lis?`Ficha aprobada: ${short((m&&m.nombre)||x.nombreM||'')} quedó en el ${pos}.º puesto y ganó ${pz[Math.min(pos,4)-1]} pioneros.`:'Ficha aprobada. Ganará sus pioneros cuando apruebe el examen en línea.');avisar(['m:'+x.mid],lis?'¡Especialidad completa!':'Ficha aprobada',lis?`¡Completaste «${x.nombre}»! Quedaste en el ${pos}.º puesto y ganaste ${pz[Math.min(pos,4)-1]} pioneros.`:`¡Tu ficha de «${x.nombre}» fue aprobada! Te falta aprobar el examen en línea para completarla y ganar tus pioneros.`,'#especialidades')}else b.disabled=false;renderCfBox()}
 else if(a==='cfno'){const x=(S.espfichas||[]).find(y=>y.id===id);if(!x)return;const mot=prompt('¿Por qué no se aprueba? (se le enviará al conquistador)','Falta completar algunos requisitos.');if(mot===null)return;
  if(await act(()=>db.doc('espfichas/'+id).update({estado:'observada',nota:mot,por:keyN(myKey()),tr:Date.now()}))){toast('Ficha marcada como no aprobada.');avisar(['m:'+x.mid],'Ficha no aprobada',`Tu ficha de «${x.nombre}» no fue aprobada: ${mot}`,'#especialidades')}renderCfBox()}
 else if(a==='cfdel'){if(!confirm('¿Borrar esta entrega para que pueda subir su ficha otra vez?'))return;if(await act(()=>db.doc('espfichas/'+id).delete()))toast('Listo: ya puede subir su ficha otra vez.');renderCfBox()}}

/* ---------- requisitos de cualquier especialidad (solo instructores y directiva) ---------- */
let reqP=null;const loadReq=()=>reqP||(reqP=new Promise((ok,no)=>{if(window.ESP_REQ)return ok();const sc=document.createElement('script');sc.src='esp-req.js?v=20261224a';sc.onload=ok;sc.onerror=()=>{reqP=null;no()};document.head.appendChild(sc)}));
const NIVN=['','Nivel 1','Nivel 2','Nivel 3','Nivel 4'];
const reqLi=t=>{const[a,...z]=String(t).split('\n');return '<li>'+h(a)+(z.length?'<ul>'+z.map(x=>'<li>'+h(x)+'</li>').join('')+'</ul>':'')+'</li>'};
/* Aprende a hacer los nudos (Nudos y amarras): lista desplegable con pasos, animación y video; arriba en requisitos y carpeta */
const APOYO={ar040:{src:'material/ar040-nudos.html',pasos:{"simple":["ak:overhand-knot","Haz un lazo cruzando el chicote (la punta) por encima de la parte firme.","Pasa el chicote por dentro del lazo.","Tira de los dos extremos para apretar."],"ocho":["ak:figure-8-knot","Forma un lazo cruzando el chicote por encima de la parte firme.","Sigue la vuelta: pasa el chicote por detrás de la parte firme.","Mete el chicote por dentro del primer lazo, desde arriba.","Aprieta: el nudo debe tener la forma de un 8."],"llano":["ak:square-knot","Cruza el chicote izquierdo sobre el derecho y dale una vuelta (como al empezar a atarte los zapatos).","Ahora cruza el chicote derecho sobre el izquierdo y dale otra vuelta.","Aprieta. Recuerda: «izquierda sobre derecha, derecha sobre izquierda».","Revisa: cada chicote debe quedar al lado de su propia cuerda."],"falso":["","Cruza el chicote izquierdo sobre el derecho y dale una vuelta.","Vuelve a cruzar izquierda sobre derecha (el mismo sentido) y da otra vuelta.","Al apretar, los chicotes salen cruzados: así se reconoce que está mal hecho.","Aprende a verlo para corregirlo: no sirve para sujetar."],"escota":["ak:sheet-bend-knot","Haz un seno (una curva en U) con la cuerda más gruesa.","Pasa el chicote de la cuerda delgada por dentro del seno, de abajo hacia arriba.","Rodea con la delgada todo el seno por detrás.","Pasa el chicote delgado por debajo de sí mismo, sin entrar en el seno.","Aprieta tirando de las partes firmes."],"pescador":["","Pon las dos cuerdas una al lado de la otra, con las puntas en sentidos opuestos.","Con la punta de una cuerda haz un nudo simple alrededor de la otra.","Con la punta de la otra cuerda haz otro nudo simple alrededor de la primera.","Tira de las partes firmes: los dos nudos se deslizan y se juntan."],"pescadordoble":["ak:double-fishermans-bend-knot","Pon las dos cuerdas una al lado de la otra, con las puntas en sentidos opuestos.","Con la punta de una cuerda da dos vueltas alrededor de la otra, hacia su propia parte firme.","Pasa la punta por dentro de las dos vueltas y aprieta.","Repite lo mismo con la otra cuerda, en el sentido contrario.","Tira de las partes firmes hasta que los nudos se junten: de un lado se ven dos X."],"cirujano":["","Cruza los dos chicotes como para un nudo llano, pero da dos vueltas en lugar de una.","La doble vuelta sujeta la cuerda mientras haces el siguiente paso.","Cruza otra vez en sentido contrario y da una vuelta.","Aprieta tirando de los cuatro extremos."],"cazador":["ak:hunters-bend-knot","Pon las dos cuerdas superpuestas, con las puntas en sentidos opuestos.","Con las dos cuerdas juntas forma un lazo.","Pasa una punta por el lazo desde adelante y la otra desde atrás.","Aprieta tirando de las cuatro puntas a la vez."],"calabrote":["ak:carrick-bend-knot","Con la primera cuerda forma un lazo, dejando el chicote por debajo.","Pon el chicote de la segunda cuerda debajo de ese lazo.","Pásalo por encima de la parte firme de la primera y por debajo de su chicote.","Teje a través del lazo alternando: encima, debajo, encima, debajo.","Los dos chicotes quedan en lados opuestos. Ajusta poco a poco."],"asdeguia":["ak:bowline-knot","Haz un pequeño lazo en la parte firme, con el chicote por encima: es «el pozo».","El conejo sale del pozo: pasa el chicote por el lazo desde abajo.","Da la vuelta al árbol: rodea por detrás la parte firme.","Regresa al pozo: vuelve a meter el chicote por el lazo.","Sujeta el chicote junto al lazo grande y tira de la parte firme."],"asdeguiadoble":["ak:bowline-on-a-bight-knot","Dobla la cuerda y trabaja con la cuerda doble (el seno).","Haz un pequeño lazo con la cuerda doble.","Pasa el seno por ese lazo desde abajo.","Abre el seno y pásalo por encima de todo el nudo hasta que rodee los lazos de abajo.","Tira de las partes firmes: quedan dos lazos fijos."],"mariposa":["ak:alpine-butterfly-loop-knot","Haz un seno en el medio de la cuerda.","Gira el seno dos veces para que la cuerda forme un 8.","Dobla la punta del seno hacia abajo y pásala por el hueco de abajo del 8.","Tira del lazo y de los dos extremos para apretar."],"prusik":["ak:prusik-knot","Usa un cordino cerrado (un anillo) más delgado que la cuerda principal.","Rodea la cuerda principal con el anillo y pásalo por dentro de sí mismo.","Repite dos o tres vueltas, siempre pasando por dentro del anillo.","Ordena las vueltas para que queden paralelas y aprieta.","Sin peso se desliza; al cargarlo, se bloquea."],"dinamico":["","Haz dos lazos iguales en la cuerda, uno al lado del otro.","Dóblalos uno contra el otro, como cuando cierras un libro.","Pasa el mosquetón por los dos lazos.","Revisa: al tirar, la cuerda corre y frena. Practícalo solo con tu instructor."],"sillabombero":["","Haz dos lazos iguales, como para un ballestrinque, y sobreponlos.","Tira de cada lazo a través del otro, como unas esposas.","Ajusta el tamaño: un lazo va bajo las axilas y el otro bajo las rodillas.","Asegura cada lado con un medio cote. Practícalo solo con tu instructor."],"ballestrinque":["ak:clove-hitch-knot","Pasa el chicote alrededor del palo.","Cruza por encima de la parte firme y da una segunda vuelta.","Mete el chicote por debajo de esa segunda vuelta.","Aprieta: por delante se ve una X."],"ancla":["ak:anchor-hitch-knot","Da dos vueltas completas al aro o palo, sin apretar.","Pasa el chicote por detrás de la parte firme y por dentro de las dos vueltas.","Termina con un medio cote alrededor de la parte firme.","Aprieta bien."],"constrictor":["","Rodea el objeto con la cuerda, como para un ballestrinque.","En la segunda vuelta cruza por encima formando una X.","Mete el chicote por debajo de la X, bajo las dos vueltas.","Tira fuerte de los dos extremos: queda muy apretado."],"asdeguiacorredizo":["ak:running-bowline-knot","Haz un as de guía pequeño en el chicote.","Pasa la parte firme por dentro de ese lazo.","Tira: se forma un lazo grande que se cierra al tirar."],"corredizo":["ak:noose-knot","Forma un lazo en la cuerda.","Pasa un seno de la parte firme por dentro del lazo.","Aprieta el nudo: el seno se cierra al tirar de la parte firme."],"braza":["ak:timber-hitch-knot","Pasa la cuerda alrededor del tronco.","Rodea la parte firme con el chicote.","Enrolla el chicote sobre sí mismo tres veces o más.","Tira de la parte firme: se aprieta contra el tronco y se suelta fácil sin carga."],"vueltaredonda":["ak:round-turn-two-half-hitches-knot","Da dos vueltas al palo o aro: es la vuelta redonda.","Con el chicote haz un medio cote alrededor de la parte firme.","Haz un segundo medio cote en el mismo sentido.","Desliza los cotes hasta el palo y aprieta."],"gato":["","Haz un seno en el medio de la cuerda y dóblalo hacia abajo formando dos lazos.","Gira cada lazo hacia afuera dos o tres veces.","Junta los dos lazos y pásalos por el gancho.","Tira de los dos extremos."],"margarita":["ak:sheepshank-knot","Dobla la cuerda en forma de Z (tres tramos paralelos) del largo que quieres acortar.","En un extremo haz un medio cote con la parte firme y pásalo sobre el seno.","Haz lo mismo en el otro extremo.","Mantén la cuerda tensa para que no se suelte."],"encapilladura":["","Haz tres lazos iguales, uno al lado del otro, que se superpongan un poco.","Pasa el borde interior del lazo izquierdo por debajo del lazo del centro.","Haz lo mismo con el lazo derecho, hacia el otro lado.","Tira del lazo de arriba y de los dos laterales: quedan tres orejas y el palo va al centro. Mira el video para guiarte."]},man:[["Manual de nudos marineros","Marina de Guerra del Perú · PDF","https://jefepipiolo.wordpress.com/wp-content/uploads/2016/05/nudosmarineros.pdf"],["Cabuyería: el arte de hacer y deshacer","Exploradores Argentinos de Don Bosco · PDF","https://s73fdad2e98a877d4.jimcontent.com/download/version/1458240818/module/6714212071/name/Cabuyeria.pdf"],["Nudos de escalada y rescate","Petzl · esquemas de cada nudo","https://www.petzl.com/ES/es/Sport/Nudos"],["Animated Knots","Animaciones paso a paso (en inglés)","https://www.animatedknots.com/"],["Lámina de nudos para imprimir","Club Emanuel · tarjetas para la ficha","material/ar040-nudos.html"]]}};
const apoyoH=nom=>{const r=espOfi(nom),ap=r&&APOYO[r[0]];if(!ap)return '';return `<details class="cvg apoy" id="apoyoD" data-k="${h(r[0])}"><summary><span class="apoyi">&#129698;</span><span><b>Aprende a hacer los nudos</b><small>Toca para ver los nudos que piden: cada uno con sus pasos, animación y video.</small></span><span class="apoyc">&#9662;</span></summary><div class="apoyb" id="apoyoBox"><p class="note">Cargando nudos…</p></div></details>`};
async function apoyoVer(k){const box=$('#apoyoBox'),ap=APOYO[k];if(!box||!ap||box.dataset.ok)return;
 try{const s=await (await fetch(ap.src)).text(),dp=new DOMParser().parseFromString(s,'text/html'),base=ap.src.replace(/[^/]*$/,'');let html='',n=0;
  for(const h3 of dp.querySelectorAll('h3')){if(/^Remates/i.test(h3.textContent))break;let g=h3.nextElementSibling;while(g&&!g.matches('.g'))g=g.nextElementSibling;if(!g)continue;
   const cs=[...g.querySelectorAll('.c')].map(c=>{const im=c.querySelector('img'),src=im?base+im.getAttribute('src'):'',key=(src.match(/([^/]+)\.\w+$/)||[])[1],nm=(c.querySelector('b')||{}).textContent||'',sm=[...c.querySelectorAll('small')].map(x=>x.textContent.trim()),cr=(c.querySelector('em')||{}).textContent||'',p=ap.pasos[key]||[''];n++;
    const ak=p[0].startsWith('ak:')?'https://www.animatedknots.com/'+p[0].slice(3):'',q=encodeURIComponent('cómo hacer '+nm.replace(/\s*\(.*?\)/g,'')+' nudo paso a paso');
    return `<details class="nud"><summary>${src?`<img src="${h(src)}" alt="" loading="lazy">`:''}<b>${h(nm)}</b><span class="apoyc">&#9662;</span></summary><div class="nudc">${src?`<img src="${h(src)}" alt="${h(nm)}" loading="lazy" class="zoomable">`:''}<div>${sm.map(x=>{const m=x.match(/^([^:]+:)\s*(.*)$/);return m?`<p><b>${h(m[1])}</b> ${h(m[2])}</p>`:`<p>${h(x)}</p>`}).join('')}${p.length>1?`<h6>Aprende a hacer este nudo</h6><ol>${p.slice(1).map(x=>`<li>${h(x)}</li>`).join('')}</ol>`:''}<div class="acts">${ak?`<a class="btn sm pri" href="${ak}" target="_blank" rel="noopener">&#9654; Animación paso a paso</a>`:''}<a class="btn sm${ak?'':' pri'}" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">&#127909; Ver videos</a></div><em>Imagen: ${h(cr)}</em></div></div></details>`});
   if(cs.length)html+=`<h5>${h(h3.textContent)}</h5>${cs.join('')}`}
  box.innerHTML=`<p class="note">${n} nudos de la lámina del requisito 10: elige por lo menos 20. Toca un nudo para ver cómo se hace. La animación es de Animated Knots (en inglés, pero se ve cada paso con la cuerda).</p>${html}<h5>&#128218; Manuales de nudos</h5><div class="manl">${ap.man.map(([t,d,u])=>`<a href="${h(u)}" target="_blank" rel="noopener"><b>${h(t)}</b><small>${h(d)}</small></a>`).join('')}</div>`;box.dataset.ok=1}
 catch(e){box.innerHTML='<p class="note">No se pudo cargar el material. Revisa tu conexión.</p>'}}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.id==='apoyoD'&&d.open)apoyoVer(d.dataset.k)},true);
async function openEspReq(n){if(!staffEx())return;const r=espOfi(n),d=$('#cvd'),b=$('#cvb');const nom=r?r[1]:n,area=r?r[2]:(areaDe(n)||'');
 const carp=S.espcarp.find(c=>slugU(espCanon(c.nombre))===slugU(nom));
 b.innerHTML='<p class="note cvload">Cargando requisitos…</p>';if(!d.open)d.showModal();d.onclick=e=>{if(e.target===d||e.target.closest('[data-cvclose]'))d.close()};
 try{await loadReq()}catch(x){b.innerHTML='<p class="note cvload">No se pudieron cargar los requisitos. Revisa tu conexión.</p><button type="button" class="sm" data-cvclose>Cerrar</button>';return}
 const q=r&&window.ESP_REQ[r[0]],li=t=>{const[a,...z]=String(t).split('\n');return `<li>${h(a)}${z.length?'<ul>'+z.map(x=>'<li>'+h(x)+'</li>').join('')+'</ul>':''}</li>`};
 b.innerHTML=`<header class="cvh">${espPh(nom,'emlg')}<div><span class="cvk">Requisitos de la especialidad${r?' · '+h(r[0].replace(/^([a-z]+)(\d+)$/,'$1 $2').toUpperCase()):''}</span><h3>${h(nom)}</h3><span>${h(area)}${q&&q[0]?' · '+NIVN[q[0]]:''}</span></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header>
 ${apoyoH(nom)}${r&&(window.ESP_FICHA||[]).includes(r[0])?`<div class="cvdl"><a class="btn pri sm" href="https://club-emanuel.web.app/material/fichas/${r[0]}.pdf" target="_blank" rel="noopener" download>&#11015; Descargar la ficha para completar (PDF)</a><span class="note">Solo para instructores y directiva: imprímela o compártela con tus conquistadores.</span></div>`:''}
 ${q?`<section class="cvg cvreq"><h4>&#128203; Requisitos</h4><ol>${q[1].map(reqLi).join('')}</ol></section><p class="note">Tomados del libro oficial de especialidades (CEP 0250). Revisa la ficha para los detalles y los recuadros de imágenes.</p>`:'<p class="note">Aún no tenemos los requisitos de esta especialidad en la app. Revísalos en el libro oficial del área.</p>'}
 <div class="acts">${carp?`<button type="button" class="pri" data-act="carpopen" data-id="${h(carp.id)}">Abrir su carpeta (Desarrolla una especialidad conmigo)</button>`:''}<button type="button" class="sm" data-cvclose>Cerrar</button></div>`;b.scrollTop=0}
function goEspCat(a){if(!staffEx())return;location.hash='#especialidades';setTimeout(()=>{const det=$('#esCat'),sel=$('#esCA'),q=$('#esCQ');if(!det)return;det.open=true;renderEsCat();if(sel){sel.value=a;}if(q)q.value='';renderEsCat();
 const t=document.getElementById('escA-'+slugU(a))||det;t.scrollIntoView({behavior:'smooth',block:'start'})},250)}
async function carpOn(id){const c=S.espcarp.find(x=>x.id===id);if(!c)return;const on=c.on===false;if(await act(()=>db.doc('espcarp/'+id).update({on})))toast(on?'Listo: los conquistadores ya ven esta carpeta.':'Listo: la carpeta quedó oculta para los conquistadores.')}
/* ---------- catálogo oficial de especialidades con sus logos ---------- */
function renderEsCat(){const box=$('#esCatL');if(!box||!$('#esCA'))return;const all=[...OFI.map(([c,n,a])=>({c,n,a})),...espCustom().filter(x=>!espOfi(x.nombre)).map(x=>({c:'',n:x.nombre,a:x.area,nv:1}))];
 $('#esCatN').textContent=`${all.length} especialidades con su logo`;const sel=$('#esCA');if(!sel.options.length)sel.innerHTML=opts(['Todas las áreas',...AREAS]);
 const det=$('#esCat');if(!det.open)return;const q=norm($('#esCQ').value),ar=sel.value;
 const L=all.filter(x=>(ar==='Todas las áreas'||x.a===ar)&&(!q||norm(x.n).includes(q)||x.c.includes(q)));
 const sx=staffEx();box.innerHTML=AREAS.map(a=>{const g=L.filter(x=>x.a===a);return g.length?`<h4 id="escA-${slugU(a)}">${areaLogo(a)}${h(a)} <small>${g.length}</small></h4><div class="escg">${g.map(x=>`<figure class="${x.nv?'nv':''}${sx?' esck':''}"${sx?` role="button" tabindex="0" data-act="espreq" data-n="${h(x.n)}" title="Ver requisitos"`:''}>${espLogo(x.n)||'<span class="emlg s ph">'+h(ini(x.n))+'</span>'}<b>${h(x.n)}</b><small>${x.nv?'Agregada por el club':h(x.c.toUpperCase())}</small></figure>`).join('')}</div>`:''}).join('')||empty('No hay especialidades con ese nombre.')}
[['#esCat','toggle'],['#esCQ','input'],['#esCA','change']].forEach(([q,ev])=>{const el=$(q);if(el)el.addEventListener(ev,renderEsCat)});
/* ---------- billetes impresos con QR: se emiten, el conquistador (o un líder) los registra y la tesorería o secretaría los cobra ---------- */
const BQA='ABCDEFGHJKMNPQRSTUVWXYZ23456789',BQBASE='https://club-emanuel.web.app/';
const bqCode=()=>{const a=new Uint32Array(10);crypto.getRandomValues(a);return [...a].map(x=>BQA[x%BQA.length]).join('')};
const bqURL=c=>BQBASE+'#bq='+c;
const bqAdm=()=>admin||can('director')||can('tesoreria')||can('secretaria');
const bqN=n=>String(n||0).padStart(4,'0');
/* existencias: los 1800 billetes de Pioneros_Emanuel_1800.pdf. valor:[letras de la serie, cuántos hay]. Los PDF (uno por valor, 4 billetes por página: anverso y reverso) están en bilpdf/, solo para tesorería, secretaría y directores. */
const BQST={10:['CA',500],20:['CC',200],50:['C',300],100:['CP',200],200:['CE',200],500:['CD',200],1000:['CL',200]};
const bqSer=(v,n)=>BQST[v][0]+'27'+String(n).padStart(5,'0');
const bqNom=b=>b.s||'N.º '+bqN(b.n);
const bqUs=v=>Math.max(0,n0((BQC||{})[v]),...(BQL||[]).filter(b=>b.s&&b.v===v).map(b=>n0(b.n)));
/* número de serie impreso en el billete: se tapan las 5 últimas cifras (00001) y se escribe el número del billete. Colores [fondo,letra] medidos en cada imagen. */
const BQSER={10:['#ceeaf9','#0e2d4e','#9ecdef','#032d50','#9dccef','#164368'],20:['#fde4f3','#5e2d42','#facae1','#5e243e','#facae1','#723b55'],50:['#d9f0d8','#0d3821','#b7ddb1','#0b3a1b','#b3ddb1','#235029'],100:['#e6eaf0','#343942','#cad0d8','#2f363f','#cacfd8','#454b55'],200:['#f5d6ee','#391138','#e4add5','#3e0736','#e4abd4','#571f4c'],500:['#fae7cd','#532b13','#f5cda1','#522704','#f4cca0','#693e16'],1000:['#fdf4ca','#644911','#fde8a1','#624602','#fde79d','#785d13']};
function bqSerSvg(v,n,back){const C=BQSER[v];if(!C)return'';const s=String(n||0).padStart(5,'0').slice(-5),d=v==50?-5:0,F='font-family="Consolas,\'DejaVu Sans Mono\',\'Courier New\',monospace" font-weight="700"';
 const t=(x,y,w,fs,col,tr)=>`<text x="${x}" y="${y}" ${tr?`transform="${tr}"`:''} ${F} font-size="${fs}" fill="${col}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${s}</text>`;
 const body=back?`<rect x="${815+(v==50?-4:0)}" y="365" width="41" height="12" rx="2" fill="${C[4]}"/>${t(816+(v==50?-4:0),375.5,38,12.5,C[5])}`
  :`<rect x="${215+d}" y="395" width="54" height="16" rx="2" fill="${C[0]}"/>${t(217+d,409,51,16.5,C[1])}<rect x="858" y="${186-d}" width="16" height="59" rx="2" fill="${C[2]}"/>${t(0,0,55,16,C[3],`translate(872.5 ${243-d}) rotate(-90)`)}`;
 return `<svg class="ser" viewBox="0 0 900 426" preserveAspectRatio="none">${body}</svg>`}
const bqWho=()=>{const l=myLider(),m=actor();return (l&&(l.full||l.nombre))||(m&&(m.full||m.nombre))||(owner?'Dirección del club':myName)||'Club'};
function bqPend(v){if(v===undefined)return ssg('club-bq');try{v?sessionStorage.setItem('club-bq',v):sessionStorage.removeItem('club-bq')}catch(e){}}
function bqTry(){const v=bqPend();if(!v||!db||!authReady||bqTry.on)return;
 if(!admin&&!myLider()&&!actor()){if(!bqTry.dijo){bqTry.dijo=1;toast('Inicia sesión con tu usuario para registrar este billete.')}return}
 bqTry.on=1;bqPend('');bqOpen(v).finally(()=>bqTry.on=0)}
function renderBQ(){const box=$('#v-banca');if(!box)return;let b=$('#bqBar');const ok=!!(admin||myLider()||actor());
 if(!ok){if(b)b.remove();bqTry();return}
 if(!b){b=document.createElement('div');b.id='bqBar';b.className='panel bqbar';const hd=box.querySelector('.head');hd?hd.insertAdjacentElement('afterend',b):box.prepend(b)}
 const html=`<div><b>Billetes con QR</b><p class="note">${myLider()&&!bqAdm()?'¿Tienes un billete impreso? Escanéalo y elige para quién es: tú o uno de tus conquistadores.':'¿Tienes un billete impreso? Escanéalo para registrarlo a tu nombre.'}${bqAdm()?' Tesorería y secretaría también lo escanean para cobrarlo.':''}</p></div><div class="acts"><button type="button" class="pri" data-bq="scan">&#128247; Escanear billete</button>${bqAdm()?'<button type="button" data-bq="adm">Emitir e imprimir billetes</button>':''}</div>`;
 if(b.dataset.h!==html){b.dataset.h=html;b.innerHTML=html}
 renderMio(b);bqTry()}
/* ---------- físico y digital: lo ve solo el propio conquistador; puede pedir billetes y tesorería se los entrega ---------- */
const pbTxt=b=>Object.entries(b||{}).filter(x=>n0(x[1])>0).sort((a,b)=>b[0]-a[0]).map(([v,k])=>k+' de '+v).join(', ');
const PBMAX=10;
/* los billetes de un retiro solo se le dan al tesorero o tesorera de la unidad del conquistador */
const tesDe=m=>{const u=m&&pv(m,'unidad');return u?S.miembros.find(x=>pv(x,'unidad')===u&&cargoU(x)==='Tesorero')||null:null};
function renderMio(b){const m=!admin&&!myLider()?actor():null;let e=$('#bqMio');
 if(!m){if(e)e.remove()}
 else{if(!e){e=document.createElement('div');e.id='bqMio';e.className='panel bqmio';b.insertAdjacentElement('beforebegin',e)}
  const f=fis(m),d=dig(m),L=bilDe(m).sort((x,y)=>n0(y.v)-n0(x.v)),pd=pedBil(m)[0],pe=pd&&pd.estado==='pend',tz=tesDe(m),porR=pedBil(m).filter(p=>p.estado==='ok'&&p.ent&&!p.rec),porE=(S.bilped||[]).filter(p=>p.per===P&&p.estado==='ok'&&p.ent&&p.ent.mid===m.id&&!p.rec);
  const html=`<div class="bqdos bqrec"><div><span>&#128176; Para usar</span><b>${sal(m)}</b><small>Lo que puedes gastar o retirar</small></div><div><span>&#127942; Recolectaste</span><b>${rec(m)}</b><small>En ${h(P)}. ${gasto(m)>0?`Ya gastaste ${gasto(m)}. `:''}Con esto se hace el ranking: comprar no te baja</small></div></div><p class="note" style="margin:0 0 8px">Lo que tienes para usar está así:</p>
  <div class="bqdos"><div><span>&#128181; En físico</span><b>${f}</b><small>${L.length?L.length+(L.length===1?' billete que tienes contigo':' billetes que tienes contigo'):'No tienes billetes a tu nombre'}</small></div><div><span>&#128241; En digital</span><b>${d}</b><small>Para la tienda, las subastas y los pedidos</small></div></div>
  ${pe?`<div class="aviso">Pediste retirar <b>${n0(pd.monto)}</b> en físico. Ya le llegó a la secretaría del club, que prepara tus billetes${tz&&tz.id!==m.id?' y te los entrega o se los da a <b>'+h(tz.nombre)+'</b>, de la tesorería de tu unidad':''}. <button type="button" class="sm" data-pb="can" data-id="${h(pd.id)}">Cancelar pedido</button></div>`:`${pd&&pd.estado==='no'?`<p class="note">Tu último pedido no se entregó${pd.mot?': '+h(pd.mot):''}.</p>`:''}<div class="acts"><button type="button" class="pri" data-pb="ped"${dispo(m)>=10?'':' disabled'}>Retirar en físico</button></div>`}
  ${porR.map(p=>`<div class="aviso">Tus billetes (${h((p.ser||[]).join(', '))}) los tiene <b>${h(p.ent.n)}</b>, de la tesorería de tu unidad. <button type="button" class="sm pri" data-pb="rec" data-id="${h(p.id)}">Ya los recibí</button></div>`).join('')}
  ${porE.length?`<div class="bqpe"><b>Llevas la tesorería de tu unidad: entrega estos billetes</b><ul>${porE.map(p=>`<li><b>${h(short(p.nombreM))}</b>: ${n0(p.monto)} pioneros (${h((p.ser||[]).join(', '))})</li>`).join('')}</ul><span class="note">Se quitan de la lista cuando cada uno marca «Ya los recibí».</span></div>`:''}
  ${L.length?`<details><summary>Ver mis billetes</summary><div class="chips" style="margin-top:8px">${L.map(r=>`<span class="chip">${h(bqNom(r))} · ${n0(r.v)}</span>`).join('')}</div></details>`:''}`;
  if(e.dataset.h!==html){e.dataset.h=html;e.innerHTML=html}}
 const Q=bqAdm()?(S.bilped||[]).filter(p=>p.estado==='pend'&&p.per===P).sort((x,y)=>n0(x.t)-n0(y.t)):[];let q=$('#bqPeds');if(!Q.length){if(q)q.remove();return}
 if(!q){q=document.createElement('div');q.id='bqPeds';q.className='panel tinted';q.style.marginBottom='24px';b.insertAdjacentElement('afterend',q)}
 const hq=`<h3 style="margin:0 0 8px">&#128181; Retiros en físico <span class="tag">${Q.length}</span></h3><div class="list">${Q.map(p=>{const m=mById(p.mid);return `<div class="file n"><div><strong>${h((m&&m.nombre)||p.nombreM)}: ${n0(p.monto)} pioneros</strong><small>${p.bil&&pbTxt(p.bil)?h(pbTxt(p.bil))+' · ':''}${h((m&&pv(m,'unidad'))||'')} · ${h(fT(p.t))}${m&&dig(m)<n0(p.monto)?' · ya no le alcanza':''}</small></div><div class="acts"><button type="button" class="sm pri" data-pb="ent" data-id="${h(p.id)}">Entregar</button><button type="button" class="sm" data-pb="no" data-id="${h(p.id)}">Rechazar</button></div></div>`}).join('')}</div>`;
 if(q.dataset.h!==hq){q.dataset.h=hq;q.innerHTML=hq}}
/* el conquistador pide solo la cantidad; secretaría escoge los billetes */
const pbMax=m=>Math.floor(Math.max(0,dispo(m))/10)*10;
function pbSum(){const m=actor(),e=$('#pbT'),i=$('#pbM');if(!m||!e||!i)return;const t=n0(i.value),mx=pbMax(m),mal=!i.value?'':t%10||t<10?'Escribe una cantidad de 10 en 10: el billete más pequeño es de 10.':t>mx?`No te alcanza: puedes retirar hasta ${mx}.`:'';e.innerHTML=mal?`<b class="minus">${mal}</b>`:t?`Recibes <b>${t}</b> en billetes y te quedan <b>${dispo(m)-t}</b> en digital.`:'';$('#pbOk').disabled=!t||!!mal}
function pbOpen(){const m=actor();if(!m)return;const mx=pbMax(m);
 $('#edf').innerHTML=`<h3>Retirar en físico</h3><p class="note">Tienes <b>${dispo(m)}</b> pioneros en digital. Escribe cuánto quieres recibir en billetes.</p><label for="pbM">¿Cuánto quieres retirar?<input id="pbM" type="number" inputmode="numeric" min="10" max="${mx}" step="10" placeholder="Ejemplo: 100"></label><div class="acts pbq">${[...new Set([50,100,200,500].filter(v=>v<mx).concat(mx))].map(v=>`<button type="button" class="sm" data-pb="cant" data-id="${v}">${v===mx?'Todo: '+mx:v}</button>`).join('')}</div><p id="pbT" role="status"></p><p class="note">Tu total no cambia: solo pasa de digital a físico. El pedido le llega a la secretaría del club.</p><div class="acts"><button type="button" data-act="close">Cancelar</button><button type="button" class="pri" id="pbOk" data-pb="env">Pedir retiro</button></div>`;pbSum();if(!$('#ed').open)$('#ed').showModal()}
async function pbEnv(b){const m=actor(),t=n0(($('#pbM')||{}).value);if(!m||t<10||t%10||t>pbMax(m))return;if(pedBil(m).some(p=>p.estado==='pend')){toast('Ya tienes un pedido esperando.');return}b.disabled=true;
 const ok=await act(()=>db.collection('bilped').add({mid:m.id,nombreM:m.full||m.nombre||'',monto:t,estado:'pend',per:P,f:hoy(),t:Date.now()}));b.disabled=false;if(ok){$('#ed').close();toast('Pedido enviado a la secretaría del club.');avisar([...secKeys(),...dirKeys()],'Retiro en físico',`${m.nombre}${pv(m,'unidad')?' ('+pv(m,'unidad')+')':''} quiere retirar ${t} pioneros en billetes.`,'#banca')}}
/* secretaría o tesorería entrega: la página propone billetes impresos sin dueño que sumen lo pedido */
let PBE=null;
async function pbEnt(id){const p=(S.bilped||[]).find(x=>x.id===id);if(!p||!bqAdm())return;$('#edf').innerHTML='<h3>Entregar billetes</h3><p class="note">Cargando…</p>';if(!$('#ed').open)$('#ed').showModal();
 try{await bqLoad()}catch(e){$('#edf').innerHTML='<h3>Entregar billetes</h3><p>No se pudieron cargar los billetes. Revisa tu conexión.</p><div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>';return}
 const z=tesDe(mById(p.mid));PBE={id,no:new Set(),a:z&&z.id!==p.mid?'tes':'yo'};pbDib()}
function pbSel(p){if(!p.bil||!pbTxt(p.bil)){const by={};BQL.filter(b=>b.s&&!b.R&&!b.anulado&&!PBE.no.has(b.id)).forEach(b=>(by[b.v]=by[b.v]||[]).push(b));const vs=Object.keys(by).map(Number).sort((a,b)=>b-a);let r=null,k=0;
  const f=(i,q,s)=>{if(r||++k>30000)return;if(!q){r=s;return}if(i>=vs.length)return;for(let c=Math.min(by[vs[i]].length,Math.floor(q/vs[i]));c>=0&&!r;c--)f(i+1,q-c*vs[i],s.concat(by[vs[i]].slice(0,c)))};f(0,n0(p.monto),[]);return {out:r||[],falta:r?[]:['billetes que sumen '+n0(p.monto)]}}
 const out=[],falta=[];for(const [v,k] of Object.entries(p.bil||{}).sort((a,b)=>b[0]-a[0])){const L=BQL.filter(b=>b.s&&b.v===+v&&!b.R&&!b.anulado&&!PBE.no.has(b.id)).slice(0,n0(k));out.push(...L);if(L.length<n0(k))falta.push((n0(k)-L.length)+' de '+v)}return {out,falta}}
function pbDib(){const p=(S.bilped||[]).find(x=>x.id===PBE.id);if(!p||p.estado!=='pend'){$('#ed').close();return}const m=mById(p.mid),{out,falta}=pbSel(p),al=m&&dig(m)>=n0(p.monto),tz=tesDe(m);
 $('#edf').innerHTML=`<h3>Retiro de ${h((m&&m.nombre)||p.nombreM)}</h3><p>Pidió <b>${n0(p.monto)} pioneros</b>${pbTxt(p.bil)?': '+h(pbTxt(p.bil)):''}.</p>${tz&&tz.id!==p.mid?`<fieldset class="pba"><legend>¿A quién le das los billetes?</legend><label class="ck"><input type="radio" name="pba" value="tes"${PBE.a==='tes'?' checked':''}>A ${h(tz.nombre)}, de la tesorería de ${h(pv(m,'unidad'))}</label><label class="ck"><input type="radio" name="pba" value="yo"${PBE.a==='yo'?' checked':''}>Directo a ${h((m&&short(m.nombre))||'')}</label></fieldset>`:''}<p class="note">Dale exactamente estos billetes:</p><div class="list">${out.map(b=>`<div class="file n"><div><strong>${h(b.s)}</strong><small>Billete de ${b.v}</small></div><button type="button" class="sm" data-pb="otro" data-c="${h(b.id)}">No lo tengo, dame otro</button></div>`).join('')}</div>${falta.length?`<p class="aviso">Falta: ${h(falta.join(', '))}. Con los billetes impresos sin dueño no alcanza: primero emítelos e imprímelos.</p>`:''}${al?'':`<p class="aviso">Ya no le alcanza: tiene ${m?dig(m):0} digitales.</p>`}<p class="note">Al confirmar, los billetes quedan a nombre de ${h((m&&short(m.nombre))||'')} y su total no cambia. No tiene que escanearlos.</p><div class="acts"><button type="button" data-act="close">Cerrar</button><button type="button" class="pri" data-pb="conf"${falta.length||!al?' disabled':''}>Ya se los entregué</button></div>`}
async function pbConf(b){const p=(S.bilped||[]).find(x=>x.id===PBE.id),m=p&&mById(p.mid);if(!m)return;const {out,falta}=pbSel(p),z=tesDe(m),tz=PBE.a==='tes'&&z?z:m;if(falta.length||dig(m)<n0(p.monto))return;b.disabled=true;let no='';
 const ok=await act(()=>db.runTransaction(async t=>{no='';const rp=db.doc('bilped/'+p.id),sp=await t.get(rp);if(!sp.exists||sp.data().estado!=='pend'){no='Este pedido ya fue atendido.';return}
  for(const x of out)if((await t.get(db.doc('bilreg/'+x.id))).exists){no='El billete '+x.s+' ya tiene dueño. Elige otra vez.';return}
  for(const x of out)t.set(db.doc('bilreg/'+x.id),{mid:m.id,nombreM:m.full||m.nombre||'',v:x.v,n:x.n,s:x.s,per:P,f:hoy(),t:Date.now(),porN:bqWho(),via:'lider',ret:true});
  t.update(rp,{estado:'ok',ser:out.map(x=>x.s),ent:{mid:tz.id,n:tz.nombre||''},rec:tz.id===m.id,porN:bqWho(),okT:Date.now()})}));b.disabled=false;
 if(no){toast(no);pbEnt(p.id);return}if(ok){$('#ed').close();toast('Listo: '+n0(p.monto)+' en físico para '+m.nombre+'.');avisar([...new Set(['m:'+m.id,'m:'+tz.id])],'Billetes listos',tz.id===m.id?`Ya te entregaron ${n0(p.monto)} pioneros en billetes. Cuídalos.`:`${n0(p.monto)} pioneros en billetes para ${short(m.nombre)}: los tiene ${short(tz.nombre)}, de la tesorería de la unidad.`,'#banca')}}
document.addEventListener('input',e=>{if(e.target.id==='pbM')pbSum();else if(e.target.name==='pba'&&PBE)PBE.a=e.target.value});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-pb]');if(!b)return;const k=b.dataset.pb,id=b.dataset.id;
 if(k==='ped')pbOpen();else if(k==='cant'){$('#pbM').value=id;pbSum()}else if(k==='env')pbEnv(b);else if(k==='ent')pbEnt(id);else if(k==='otro'){PBE.no.add(b.dataset.c);pbDib()}else if(k==='conf')pbConf(b);
 else if(k==='rec'){if(await act(()=>db.doc('bilped/'+id).update({rec:true,recT:Date.now()})))toast('¡Listo! Cuida tus billetes.')}
 else if(k==='can'){if(confirm('¿Cancelar tu pedido?')&&await act(()=>db.doc('bilped/'+id).delete()))toast('Pedido cancelado.')}
 else if(k==='no'){const mot=prompt('¿Por qué no se entrega? (lo verá el conquistador)','');if(mot===null)return;if(await act(()=>db.doc('bilped/'+id).update({estado:'no',mot:mot.trim(),porN:bqWho(),noT:Date.now()})))toast('Pedido rechazado.')}});
async function bqScan(){if(!('BarcodeDetector' in window)||!navigator.mediaDevices){$('#edf').innerHTML=`<h3>Escanear billete</h3><p>Abre la <b>cámara de tu celular</b> y apunta al QR del billete. Se abrirá esta página con el billete.</p><p class="note">También puedes escribir el código que está debajo del QR:</p><div class="form"><input id="bqCod" placeholder="Código del billete" autocapitalize="characters"></div><div class="acts"><button type="button" data-act="close">Cerrar</button><button type="button" class="pri" data-bq="cod">Buscar</button></div>`;$('#ed').showModal();return}
 $('#edf').innerHTML=`<h3>Escanea el billete</h3><video id="bqCam" playsinline muted style="width:100%;border-radius:12px;background:#000"></video><p class="note">Apunta al QR del billete.</p><div class="acts"><button type="button" data-act="close">Cancelar</button></div>`;$('#ed').showModal();
 let st0;try{st0=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})}catch(e){$('#ed').close();toast('No se pudo abrir la cámara. Usa la cámara de tu celular.');return}
 const v=$('#bqCam');v.srcObject=st0;await v.play().catch(()=>{});const bd=new BarcodeDetector({formats:['qr_code']});
 const stop=()=>st0.getTracks().forEach(t=>t.stop());$('#ed').addEventListener('close',stop,{once:true});
 const tick=async()=>{if(!$('#ed').open)return;try{const r=await bd.detect(v);const x=r.map(c=>c.rawValue).map(s=>(/#bq=([A-Za-z0-9]+)/.exec(s)||[])[1]).find(Boolean);if(x){stop();bqOpen(x);return}}catch(e){}setTimeout(tick,350)};tick()}
const bqEst=(B,R)=>B.anulado?['Anulado','no']:!R?['Sin registrar','']:R.cob?['Cobrado','']:['Registrado','ok'];
async function bqOpen(c){c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');const f=$('#edf');if(!c)return;
 f.innerHTML='<h3>Billete</h3><p class="note">Buscando el billete…</p>';if(!$('#ed').open)$('#ed').showModal();
 let q,r;try{[q,r]=await Promise.all([db.doc('bilqr/'+c).get(),db.doc('bilreg/'+c).get()])}catch(e){f.innerHTML='<h3>Billete</h3><p>No se pudo leer el billete. Revisa tu conexión y que hayas iniciado sesión.</p><div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>';return}
 if(!q.exists){f.innerHTML='<h3>Billete no válido</h3><p>Este código no corresponde a ningún billete del club.</p><div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>';return}
 const B=q.data(),R=r.exists?r.data():null,v=n0(B.v),adm=bqAdm(),me=actor(),l=myLider()||(admin?{}:null),e=bqEst(B,R);
 let body='';
 if(B.anulado)body=`<p class="aviso">Este billete fue anulado${B.anN?' por '+h(B.anN):''}. Ya no tiene valor.</p>`;
 else if(!R){
  if(me&&!myLider()&&!admin)body=`<p>Este billete todavía no tiene dueño. Al registrarlo, los <b>${v} pioneros</b> entran a tu billetera.</p><div class="acts"><button type="button" data-act="close">Ahora no</button><button type="button" class="pri" data-bq="reg" data-c="${c}" data-m="${h(me.id)}">Registrar a mi nombre</button></div>`;
  else if(l)body=`<p>Este billete todavía no tiene dueño. Elige para quién es: tú mismo o uno de tus conquistadores${!adm&&myLider()&&(myLider().unidad||myLider().clase)?' de '+h(myLider().unidad?'la unidad '+myLider().unidad:myLider().clase):''}. Si es para un conquistador, los <b>${v} pioneros</b> entran a su billetera.</p><div class="form"><label>¿Para quién es?<select id="bqM">${adm?memberOpts('<option value="">Elige…</option>'+(myLider()?`<option value="l:${h(myLider().id)}">Yo (${h(short(myLider().nombre))})</option>`:'')):bqOpts(myLider())}</select></label>${adm?'<p class="note">Úsalo para premios: suma pioneros. Si está retirando de su cuenta digital, atiéndelo desde «Retiros en físico», en la Banca.</p>':''}</div><div class="acts">${adm?`<button type="button" class="sm" data-bq="anu" data-c="${c}">Anular billete</button>`:''}<button type="button" data-act="close">Cerrar</button><button type="button" class="pri" data-bq="reg" data-c="${c}">Registrar</button></div>`;
  else body='<p>Este billete todavía no tiene dueño.</p>'}
 else if(!R.cob){const m=mById(R.mid),s=m?sal(m):0;
  body=`<p>Registrado a nombre de <b>${h(R.nombreM||(m&&m.nombre)||'')}</b> el ${h(fD(R.f))}${R.porN&&R.via==='lider'?' (lo registró '+h(R.porN)+')':''}.</p>${R.dar?`<p class="note">Se lo dio ${h(R.dar.porN||'')}.</p>`:''}${R.reas?`<p class="note">Pasado a este dueño por ${h(R.reas.porN||'')} (antes: ${h(R.reas.de||'')}).</p>`:''}
  ${adm?`<p class="note">Saldo actual de ${h((m&&m.nombre)||'')}: <b>${s}</b> pioneros.</p><div class="form"><label>Motivo del cobro<input id="bqMot" list="motivos" value="Compra en la tienda"></label></div><div class="acts"><button type="button" data-act="close">Cerrar</button>${m?`<button type="button" data-bq="dep" data-c="${c}">Depositar en su cuenta digital</button>`:''}<button type="button" class="pri" data-bq="cob" data-c="${c}">Cobrar ${v} pioneros</button></div>
  <details class="bqre"><summary>Pasarlo a otro dueño</summary><div class="form"><label>Nuevo dueño<select id="bqM">${memberOpts('<option value="">Elige…</option>')}</select></label></div><div class="acts"><button type="button" class="sm" data-bq="rea" data-c="${c}">Cambiar dueño</button></div></details>`:`<p class="note">Para usarlo, entrégalo en tesorería o secretaría: ahí lo escanean y lo cobran.</p>${String(R.mid).startsWith('l:')&&myLider()&&R.mid==='l:'+myLider().id?`<div class="form"><label>Dárselo a uno de tus conquistadores<select id="bqM">${bqOpts(myLider(),1)}</select></label></div><div class="acts"><button type="button" class="pri" data-bq="dar" data-c="${c}">Dárselo</button></div>`:''}<div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>`}`}
 else body=`<p class="aviso">${R.cob.dep?'Se depositó en su cuenta digital':'Ya fue cobrado'} el ${h(fD(R.cob.f))}${R.cob.porN?' por '+h(R.cob.porN):''}${R.cob.mot?' ('+h(R.cob.mot)+')':''}. Ya no tiene valor.</p><p class="note">Era de ${h(R.nombreM||'')}.</p>`;
 if(B.anulado||(R&&R.cob)||(!R&&!me&&!l))body+=`<div class="acts">${owner&&(B.anulado||(R&&R.cob))?`<button type="button" data-bq="reu" data-c="${c}">&#8635; Habilitar de nuevo</button>`:''}<button type="button" class="pri" data-act="close">Cerrar</button></div>`;
 f.innerHTML=`<h3>Billete ${h(bqNom(B))} <span class="tag ${e[1]}">${e[0]}</span></h3><div class="bqv">${bill(v)}<div><b>${v} pioneros</b><span class="note">Código ${h(c)}</span></div></div>${body}`}
/* ---------- fotos de perfil: el conquistador (o la directiva) sube; la directiva aprueba; +30 pioneros por cada tipo ---------- */
const FPT={polo:'polo del club y pañoleta',unif:'uniforme completo'};
const fpCan=()=>admin||can('director')||can('secretaria');
function fpPanel(m,dlg){const L=(S.fotoperf||[]).filter(f=>f.mid===m.id).sort((a,b)=>n0(b.t)-n0(a.t));
 const slot=k=>{const f=L.find(x=>x.tipo===k),ok=L.some(x=>x.tipo===k&&x.estado==='ok'),pend=f&&f.estado==='pend';
  const est=pend?'<span class="tag">Esperando aprobación</span>':f&&f.estado==='ok'?'<span class="tag ok">Aprobada · +30 pioneros</span>':f&&f.estado==='no'?`<span class="tag no">No aprobada</span>${f.mot?' <span class="note">'+h(f.mot)+'</span>':''}`:'';
  return `<div class="fpslot"><b>${k==='polo'?'&#128085; Con el polo del club y la pañoleta':'&#127894;&#65039; Con el uniforme completo'}</b><div>${est}</div>${pend?'':`<label class="btn sm${ok?'':' pri'}">${f?'Subir otra':'Subir foto'}<input type="file" accept="image/*" data-fpup="${k}" data-mid="${h(m.id)}" hidden></label>`}${!ok?'<span class="note">Al aprobarse: +30 pioneros.</span>':''}</div>`};
 return `<div class="panel fpp" style="margin-bottom:16px"><h3>${dlg?'Foto de perfil de '+h(short(m.nombre)):'Mi foto de perfil'}</h3><div class="fprow"><div class="fpav">${av(m,'xl')}</div><div><p class="note">Sube una foto de frente, con buena luz. Una con el <b>polo del club y la pañoleta</b> y otra con el <b>uniforme completo</b>. Cuando la directiva la apruebe, será tu foto de perfil y ganas <b>30 pioneros por cada una</b>. Si no se aprueba, sigues con tu foto actual.</p><div class="fpslots">${slot('polo')}${slot('unif')}</div></div></div></div>`}
async function fpUp(inp){const f=inp.files[0],mid=inp.dataset.mid,k=inp.dataset.fpup,m=mById(mid);if(!f||!m)return;const me=actor();if(!(fpCan()||(me&&me.id===mid))){toast('Solo tú o la directiva pueden subir tu foto.');return}
 inp.disabled=true;toast('Subiendo foto…');const img=await imgData(f,900),avi=await imgData(f,320),id=mid+'_'+k+'_'+Date.now();
 const ok=await act(async()=>{await db.doc('fotoimg/'+id).set({mid,img,av:avi,t:Date.now()});await db.doc('fotoperf/'+id).set({mid,nombre:m.nombre||'',tipo:k,estado:'pend',per:P,t:Date.now(),porN:bqWho()})});inp.disabled=false;
 if(ok){toast('Foto enviada. La directiva la revisará.');if($('#ed').open&&$('#edf .fpp'))fpDlg(mid)}}
function fpDlg(mid){const m=mById(mid);if(!m||!fpCan())return;$('#edf').innerHTML=fpPanel(m,1)+'<div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>';if(!$('#ed').open)$('#ed').showModal()}
function renderFpRev(){const box=$('#v-unidad');if(!box)return;let s=$('#fpRev');const P0=(S.fotoperf||[]).filter(f=>f.estado==='pend').sort((a,b)=>n0(a.t)-n0(b.t));
 if(!fpCan()||!P0.length){if(s)s.remove();return}
 if(!s){s=document.createElement('div');s.id='fpRev';s.className='panel tinted';s.style.marginBottom='14px';box.prepend(s)}
 s.innerHTML=`<h3 style="margin:0 0 6px">&#128247; Fotos de perfil por aprobar <span class="tag">${P0.length}</span></h3><div class="list">${P0.map(f=>`<div class="file n"><div><strong>${h((mById(f.mid)||{}).nombre||f.nombre||'')}</strong><small>${h(FPT[f.tipo]||f.tipo)} · ${h(fT(f.t))}</small></div><button type="button" class="sm pri" data-fp="ver" data-id="${h(f.id)}">Ver y decidir</button></div>`).join('')}</div>`}
async function fpVer(id){const f=(S.fotoperf||[]).find(x=>x.id===id);if(!f||!fpCan())return;const m=mById(f.mid),fm=$('#edf');fm.innerHTML='<h3>Foto de perfil</h3><p class="note">Cargando foto…</p>';if(!$('#ed').open)$('#ed').showModal();
 let d=null;try{const s=await db.doc('fotoimg/'+id).get();d=s.exists?s.data():null}catch(e){}
 fm.innerHTML=`<h3>Foto de ${h((m&&m.nombre)||f.nombre||'')}</h3><p class="note">Debe ser con el <b>${h(FPT[f.tipo]||f.tipo)}</b>. Si la apruebas, será su foto de perfil y gana 30 pioneros (una sola vez por cada tipo de foto).</p>${d?`<div class="fpcmp"><div><span class="note">Ahora</span>${av(m||{},'xl')}</div><img src="${h(d.img)}" alt="Foto enviada"></div>`:'<p class="aviso">No se encontró la imagen.</p>'}<div class="form"><label>Motivo si no la apruebas (opcional)<input id="fpMot" placeholder="Ej.: no se ve la pañoleta"></label></div><div class="acts"><button type="button" data-act="close">Cerrar</button><button type="button" class="dan" data-fp="no" data-id="${h(id)}">No aprobar</button>${d?`<button type="button" class="pri" data-fp="ok" data-id="${h(id)}">Aprobar (+30)</button>`:''}</div>`}
async function fpDec(id,ok,b){const f=(S.fotoperf||[]).find(x=>x.id===id);if(!f||!fpCan()||f.estado!=='pend')return;b.disabled=true;
 const r=await act(async()=>{if(ok){const s=await db.doc('fotoimg/'+id).get();const d=s.data();await db.doc('miembros/'+f.mid).update({img:d.av||d.img});await db.doc('fotoperf/'+id).update({estado:'ok',okF:hoy(),okT:Date.now(),okPer:P,okN:bqWho()})}
  else{await db.doc('fotoperf/'+id).update({estado:'no',mot:(($('#fpMot')||{}).value||'').trim(),noN:bqWho(),noT:Date.now()});await db.doc('fotoimg/'+id).delete().catch(()=>{})}});
 b.disabled=false;if(r){$('#ed').close();toast(ok?'Aprobada: ya es su foto de perfil.':'Listo: sigue con su foto actual.')}}
document.addEventListener('change',e=>{const i=e.target.closest&&e.target.closest('input[data-fpup]');if(i)fpUp(i)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fp]');if(!b)return;const k=b.dataset.fp;if(k==='dlg')fpDlg(b.dataset.mid);else if(k==='ver')fpVer(b.dataset.id);else if(k==='ok'||k==='no')fpDec(b.dataset.id,k==='ok',b)});
/* ---------- billetes de prueba: el dueño los borra todos (solo hasta el 25 de diciembre de 2026) ---------- */
const bqPrueba=()=>owner&&hoy()<='2026-12-25';
async function bqDelAll(btn){if(!bqPrueba())return;const L=await bqLoad();const H=(S.bilhist||[]).length;
 if(!confirm('¿Eliminar TODOS los billetes ('+L.length+' emitidos, '+L.filter(b=>b.R).length+' registrados)? Se borran también los cobros y los pioneros que dieron. No se puede deshacer.'))return;
 if(prompt('Para confirmar, escribe BORRAR')!=='BORRAR'){toast('No se borró nada.');return}btn.disabled=true;
 const ok=await act(async()=>{const refs=[];L.forEach(b=>{refs.push(db.doc('bilqr/'+b.id));if(b.R)refs.push(db.doc('bilreg/'+b.id))});(S.bilhist||[]).forEach(x=>refs.push(db.doc('bilhist/'+x.id)));Object.keys(BQC).forEach(v=>refs.push(db.doc('bilcont/'+v)));(S.bilped||[]).forEach(x=>refs.push(db.doc('bilped/'+x.id)));
  for(let i=0;i<refs.length;i+=400){const bt=db.batch();refs.slice(i,i+400).forEach(r=>bt.delete(r));await bt.commit()}});btn.disabled=false;
 if(ok){toast('Listo: se eliminaron todos los billetes.');BQL=[];bqAdmOpen()}}
/* consejero: "Yo (Nombre Apellido)" y los conquistadores de su unidad (o de su clase si no tiene unidad) */
function bqMine(l){if(!l||!l.id)return S.miembros;const u=l.unidad||'',c=l.clase||'';return S.miembros.filter(m=>u?pv(m,'unidad')===u:c?pv(m,'clase')===c:true)}
function bqOpts(l,sinYo){const L=bqMine(l).slice().sort(byName);return '<option value="">Elige…</option>'+(l&&l.id&&!sinYo?`<option value="l:${h(l.id)}">Yo (${h(short(l.nombre))})</option>`:'')+L.map(m=>`<option value="${h(m.id)}">${h(m.full||m.nombre)}</option>`).join('')}
const bqWhoM=mid=>{if(String(mid).startsWith('l:')){const l=S.lideres.find(x=>x.id===mid.slice(2));return l?{id:mid,nombre:short(l.nombre),full:short(l.nombre)+' (consejero)',lid:1}:null}return mById(mid)};
async function bqDo(k,c,btn){const tx=fn=>act(()=>db.runTransaction(fn));
 if(k==='reg'){const mid=btn.dataset.m||($('#bqM')||{}).value;if(!mid){toast('Elige para quién es el billete.');return}const m=bqWhoM(mid);if(!m)return;
  const qd=await db.doc('bilqr/'+c).get().catch(()=>null);if(!qd||!qd.exists)return;const B=qd.data();btn.disabled=true;let ya=false;
  const ok=await tx(async t=>{const ref=db.doc('bilreg/'+c),s=await t.get(ref);if(s.exists){ya=true;return}t.set(ref,{mid,nombreM:m.full||m.nombre||'',v:n0(B.v),n:B.n||0,...(B.s?{s:B.s}:{}),per:P,f:hoy(),t:Date.now(),porN:bqWho(),via:btn.dataset.m?'propio':'lider'})});
  btn.disabled=false;if(ya){toast('Este billete ya estaba registrado.');bqOpen(c);return}if(ok){toast(m.lid?'¡Listo! El billete queda a tu nombre; luego puedes dárselo a un conquistador.':'¡Listo! +'+n0(B.v)+' pioneros para '+m.nombre+'.');bqOpen(c)}}
 else if(k==='cob'){const r0=await db.doc('bilreg/'+c).get().catch(()=>null);if(!r0||!r0.exists)return;const R=r0.data(),m=mById(R.mid),s=m?sal(m):0;
  if(m&&s<n0(R.v)&&!confirm('A '+((m&&m.nombre)||'este conquistador')+' solo le quedan '+s+' pioneros: ya gastó parte de este billete. Si lo cobras, su saldo quedará en negativo. ¿Cobrar igual?'))return;
  const mot=(($('#bqMot')||{}).value||'').trim();btn.disabled=true;let ya=false;
  const ok=await tx(async t=>{const ref=db.doc('bilreg/'+c),x=await t.get(ref);if(!x.exists||x.data().cob){ya=true;return}t.update(ref,{cob:{f:hoy(),t:Date.now(),per:P,porN:bqWho(),mot}})});
  btn.disabled=false;if(ya){toast('Este billete ya estaba cobrado.');bqOpen(c);return}if(ok){toast('Billete cobrado: −'+n0(R.v)+' pioneros a '+((m&&m.nombre)||'')+'.');bqOpen(c)}}
 else if(k==='dep'){if(!confirm('¿Depositar este billete? El conquistador te lo devuelve y sus pioneros pasan de físico a digital. El billete deja de valer.'))return;btn.disabled=true;let ya=false;
  const ok=await tx(async t=>{const ref=db.doc('bilreg/'+c),x=await t.get(ref);if(!x.exists||x.data().cob){ya=true;return}t.update(ref,{cob:{f:hoy(),t:Date.now(),per:P,porN:bqWho(),mot:'Depósito a su cuenta digital',dep:true}})});
  btn.disabled=false;if(ya)toast('Este billete ya estaba cobrado.');else if(ok)toast('Listo: ahora esos pioneros son digitales.');bqOpen(c)}
 else if(k==='rea'){const mid=($('#bqM')||{}).value,m=mById(mid);if(!m){toast('Elige el nuevo dueño.');return}const r0=await db.doc('bilreg/'+c).get().catch(()=>null);if(!r0||!r0.exists)return;const R=r0.data();if(R.cob){toast('Ya fue cobrado.');return}if(R.ret){toast('Este billete salió de sus pioneros digitales: primero deposítalo y luego dáselo a otro.');return}if(R.mid===mid){toast('Ya es de '+m.nombre+'.');return}
  if(await act(()=>db.doc('bilreg/'+c).update({mid,nombreM:m.full||m.nombre||'',reas:{de:R.nombreM||'',porN:bqWho(),t:Date.now()}}))){toast('Ahora el billete es de '+m.nombre+'.');bqOpen(c)}}
 else if(k==='dar'){const mid=($('#bqM')||{}).value,m=mById(mid);if(!m){toast('Elige al conquistador.');return}btn.disabled=true;let no=false,vv=0;
  const ok=await tx(async t=>{const ref=db.doc('bilreg/'+c),x=await t.get(ref);const X=x.exists?x.data():null;if(!X||X.cob||!String(X.mid).startsWith('l:')){no=true;return}vv=n0(X.v);t.update(ref,{mid,nombreM:m.full||m.nombre||'',dar:{de:X.nombreM||'',porN:bqWho(),t:Date.now()}})});
  btn.disabled=false;if(no){toast('Este billete ya no está a tu nombre.');bqOpen(c);return}if(ok){toast('¡Listo! +'+vv+' pioneros para '+m.nombre+'.');bqOpen(c)}}
 else if(k==='anu'){if(!confirm('¿Anular este billete? Ya no se podrá registrar ni cobrar.'))return;if(await act(()=>db.doc('bilqr/'+c).update({anulado:true,anN:bqWho(),anT:Date.now()}))){toast('Billete anulado.');bqOpen(c)}}}
/* tesorería y secretaría: emitir, ver e imprimir */
let BQL=null,BQC={};
async function bqLoad(){const [q,r,c]=await Promise.all([db.collection('bilqr').get(),db.collection('bilreg').get(),db.collection('bilcont').get()]);BQC={};c.docs.forEach(d=>BQC[d.id]=n0(d.data().u));const reg={};r.docs.forEach(d=>reg[d.id]=d.data());BQL=q.docs.map(d=>({...d.data(),id:d.id,R:reg[d.id]||null})).sort((a,b)=>n0(a.n)-n0(b.n));return BQL}
async function bqAdmOpen(){if(!bqAdm())return;const f=$('#edf');f.innerHTML='<h3>Billetes con QR</h3><p class="note">Cargando…</p>';if(!$('#ed').open)$('#ed').showModal();
 try{await bqLoad()}catch(e){f.innerHTML='<h3>Billetes con QR</h3><p>No se pudieron cargar los billetes. Revisa tu conexión.</p><div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>';return}
 const lotes={};BQL.forEach(b=>{(lotes[b.lote]=lotes[b.lote]||[]).push(b)});
 const cnt=(L,fn)=>L.filter(fn).length;
 const rows=Object.entries(lotes).sort((a,b)=>n0(b[0])-n0(a[0])).map(([k,L])=>{const gs=[...new Set(L.map(x=>x.v))].sort((a,b)=>a-b).map(v=>{const G=L.filter(x=>x.v===v).sort((a,b)=>n0(a.n)-n0(b.n));return [G.length+' de '+v,bqNom(G[0])+(G.length>1?' a '+bqNom(G[G.length-1]):'')]});return `<tr><td>${h(fT(n0(k)))}</td><td>${gs.map(g=>h(g[0])).join('<br>')}</td><td>${gs.map(g=>h(g[1])).join('<br>')}</td><td>${cnt(L,x=>!x.anulado&&!x.R)} sin registrar · ${cnt(L,x=>x.R&&!x.R.cob)} registrados · ${cnt(L,x=>x.R&&x.R.cob)} cobrados${cnt(L,x=>x.anulado)?' · '+cnt(L,x=>x.anulado)+' anulados':''}</td><td class="r"><button type="button" class="sm" data-bq="ver" data-l="${h(k)}">Ver</button> <button type="button" class="sm pri" data-bq="prn" data-l="${h(k)}">Imprimir</button></td></tr>`}).join('');
 f.innerHTML=`<h3>Billetes con QR</h3><p class="note">Cada billete tiene un código único. El primero que lo registra (el conquistador con su usuario o un líder) se queda con los pioneros; al cobrarlo en tesorería o secretaría se descuentan y el billete deja de valer. Las fotocopias no sirven: cada código vale una sola vez.</p>
 <div class="panel tinted"><h4 style="margin:0 0 4px">Pedir billetes</h4><p class="note">Escribe cuántos quieres de cada valor. Salen en orden, con su número de serie y su QR.</p><div class="bqst">${BTN.map(v=>{const mx=BQST[v][1],u=bqUs(v),q=mx-u;return `<label class="${q?'':'off'}"><b>${v}</b><span class="note">${q?`Quedan <b>${q}</b> de ${mx}<br>Sigue ${bqSer(v,u+1)}`:`<b>Agotado</b><br>Ya se pidieron los ${mx}`}</span><input type="number" inputmode="numeric" min="0" max="${q}" data-bqk="${v}" placeholder="0" aria-label="Cantidad de billetes de ${v}"${q?'':' disabled'}></label>`}).join('')}</div><div class="acts"><button type="button" class="pri" data-bq="emi">Emitir</button></div></div>
 <div id="bqPdf"></div>${rows?`<div class="scroll mt"><table class="stack"><thead><tr><th>Emitidos</th><th>Billetes</th><th>Números</th><th>Estado</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`:'<p class="note mt">Todavía no hay billetes emitidos.</p>'}<div id="bqLote"></div>
 ${bqCobH()}${owner?bqReuH():''}${bqPrueba()?'<div class="panel mt" style="border:1px solid #c0392b"><h4 style="margin:0 0 6px;color:#c0392b">Billetes de prueba</h4><p class="note">Solo tú y solo hasta el 25 de diciembre. Borra todos los billetes emitidos, sus registros y los cobros. Las series vuelven a empezar desde el 00001.</p><div class="acts"><button type="button" class="dan" data-bq="delall">Eliminar todos los billetes</button></div></div>':''}
 <div class="acts"><button type="button" data-act="close">Cerrar</button></div>`}
/* registro de cobros: actuales y de vueltas anteriores del mismo billete */
function bqCobH(){const xs=[...(BQL||[]).filter(b=>b.R&&b.R.cob).map(b=>({...b.R,n:b.n,v:b.v,s:b.s||''})),...(S.bilhist||[])].sort((a,b)=>n0(b.cob.t)-n0(a.cob.t));
 return `<details class="mt"${xs.length?'':' hidden'}><summary><b>Registro de cobros</b> <span class="tag">${xs.length}</span></summary><p class="note">Cada billete cobrado queda anotado: quién lo cobró (tesorería, secretaría o directiva), cuándo, de quién era y para qué.</p><div class="scroll"><table class="stack"><thead><tr><th>Fecha</th><th>N.º</th><th>Valor</th><th>Era de</th><th>Lo cobró</th><th>Motivo</th></tr></thead><tbody>${xs.slice(0,300).map(x=>`<tr><td>${h(fD(x.cob.f))}</td><td>${h(bqNom(x))}</td><td>${x.v}</td><td>${h(x.nombreM||'')}</td><td>${h(x.cob.porN||'')}</td><td>${h(x.cob.mot||'')}</td></tr>`).join('')}</tbody></table></div></details>`}
function bqReuH(){const c=(BQL||[]).filter(b=>(b.R&&b.R.cob)||b.anulado).length;
 return `<div class="panel tinted mt"><h4 style="margin:0 0 6px">Volver a habilitar billetes</h4><p class="note">Solo tú (la cuenta del club). Los billetes cobrados o anulados vuelven a quedar sin dueño, para usar el mismo papel otra vez. El registro de cobros y los movimientos de cada conquistador se conservan.</p><div class="acts"><button type="button" class="pri" data-bq="reuall"${c?'':' disabled'}>&#8635; Habilitar ${c===1?"1 billete cobrado o anulado":c+" billetes cobrados o anulados"}</button></div></div>`}
async function bqReuse(codes){if(!owner||!codes.length)return false;
 const L=(BQL||[]).filter(b=>codes.includes(b.id)&&((b.R&&b.R.cob)||b.anulado));if(!L.length){toast('No hay billetes cobrados ni anulados para habilitar.');return false}
 return act(async()=>{for(let i=0;i<L.length;i+=150){const bt=db.batch();for(const b of L.slice(i,i+150)){
  if(b.R&&b.R.cob){const {mid,nombreM,v,n,s,ret,per,f,t,porN,via,cob,reas}=b.R;bt.set(db.doc('bilhist/'+bqCode()),{mid,nombreM:nombreM||'',v,n,...(s?{s}:{}),...(ret?{ret}:{}),per,f,t:t||0,porN:porN||'',via:via||'',cob,...(reas?{reas}:{}),habN:bqWho(),habT:Date.now()});bt.delete(db.doc('bilreg/'+b.id))}
  bt.set(db.doc('bilqr/'+b.id),{anulado:false,usos:n0(b.usos)+1,habT:Date.now()},{merge:true})}await bt.commit()}})}
async function bqEmit(btn){const ped=[...document.querySelectorAll('#edf [data-bqk]')].map(i=>[+i.dataset.bqk,Math.floor(n0(i.value))]).filter(x=>x[1]>0);
 if(!ped.length){toast('Escribe cuántos billetes quieres de cada valor.');return}
 for(const [v,k] of ped){const q=BQST[v][1]-bqUs(v);if(k>q){toast(q?'De '+v+' solo quedan '+q+' billetes.':'Los billetes de '+v+' ya se agotaron.');return}}
 const tot=ped.reduce((s,x)=>s+x[1],0);if(!confirm('¿Emitir '+tot+' billetes?\n'+ped.map(([v,k])=>k+' de '+v+' ('+bqSer(v,bqUs(v)+1)+(k>1?' a '+bqSer(v,bqUs(v)+k):'')+')').join('\n')))return;
 btn.disabled=true;const t0=btn.textContent;btn.textContent='Emitiendo…';const lote=String(Date.now()),who=bqWho();let hechos=0,falta='';
 /* el contador bilcont/{valor} se lee y sube en la misma transacción: dos personas a la vez no sacan la misma serie */
 const ok=await act(async()=>{for(const [v,k] of ped){const loc=bqUs(v);for(let i=0;i<k&&!falta;i+=100){const m=Math.min(100,k-i);let no=false;
  await db.runTransaction(async t=>{no=false;const r=db.doc('bilcont/'+v),s=await t.get(r),u=Math.max(loc+i,s.exists?n0(s.data().u):0);if(u+m>BQST[v][1]){no=true;return}
   t.set(r,{u:u+m,t:Date.now()});for(let j=1;j<=m;j++)t.set(db.doc('bilqr/'+bqCode()),{v,n:u+j,s:bqSer(v,u+j),lote,t:+lote,porN:who,per:P})});
  if(no)falta='Alguien más pidió billetes de '+v+' y ya no alcanzan.';else hechos+=m}}});
 btn.disabled=false;btn.textContent=t0;if(!hechos){if(falta)toast(falta);if(ok)bqAdmOpen();return}
 await bqAdmOpen();toast(falta||(ok?hechos+' billetes emitidos.':'Solo se emitieron '+hechos+' billetes. Revisa tu conexión.'));bqPrint(lote)}
/* PDF original del valor v (en partes de base64) */
const BQP={};
async function bqPdf(v){if(BQP[v])return BQP[v];const g=async k=>{const d=await db.doc('bilpdf/'+v+'_'+k).get();if(!d.exists)throw new Error('bilpdf '+v+'_'+k);return d.data()};
 const p0=await g(0),ps=[p0,...await Promise.all(Array.from({length:p0.n-1},(_,i)=>g(i+1)))].map(x=>{const s=atob(x.d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u});
 const o=new Uint8Array(ps.reduce((s,p)=>s+p.length,0));let i=0;for(const p of ps){o.set(p,i);i+=p.length}return BQP[v]=o}
function loadPDFLib(){return window.PDFLib?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';s.integrity='sha384-weMABwrltA6jWR8DDe9Jp5blk+tZQh7ugpCsF3JwSA53WZM9/14PjS5LAJNHNjAI';s.crossOrigin='anonymous';s.onload=r;s.onerror=j;document.head.appendChild(s)})}
/* arma el PDF: A4 horizontal, 6 billetes por hoja, y detrás los reversos con las columnas en espejo (doble cara, borde corto) */
async function bqMake(L){await Promise.all([loadPDFLib(),loadQR()]);const {PDFDocument,StandardFonts,rgb,pushGraphicsState,popGraphicsState,rectangle,clip,endPath,Duplex,PrintScaling}=PDFLib;
 const out=await PDFDocument.create(),mm=72/25.4,W=135*mm,U=W/1000,H=470*U,GX=8*mm,GY=4*mm,PW=297*mm,PH=210*mm,X0=(PW-2*W-GX)/2,Y0=(PH-3*H-2*GY)/2,K=W/411.023622,EM={};
 out.setTitle('Pioneros con QR · Club Emanuel');const vp=out.catalog.getOrCreateViewerPreferences();vp.setDuplex(Duplex.DuplexFlipShortEdge);vp.setPrintScaling(PrintScaling.None);
 const ft=await out.embedFont(StandardFonts.CourierBold);
 for(const v of [...new Set(L.map(b=>b.v))]){const src=await PDFDocument.load(await bqPdf(v)),ix=[...new Set(L.filter(b=>b.v===v).flatMap(b=>{const q=Math.floor((b.n-1)/4)*2;return [q,q+1]}))];(await out.embedPdf(src,ix)).forEach((e,i)=>EM[v+'_'+ix[i]]=e)}
 const put=(pg,b,col,row,rev)=>{const x=X0+col*(W+GX),y=PH-Y0-(row+1)*H-row*GY,q=Math.floor((b.n-1)/4)*2,f=(b.n-1)%4;
  pg.pushOperators(pushGraphicsState(),rectangle(x,y,W,H),clip(),endPath());pg.drawPage(EM[b.v+'_'+(q+rev)],{x:x-92.125984*K,y:y-(614.125984-f*193.181102)*K,xScale:K,yScale:K});pg.pushOperators(popGraphicsState());
  pg.drawRectangle({x,y,width:W,height:H,borderColor:rgb(.65,.65,.65),borderWidth:.3,borderDashArray:[2,2]});if(rev)return;
  /* recuadro «QR» del diseño: 80×80 en (910,10) de 1000×470 */
  pg.drawRectangle({x:x+910*U,y:y+10*U,width:80*U,height:80*U,color:rgb(1,1,1)});
  const c=qrcode(0,'L');c.addData(bqURL(b.id));c.make();const N=c.getModuleCount(),S=72*U/N,qx=x+914*U,qy=y+86*U;let d='';
  for(let r=0;r<N;r++)for(let k=0;k<N;k++)if(c.isDark(r,k)){let e=k;while(e+1<N&&c.isDark(r,e+1))e++;d+=`M${k} ${r}H${e+1}V${r+1.02}H${k}Z`;k=e}
  pg.drawSvgPath(d,{x:qx,y:qy,scale:S,color:rgb(0,0,0),borderWidth:0});
  pg.drawRectangle({x:x+910*U,y:y+90*U,width:80*U,height:13*U,color:rgb(1,1,1),opacity:.85});const ts=11*U;pg.drawText(b.id,{x:x+950*U-ft.widthOfTextAtSize(b.id,ts)/2,y:y+93*U,size:ts,font:ft,color:rgb(.15,.15,.15)})};
 for(let i=0;i<L.length;i+=6){const G=L.slice(i,i+6),a=out.addPage([PW,PH]),z=out.addPage([PW,PH]);G.forEach((b,j)=>{const r=j>>1,k=j%2;put(a,b,k,r,0);put(z,b,1-k,r,1)})}
 return out.save()}
let bqUrl='';
async function bqPrint(k){const T=(BQL||[]).filter(x=>x.lote===k&&!x.anulado),L=T.filter(b=>b.s).sort((a,b)=>a.v-b.v||n0(a.n)-n0(b.n));if(!L.length)return bqPrintV(k);
 const box=$('#bqPdf');if(!box)return;box.innerHTML='<div class="panel mt"><p class="note" style="margin:0">Preparando el PDF con los QR… puede tardar unos segundos.</p></div>';box.scrollIntoView({behavior:'smooth',block:'nearest'});
 try{const by=await bqMake(L);if(bqUrl)URL.revokeObjectURL(bqUrl);bqUrl=URL.createObjectURL(new Blob([by],{type:'application/pdf'}));if(!box.isConnected)return;
  const hj=Math.ceil(L.length/6);box.innerHTML=`<div class="panel mt bqok"><h4 style="margin:0 0 4px">&#9989; ${L.length} billete${L.length===1?'':'s'} listo${L.length===1?'':'s'} para imprimir</h4><p class="note">${hj} hoja${hj===1?'':'s'} A4 por los dos lados (${hj*2} páginas). Imprime en <b>horizontal</b>, a <b>doble cara</b>, volteando por el <b>borde corto</b> y en <b>tamaño real (100 %)</b>.</p><div class="acts"><a class="btn pri" href="${bqUrl}" target="_blank" rel="noopener">&#128424; Abrir para imprimir</a><a class="btn" href="${bqUrl}" download="pioneros-con-qr-${h(k)}.pdf">Descargar PDF</a></div></div>`;box.scrollIntoView({behavior:'smooth',block:'nearest'})}
 catch(e){console.error(e);if(box.isConnected)box.innerHTML='<div class="panel mt"><p class="aviso">No se pudo preparar el PDF. Los billetes ya están emitidos: revisa tu conexión y toca «Imprimir» en la lista.</p></div>'}}
function bqVer(k){const L=(BQL||[]).filter(x=>x.lote===k),box=$('#bqLote');if(!box)return;
 box.innerHTML=`<h4 class="mt">Billetes del ${h(fT(n0(k)))}</h4><div class="scroll"><table class="stack"><thead><tr><th>N.º</th><th>Valor</th><th>Estado</th><th>Dueño</th><th></th></tr></thead><tbody>${L.map(b=>{const e=bqEst(b,b.R);return `<tr><td>${h(bqNom(b))}</td><td>${b.v}</td><td><span class="tag ${e[1]}">${e[0]}</span></td><td>${h(b.R?b.R.nombreM+(b.R.via==='lider'?' (por '+(b.R.porN||'líder')+')':''):'')}</td><td class="r"><button type="button" class="sm" data-bq="abr" data-c="${h(b.id)}">Abrir</button></td><td>${b.usos?'<span class="note">'+(n0(b.usos)+1)+'.ª vuelta</span>':''}</td></tr>`}).join('')}</tbody></table></div>`;box.scrollIntoView({behavior:'smooth',block:'start'})}
/* billetes de prueba emitidos antes de cargar los 1800 (sin serie propia) */
async function bqPrintV(k){const L=(BQL||[]).filter(x=>x.lote===k&&!x.anulado);if(!L.length){toast('No hay billetes para imprimir.');return}
 const w=window.open('','_blank');if(!w){toast('Permite las ventanas emergentes para imprimir.');return}w.document.write('<p style="font-family:sans-serif">Preparando billetes…</p>');
 let qs;try{await loadQR();qs=L.map(b=>{const q=qrcode(0,'L');q.addData(bqURL(b.id));q.make();return q.createSvgTag({cellSize:1,margin:0,scalable:true})})}catch(e){w.close();toast('No se pudieron crear los QR. Revisa tu conexión.');return}
 const base=location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'');
 /* el QR va dentro del recuadro «QR» de la imagen del billete (x 821-891, y 344-415 de 900×426) */
 const pic=v=>{const im=bcf(v).img;return !(typeof okUrl==='function'&&okUrl(im))&&BTN.includes(v)};
 const svgU=(s,i,k)=>s.replace(/id="bcp/g,'id="bcp'+k+i+'_').replace(/url\(#bcp/g,'url(#bcp'+k+i+'_');
 const front=(b,i)=>`<div class="bb">${pic(b.v)?`<img src="${base}img/bill/${b.v}.jpg" alt="">`:svgU(bill(b.v),i,'f')}${pic(b.v)?bqSerSvg(b.v,b.n):''}<div class="qr">${qs[i]}</div><span class="no">${b.id}</span></div>`;
 const back=(b,i)=>b?`<div class="bb bk">${pic(b.v)?`<img src="${base}img/bill/${b.v}b.jpg" alt="">${bqSerSvg(b.v,b.n,1)}`:svgU(bill(b.v),i,'b')}</div>`:'<div class="bb vacio"></div>';
 /* hojas horizontales de 6 (2 columnas × 3 filas): primero los anversos y en la hoja siguiente los reversos, con las columnas en espejo para imprimir a doble cara */
 let pgs='';for(let s=0;s<L.length;s+=6){const G=L.slice(s,s+6);const fr=G.map((b,j)=>front(b,s+j));while(fr.length<6)fr.push('<div class="bb vacio"></div>');
  const bk=[];for(let r=0;r<3;r++){bk.push(back(G[r*2+1],s+r*2+1),back(G[r*2],s+r*2))}pgs+=`<div class="pg">${fr.join('')}</div><div class="pg">${bk.join('')}</div>`}
 const W=135,H=(W*426/900).toFixed(2);
 w.document.open();w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Billetes con QR</title><style>@page{size:A4 landscape;margin:5mm}*{box-sizing:border-box}body{font-family:system-ui,sans-serif;margin:0}.pg{width:287mm;height:200mm;display:grid;grid-template-columns:repeat(2,${W}mm);grid-template-rows:repeat(3,${H}mm);gap:4mm 8mm;justify-content:center;align-content:center;page-break-after:always;break-after:page}.pg:last-child{page-break-after:auto;break-after:auto}.bb{position:relative;width:${W}mm;height:${H}mm;outline:1px dashed #aaa;overflow:hidden}.bb.vacio{outline:0}.bb svg.ser{position:absolute;inset:0;width:100%;height:100%}.bb img,.bb svg.bill{position:absolute;inset:0;width:100%;height:100%;display:block}.qr{position:absolute;left:${(821/900*100).toFixed(3)}%;top:${(344/426*100).toFixed(3)}%;width:${(70/900*100).toFixed(3)}%;height:${(71/426*100).toFixed(3)}%;background:#fff;padding:0.45%}.qr svg{width:100%;height:100%;display:block}.no{position:absolute;right:${((900-891)/900*100).toFixed(2)}%;top:${(331/426*100).toFixed(2)}%;font-size:5.5px;color:#333;background:#ffffffcc;padding:0 2px;border-radius:2px}.bar{padding:10px 14px;text-align:center;font-size:14px;line-height:1.5}.bar button{font:inherit;padding:8px 16px;border:0;border-radius:8px;background:#1f6f43;color:#fff;margin-right:8px}@media print{.bar{display:none}}@media screen{body{background:#ddd}.pg{background:#fff;margin:10px auto;box-shadow:0 2px 8px #0003}}</style></head><body><div class="bar"><button onclick="print()">Imprimir</button>${L.length} billetes en ${Math.ceil(L.length/6)*2} hojas (anverso y reverso).<br>Imprime en <b>A4 horizontal</b>, a <b>doble cara</b>, volteando por el <b>borde corto</b>, y en tamaño real (100 %, sin «ajustar a la página»).</div>${pgs}</body></html>`);w.document.close()}
/* botones Cerrar (data-act=close) dentro de cualquier ventana */
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('dialog [data-act="close"]');if(x){e.preventDefault();x.closest('dialog').close()}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bq]');if(!b)return;const k=b.dataset.bq,c=b.dataset.c;
 if(k==='scan')bqScan();else if(k==='adm')bqAdmOpen();else if(k==='cod'){const v=($('#bqCod')||{}).value;if(v)bqOpen(v)}
 else if(k==='emi')bqEmit(b);else if(k==='ver')bqVer(b.dataset.l);else if(k==='prn')bqPrint(b.dataset.l);else if(k==='abr')bqOpen(c);
 else if(k==='reu'){if(!confirm('¿Habilitar de nuevo este billete? Quedará sin dueño y se podrá registrar otra vez.'))return;(async()=>{await bqLoad();if(await bqReuse([c])){toast('Billete habilitado de nuevo.');bqOpen(c)}})()}
 else if(k==='delall')bqDelAll(b);
 else if(k==='reuall'){const L=(BQL||[]).filter(x=>(x.R&&x.R.cob)||x.anulado);if(!L.length||!confirm('¿Habilitar de nuevo '+L.length+' billetes cobrados o anulados? Quedarán sin dueño para volver a usarlos.'))return;b.disabled=true;bqReuse(L.map(x=>x.id)).then(ok=>{b.disabled=false;if(ok){toast(L.length+' billetes habilitados de nuevo.');bqAdmOpen()}})}
 else if(['reg','cob','rea','anu','dar','dep'].includes(k))bqDo(k,c,b)});
/* ---------- álbum digital: 160 figuritas. Las páginas (albpag) y las figuritas (albfig) están en la base de datos, solo para quienes tienen cuenta ----------
   albcfg/x: precios, si está abierto y qué figuritas ya tienen imagen (f:{número:fecha}). albm/{conquistador}: c = cuántas tiene de cada número, p = pegadas, g = gastado por periodo */
const ALS=[[1,60.8,69,12.5,25.2],[1,73.5,69,12.6,25.2],[2,13.2,18.3,12.6,25.2],[2,25.9,18.3,12.6,25.3],[2,7.7,72.7,15.9,18.8],[2,54.8,18.2,11.9,25.3],[2,68.8,18.3,11.9,25.2],[2,82.8,18.2,11.9,25.3],[2,54.8,47.2,11.9,25.2],[2,68.8,47.2,11.9,25.2],[2,82.8,47.2,11.9,25.2],[2,51.3,76,16.4,18.8],[2,68,76.1,16.8,18.8],[3,7.1,8.7,11.9,25.2],[3,21.1,8.7,11.9,25.2],[3,35.2,8.7,11.9,25.2],[3,7.1,37.6,11.9,25.2],[3,21.1,37.6,11.9,25.2],[3,7,66.5,11.9,25.2],[3,21.1,66.5,11.9,25.2],[3,53.1,9,11.9,25.2],[3,67.1,9,11.9,25.2],[3,81.1,9,11.9,25.2],[3,53.2,37.6,11.9,25.2],[3,67.2,37.6,11.9,25.2],[3,53.1,66.4,11.9,25.2],[4,7.1,8.7,11.9,25.2],[4,21.1,8.7,11.9,25.2],[4,35.2,8.7,11.9,25.2],[4,6.8,47.2,11.9,25.2],[4,20.7,47.2,11.9,25.2],[4,12.1,75.8,15.9,18.8],[4,53.1,9,11.9,25.2],[4,67.1,9,11.9,25.2],[4,81.1,9,11.9,25.2],[4,53.2,37.6,11.9,25.2],[4,67.2,37.6,11.9,25.2],[4,81.1,37.6,11.9,25.2],[4,53.1,66.4,11.9,25.2],[5,31.5,6.9,15.9,18.8],[5,3.5,29.2,13.2,19],[5,18.9,29.2,13.2,19],[5,34.3,29.1,13.2,18.9],[5,3.5,51.7,13.2,18.9],[5,18.9,51.6,13.2,18.9],[5,34.3,51.5,13.2,19],[5,3.5,74,13.2,18.9],[5,18.9,74,13.2,18.9],[5,34.2,73.8,13.2,19],[5,52.7,6.8,15.9,18.8],[5,52.6,29.2,13.2,19],[5,68,29.2,13.2,19],[5,83.4,29.1,13.2,18.9],[5,52.6,51.7,13.2,18.9],[5,68,51.6,13.2,18.9],[5,83.4,51.5,13.2,19],[5,52.6,74,13.2,18.9],[5,67.9,74,13.2,18.9],[5,83.4,73.8,13.2,19],[6,31.5,6.9,15.9,18.8],[6,3.5,29.2,13.2,19],[6,18.9,29.2,13.2,19],[6,34.3,29.1,13.2,18.9],[6,3.5,51.7,13.2,18.9],[6,18.9,51.7,13.2,18.9],[6,34.3,51.5,13.2,19],[6,3.5,74,13.2,18.9],[6,18.9,74,13.2,18.9],[6,34.2,73.7,13.2,19],[6,52.7,6.8,15.9,18.8],[6,52.6,29.2,13.2,19],[6,68,29.2,13.2,19],[6,83.4,29.1,13.2,18.9],[6,52.6,51.7,13.2,18.9],[6,68,51.7,13.2,18.9],[6,83.4,51.5,13.2,19],[6,52.6,74,13.2,18.9],[6,67.9,74,13.2,18.9],[6,83.4,73.7,13.2,19],[7,31.5,6.9,15.9,18.8],[7,3.5,29.2,13.2,19],[7,18.9,29.2,13.2,19],[7,34.3,29.1,13.2,18.9],[7,3.5,51.7,13.2,18.9],[7,18.9,51.6,13.2,18.9],[7,34.3,51.5,13.2,19],[7,3.5,74,13.2,18.9],[7,18.9,74,13.2,18.9],[7,34.3,74,13.2,18.9],[7,52.7,6.8,15.9,18.8],[7,52.5,29.2,13.2,19],[7,68,29.2,13.2,19],[7,83.4,29.1,13.2,18.9],[7,52.6,51.7,13.2,18.9],[7,68,51.6,13.2,18.9],[7,83.4,51.5,13.2,19],[7,52.6,74,13.2,18.9],[7,67.9,74,13.2,18.9],[7,83.4,73.8,13.2,19],[8,31.5,6.9,15.9,18.8],[8,3.5,29.2,13.2,19],[8,18.9,29.2,13.2,19],[8,34.3,29.1,13.2,18.9],[8,3.5,51.7,13.2,18.9],[8,18.9,51.6,13.2,18.9],[8,34.3,51.5,13.2,19],[8,3.5,74,13.2,18.9],[8,18.9,74,13.2,18.9],[8,34.3,74,13.2,18.9],[8,67.6,17.2,13.2,19],[8,83.1,17.4,13.2,19],[8,67.7,39.8,13.2,18.9],[8,83.2,39.9,13.2,19],[8,67.6,62.1,13.2,18.9],[8,83.2,62.3,13.2,19],[9,4,7,15.9,19.7],[9,4,27.2,15.9,19.6],[9,22.1,15.4,15.9,18.8],[9,3.8,49.7,15.9,18.9],[9,22.1,45.4,15.9,18.8],[9,4,71.6,15.9,18.8],[9,22.1,67.8,11.9,25.2],[9,35.8,67.7,11.9,25.2],[9,53.4,7.9,15.9,18.8],[9,77,8.2,15.9,18.8],[9,73.2,30.8,15.9,18.8],[9,56.9,32.1,11.9,25.2],[9,55.8,62.5,15.9,18.8],[9,78.2,56,11.9,25.2],[10,4,8,15.9,19.3],[10,3.9,27.7,15.9,20.2],[10,22.3,8,15.9,19.3],[10,22.3,27.7,15.9,20.2],[10,12.6,51.3,15.9,19.6],[10,12.6,71.3,15.9,19.9],[10,31,51.3,15.9,19.7],[10,31,71.4,15.9,19.7],[10,52,6.2,13.2,19],[10,67.4,6.2,13.2,19],[10,82.9,6,13.2,19],[10,52,28.4,13.2,18.9],[10,52,50.5,13.2,19],[10,67.4,50.5,13.2,18.9],[10,52,72.6,13.2,18.9],[10,67.5,72.6,13.2,18.9],[10,82.8,72.4,13.2,19],[11,4.5,9,13.2,19],[11,19.9,9,13.2,19],[11,35.4,8.8,13.2,19],[11,4.5,31.1,13.2,18.9],[11,19.9,31,13.2,19],[11,35.5,36.2,13.2,19],[11,4.5,53.3,13.2,19],[11,19.9,53.3,13.2,18.9],[11,4.5,75.4,13.2,18.9],[11,19.9,75.4,13.2,18.9],[11,54.6,8.9,15.9,18.8],[11,77,27.6,15.9,18.8],[11,54.6,45.9,15.9,18.8],[11,77.5,62.1,15.9,18.8]]; /* por figurita: hoja, izquierda, arriba, ancho, alto (en % de la hoja) */
const ALSEC=[[1,'Bienvenida'],[3,'Historia'],[6,'Directiva'],[14,'Instructores'],[21,'Consejeros'],[30,'Club Elohim'],[33,'Unidades del club'],[40,'Gaviotas'],[50,'Tigres'],[60,'Lobos'],[70,'Pumas'],[80,'Cisnes'],[90,'Panteras'],[100,'Leopardos'],[110,'Clases'],[116,'Libros del año'],[124,'Cosas del club'],[130,'Pioneros del club'],[138,'Directores'],[157,'Recuerdos']];
const albSec=n=>n===152?'Directores de Elohim':ALSEC.filter(x=>x[0]<=n).pop()[1];
const albN=n=>'N.º '+String(n).padStart(2,'0');
/* cromadas: escudos, directiva, instructores, Elohim, unidades, consejeros de cada unidad y clases. Súper cromadas: pioneros del club. Si cambian, cambiar también las listas de firestore.rules (una) */
const ALCRO=new Set([[5,11],[14,20],[30,39],[41,42],[51,53],[61,62],[71,71],[81,82],[91,94],[101,102],[110,115]].flatMap(([d,h])=>Array.from({length:h-d+1},(_,i)=>d+i))),ALSUP=new Set([130,131,132,133,134,135,136,137]);
const albTipo=n=>ALSUP.has(n)?2:ALCRO.has(n)?1:0;
const albCr=n=>albTipo(n)>0,albSu=n=>albTipo(n)===2;
const albCl=n=>['','cr','cr su'][albTipo(n)],albCm=n=>['','crm','crm sum'][albTipo(n)];
const albTag=n=>['',' <span class="crt">&#10022; Cromada</span>',' <span class="crt sut">&#9733; Súper cromada</span>'][albTipo(n)];
const albA=()=>admin||can('director');
/* fondos de la pantalla del sobre: n = normales, c = cromadas, s = súper cromadas. La imagen propia (6) se guarda en albfon/{n|c|s} */
const ALFON=['Cromado plateado','Dorado cromado','Arcoíris metálico','Azul noche','Verde del club'],ALFOD={n:4,c:1,s:2},ALFOT={n:'Sobre y figuritas normales',c:'Cuando sale una cromada',s:'Cuando sale una súper cromada'},ALFU={};
const albFoG=k=>albSu(k)?'s':albCr(k)?'c':'n',albFoU=g=>{const o=ALFU[g];return o&&o.k===n0(albC().fot[g])?o.u:''};
function albFo(g,n){const k=n||albC().fo[g],u=k===6?albFoU(g):'';return `<i class="fo fo${k}" data-f="${g}" aria-hidden="true"${u?` style="background-image:url(${u})"`:''}></i>`}
async function albFoCar(raiz){for(const e of raiz?raiz.querySelectorAll('.fo6'):[]){const g=e.dataset.f,k=n0(albC().fot[g]);let u=albFoU(g);if(!u)try{const x=k?await albImg('albfon/'+g,k):null;if(x&&x.d){u=URL.createObjectURL(await (await fetch(x.d)).blob());ALFU[g]={k,u}}}catch(_){}
 if(u)e.style.backgroundImage=`url(${u})`;else{e.classList.remove('fo6');e.classList.add('fo'+ALFOD[g])}}}
function albFoPon(g){const d=$('#alOv');d.querySelectorAll(':scope>.fo').forEach(e=>e.classList.toggle('on',e.dataset.f==='n'||e.dataset.f===g));d.classList.toggle('fcl',[1,2,3,6].includes(albC().fo[g]))}
const albNo=(c,g)=>{const n=n0((c.so||{})[g]);return n>=1&&n<=6?n:0};
const albC=()=>{const c=(S.albcfg||[]).find(x=>x.id==='x')||{};return {on:!!c.on,ps:n0(c.ps)||100,k:n0(c.k)||4,pd:n0(c.pd)||150,cr:Math.max(1,n0(c.cr)||5),pc:n0(c.pc)||250,sr:Math.max(1,n0(c.sr)||10),px:n0(c.px)||300,so:{ap:albNo(c,'ap')||(n0(c.snd)===1?1:2),fi:albNo(c,'fi')||1,cr:albNo(c,'cr')||1},vo:Object.fromEntries(['ap','fi','cr'].map(g=>[g,Math.min(200,Math.max(20,n0((c.vo||{})[g])||100))])),sot:c.sot||{},son:c.son||{},fo:Object.fromEntries(Object.keys(ALFOD).map(g=>{const v=n0((c.fo||{})[g]);return [g,v>=1&&v<=6?v:ALFOD[g]]})),fot:c.fot||{},pg:n0(c.pg),f:c.f||{},solo:Array.isArray(c.solo)?c.solo:[]}};
/* ¿puede comprar este conquistador? 'solo' = venta de prueba para algunos; vacío = para todos */
/* sorteo sin repetir dentro del sobre: una cromada pesa 1/cr y una súper 1/sr, o sea que salen esas veces menos que una normal */
const albPeso=n=>[1,1/albC().cr,1/albC().sr][albTipo(n)];
const albAzar=(L,k)=>L.map(n=>[-Math.log(1-Math.random())/albPeso(n),n]).sort((x,y)=>x[0]-y[0]).slice(0,k).map(x=>x[1]);
/* lo que cuesta elegir una: las cromadas tienen su propio precio */
const albCu=n=>[albC().pd,albC().pc,albC().px][albTipo(n)];
const albAb=m=>{const c=albC();return c.on&&!!m&&(!c.solo.length||c.solo.includes(m.id))};
const albHay=()=>Object.entries(albC().f).filter(x=>n0(x[1])).map(x=>+x[0]).filter(n=>n>=1&&n<=160).sort((a,b)=>a-b);
const albDe=m=>(m&&(S.albm||[]).find(a=>a.id===m.id))||{};
const albPeg=a=>Object.keys(a.p||{}).filter(n=>(a.p||{})[n]);
const albTen=a=>Object.keys(a.c||{}).filter(n=>n0((a.c||{})[n])>0);
/* imágenes: primero lo guardado en el equipo, y solo si cambió se baja de nuevo */
const ALI={};
function albImg(ruta,t){const k=ruta+'|'+t;if(ALI[k])return ALI[k];return ALI[k]=(async()=>{const r=db.doc(ruta);let d=null;try{const x=await r.get({source:'cache'});if(x.exists)d=x.data()}catch(e){}
 if(!d||n0(d.t)<t){const x=await r.get();d=x.exists?x.data():null}return d})().catch(e=>{delete ALI[k];return null})}
const albFig=n=>albImg('albfig/'+n,n0(albC().f[n]));
const albAng=()=>albG?albVert()&&!albR:matchMedia('(max-width:760px)').matches;
const albSeq=()=>albAng()?[...Array(23)].map((_,i)=>i+1).concat(0):[...Array(12)].map((_,i)=>i*2);
let albH=1;
/* pasar la hoja: suena y la hoja gira. Se copia la hoja vieja encima, se dibuja la nueva debajo y se anima la copia */
let albVu=0;
function albVuelta(solo){const sp=$('#alSp'),cl=()=>{const c=$('#alSp').cloneNode(true);c.removeAttribute('id');return c},ang=albAng(),pos=()=>albSeq().indexOf(ang?albH:albH-albH%2),k0=sp&&sp.dataset.k+'|'+sp.style.transform,p0=albVu.p,v=$('#alV');document.querySelectorAll('.alvu').forEach(e=>e.remove());
 if(!sp||!v||solo||albQuieto()||albZ>1||p0==null){renderAlb();albVu={p:pos()};const s=$('#alSp');if(s&&k0&&s.dataset.k+'|'+s.style.transform!==k0)albSon('hoja');return}
 const vieja=cl();renderAlb();const p1=pos();albVu={p:p1};if($('#alSp').dataset.k+'|'+$('#alSp').style.transform===k0)return;const ad=p1>p0,o=document.createElement('div'),yo=albVu;o.className='alvu';o.inert=true;const caja=(cls,c,der)=>{const e=document.createElement('div');e.className=cls;if(der!=null){c.style.width='200%';c.style.marginLeft=der?'-100%':'0'}e.append(c);return e};
 if(ang)o.append(caja('hq',vieja));else{o.append(caja('hq iq',vieja.cloneNode(true),false),caja('hq de',vieja,true))}
 v.append(o);albSon('hoja');
 Promise.race([albImg('albpag/'+(albH>>1),albC().pg),new Promise(r=>setTimeout(r,280))]).then(()=>new Promise(r=>setTimeout(r,25))).then(async()=>{if(albVu!==yo||!o.isConnected){o.remove();return}const l=document.createElement('div');l.className='hl'+(ang?' una':ad?'':' iz');
  if(ang){if(ad){l.append(o.firstChild);l.firstChild.className='hf'}else l.append(caja('hf',cl()))}
  else{const fr=o.children[ad?1:0];fr.className='hf';l.append(fr,caja('hf at',cl(),!ad))}
  o.append(l);const K=[{transform:'rotateY(0deg)'},{transform:'rotateY('+(ad||ang?-180:180)+'deg)'}];if(ang&&!ad)K.reverse();
  await l.animate(K,{duration:ang?430:520,easing:'cubic-bezier(.45,.05,.4,1)',fill:'forwards'}).finished.catch(()=>{});o.remove()})}
function albIr(n){const s=ALS[n-1];albVu={p:albSeq().indexOf(albAng()?albH:albH-albH%2)};albH=s[0]*2+(s[1]>49.9?1:0);albVuelta();const v=$('#alV');if(v&&!albG)v.scrollIntoView({block:'nearest',behavior:'smooth'})}
function albPaso(d){const q=albSeq(),h0=albAng()?albH:albH-albH%2,i=q.indexOf(h0),j=i+d;if(j<0||j>=q.length)return;albVu={p:i};albH=q[j];albVuelta()}
/* escribe un pedazo de la página solo si cambió */
function albPon(e,html){if(!e||e.dataset.h===html)return false;e.dataset.h=html;e.innerHTML=html;return true}
function renderAlb(){const s=$('#v-album');if(!s||location.hash!=='#album')return;const box=$('#alBox');if(!box)return;
 const c=albC(),ad=albA(),m=ad?null:actor(),a=albDe(m),hay=albHay(),peg=new Set(albPeg(a).map(Number)),ten=new Set(albTen(a).map(Number)),sin=[...ten].filter(n=>!peg.has(n)).sort((x,y)=>x-y),rep=[...ten].reduce((t,n)=>t+Math.max(0,n0(a.c[n])-1),0);
 if(albSel&&!sin.includes(albSel))albSel=0;
 const ang=albAng(),q=albSeq(),h0=ang?albH:albH-albH%2,pos=Math.max(0,q.indexOf(h0)),hoja=h0>>1,lado=h0%2;
 const abierto=albAb(m)&&hay.length>=c.k,pre=albPrem(m).length;
 if(!$('#alTop'))box.innerHTML='<div id="alTop"></div><div id="alHost"></div><details class="panel mt" id="alLs"><summary></summary><div class="alls"></div></details>';
 let top='';
 if(m){top=`<div class="alst"><div><b>${peg.size}</b><span>pegadas de 160</span></div><div><b>${sin.length}</b><span>por pegar</span></div><div><b>${rep}</b><span>repetidas</span></div><div><b>${dispo(m)}</b><span>pioneros digitales</span></div></div><div class="track alpr"><i style="width:${peg.size/160*100}%"></i></div>
  ${peg.size>=160?'<div class="aviso"><b>&#127942; ¡Completaste el álbum!</b> '+(a.prem?'Ya recibiste tu premio.':'Avísale a la directiva para canjear tu premio.')+'</div>':''}
  <div class="acts">${abierto?`<button type="button" class="pri" data-al="sobre">&#127873; Comprar un sobre: ${albFalta(c.k)} por ${c.ps} pioneros</button>`:'<p class="note">&#9203; Los sobres todavía no están a la venta. Mientras tanto, puedes mirar el álbum.</p>'}${sin.length?`<button type="button" data-al="irpegar" data-n="${sin[0]}">Ir a pegar (${sin.length})</button>`:''}</div>
  <div class="panel tinted mt alcj"><div><h3>Canjear sobre de figuritas</h3><p>${pre?`<b>¡Tienes ${pre} ${pre===1?'sobre ganado':'sobres ganados'}!</b> ${abierto?'Ábrelo cuando quieras.':'Podrás abrirlo cuando empiece la venta.'}`:'Responde la pregunta del <b>reto del día</b>: en días sorpresa, quien acierta gana un sobre gratis.'}</p></div>${pre?`<button type="button" class="pri" data-al="canjear"${abierto?'':' disabled'}>Canjear sobre</button>`:`<button type="button" onclick="location.hash='#inicio';setTimeout(()=>document.querySelector('#qDay').scrollIntoView({block:'center',behavior:'smooth'}),300)">Ir al reto del día</button>`}</div>${albCamPanel(m)}`}
 else if(ad)top=`<div class="panel tinted"><h3 style="margin:0">Figuritas cargadas: ${hay.length} de 160</h3><p class="note">Toca un número del álbum para ponerle su figurita, o sube muchas juntas: cada archivo debe llamarse como su número (por ejemplo 45.jpg).</p>
  <div class="form alcf"><label>Precio del sobre<input type="number" id="alPs" min="1" value="${c.ps}"></label><label>Figuritas por sobre<input type="number" id="alK" min="1" max="10" value="${c.k}"></label><label>Precio por elegir una normal<input type="number" id="alPd" min="1" value="${c.pd}"></label><label>Precio por elegir una cromada<input type="number" id="alPc" min="1" value="${c.pc}"></label><label>Precio por elegir una súper cromada<input type="number" id="alPx" min="1" value="${c.px}"></label><label>Cromadas: ¿cuántas veces más difíciles?<input type="number" id="alCr" min="1" max="50" value="${c.cr}"></label><label>Súper cromadas: ¿cuántas veces más difíciles?<input type="number" id="alSr" min="1" max="50" value="${c.sr}"></label></div>
  <div class="form alcf"><label>Venta de figuritas<select id="alOn"><option value="0"${c.on?'':' selected'}>Cerrada</option><option value="1"${c.on&&c.solo.length?' selected':''}>Solo para prueba (1 o 2 conquistadores)</option><option value="2"${c.on&&!c.solo.length?' selected':''}>Abierta para todos</option></select></label><label id="alSoL"${c.on&&c.solo.length?'':' hidden'}>¿Para quién?<select id="alSo"><option value="">Elige un conquistador</option>${S.miembros.filter(x=>!x.inactivo||c.solo.includes(x.id)).slice().sort((x,y)=>x.nombre.localeCompare(y.nombre)).map(x=>`<option value="${h(x.id)}"${c.solo[0]===x.id?' selected':''}>${h(x.nombre)}</option>`).join('')}</select></label><label id="alSo2L"${c.on&&c.solo.length?'':' hidden'}>¿Con quién prueba los intercambios? (opcional)<select id="alSo2"><option value="">Nadie</option>${S.miembros.filter(x=>!x.inactivo||c.solo.includes(x.id)).slice().sort((x,y)=>x.nombre.localeCompare(y.nombre)).map(x=>`<option value="${h(x.id)}"${c.solo[1]===x.id?' selected':''}>${h(x.nombre)}</option>`).join('')}</select></label></div>
  <div class="acts"><button type="button" class="pri" data-al="cfg">Guardar</button><label class="btnf">&#11014;&#65039; Subir varias figuritas<input type="file" id="alMul" accept="image/*" multiple hidden></label>${admin?'<button type="button" data-al="demo">&#127873; Ver cómo se abre un sobre</button>':''}</div><p class="note" id="alMs"></p>
  ${admin?albFoPan(c)+albSoPan(c):''}
  <details id="alDiD"><summary>Días del reto que regalan un sobre</summary><div id="alDi"><p class="note">Cargando…</p></div></details>
  <details><summary>Avance de los conquistadores</summary><div class="list" style="margin-top:8px">${S.miembros.map(x=>[x,albDe(x)]).filter(x=>albTen(x[1]).length).sort((x,y)=>albPeg(y[1]).length-albPeg(x[1]).length).map(([x,y])=>{const p=albPeg(y).length;return `<div class="file n"><div><strong>${h(x.nombre)}</strong><small>${p} pegadas de 160${y.prem?' · premio entregado':''}</small></div>${p>=160&&!y.prem?`<button type="button" class="sm" data-al="prem" data-id="${h(x.id)}">Premio entregado</button>`:''}${admin?`<button type="button" class="sm" data-al="vaciar" data-id="${h(x.id)}">Quitar sus figuritas</button>`:''}</div>`}).join('')||empty('Todavía nadie tiene figuritas.')}</div></details></div>`;
 else top='<p class="note">Los conquistadores consiguen las figuritas con sus pioneros.</p>';
 {const e=$('#alTop'),ae=document.activeElement,esc=ae&&e.contains(ae)&&/INPUT/.test(ae.tagName)&&(ae.type==='number'||ae.type==='date');if(!esc&&albPon(e,top)){albCarga(e);const d=$('#alDiD');if(d)d.addEventListener('toggle',()=>{if(d.open)albDias()})}}
 const et=ang?(h0===1?'Portada':h0===0?'Contraportada':'Página '+(h0-1)):(hoja?'Páginas '+(hoja*2-1)+' y '+hoja*2:'Portada y contraportada'),da=pos?'':' disabled',ds=pos<q.length-1?'':' disabled';
 const sc=ALSEC.filter(([n])=>ALS[n-1][0]===hoja&&(!ang||(ALS[n-1][1]>49.9?1:0)===lado)).map(x=>x[1]).slice(0,2).join(' y ')||(()=>{const i=ALS.findIndex(p=>p[0]===hoja&&(!ang||(p[1]>49.9?1:0)===lado));return i<0?et:albSec(i+1)})();
 /* en la página o en la ventana grande: el mismo álbum */
 const host=$('#alHost'),big=$('#alBig'),spr='<div class="alv" id="alV"><div class="alsp" id="alSp"></div></div>';
 if(albG){if(!big.querySelector('#alV')){host.innerHTML='';big.innerHTML=`<div class="algr"><div class="algi"><div class="algv">${spr}</div><div class="altr" id="alTr"></div><div class="algt"></div></div></div>`}
  const gv=big.querySelector('.algv');big.querySelector('.algr').classList.toggle('gir',albR&&albVert());gv.classList.toggle('una',ang);gv.style.setProperty('--z',albZ);
  albPon(big.querySelector('.algt'),`<button type="button" class="alvo" data-al="chico" aria-label="Volver">&#8592;</button><div class="alnb"><button type="button" class="alfl" data-al="ant"${da} aria-label="Página anterior">&lsaquo;</button><b><span>${h(sc)}</span>${sc===et?'':`<small>${et}</small>`}</b><button type="button" class="alfl" data-al="sig"${ds} aria-label="Página siguiente">&rsaquo;</button></div><div class="alhe"><button type="button" data-al="mudo" aria-label="${albMudo()?'Activar el sonido':'Silenciar'}">${albMudo()?'&#128263;':'&#128266;'}</button><button type="button" data-al="zm"${albZ>1?'':' disabled'} aria-label="Alejar">&minus;</button><button type="button" data-al="zp"${albZ<3?'':' disabled'} aria-label="Acercar">+</button>${albVert()?`<button type="button" data-al="gira" aria-label="${albR?'Ver una página':'Girar para ver las dos páginas'}">&#8635; ${albR?'1 pág.':'2 págs.'}</button>`:''}</div>`)}
 else{if(!host.querySelector('#alV')){big.innerHTML='';host.innerHTML=`<div class="pills alix"></div><div class="alnav"></div>${spr}<div class="acts" style="justify-content:center;margin-top:10px"><button type="button" data-al="grande">&#9974; Ver el álbum en grande</button><button type="button" data-al="mudo" class="alm"></button></div><div class="altr" id="alTr"></div>`}
  albPon(host.querySelector('.alm'),albMudo()?'&#128263; Activar sonido':'&#128266; Silenciar');
  albPon(host.querySelector('.alix'),ALSEC.map(([n,t])=>`<button type="button" class="pill${ALS[n-1][0]===hoja&&(!ang||(ALS[n-1][1]>49.9?1:0)===lado)?' on':''}" data-al="ir" data-n="${n}">${h(t)}</button>`).join(''));
  albPon(host.querySelector('.alnav'),`<button type="button" data-al="ant"${da} aria-label="Página anterior">&lsaquo; Anterior</button><b>${et}</b><button type="button" data-al="sig"${ds} aria-label="Página siguiente">Siguiente &rsaquo;</button>`)}
 /* la hoja: si es la misma, solo cambian los recuadros que cambiaron */
 const sp=$('#alSp'),key=hoja+'|'+c.pg;sp.classList.toggle('med',ang);sp.style.transform=ang&&lado?'translateX(-50%)':'';
 if(sp.dataset.k!==key){sp.dataset.k=key;sp.innerHTML=`<img class="alpg" alt="Álbum del club">`+ALS.map((p,i)=>[i+1,p]).filter(x=>x[1][0]===hoja).map(([n,p])=>`<button type="button" class="alsl" data-al="n" data-n="${n}" style="left:${p[1]}%;top:${p[2]}%;width:${p[3]}%;height:${p[4]}%"></button>`).join('');
  const pg=sp.firstChild;albImg('albpag/'+hoja,c.pg).then(d=>{if(d&&d.d)pg.src=d.d})}
 sp.querySelectorAll('.alsl').forEach(e=>{const n=+e.dataset.n,im=ad?hay.includes(n):peg.has(n)||albNue===n,tg=!im&&ten.has(n),t=im?n0(c.f[n]):0;
  e.classList.toggle('ok',im);e.classList.toggle('cr',im&&albCr(n));e.classList.toggle('su',im&&albSu(n));e.classList.toggle('tg',tg);e.classList.toggle('sel',tg&&albSel===n);e.tabIndex=ang&&(ALS[n-1][1]>49.9?1:0)!==lado?-1:0;e.setAttribute('aria-label',`Figurita ${n}, ${albSec(n)}: ${ad?(im?'cargada':'sin imagen'):im?'pegada':tg?'lista para pegar':'te falta'}`);
  if(im){if(!e.querySelector('img')||(e.dataset.t&&+e.dataset.t!==t)){e.innerHTML='<img alt="">';const g=e.firstChild;albFig(n).then(d=>{if(d&&d.d)g.src=d.d})}e.dataset.t=t}
  else{const x=tg?'<i class="almas">+</i>':'';if(e.innerHTML!==x)e.innerHTML=x;delete e.dataset.t;e.classList.remove('pum')}});
 /* bandeja: lo que falta pegar */
 const tr=$('#alTr'),sinV=sin.filter(n=>n!==albNue);if(albPon(tr,sinV.length?`<p>${albG?'Por pegar: '+sinV.length:'Arrastra cada figurita a su recuadro, o toca el + de su recuadro:'}</p><div class="altrl">${sinV.map(n=>`<button type="button" class="${albCm(n)}" data-al="sel" data-n="${n}" aria-label="Figurita ${n} por pegar"><img alt="" draggable="false">${albN(n)}</button>`).join('')}</div>`:''))tr.querySelectorAll('button').forEach(b=>albFig(+b.dataset.n).then(d=>{if(d&&d.d)b.firstChild.src=d.d}));
 tr.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.n===albSel));
 const ls=$('#alLs');albPon(ls.firstChild,`<b>${ad?'Lista de los 160 números':'Mi lista: qué tengo y qué me falta'}</b>`);albPon(ls.lastChild,ALS.map((_,i)=>{const n=i+1,im=ad?hay.includes(n):peg.has(n),r=m?n0((a.c||{})[n]):0;return `<button type="button" class="${im?'ok':ten.has(n)?'tg':''}" data-al="n" data-n="${n}">${n}${r>1?`<sup>×${r}</sup>`:''}</button>`}).join(''));
 {const nx=q[pos+1];if(nx!=null)setTimeout(()=>albImg('albpag/'+(nx>>1),c.pg),900)}}
/* ventana de una figurita */
async function albVer(n){const c=albC(),ad=albA(),m=ad?null:actor(),a=albDe(m),hay=!!n0(c.f[n]),t=m?n0((a.c||{})[n]):0,peg=m&&(a.p||{})[n],f=$('#edf');
 const cab=`<h3>Figurita ${albN(n)}${albTag(n)}</h3><p class="note" style="margin-top:0">${h(albSec(n))}</p>`;
 if(ad){const d=hay?await albFig(n):null;f.innerHTML=cab+`${d&&d.d?`<div class="${albCr(n)?albCl(n)+' albcr':''}"><img class="albig" src="${d.d}" alt="Figurita ${n}"></div>`:'<p>Todavía no tiene imagen.</p>'}<div class="form"><label>Nombre (opcional)<input id="alNm" value="${h((d&&d.nom)||'')}" placeholder="Ejemplo: Consejera de Gaviotas"></label><label>Imagen<input type="file" id="alFl" accept="image/*"></label></div><div class="acts"><button type="button" data-act="close">Cerrar</button>${hay?`<button type="button" data-al="quitar" data-n="${n}">Quitar imagen</button>`:''}<button type="button" class="pri" data-al="subir" data-n="${n}">Guardar</button></div>`}
 else if(!m){f.innerHTML=cab+'<p>Las figuritas las consiguen los conquistadores con su usuario.</p><div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>'}
 else if(t&&!peg){albPegar(n);return}
 else if(peg){const d=await albFig(n);f.innerHTML=cab+`${d&&d.d?`<div class="${albCr(n)?albCl(n)+' albcr':''}"><img class="albig" src="${d.d}" alt="Figurita ${n}"></div>`:''}${d&&d.nom?`<p><b>${h(d.nom)}</b></p>`:''}<p class="note">Ya la tienes pegada.${t>1?' Tienes '+(t-1)+(t===2?' repetida.':' repetidas.'):''}</p><div class="acts"><button type="button" class="pri" data-act="close">Cerrar</button></div>`}
 else{const q=dispo(m),ab=albAb(m);f.innerHTML=cab+(!hay?'<p>Esta figurita todavía no sale. ¡Muy pronto!</p>':!ab?'<p>Te falta esta figurita. La venta todavía no está abierta.</p>':`<p>Te falta esta figurita. Puedes conseguirla así:</p><div class="alop"><button type="button" class="pri" data-al="una" data-n="${n}"${q<albCu(n)?' disabled':''}><b>Conseguir esta</b><span>${albCu(n)} pioneros, segura</span></button>${albHay().length>=c.k?`<button type="button" data-al="sobre"${q<c.ps?' disabled':''}><b>Abrir un sobre</b><span>${c.ps} pioneros, ${c.k} al azar</span></button>`:''}${ab&&albPu(m)&&albOtros(m,n).some(x=>x.da.length)?`<button type="button" data-al="camb" data-n="${n}"><b>Intercambiar</b><span>Un compañero la tiene repetida</span></button>`:''}</div><p class="note">Tienes ${q} pioneros digitales disponibles.${q<Math.min(albCu(n),c.ps)&&fis(m)?' Tus billetes físicos se depositan en tesorería para usarlos aquí.':''}</p>`)+'<div class="acts"><button type="button" data-act="close">Cerrar</button></div>'}
 if(!$('#ed').open)$('#ed').showModal()}
/* ----- venta, sobres que se rompen y premios del reto del día ----- */
/* albdia/{fecha}: días sorpresa en que acertar la pregunta del día regala un sobre (solo = para quién es, vacío = para todos). Solo se puede consultar un día a la vez */
let ALD={};
function albDia(f){if(ALD[f])return ALD[f].v;const o=ALD[f]={v:undefined};if(db&&(sesM()||myId))db.doc('albdia/'+f).get().then(x=>{o.v=x.exists?x.data():null;if(o.v)renderReto()}).catch(()=>{delete ALD[f]});return undefined}
const albEsDia=(d,m)=>!!d&&(!(d.solo||[]).length||d.solo.includes(m.id));
const albHoyGana=m=>!!m&&albEsDia(albDia(hoy()),m);
/* al responder se vuelve a consultar, por si la directiva agregó el día hace un momento */
async function albGana(m,f){if(!m)return false;try{const x=await Promise.race([db.doc('albdia/'+f).get(),new Promise((_,n)=>setTimeout(n,4000))]);ALD[f]={v:x.exists?x.data():null}}catch(e){}return albEsDia((ALD[f]||{}).v,m)}
/* sobres ganados que todavía no abre: respuestas correctas marcadas con sobre y sin canjear */
const albPrem=m=>{if(!m)return [];const r=albDe(m).r||{};return S.respuestas.filter(x=>x.mid===m.id&&x.ok&&x.sobre&&!r[x.fecha])};
const albFalta=q=>{const n=n0(q);return n+' '+(n===1?'figurita':'figuritas')};
/* el dibujo del sobre: dos mitades iguales recortadas en zigzag, para que se rompa por arriba */
const SOBZ=(()=>{const N=16,p=[];for(let i=0;i<=N;i++)p.push([i/N*100,i%2?12.4:15.6]);const t=p.map(([x,y])=>x.toFixed(2)+'% '+y+'%');return {top:'polygon(0 0,100% 0,'+t.slice().reverse().join(',')+')',bod:'polygon('+t.join(',')+',100% 100%,0 100%)'}})();
const sobCara=()=>`<span class="sofc"><span class="sofb"><i></i><i></i><i></i><i></i><i></i><i></i></span><img src="logo.png" alt=""><b>ÁLBUM EMANUEL</b><small>CONQUIS</small><em>${albFalta(albC().k)}</em></span>`;
const sobDib=cl=>`<span class="sof ${cl||''}">${sobCara()}</span>`;
/* paso 1: preguntar bonito. gr = canjear un sobre ganado */
/* en un sobre no vienen dos iguales; las normales salen parejo y las cromadas menos. Mientras más tienes, más repetidas salen */
function albProb(m){const L=albHay(),c=albDe(m).c||{},t=L.filter(n=>n0(c[n])).length,z=l=>l.reduce((s,n)=>s+albPeso(n),0),p=Math.round(z(L.filter(n=>n0(c[n])))/z(L)*100),{cr,sr}=albC();return `<p class="note">${cr>1||sr>1?`Las cromadas son ${cr} veces más difíciles y las súper cromadas, ${sr}.`:'Todas salen con la misma probabilidad.'}${t?` Que una te salga repetida: ${p<1?'menos de 1':p}%.`:''}</p>`}
function albPide(gr){const m=actor(),c=albC();if(!m||!albAb(m)||albHay().length<c.k){toast('La venta todavía no está abierta.');return}const q=dispo(m);
 if(gr&&!albPrem(m).length){toast('No tienes sobres por canjear.');return}
 if(!gr&&q<c.ps){toast('Te faltan '+(c.ps-q)+' pioneros digitales.'+(fis(m)?' Tienes '+fis(m)+' en billetes: deposítalos en tesorería para usarlos aquí.':''));return}
 $('#edf').innerHTML=`<div class="sbq">${sobDib('mini')}<div><h3>${gr?'¿Canjear tu sobre?':'¿Comprar un sobre?'}</h3><p>${gr?`Lo ganaste con el reto del día. Trae ${albFalta(c.k)} al azar.`:`Trae ${albFalta(c.k)} al azar.`}</p>${albProb(m)}${gr?'<p class="sbp"><b>Gratis</b></p>':`<p class="sbp"><b>${c.ps}</b> pioneros</p><p class="note">Tienes ${q} y te quedarán ${q-c.ps}.</p>`}</div></div><div class="acts sbqa"><button type="button" data-act="close">Ahora no</button><button type="button" class="pri" data-al="${gr?'canjeasi':'comprasi'}">${gr?'¡Sí, canjear!':'¡Sí, comprar!'}</button></div>`;
 if(!$('#ed').open)$('#ed').showModal();$('#edf .pri').focus()}
/* paso 2: comprar (sobre o figurita elegida) o canjear; las figuritas quedan guardadas antes de abrir el sobre */
let albOc=false;
async function albCompra(n,gr){const m=actor(),c=albC(),hay=albHay();if(!m||albOc)return;const cu=gr?0:n?albCu(n):c.ps,pr=gr?albPrem(m)[0]:null;
 if(!albAb(m)||(n?!hay.includes(n):hay.length<c.k)){toast('La venta todavía no está abierta.');return}
 if(gr&&!pr)return;if(dispo(m)<cu){toast('Te faltan '+(cu-dispo(m))+' pioneros digitales.');return}
 const L=n?[n]:albAzar(hay,c.k);let antes={};albOc=true;
 const ok=await act(()=>db.runTransaction(async t=>{const r=db.doc('albm/'+m.id),x=await t.get(r),d=x.exists?x.data():{},cc={...(d.c||{})},g={...(d.g||{})},y=g[P]||{},o={};antes={...(d.c||{})};
  L.forEach(k=>cc[k]=n0(cc[k])+1);if(!gr)g[P]={m:n0(y.m)+cu,s:n0(y.s)+(n?0:1),u:n0(y.u)+(n?1:0),f:hoy()};
  if(gr){if((d.r||{})[pr.fecha])throw new Error('Ese sobre ya se canjeó.');o.r={...(d.r||{}),[pr.fecha]:pr.qid};o.ru=pr.fecha;o.rq=pr.qid}
  t.set(r,{...d,mid:m.id,c:cc,p:d.p||{},g,...o,gt:n0(d.gt)+cu,nt:n0(d.nt)+L.length,t:Date.now()})}));albOc=false;if(!ok)return;
 if($('#ed').open)$('#ed').close();albAbrir(L,antes,!n)}
/* ----- sonidos del sobre: se fabrican en el momento, sin archivos. Se pueden silenciar ----- */
const albMudo=()=>ls('club-alb-mudo')==='1';
let alRui=null;
/* tres momentos con 5 sonidos cada uno (y uno propio, el 6). albcfg.so dice cuál suena para todos. albSon(q,i,cual): cual = escuchar uno a propósito */
const ALSND={ap:['Al abrir el sobre',['Papel que se rasga','Energía y destello','Latidos y golpe','Redoble y platillo','Misterio y trompetas'],8],fi:['Cada figurita que sale',['Tan','Tambor','Naipe','Burbuja','Cuerda'],2],cr:['Cuando sale una cromada',['Tan, tan, taaan','Trompetas','Tambores y platillo','Coro','Aplausos'],6]};
const ALSG={carga:'ap',abre:'ap',sale:'fi',repe:'fi',pasa:'fi',croma:'cr',super:'cr',pista:'cr',destello:'cr',sube:'cr',redoble:'cr'};
let ALSB={},alSV=[];
/* el sonido propio: se guarda en albson/{ap|fi|cr} y se deja listo antes de abrir el sobre */
const albDec=d=>{const b=atob(d.slice(d.indexOf(',')+1)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new OfflineAudioContext(1,1,44100).decodeAudioData(u.buffer)};
function albSoBuf(g){const k=n0(albC().sot[g]);if(!k)return Promise.resolve(null);if(ALSB[g]&&ALSB[g].k===k)return ALSB[g].p;const o=ALSB[g]={k};return o.p=albImg('albson/'+g,k).then(x=>x&&x.d?albDec(x.d):null).then(b=>o.buf=b).catch(()=>{if(ALSB[g]===o)delete ALSB[g];return null})}
const albSoPre=()=>Object.keys(ALSND).forEach(g=>{if(albC().so[g]===6)albSoBuf(g)});
const albSoCalla=()=>{alSV.forEach(v=>{try{v.gain.value=0}catch(e){}});alSV=[]};
function albSon(q,i,cual){if(albMudo()&&!cual)return;const G=ALSG[q];let nu=cual||(G?albC().so[G]:1),mio=null;if(nu===6){mio=(ALSB[G]||{}).buf||null;nu=G==='ap'?2:1}try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const c=actx,V=c.createGain();if(c.state==='suspended')c.resume();const t=c.currentTime+.02;V.gain.value=.7*(G?albC().vo[G]/100:1);alSV.push(V);if(alSV.length>8)alSV.shift();{const k=c.createDynamicsCompressor();k.threshold.value=-10;k.ratio.value=12;k.attack.value=.002;k.release.value=.12;const e=c.createGain(),y=c.createWaveShaper(),L=new Float32Array(1025);/* tope suave: aunque se suba el volumen, no se rompe el sonido */for(let j=0;j<1025;j++)L[j]=Math.tanh((j/512-1)*3)*.97;e.gain.value=1/3;y.curve=L;V.connect(k).connect(e).connect(y).connect(c.destination)}
 if(!alRui){alRui=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=alRui.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1}
 const rui=(a,dur,f0,f1,vol,Q)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=alRui;b.type='bandpass';b.Q.value=Q||.8;b.frequency.setValueAtTime(f0,a);b.frequency.exponentialRampToValueAtTime(f1,a+dur);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol,a+Math.min(.006,dur/4));g.gain.exponentialRampToValueAtTime(.0001,a+dur);s.connect(b).connect(g).connect(V);s.start(a,Math.random()*1.2);s.stop(a+dur+.02)};
 const ton=(a,dur,f0,f1,vol,ty)=>{const o=c.createOscillator(),g=c.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f0,a);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,a+dur*.8);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol,a+.008);g.gain.exponentialRampToValueAtTime(.0001,a+dur);o.connect(g).connect(V);o.start(a);o.stop(a+dur+.03)};
 const pum=a=>{ton(a,.3,190,48,.9);rui(a,.07,900,300,.5)};
 /* «tan»: golpe con cuerpo, como de banda, sin campanitas */
 const tan=(a,f,dur,vol,ac)=>{const l=c.createBiquadFilter(),g=c.createGain();l.type='lowpass';l.Q.value=1;l.frequency.setValueAtTime(f*7,a);l.frequency.exponentialRampToValueAtTime(f*2.2,a+dur);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol*.5,a+.012);g.gain.setValueAtTime(vol*.4,a+dur*.35);g.gain.exponentialRampToValueAtTime(.0001,a+dur);[1,1.006,.5].forEach(m=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f*m;o.connect(l);o.start(a);o.stop(a+dur+.03)});l.connect(g).connect(V);if(!ac){ton(a,.2,180,60,.3);rui(a,.06,1100,400,.4)}};
 /* «hin»: un sonido que crece y se corta, para la espera */
 const hin=(a,dur,f0,f1,vol,ty)=>{const o=c.createOscillator(),l=c.createBiquadFilter(),g=c.createGain();o.type=ty||'triangle';o.frequency.setValueAtTime(f0,a);o.frequency.exponentialRampToValueAtTime(f1,a+dur);l.type='lowpass';l.frequency.setValueAtTime(f0*3,a);l.frequency.exponentialRampToValueAtTime(f1*6,a+dur);g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(vol,a+dur*.93);g.gain.linearRampToValueAtTime(.0001,a+dur);o.connect(l).connect(g).connect(V);o.start(a);o.stop(a+dur+.03)};
 /* metal (trompeta), caja, platillo y voces */
 const met=(a,f,dur,vol)=>{const l=c.createBiquadFilter(),g=c.createGain();l.type='lowpass';l.Q.value=2;l.frequency.setValueAtTime(f*1.3,a);l.frequency.linearRampToValueAtTime(f*6,a+.07);l.frequency.exponentialRampToValueAtTime(f*3,a+dur);g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol,a+.035);g.gain.setValueAtTime(vol*.85,a+dur*.7);g.gain.exponentialRampToValueAtTime(.0001,a+dur);[-5,4].forEach(d=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(l);o.start(a);o.stop(a+dur+.03)});l.connect(g).connect(V)};
 const caj=(a,vol)=>{rui(a,.075,2300,1500,vol,.6);ton(a,.06,210,150,vol*.35)},pla=(a,dur,vol)=>{rui(a,dur,7000,4200,vol,.4);rui(a,dur*.6,3800,2600,vol*.6,.5)};
 const voz=(a,f,dur,vol)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(vol,a+dur*.28);g.gain.setValueAtTime(vol,a+dur*.6);g.gain.linearRampToValueAtTime(.0001,a+dur);[[680,1],[1080,.6],[2500,.18]].forEach(([w,k])=>{const b=c.createBiquadFilter(),h=c.createGain();b.type='bandpass';b.Q.value=5;b.frequency.value=w;h.gain.value=k*2;[-9,0,8].forEach(d=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(b);o.start(a);o.stop(a+dur+.03)});b.connect(h).connect(g)});g.connect(V)};
 const fss=()=>{for(let k=0;k<20;k++)rui(t+k*.029,.05,1500+k*230,1900+k*260,.12+k*.014,.7)};
 if(mio&&/^(carga|abre|sale|repe|croma|super)$/.test(q)){/* propio: si al abrir dura poco suena justo al romperse; si es largo, desde que se toca el sobre */const lar=mio.duration>1.8;if(!(q==='carga'&&!lar)){if(q==='abre'&&lar)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=mio;g.gain.value=q==='repe'?.6:1.1;s.connect(g).connect(V);s.start(t);return}}
 if(q==='carga'){
  if(nu===1){/* papel que cruje, cada vez más */for(let k=0;k<34;k++){const x=k/34;rui(t+x*1.82+Math.random()*.04,.03+Math.random()*.05,2500+Math.random()*3500,2000+Math.random()*2500,.3+x*.75,1.2)}}
  else if(nu===3){/* latidos cada vez más seguidos */let x=0;for(let k=0;k<9;k++){const v=.45+k*.06;ton(t+x,.2,150,58,v);rui(t+x,.05,750,300,.45);ton(t+x+.11,.16,120,52,v*.6);x+=.36-k*.034}hin(t,1.9,98,147,.2)}
  else if(nu===4){/* redoble de caja que crece */for(let k=0;k<52;k++){const x=k/52;caj(t+x*1.86+Math.random()*.006,.1+x*x*.75)}hin(t+.6,1.3,73,147,.22)}
  else if(nu===5){/* pasos misteriosos que suben */[110,117,131,139,156,165].forEach((f,k)=>{const z=t+[0,.45,.85,1.18,1.45,1.67][k];tan(z,f,.42-k*.03,.45+k*.04,1);ton(z,.2,95,48,.5)});hin(t,1.9,110,220,.2,'sawtooth')}
  else{/* aspira energía, suelta una onda (buum) y vuelve a crecer */hin(t,.8,220,82,.2,'sawtooth');for(let k=0;k<16;k++)rui(t+k*.045,.07,900+k*120,1300+k*160,.05+k*.022,.8);
   const z=t+.8;ton(z,.8,130,40,.95);rui(z,.6,1500,160,.6,.5);tan(z,110,.7,.4,1);hin(z+.15,.95,82,196,.34,'sawtooth');hin(z+.15,.95,123,294,.24);for(let k=0;k<14;k++)rui(z+.25+k*.06,.08,600+k*170,900+k*220,.06+k*.02,.8)}}
 else if(q==='abre'){const z=t+.61;/* z: el momento exacto del destello */
  if(nu===1){for(let k=0;k<46;k++)rui(t+k*.013,.028,1600+k*82+Math.random()*900,1300+k*82,.28+Math.random()*.4,.9);rui(t,.62,1200,5200,.3,.6);pum(z);rui(z,.5,3000,400,.25,.5)}
  else if(nu===3){fss();pum(z);ton(z,1.1,90,34,.95);rui(z,.9,1800,150,.6,.5);[110,165,220].forEach((f,k)=>tan(z+.01,f,1.1,.36,1))}
  else if(nu===4){for(let k=0;k<17;k++)caj(t+k*.034,.5+k*.025);pum(z);ton(z,.6,110,42,.8);pla(z,1.5,.5);pum(z+.24)}
  else if(nu===5){fss();pum(z);[[0,262,.17],[.17,262,.17],[.34,262,.17]].forEach(([d,f,l])=>met(z+d,f,l,.32));[262,330,392].forEach(f=>met(z+.51,f,1,.22));ton(z+.51,.6,98,46,.6)}
  else{/* la luz corta el sobre (fsss) y se destapa (buum) con un acorde grave y cálido */for(let k=0;k<20;k++)rui(t+k*.029,.05,1500+k*230,1900+k*260,.16+k*.02,.7);hin(t,.6,196,392,.22,'sawtooth');ton(z,.7,120,44,.8);rui(z,.75,4200,260,.42,.5);[131,196,247,330].forEach((f,k)=>tan(z+.02+k*.03,f,1.3,.34,1))}}
 else if(q==='pasa'){rui(t,.24,3200,700,1.6,.5);ton(t+.02,.12,210,120,.18)}
 else if(q==='sale'||q==='repe'){/* repetida: el mismo sonido, más grave y más bajo */const r=q==='repe',f=r?147:[196,220,233,262][(i||0)%4],v=r?(nu>3?.85:.65):1,p=f/196;
  if(nu===2){ton(t,.3,200*p,62*p,.85*v);ton(t,.09,520*p,240*p,.4*v,'triangle');rui(t,.05,1300,500,.7*v)}
  else if(nu===3){[0,.035,.075].forEach((d,k)=>rui(t+d,.03,3300*p+k*500,2300*p,(1+k*.3)*v,.7));rui(t+.11,.09,1700*p,700,1.1*v,.6);ton(t+.11,.1,230*p,120,.35*v)}
  else if(nu===4){ton(t,.13,330*p,820*p,.85*v);if(!r)ton(t+.12,.12,460*p,1050*p,.7*v)}
  else if(nu===5){[[1,.5,.8],[2,.28,.5],[3,.13,.3],[4.01,.07,.2]].forEach(([m,g,l])=>ton(t,l,f*m,f*m,g*v,'triangle'));rui(t,.02,2400,1500,.5*v)}
  else if(r)tan(t,147,.2,.4);else tan(t,f,.45,.6)}
 else if(q==='croma'||q==='super'){const s=q==='super',z=s?t+.54:t;
  if(nu===1){if(!s){tan(t,196,.22,.6);tan(t+.2,196,.22,.6);[196,247,294].forEach((f,k)=>tan(t+.42,f,1.2,.4,k))}
   else{[0,.17,.34].forEach(z=>tan(t+z,196,.2,.6));[262,330,392].forEach((f,k)=>tan(t+.54,f,.42,.36,k));[196,294,392,494].forEach((f,k)=>tan(t+1,f,1.8,.36,k));ton(t+1,1.2,98,65,.3);rui(t+1,1.2,2600,900,.22,.5)}}
  else{if(s){[0,.17,.34].forEach(d=>{pum(t+d);tan(t+d,196,.18,.4,1)});ton(z,1.1,100,44,.7)}const L=s?1.9:1.2;
   if(nu===2){[0,.15,.3].forEach(d=>met(z+d,262,.14,.36));[262,330,392].concat(s?[523]:[]).forEach(f=>met(z+.46,f,L,s?.2:.25));pum(z+.46)}
   else if(nu===3){[0,.13,.26,.33,.4].forEach((d,k)=>{ton(z+d,.25,[150,150,190,190,230][k],60,.75);rui(z+d,.05,1100,400,.55)});pum(z+.56);pla(z+.56,L+.4,.55);if(s)[.8,.95,1.1].forEach(d=>pum(z+d))}
   else if(nu===4){[196,247,294,392].forEach(f=>voz(z,f,L+.8,.16));ton(z,L,98,98,.3,'triangle')}
   else{/* aplausos y barra */const N=s?190:120,T=s?2.8:1.9;for(let k=0;k<N;k++){const d=Math.random();rui(z+d*T,.018+Math.random()*.02,1200+Math.random()*1500,900+Math.random()*900,(.5+Math.random()*.7)*(d<.12?d/.12:1-d*.7),1)}rui(z,T*.9,900,1150,.28,1.4);[196,247,294].forEach((f,k)=>tan(z,f,.9,.26,k))}}}
 else if(q==='pista'){/* golpe hondo de cada pista */const f=[147,175,196][(i||0)%3];ton(t,.7,105,38,.9);rui(t,.35,1300,180,.6,.5);tan(t,f,.8,.42,1);tan(t+.01,f*1.5,.8,.3,1)}
 else if(q==='destello'){hin(t,.5,196,784,.26,'sawtooth');rui(t,.12,2000,3000,.15);for(let k=0;k<10;k++)rui(t+k*.05,.07,1800+k*350,2200+k*400,.08+k*.03,.7)}
 else if(q==='hoja'){/* hoja de libro: roce suave de papel y el golpecito al caer */for(let k=0;k<20;k++){const x=k/20;rui(t+x*.4+Math.random()*.012,.03+Math.random()*.03,3600+Math.random()*1800,3000+Math.random()*1800,.12+x*.3+Math.random()*.1,.8)}rui(t+.4,.15,2700,1300,1.5,.6);rui(t+.4,.07,1500,700,.8,.8);ton(t+.4,.09,210,110,.25)}
 else if(q==='sube'){rui(t,.75,300,2600,.7,1.2);ton(t,.8,82,220,.5,'triangle')}
 else if(q==='redoble'){for(let k=0;k<21;k++){const x=k/21;ton(t+k*.058,.13,105,58,.22+x*.55);rui(t+k*.058,.045,1100,500,.25+x*.5)}}}catch(e){}}
/* paso 3: el sobre cerrado, brilla por detrás, se rompe por arriba y van saliendo las figuritas. demo = la directiva solo mira: no se guarda nada */
let albAnt={};
const albQuieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const albMudoB=()=>`<button type="button" class="sbmu" data-al="mudo" aria-pressed="${albMudo()}" aria-label="${albMudo()?'Activar el sonido':'Silenciar'}">${albMudo()?'&#128263;':'&#128266;'}</button>`;
function albAbrir(L,antes,sobre,demo){const d=$('#alOv');L=L.slice().sort((x,y)=>albTipo(x)-albTipo(y));albAnt={L,antes,lis:false,demo,sobre};albSoPre();const fig=L.map(k=>albFig(k));
 d.innerHTML=`${albFo('n')}${albFo('c')}${albFo('s')}<i class="sblz" aria-hidden="true"></i><div class="sbsc${sobre?'':' una'}"><h3 class="sbt" role="status">${sobre?(demo?'Así se abre un sobre':'¡Aquí está tu sobre!'):'¡La conseguiste!'}</h3><div class="sbm"><div class="sbfin n${L.length}">${L.map(k=>`<figure data-k="${k}"><div class="sbimg"><span class="${albCl(k)}"><img alt="Figurita ${k}"></span></div><figcaption><b>${albN(k)}</b>${albTag(k)}<span class="tag ${n0(antes[k])?'':'ok'}">${n0(antes[k])?'Repetida':'¡Nueva!'}</span></figcaption></figure>`).join('')}</div>${sobre?`<button type="button" class="sob" data-al="romper" aria-label="Abrir el sobre"><i class="sobd"></i>${sobDib('ent')}<span class="sofh" style="--z:${SOBZ.bod}">${sobDib('bod')}</span><span class="sofh" style="--z:${SOBZ.top}">${sobDib('top')}</span></button>`:''}</div><div class="sbca" hidden><i></i></div><p class="sbh">${sobre?'Toca o desliza el sobre para abrirlo':''}</p><div class="acts sbac" hidden></div></div><div class="sbsh" aria-hidden="true"></div>${albMudoB()}`;
 albFoPon('n');albFoCar(d);
 /* la imagen ocupa justo su forma, para que el brillo cromado la cubra exacta */
 d.querySelectorAll('.sbimg img').forEach(im=>im.addEventListener('load',()=>{const r=im.naturalWidth/im.naturalHeight,s=im.parentElement.style;s.width=Math.min(100,r*100)+'%';s.height=Math.min(100,100/r)+'%'}));
 fig.forEach(async(p,i)=>{const x=await p,im=d.querySelectorAll('.sbimg img')[i];if(im&&x&&x.d)im.src=x.d});albAnt.car=Promise.all(fig);
 if(!d.open)d.showModal();if(!sobre){const f=d.querySelector('.sbfin figure'),A=albAnt;if(albCr(L[0])&&!albQuieto()){f.style.visibility='hidden';Promise.race([A.car,new Promise(r=>setTimeout(r,4000))]).then(()=>{if(albAnt!==A||A.lis)return;f.style.visibility='';return albCroma(f,'scale(.2)',()=>d.open&&albAnt===A)}).then(()=>{if(albAnt===A&&d.open&&!A.lis)albFin()})}else{albSon('sale',2);albFin()}}
 else{const s=d.querySelector('.sob');s.focus({preventScroll:true});d.querySelectorAll('.sbfin figure').forEach(f=>f.style.visibility='hidden')}}
/* destello blanco que se abre desde el centro */
function albFla(d){const e=document.createElement('i');e.className='sbfl';d.append(e);e.animate([{opacity:0},{opacity:.96,offset:.2},{opacity:0}],{duration:620,easing:'ease-out',fill:'both'}).finished.catch(()=>{}).then(()=>e.remove())}
/* antes de una cromada salen pistas, una por una, y se puede saltar tocando: escudo (solo súper), sección y número */
async function albPista(k,su,vivo){const d=$('#alOv'),e=document.createElement('div');let sal=null;const fin=new Promise(r=>sal=r),w=ms=>Promise.race([new Promise(r=>setTimeout(r,ms)),fin]);let ya=false;fin.then(()=>ya=true);
 e.className='pst'+(su?' su':'');e.innerHTML=albFo(su?'s':'c')+[...Array(34)].map((_,i)=>{const g=i*2.4+Math.random()*.3,r=33+i*.75+Math.random()*6,t=10+Math.random()*15,p=[...Array(5)].map((_,j)=>{const y=j/5*6.283+Math.random()*.7,q=34+Math.random()*16;return (50+Math.cos(y)*q).toFixed(0)+'% '+(50+Math.sin(y)*q).toFixed(0)+'%'}).join(',');return `<i class="psr${i%4===1?' br':''}" style="left:${(50+Math.cos(g)*r).toFixed(1)}%;top:${(50+Math.sin(g)*r*1.05).toFixed(1)}%;width:${t.toFixed(1)}vmax;--c:polygon(${p});--x:${(Math.cos(g)*8).toFixed(1)}vmax;--y:${(Math.sin(g)*8).toFixed(1)}vmax;--a:${(Math.random()*70-35).toFixed(0)}deg;--b:${(Math.random()*360).toFixed(0)}deg"></i>`}).join('')+'<div class="psc" role="status"></div><small>Toca para saltar</small>';
 d.append(e);albFoCar(e);e.addEventListener('click',()=>sal());const c=e.querySelector('.psc'),L=[...(su?['<img src="logo.png" alt="Club Emanuel">']:[]),`<b>${h(albSec(k))}</b>`,`<b class="pn">${albN(k)}</b>`];
 for(let i=0;i<L.length&&!ya;i++){c.innerHTML=L[i];albSon('pista',i);c.firstChild.animate([{transform:'scale(2.6)',opacity:0,filter:'blur(10px)'},{transform:'scale(1)',opacity:1,filter:'none',offset:.2},{transform:'scale(1.07)',opacity:1,offset:.8},{transform:'scale(1.2)',opacity:0}],{duration:1150,easing:'ease-out',fill:'both'});await w(1120);if(!vivo()){e.remove();return}}
 if(!ya){albSon('destello');await w(420)}albFla(d);await new Promise(r=>setTimeout(r,120));e.remove()}
/* una cromada: todo se oscurece, la figurita viene al centro, gira y brilla antes de ir a su lugar */
async function albCroma(f,desde,vivo){const su=albSu(+f.dataset.k),d=$('#alOv'),im=f.querySelector('.sbimg'),sh=d.querySelector('.sbsh'),r=im.getBoundingClientRect(),W=d.clientWidth,H=d.clientHeight,k=Math.min(W*.72,H*.56,400)/r.width,dx=W/2-(r.left+r.width/2),dy=H*.5-(r.top+r.height/2),c=`translate(${dx}px,${dy}px) perspective(1100px) scale(${k})`,w=ms=>new Promise(z=>setTimeout(z,ms));
 const pi=albAnt.sobre;if(pi){await albPista(+f.dataset.k,su,vivo);if(!vivo())return}f.style.zIndex=9;f.classList.add('sal');const fg=su?'s':'c';sh.innerHTML=albFo(fg);albFoCar(sh);albFoPon(fg);sh.classList.add('on');sh.classList.toggle('su',su);if(!pi)albSon(su?'redoble':'sube');
 const a=im.animate([{transform:desde},{transform:`translate(${dx}px,${dy}px) perspective(1100px) scale(${k*.8})`}],{duration:pi?1:su?1250:640,easing:'cubic-bezier(.3,.1,.2,1)',fill:'forwards'});await a.finished.catch(()=>{});if(!vivo())return;
 albSon(su?'super':'croma');if(su)d.animate([{transform:'none'},{transform:'translate(-9px,5px)'},{transform:'translate(8px,-6px)'},{transform:'translate(-5px,-4px)'},{transform:'translate(4px,3px)'},{transform:'none'}],{duration:420});if(navigator.vibrate)try{navigator.vibrate([60,40,120])}catch(e){}
 sh.innerHTML=albFo(fg)+`<i class="crz"></i><b class="crb">${su?'¡SÚPER CROMADA!':'¡CROMADA!'}</b>${[...Array(su?36:18)].map((_,i)=>{const g=i/18*6.283+Math.random()*.3,z=(.32+Math.random()*.2)*Math.min(W,H)*1.05;return `<i class="crs" style="--x:${(Math.cos(g)*z).toFixed(0)}px;--y:${(Math.sin(g)*z).toFixed(0)}px;--d:${(Math.random()*.5).toFixed(2)}s;--e:${(14+Math.random()*22).toFixed(0)}px">${su?'&#9733;':'&#10022;'}</i>`}).join('')}`;
 const b=im.animate([{transform:`translate(${dx}px,${dy}px) perspective(1100px) scale(${k*.8}) rotateY(0deg)`},{transform:`${c} rotateY(${su?1080:720}deg)`}],{duration:su?1500:1050,easing:'cubic-bezier(.15,.7,.25,1)',fill:'forwards'});a.cancel();await b.finished.catch(()=>{});if(!vivo())return;await w(su?1700:1150);if(!vivo())return;
 sh.classList.remove('on');sh.innerHTML=albFo(fg);const e=im.animate([{transform:c},{transform:'none'}],{duration:480,easing:'ease-in-out'});b.cancel();await e.finished.catch(()=>{});f.classList.remove('sal');f.style.zIndex=6}
function albFin(){const d=$('#alOv'),{L,antes,demo}=albAnt,m=demo?null:actor(),c=albC(),nv=[...new Set(L)].filter(k=>!n0(antes[k])),cr=L.filter(k=>albCr(k)).length,su=L.filter(k=>albSu(k)).length;albAnt.lis=true;d.querySelectorAll('.sbfin figure').forEach(f=>f.style.visibility='');const s=albAnt.sobre;d.querySelectorAll('.sob,.mz,.mzb,.sbsal').forEach(e=>e.remove());const lz=d.querySelector('.sblz');albFoPon(su?'s':cr?'c':'n');lz.classList.toggle('oro',!!cr);lz.classList.toggle('sup',!!su);if(cr)lz.classList.add('on');else lz.classList.remove('on');
 const t=d.querySelector('.sbt');if(s)t.textContent=su?(su===1?'¡Te salió una SÚPER cromada!':`¡Te salieron ${su} SÚPER cromadas!`):cr?(cr===1?'¡Te salió una cromada!':`¡Te salieron ${cr} cromadas!`):nv.length?`¡Te ${nv.length===1?'salió 1 figurita nueva':'salieron '+nv.length+' figuritas nuevas'}!`:'Esta vez salieron repetidas';d.querySelector('.sbca').hidden=true;d.querySelector('.sbh').textContent=demo?'Es una demostración: no se guarda ni gasta nada.':'';
 const a=d.querySelector('.sbac'),pr=m?albPrem(m).length:0;a.hidden=false;a.innerHTML=demo?`<button type="button" data-al="cerrarsob">Cerrar</button><button type="button" data-al="demo">Abrir otro</button><button type="button" class="pri" data-al="demo" data-n="1">Ver una cromada</button><button type="button" class="pri" data-al="demo" data-n="2">Ver una súper</button>`:`<button type="button" data-al="cerrarsob">Cerrar</button>${s?(pr?'<button type="button" data-al="canjear">Canjear otro sobre</button>':dispo(m)>=c.ps&&albAb(m)?'<button type="button" data-al="sobre">Comprar otro</button>':''):''}${nv.length?`<button type="button" class="pri" data-al="irpegar" data-n="${nv[0]}">Ir a pegar${nv.length>1?'las':'la'}</button>`:'<button type="button" class="pri" data-al="grande">Ver mi álbum</button>'}`;a.querySelector('.pri').focus({preventScroll:true});if(nv.length)confeti(d)}
/* demostración para quien maneja los ajustes: figuritas al azar, sin tocar ninguna cuenta */
function albDemo(cr){const hay=albHay(),k=albC().k;if(hay.length<k){toast('Primero carga al menos '+k+' figuritas.');return}const mz=L=>L.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);let L=albAzar(hay,k);const C=mz(hay.filter(n=>albTipo(n)===cr));if(cr&&C.length&&!L.some(n=>albTipo(n)===cr))L[0]=C[0];const no=L.filter(n=>!albCr(n));albAbrir(L,no.length>1?{[no[0]]:1}:{},true,true)}
async function albRomper(){const d=$('#alOv'),s=d.querySelector('.sob'),A=albAnt;if(!s||A.rom===s)return;A.rom=s;const h2=d.querySelector('.sbh'),ca=d.querySelector('.sbca'),lz=d.querySelector('.sblz'),w=ms=>new Promise(r=>setTimeout(r,ms)),vivo=()=>d.open&&s.isConnected&&albAnt===A&&!A.lis;
 if(albQuieto()){await A.car;if(vivo()){albSon('abre');s.remove();albMazo()}return}
 /* cargar: se encoge temblando mientras aspira luces, suelta una onda y crece */
 h2.textContent='Abriendo…';ca.hidden=false;s.classList.add('tie');lz.classList.add('on');albSon('carga');const M=d.querySelector('.sbm'),lu=(cl,k,o)=>{const e=document.createElement('i');e.className=cl;M.append(e);e.animate(k,{fill:'both',...o}).finished.catch(()=>{}).then(()=>e.remove())};
 for(let i=0;i<22;i++){const g=Math.random()*6.283,r=190+Math.random()*190,x=Math.cos(g)*r,y=Math.sin(g)*r;lu('sbch',[{transform:`translate(${x}px,${y}px) scale(1.3)`,opacity:0},{opacity:1,offset:.3},{transform:'translate(0,0) scale(.2)',opacity:.9}],{duration:420,delay:i*17,easing:'ease-in'})}
 lu('sbon',[{transform:'scale(.35)',opacity:0},{opacity:1,offset:.06},{transform:'scale(3.4)',opacity:0}],{duration:900,delay:800,easing:'cubic-bezier(.1,.7,.3,1)'});
 s.animate([...Array(41)].map((_,i)=>{const x=i/40,e=x<.42?1-.24*Math.sin(x/.42*1.571):x<.5?.76+(x-.42)*3.2:1.016+(x-.5)*.26,v=(x<.42?x*7:x>.6?(x-.6)*11:0),q=i%2?1:-1;return {transform:`translate(${(q*v).toFixed(1)}px,${(-q*v*.4).toFixed(1)}px) scale(${e.toFixed(3)}) rotate(${(q*v*.35).toFixed(2)}deg)`}}),{duration:1900});
 const b=ca.firstElementChild.animate([{width:'0%'},{width:'100%'}],{duration:1900,easing:'ease-in',fill:'forwards'});await Promise.all([b.finished.catch(()=>{}),Promise.race([A.car,w(6000)])]);if(!vivo())return;
 /* una luz corta la parte de arriba y… ¡pum! */
 albSon('abre');s.classList.remove('tie');s.classList.add('cor');ca.hidden=true;h2.textContent='';await w(610);if(!vivo())return;s.classList.replace('cor','rot');albFla(d);if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}
 await w(420);if(!vivo())return;const z=albMazo(true),e=.56;
 /* el mazo sale por arriba del sobre, el sobre se va y el mazo queda al centro */
 z.style.zIndex=1;const u=`translateY(${-s.offsetHeight*.62}px) scale(${e})`;await z.animate([{transform:`translateY(8%) scale(${e})`},{transform:u}],{duration:560,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'}).finished.catch(()=>{});if(!vivo())return;
 s.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(90px) scale(.9)'}],{duration:320,fill:'forwards'});z.getAnimations().forEach(x=>x.cancel());await z.animate([{transform:u},{transform:'none'}],{duration:460,easing:'cubic-bezier(.3,1.3,.5,1)'}).finished.catch(()=>{});if(!vivo())return;s.remove();z.style.zIndex='';albMzPon();albMzVe()}
/* paso 4: las figuritas una encima de otra. Se retira la de arriba deslizándola (dedo o mouse) o con las flechas, y así se descubre la siguiente. Las cromadas van tapadas hasta que les toca */
const albMzVivo=A=>$('#alOv').open&&albAnt===A&&!A.lis;
function albMazo(espera){const d=$('#alOv'),A=albAnt,z=document.createElement('div');A.i=0;A.vis={};A.ocu=!!espera;z.className='mz';
 z.innerHTML='<i class="mzd"></i><i class="mzd"></i><i class="mzd"></i>'+A.L.map((k,i)=>`<figure class="mzc" data-k="${k}" style="z-index:${A.L.length-i}"><div class="sbimg"><span class="${albCl(k)}"><img alt="Figurita ${k}" draggable="false">${n0(A.antes[k])?'':'<i class="mze" aria-hidden="true">&#9733;</i>'}</span>${albCr(k)?`<div class="mzt${albSu(k)?' su':''}"><i></i><b>¿Qué será?</b></div>`:''}</div></figure>`).join('');
 const m=d.querySelector('.sbm');m.append(z);z.querySelectorAll('.sbimg img').forEach((im,i)=>{im.addEventListener('load',()=>{const r=im.naturalWidth/im.naturalHeight,f=im.closest('.mzc');f.style.setProperty('--w',Math.min(100,r*100)+'%');f.style.setProperty('--h',Math.min(100,100/r)+'%');albMzAj()});albFig(A.L[i]).then(x=>{if(x&&x.d)im.src=x.d})});
 m.insertAdjacentHTML('beforeend','<button type="button" class="mzb iz" data-al="mzant" aria-label="Volver a la anterior" hidden>&lsaquo;</button><button type="button" class="mzb de" data-al="mzsig" aria-label="Retirar y ver la siguiente" hidden>&rsaquo;</button>');
 d.insertAdjacentHTML('beforeend','<button type="button" class="sbsal" data-al="mzfin" hidden>Ver todas &raquo;</button>');
 if(!espera){albMzPon();albMzVe()}return z}
/* la siguiente se achica para no asomarse por los lados, y detrás se ven los bordes de las que faltan */
function albMzAj(){const z=$('#alOv').querySelector('.mz');if(!z)return;const F=[...z.querySelectorAll('.mzc')],i=albAnt.i,t=F[i],g=(f,v)=>parseFloat(f.style.getPropertyValue(v))||100;if(!t)return;const W=g(t,'--w'),H=g(t,'--h');z.style.setProperty('--W',W+'%');z.style.setProperty('--H',H+'%');
 F.forEach((f,j)=>f.style.setProperty('--s',j===i+1?Math.min(1,W/g(f,'--w'),H/g(f,'--h'))*.97:1));z.querySelectorAll('.mzd').forEach((e,j)=>e.classList.toggle('no',j>=F.length-1-i))}
/* acomoda el mazo: títulos, flechas y la leyenda de abajo */
function albMzPon(){const d=$('#alOv'),A=albAnt,k=A.L[A.i],ul=A.i===A.L.length-1,tp=albCr(k)&&!A.vis[A.i];
 d.querySelectorAll('.mzc').forEach((f,j)=>{f.classList.toggle('top',j===A.i);f.classList.toggle('sig',j===A.i+1);f.setAttribute('aria-hidden',j!==A.i)});albMzMov(-1);albMzAj();
 d.querySelector('.sbt').innerHTML=tp?'¿Cuál será?':albN(k)+' · '+h(albSec(k))+albTag(k);
 d.querySelector('.sbh').innerHTML=(tp?'&nbsp;':n0(A.antes[k])?'Repetida: la puedes intercambiar':'<i class="mzl">&#9733;</i> No está en tu álbum')+`<small>${A.i+1} de ${A.L.length}${ul?'':A.i?'':' · Desliza la figurita para ver la siguiente'}</small>`;
 d.querySelectorAll('.mzb,.sbsal').forEach(b=>b.hidden=false);d.querySelector('.mzb.iz').disabled=!A.i;
 const lz=d.querySelector('.sblz');lz.classList.add('on');{const kf=tp?A.L[A.i-1]:k,fg=kf?albFoG(kf):'n';albFoPon(fg);lz.classList.toggle('oro',fg!=='n');lz.classList.toggle('sup',fg==='s')}}
/* deja ver la que sigue (y solo esa) mientras se mueve la de arriba: 0 = hasta nuevo aviso, -1 = taparla ya, o los milisegundos */
function albMzMov(ms){const z=$('#alOv').querySelector('.mz');clearTimeout(albMzMov.t);if(!z)return;z.classList.toggle('mov',ms>=0);if(ms>0)albMzMov.t=setTimeout(()=>z.classList.remove('mov'),ms)}
/* la que quedó arriba se descubre: si es cromada, con su animación */
async function albMzVe(){const A=albAnt,i=A.i,k=A.L[i],f=$('#alOv').querySelectorAll('.mzc')[i];A.ocu=false;if(A.vis[i]||!f)return;const t=f.querySelector('.mzt');
 if(albCr(k)){if(albQuieto()){if(t)t.remove();albSon(albSu(k)?'super':'croma')}else{A.ocu=true;await new Promise(r=>setTimeout(r,650));if(!albMzVivo(A))return;if(t)t.remove();const z=f.style.zIndex;await albCroma(f,'scale(.92)',()=>albMzVivo(A));if(!albMzVivo(A))return;f.style.zIndex=z;A.ocu=false}A.vis[i]=1;albMzPon()}
 else{A.vis[i]=1;albSon(n0(A.antes[k])?'repe':'sale',i)}
 const s=$('#alOv').querySelector('.mzb.de');if(s&&!document.querySelector('.mzc.arr'))s.focus({preventScroll:true})}
async function albMzVa(dir,x,y){const A=albAnt,d=$('#alOv');if(A.ocu||A.lis||!d.querySelector('.mz'))return;const F=d.querySelectorAll('.mzc'),q=albQuieto()?1:300;
 if(dir<0){if(!A.i)return;A.i--;albSon('pasa');albMzPon();albMzMov(q+20);const f=F[A.i];f.classList.remove('vue');f.getAnimations().forEach(x=>x.cancel());f.style.transform='';f.animate([{transform:'translateX(-120vw) rotate(-24deg)'},{transform:'none'}],{duration:q,easing:'ease-out'});return}
 const f=F[A.i],h=Math.hypot(x||0,y||0),ux=h?x/h:1,uy=h?y/h:-.12,L=Math.max(innerWidth,innerHeight)*1.1;A.ocu=true;f.classList.add('vue');albMzMov(0);albSon('pasa');
 const an=f.animate([{transform:f.style.transform||'none'},{transform:`translate(${ux*L}px,${uy*L}px) rotate(${ux*32}deg)`}],{duration:q,easing:'ease-in',fill:'forwards'});
 if(A.i===A.L.length-1){await an.finished.catch(()=>{});if(albMzVivo(A))albFin();return}
 await new Promise(r=>setTimeout(r,q*.6));if(!albMzVivo(A))return;A.i++;albMzPon();an.finished.catch(()=>{}).then(()=>{if(f.classList.contains('vue')){f.classList.remove('vue');f.style.transform=''}an.cancel()});albMzVe()}
{let g=null;const ov=$('#alOv'),h0=(x,y)=>Math.hypot(x,y)>5;
 ov.addEventListener('pointerdown',e=>{if(e.button||g)return;const f=e.target.closest('.mzc.top'),s=!f&&e.target.closest('.sob');if(!f&&!s)return;if(f&&(albAnt.ocu||albAnt.lis))return;if(f){f.getAnimations().forEach(x=>x.cancel());f.classList.add('arr');try{f.setPointerCapture(e.pointerId)}catch(_){}}g={f,id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}});
 ov.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const x=e.clientX-g.x,y=e.clientY-g.y;if(g.f&&h0(x,y))albMzMov(0);if(g.f)g.f.style.transform=`translate(${x}px,${y}px) rotate(${(x/16).toFixed(2)}deg)`;else if(Math.hypot(x,y)>45){g=null;albRomper()}});
 const fin=e=>{if(!g||e.pointerId!==g.id)return;const o=g;g=null;if(!o.f)return;o.f.classList.remove('arr');const x=e.clientX-o.x,y=e.clientY-o.y,h=Math.hypot(x,y),v=h/Math.max(1,e.timeStamp-o.t);
  if(e.type==='pointerup'&&(h>Math.min(110,o.f.offsetWidth*.38)||(v>.6&&h>28)))albMzVa(1,x,y);else if(o.f.style.transform){albMzMov(270);const t=o.f.style.transform;o.f.style.transform='';o.f.animate([{transform:t},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,1.5,.5,1)'})}};
 ov.addEventListener('pointerup',fin);ov.addEventListener('pointercancel',fin);
 ov.addEventListener('keydown',e=>{if(e.key==='ArrowRight')albMzVa(1);else if(e.key==='ArrowLeft')albMzVa(-1)})}
/* ----- pegar a mano: se arrastra la figurita a su recuadro o se toca la figurita y luego su recuadro ----- */
let albSel=0,albNue=0;
async function albPegar(n){const m=actor();if(!m||albPegar.o===n)return;const im=ALI['albfig/'+n+'|'+n0(albC().f[n])],sl=document.querySelector(`.alsl[data-n="${n}"]`);albPegar.o=n;albNue=n;
 if(sl&&!sl.querySelector('img')&&im){const x=await im;if(x&&x.d&&sl.isConnected){sl.innerHTML='<img alt="">';sl.firstChild.src=x.d;sl.classList.add('pum');sl.classList.remove('tg','sel')}}
 let nu=0;const ok=await act(()=>db.runTransaction(async t=>{const r=db.doc('albm/'+m.id),x=await t.get(r);nu=0;if(!x.exists)return;const d=x.data(),p={...(d.p||{})};if(n0((d.c||{})[n])&&!p[n]){p[n]=1;nu=1}if(nu)t.set(r,{...d,p,t:Date.now()})}));albPegar.o=0;
 if(!ok||!nu){albNue=0;const b=$('#alBox');[...document.querySelectorAll('#alSp')].forEach(e=>e.dataset.h='');if(b)renderAlb();return}
 if(albSel===n)albSel=0;const a=albDe(m),q=albTen(a).filter(k=>!(a.p||{})[k]&&+k!==n).length,tot=new Set(albPeg(a).concat(String(n))).size;renderAlb();setTimeout(()=>{albNue=0},900);
 if(tot>=160){confeti($('#alBig').open?$('#alBig'):null);toast('¡Pegaste la última! ¡Completaste el álbum!')}else toast('¡Pegada!'+(q?' Te '+(q===1?'queda 1':'quedan '+q)+' por pegar.':' Ya no te queda ninguna por pegar.'))}
/* elegir una figurita de la bandeja: el álbum va solo a su página y su recuadro brilla */
function albElige(n,arr){albSel=n;const s=ALS[n-1];albVu={p:albSeq().indexOf(albAng()?albH:albH-albH%2)};albH=s[0]*2+(s[1]>49.9?1:0);albVuelta(arr)}
{let g=null;
 document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#alTr [data-al="sel"]');if(!b||e.button)return;g={n:+b.dataset.n,x:e.clientX,y:e.clientY,id:e.pointerId,b,el:null}});
 document.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;
  if(!g.el){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<9)return;const im=g.b.querySelector('img');albElige(g.n,true);const sl=document.querySelector(`.alsl[data-n="${g.n}"]`),r=sl?sl.getBoundingClientRect():{width:90,height:110},gi=$('#alBig').open&&!!document.querySelector('.algr.gir');g.gi=gi;
   const el=g.el=document.createElement('div');el.className='alarr'+(gi?' gir':'');el.style.width=(gi?r.height:r.width)+'px';el.style.height=(gi?r.width:r.height)+'px';if(im&&im.src)el.innerHTML='<img alt="" src="'+im.src+'">';($('#alBig').open?$('#alBig'):document.body).appendChild(el);document.body.classList.add('alarrs')}
  e.preventDefault();g.el.style.left=e.clientX+'px';g.el.style.top=e.clientY+'px';const s=albBajo(e);document.querySelectorAll('.alsl.enc').forEach(x=>x!==s&&x.classList.remove('enc'));if(s&&+s.dataset.n===g.n)s.classList.add('enc')},{passive:false});
 const albBajo=e=>{const x=document.elementFromPoint(e.clientX,e.clientY);return x&&x.closest?x.closest('.alsl'):null};
 const fin=e=>{if(!g||e.pointerId!==g.id)return;const o=g;g=null;if(!o.el)return;const s=e.type==='pointerup'?albBajo(e):null;o.el.remove();document.body.classList.remove('alarrs');document.querySelectorAll('.alsl.enc').forEach(x=>x.classList.remove('enc'));albPegar.arr=Date.now();
  if(s&&+s.dataset.n===o.n)albPegar(o.n);else if(s)toast('Ese es el '+albN(+s.dataset.n)+'. Tu figurita va en el '+albN(o.n)+'.')};
 document.addEventListener('pointerup',fin);document.addEventListener('pointercancel',fin);
 document.addEventListener('touchmove',e=>{if(g&&g.el&&e.cancelable)e.preventDefault()},{passive:false})}
/* ----- álbum en grande ----- */
let albG=false,albR=false,albZ=1;
const albVert=()=>innerHeight>innerWidth;
function albGrande(n){const d=$('#alBig');if($('#alOv').open)$('#alOv').close();if($('#ed').open)$('#ed').close();albG=true;albZ=1;if(location.hash!=='#album')location.hash='#album';if(!d.open)d.showModal();if(n)albElige(n);else renderAlb()}
function albGira(){albR=!albR;renderAlb()}
function albZoom(k){const v=$('#alV'),a=albZ;albZ=Math.min(3,Math.max(1,Math.round((albZ+k)*2)/2));if(albZ===a||!v)return;const p=v.parentElement,fx=(p.scrollLeft+p.clientWidth/2)/p.scrollWidth,fy=(p.scrollTop+p.clientHeight/2)/p.scrollHeight;renderAlb();p.style.setProperty('--z',albZ);p.scrollLeft=fx*p.scrollWidth-p.clientWidth/2;p.scrollTop=fy*p.scrollHeight-p.clientHeight/2}
/* ----- fondos del sobre: solo la cuenta del correo. Se elige uno de la lista o una imagen propia, para todos ----- */
let albFoA=false;
function albFoPan(c){setTimeout(()=>albFoCar($('#alFoD')),0);return `<details id="alFoD"${albFoA?' open':''}><summary>Fondos al abrir el sobre</summary><p class="note">Toca el que quieras: se guarda solo y cambia para todos.</p><div class="alsos">${Object.keys(ALFOT).map((g,i)=>{const mio=n0(c.fot[g]),sw=(n,t)=>`<label class="fosw"><input type="radio" name="fo-${g}" data-fg="${g}" value="${n}"${c.fo[g]===n?' checked':''}>${albFo(g,n)}<span>${h(t)}</span></label>`;
 return `<fieldset class="alsn"><legend>${ALFOT[g]}</legend><div class="fogr">${ALFON.map((t,j)=>sw(j+1,t)).join('')}${mio?sw(6,'Mi imagen'):''}</div><label class="btnf">&#11014;&#65039; Subir de mi computadora<input type="file" data-fg="${g}" accept="image/*" hidden></label><button type="button" data-al="fopega" data-g="${g}">&#128203; Pegar imagen copiada</button>${mio?`<button type="button" data-al="foquita" data-g="${g}">Quitar mi imagen</button>`:''}<button type="button" data-al="demo" data-n="${i}">&#128065;&#65039; Ver cómo queda</button></fieldset>`}).join('')}</div><p class="note">Para usar una de internet: en la página, clic derecho sobre la imagen (o mantenla presionada en el celular), «Copiar imagen», y aquí toca «Pegar imagen copiada». Quedan mejor las horizontales y grandes.</p></details>`}
async function albFoSube(g,f){if(!/^image\//.test(f.type)){toast('Eso no es una imagen. Usa un JPG, PNG o WEBP.');return}if(f.size>40e6){toast('Esa imagen es muy pesada. Usa una de menos de 40 MB.');return}toast('Preparando tu imagen…');let d;try{d=await portImg(f)}catch(e){toast('No se pudo leer esa imagen. Prueba con un JPG o PNG.');return}
 if(d.length>950000){toast('Esa imagen es muy pesada. Prueba con otra.');return}const t=Date.now();if(await act(async()=>{await db.doc('albfon/'+g).set({d,t});await db.doc('albcfg/x').set({fo:{[g]:6},fot:{[g]:t}},{merge:true})}))toast('Listo: tu imagen ya es el fondo para todos.')}
async function albFoPega(g){let f=null,u='';try{if(!navigator.clipboard||!navigator.clipboard.read)throw 0;for(const it of await navigator.clipboard.read()){const t=it.types.find(t=>/^image\//.test(t));if(t){f=await it.getType(t);break}if(it.types.includes('text/plain'))u=(await (await it.getType('text/plain')).text()).trim()}}catch(e){toast('El navegador no dejó pegar. Dale permiso, o descarga la imagen y usa «Subir de mi computadora».');return}
 if(!f&&/^https?:\/\/\S+$/.test(u))try{const b=await (await fetch(u,{referrerPolicy:'no-referrer',credentials:'omit'})).blob();if(/^image\//.test(b.type))f=b}catch(e){}
 if(f)albFoSube(g,f);else toast(u?'Copiaste un enlace o un texto, no la imagen. Haz clic derecho sobre la imagen y elige «Copiar imagen».':'No hay ninguna imagen copiada. Haz clic derecho sobre la imagen y elige «Copiar imagen».')}
async function albFoQuita(g){if(!confirm('¿Quitar tu imagen? Volverá el fondo «'+ALFON[ALFOD[g]-1]+'».'))return;const v=albC().fo[g];if(await act(async()=>{await db.doc('albcfg/x').set({fo:{[g]:v===6?ALFOD[g]:v},fot:{[g]:0}},{merge:true});await db.doc('albfon/'+g).delete()}))toast('Tu imagen se quitó.')}
/* ----- sonidos del sobre: solo la cuenta del correo. Cada cambio se guarda al momento y vale para todos ----- */
let albSoA=false;
function albSoPan(c){return `<details id="alSoD"${albSoA?' open':''}><summary>Sonidos del sobre y las figuritas</summary><p class="note">Marca el que quieras: se guarda solo y suena para todos.</p><div class="alsos">${Object.entries(ALSND).map(([g,[tit,L,max]])=>{const mio=n0(c.sot[g]),fila=(n,t)=>`<div class="alsf"><label><input type="radio" name="so-${g}" data-sg="${g}" value="${n}"${c.so[g]===n?' checked':''}><span>${h(t)}</span></label><button type="button" class="sm" data-al="oir" data-g="${g}" data-n="${n}" aria-label="Escuchar ${h(t)}">&#9654;</button>${n===6?`<button type="button" class="sm" data-al="soquita" data-g="${g}" aria-label="Quitar mi sonido">&#10005;</button>`:''}</div>`;
 return `<fieldset class="alsn"><legend>${tit}</legend>${L.map((t,i)=>fila(i+1,t)).join('')}${mio?fila(6,'Mío: '+(c.son[g]||'mi sonido')):''}<label class="btnf">&#11014;&#65039; ${mio?'Cambiar mi sonido':'Subir mi sonido'}<input type="file" data-sg="${g}" accept="audio/*,video/mp4,.mp3,.m4a,.wav,.ogg,.opus,.aac" hidden></label><small>Se usan los primeros ${max} segundos.${g==='ap'?' Si dura menos de 2, suena justo cuando se rompe el sobre.':''}</small><label class="alvol">Volumen <output>${c.vo[g]} %</output><input type="range" data-sg="${g}" min="20" max="200" step="10" value="${c.vo[g]}" aria-label="Volumen: ${tit}"></label></fieldset>`}).join('')}</div></details>`}
async function albSoOye(g,n){const T=albSoOye.t=(albSoOye.t||0)+1;albSoCalla();(albSoOye.q||[]).forEach(clearTimeout);if(n===6&&!await albSoBuf(g)){toast('No se pudo cargar tu sonido. Prueba otra vez.');return}if(albSoOye.t!==T)return;const p=(q,i,ms)=>setTimeout(()=>albSon(q,i,n),ms);
 albSoOye.q=g==='ap'?[p('carga',0,0),p('abre',0,1900)]:g==='fi'?(n===6?[p('sale',0,0)]:[0,1,2,3].map(i=>p('sale',i,i*420))):[p('croma',0,0)]}
/* se recorta el silencio del comienzo, se deja en un solo canal, con volumen parejo, y se guarda en la base */
async function albSoSube(g,f){const max=ALSND[g][2];if(f.size>40e6){toast('Ese archivo es muy pesado. Usa uno de menos de 40 MB.');return}toast('Preparando tu sonido…');let d,dur;
 try{const b=await new OfflineAudioContext(1,1,44100).decodeAudioData(await f.arrayBuffer()),ch=b.getChannelData(0),c2=b.numberOfChannels>1?b.getChannelData(1):ch;let i0=0;while(i0<ch.length&&Math.abs(ch[i0])<.012&&Math.abs(c2[i0])<.012)i0++;if(i0>=ch.length){toast('Ese archivo no tiene sonido.');return}
  const off=Math.max(0,i0/b.sampleRate-.01);dur=Math.min(max,b.duration-off);const sr=Math.min(44100,Math.floor(250000/dur)),o=new OfflineAudioContext(1,Math.max(1,Math.ceil(dur*sr)),sr),s=o.createBufferSource(),v=o.createGain();s.buffer=b;const fa=Math.min(.25,dur*.2);v.gain.setValueAtTime(1,Math.max(0,dur-fa));v.gain.linearRampToValueAtTime(.0001,dur);s.connect(v).connect(o.destination);s.start(0,off,dur);
  const p=(await o.startRendering()).getChannelData(0);let pk=.01;for(const y of p)pk=Math.max(pk,Math.abs(y));const k=.9/pk*32767,w=new DataView(new ArrayBuffer(44+p.length*2)),tx=(q,t)=>[...t].forEach((l,i)=>w.setUint8(q+i,l.charCodeAt(0)));tx(0,'RIFF');w.setUint32(4,36+p.length*2,true);tx(8,'WAVEfmt ');w.setUint32(16,16,true);w.setUint16(20,1,true);w.setUint16(22,1,true);w.setUint32(24,sr,true);w.setUint32(28,sr*2,true);w.setUint16(32,2,true);w.setUint16(34,16,true);tx(36,'data');w.setUint32(40,p.length*2,true);p.forEach((y,i)=>w.setInt16(44+i*2,y*k,true));
  const u=new Uint8Array(w.buffer);let t='';for(let i=0;i<u.length;i+=8192)t+=String.fromCharCode.apply(null,u.subarray(i,i+8192));d='data:audio/wav;base64,'+btoa(t)}catch(e){toast('No se pudo leer ese audio. Prueba con un MP3, M4A o WAV.');return}
 const t=Date.now(),nom=f.name.replace(/\.[^.]+$/,'').slice(0,40);if(await act(async()=>{await db.doc('albson/'+g).set({d,nom,t});await db.doc('albcfg/x').set({so:{[g]:6},sot:{[g]:t},son:{[g]:nom}},{merge:true})})){toast('Listo: tu sonido («'+nom+'», '+dur.toFixed(1)+' s) ya suena para todos.');albSoOye(g,6)}}
async function albSoQuita(g){if(!confirm('¿Quitar tu sonido «'+(albC().son[g]||'')+'»? Volverá a sonar uno de los 5 de la lista.'))return;const s=albC().so[g];if(await act(async()=>{await db.doc('albcfg/x').set({so:{[g]:s===6?(g==='ap'?2:1):s},sot:{[g]:0},son:{[g]:''}},{merge:true});await db.doc('albson/'+g).delete()}))toast('Tu sonido se quitó.')}
document.addEventListener('toggle',e=>{if(e.target.id==='alSoD')albSoA=e.target.open;if(e.target.id==='alFoD')albFoA=e.target.open},true);
document.addEventListener('input',e=>{if(e.target.type==='range'&&e.target.dataset.sg)e.target.parentElement.querySelector('output').textContent=e.target.value+' %'});
/* ----- directiva: días del reto con sobre ----- */
async function albDias(){const b=$('#alDi');if(!b)return;try{const L=(await db.collection('albdia').get()).docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.id<b.id?-1:1),g=new Set(S.respuestas.filter(r=>r.sobre).map(r=>r.fecha));
 b.innerHTML=`<p class="note">Quien acierte la pregunta del día en una de estas fechas gana un sobre gratis. Los conquistadores no ven esta lista.</p><div class="aldi">${L.map(x=>`<span class="${x.id<hoy()?'pas':''}"><b>${fD(x.id)}</b>${(x.solo||[]).length?`<small>prueba: ${h(short((mById(x.solo[0])||{}).nombre||''))}</small>`:''}${g.has(x.id)?'<small>ya hubo ganador</small>':''}${admin?`<button type="button" data-al="diax" data-f="${x.id}" aria-label="Quitar el ${fD(x.id)}">✕</button>`:''}</span>`).join('')||'<span>No hay días elegidos.</span>'}</div><div class="acts"><input type="date" id="alDf" aria-label="Fecha nueva" min="${hoy()}"><button type="button" data-al="diam">Agregar día</button></div>`}catch(e){b.innerHTML='<p class="note">No se pudo cargar la lista.</p>'}}
/* ----- intercambio de repetidas entre conquistadores -----
   albint/{id}: {de, a, da (lo que entrega quien propone), pide (lo que recibe), pen:[de,a] mientras espera, estado: pend | ok | no | anul}. Al aceptar cambian los dos álbumes a la vez */
let alX={};
const albRep=a=>albTen(a).map(Number).filter(n=>n0(a.c[n])>1).sort((x,y)=>x-y);
const albPu=m=>!!m&&!m.inactivo&&albAb(m)&&(!preApertura()||((S.config&&S.config.preLibres)||[]).includes(m.id));
/* solo se da una repetida, y solo se recibe una que falta: vale para los dos */
const albPares=(m,o)=>{const a=albDe(m),b=albDe(o);return {da:albRep(a).filter(n=>!n0((b.c||{})[n])),rec:albRep(b).filter(n=>!n0((a.c||{})[n]))}};
const albOtros=(m,n)=>S.miembros.filter(o=>o.id!==m.id&&albPu(o)&&albTen(albDe(o)).length).map(o=>({o,...albPares(m,o)})).filter(x=>!n||x.rec.includes(n)).sort((x,y)=>(y.da.length&&y.rec.length?1:0)-(x.da.length&&x.rec.length?1:0)||x.o.nombre.localeCompare(y.o.nombre));
const albMias=m=>(S.albint||[]).filter(x=>m&&x.estado==='pend'&&(x.a===m.id||x.de===m.id)).sort((x,y)=>n0(y.t)-n0(x.t));
/* las imágenes se piden recién cuando se ven en pantalla */
let alOb=null;
function albCarga(e){if(!e)return;const pon=i=>{if(i.dataset.fig){const n=+i.dataset.fig;delete i.dataset.fig;albFig(n).then(d=>{if(d&&d.d)i.src=d.d})}};if(!('IntersectionObserver' in window)){e.querySelectorAll('img[data-fig]').forEach(pon);return}
 alOb=alOb||new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){alOb.unobserve(x.target);pon(x.target)}}),{rootMargin:'150px'});e.querySelectorAll('img[data-fig]').forEach(i=>alOb.observe(i))}
const albMini=(n,t)=>`<figure class="cmf"><small>${t}</small><span class="${albCm(n)}"><img alt="Figurita ${n}" data-fig="${n}"></span><figcaption>${albN(n)}</figcaption></figure>`;
function albCamPanel(m){const L=albMias(m),rep=albRep(albDe(m)).length,ab=albPu(m);
 return `<div class="panel tinted mt"><div class="alcj"><div><h3>Intercambiar repetidas</h3><p>${!ab?'Podrás intercambiar cuando empiece la venta.':rep?`Tienes <b>${rep} ${rep===1?'número repetido':'números repetidos'}</b>. Cámbialos con otro conquistador por los que te faltan.`:'Cuando te salga una repetida, podrás cambiarla con otro conquistador por una que te falte.'}</p></div>${ab&&rep?'<button type="button" class="pri" data-al="camb">Intercambiar</button>':''}</div>
 ${L.map(x=>{const yo=x.a===m.id,o=mById(yo?x.de:x.a),nm=h(short((o||{}).nombre||'Un conquistador')),v=o?albPares(m,o):{da:[],rec:[]},ent=yo?x.pide:x.da,rec=yo?x.da:x.pide,ok=v.da.includes(ent)&&v.rec.includes(rec);
  return `<div class="cmp">${albMini(ent,'Tú das')}<b aria-hidden="true">&#8644;</b>${albMini(rec,'Recibes')}<div><p>${yo?`<b>${nm}</b> te propone este cambio.`:`Esperando la respuesta de <b>${nm}</b>.`}${ok?'':' <span class="note">Ya no se puede hacer: alguna de las dos ya no está disponible.</span>'}</p><div class="acts">${yo?`<button type="button" data-al="camno" data-id="${h(x.id)}">No, gracias</button>${ok?`<button type="button" class="pri" data-al="camok" data-id="${h(x.id)}">Aceptar cambio</button>`:''}`:`<button type="button" data-al="camanul" data-id="${h(x.id)}">Cancelar</button>`}</div></div></div>`}).join('')}</div>`}
/* paso 1: con quién */
function albCamIni(n){const m=actor(),f=$('#edf');if(!m||!albPu(m))return;alX={n:n||0};const L=albOtros(m,n),si=L.filter(x=>x.da.length&&x.rec.length),no=L.filter(x=>!(x.da.length&&x.rec.length));
 f.innerHTML=`<h3>${n?'¿Quién tiene la '+albN(n)+' repetida?':'¿Con quién quieres intercambiar?'}</h3><div class="cml">${si.map(x=>`<button type="button" data-al="camcon" data-id="${h(x.o.id)}"><b>${h(x.o.nombre)}</b><small>Tiene ${x.rec.length} que te ${x.rec.length===1?'falta':'faltan'} y le ${x.da.length===1?'sirve 1 tuya':'sirven '+x.da.length+' tuyas'}</small></button>`).join('')}${no.map(x=>`<button type="button" disabled><b>${h(x.o.nombre)}</b><small>${x.rec.length?'Ninguna de tus repetidas le falta':'No tiene repetidas que te falten'}</small></button>`).join('')||(si.length?'':empty(n?'Por ahora nadie la tiene repetida.':'Todavía nadie más tiene figuritas.'))}</div><div class="acts"><button type="button" data-act="close">Cerrar</button></div>`;if(!$('#ed').open)$('#ed').showModal()}
/* paso 2: qué doy y qué recibo */
function albCamCon(id){const m=actor(),o=mById(id);if(!m||!o)return;const v=albPares(m,o),f=$('#edf');alX={n:alX.n,o:id,da:v.da.length===1?v.da[0]:0,pide:v.rec.includes(alX.n)?alX.n:v.rec.length===1?v.rec[0]:0};
 const g=(L,l)=>`<div class="cmg">${L.map(n=>`<button type="button" class="${albCm(n)}" data-al="camsel" data-l="${l}" data-n="${n}" aria-pressed="false"><img alt="" data-fig="${n}">${albN(n)}</button>`).join('')}</div>`;
 f.innerHTML=`<h3>Cambio con ${h(short(o.nombre))}</h3><h4>Elige cuál quieres recibir</h4>${g(v.rec,'pide')}<h4>Elige cuál le das</h4>${g(v.da,'da')}<p class="cmr" role="status"></p><div class="acts"><button type="button" data-al="camb"${alX.n?` data-n="${alX.n}"`:''}>Volver</button><button type="button" class="pri" data-al="camenv">Enviar propuesta</button></div>`;albCamMar();albCarga(f)}
function albCamMar(){const f=$('#edf'),o=mById(alX.o);f.querySelectorAll('[data-al=camsel]').forEach(b=>{const s=alX[b.dataset.l]===+b.dataset.n;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)});const ok=alX.da&&alX.pide;f.querySelector('.cmr').innerHTML=ok?`Tú das la <b>${albN(alX.da)}</b> y recibes la <b>${albN(alX.pide)}</b>.`:'';f.querySelector('[data-al=camenv]').disabled=!ok}
async function albCamEnv(b){const m=actor(),o=mById(alX.o),{da,pide}=alX;if(!m||!o||!da||!pide)return;const L=albMias(m),v=albPares(m,o);
 if(!v.da.includes(da)||!v.rec.includes(pide)){toast('Ese cambio ya no se puede hacer.');albCamCon(o.id);return}
 if(L.some(x=>x.de===m.id&&x.a===o.id&&x.da===da&&x.pide===pide)){toast('Ya le enviaste esa propuesta. Falta que responda.');return}
 if(L.filter(x=>x.de===m.id).length>=10){toast('Tienes 10 propuestas esperando respuesta. Cancela alguna para enviar otra.');return}
 b.disabled=true;const ok=await act(()=>db.collection('albint').add({de:m.id,a:o.id,da,pide,pen:[m.id,o.id],estado:'pend',t:Date.now()}));b.disabled=false;if(!ok)return;
 $('#ed').close();toast('Propuesta enviada. Cuando '+short(o.nombre)+' acepte, la figurita será tuya.');avisar(['m:'+o.id],'Te proponen un intercambio',`${short(m.nombre)} te da la figurita ${albN(da)} y te pide tu ${albN(pide)} repetida. Entra al álbum para aceptar o rechazar.`,'#album')}
/* responder: aceptar mueve las dos figuritas en una sola operación, o no mueve ninguna */
async function albCamOk(id,b){const m=actor(),x=(S.albint||[]).find(y=>y.id===id);if(!m||!x)return;b.disabled=true;const NO='Ese cambio ya no se puede hacer.';let antes={};
 const ok=await act(()=>db.runTransaction(async t=>{const ri=db.doc('albint/'+id),ra=db.doc('albm/'+x.de),rb=db.doc('albm/'+m.id),i=await t.get(ri),da=await t.get(ra),dm=await t.get(rb);if(!i.exists||i.data().estado!=='pend'||!da.exists||!dm.exists)throw new Error(NO);
  const I=i.data(),A=da.data(),B=dm.data(),ca={...(A.c||{})},cb={...(B.c||{})};antes={...cb};if(n0(ca[I.da])<2||n0(cb[I.pide])<2||n0(ca[I.pide])||n0(cb[I.da]))throw new Error(NO);
  ca[I.da]=n0(ca[I.da])-1;ca[I.pide]=1;cb[I.pide]=n0(cb[I.pide])-1;cb[I.da]=1;const T=Date.now();
  t.set(ra,{...A,c:ca,xi:id,t:T});t.set(rb,{...B,c:cb,xi:id,t:T});t.set(ri,{...I,estado:'ok',pen:[],t2:T})}));if(b.isConnected)b.disabled=false;if(!ok)return;
 avisar(['m:'+x.de],'¡Aceptaron tu intercambio!',`${short(m.nombre)} aceptó: ya tienes la figurita ${albN(x.pide)}. Entra al álbum para pegarla.`,'#album');albAbrir([x.da],antes,false)}
async function albCamFin(id,est){const m=actor(),x=(S.albint||[]).find(y=>y.id===id);if(!m||!x)return;if(!await act(()=>db.doc('albint/'+id).update({estado:est,pen:[],t2:Date.now()})))return;
 toast(est==='no'?'Propuesta rechazada.':'Propuesta cancelada.');if(est==='no')avisar(['m:'+x.de],'Intercambio no aceptado',`${short(m.nombre)} no aceptó cambiar la ${albN(x.pide)} por tu ${albN(x.da)}. Puedes proponérselo a otra persona.`,'#album')}
/* directiva: cargar imágenes */
async function albRed(file){const bm=await createImageBitmap(file);let k=Math.min(1,620/Math.max(bm.width,bm.height)),q=.84,o='';const cv=document.createElement('canvas');for(let i=0;i<6;i++){cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(bm,0,0,cv.width,cv.height);o=cv.toDataURL('image/jpeg',q);if(o.length<110000)break;k*=.88;q=Math.max(.6,q-.05)}return o}
async function albSubir(n,b){const fl=$('#alFl').files[0],nom=$('#alNm').value.trim(),hay=n0(albC().f[n]);if(!fl&&!hay){toast('Elige la imagen de la figurita.');return}b.disabled=true;
 const ok=await act(async()=>{const t=Date.now(),x={n,nom,t};if(fl)x.d=await albRed(fl);await db.doc('albfig/'+n).set(x,{merge:true});await db.doc('albcfg/x').set({f:{[n]:t}},{merge:true})});b.disabled=false;if(ok){$('#ed').close();toast('Figurita '+albN(n)+' guardada.')}}
async function albMult(files){const ms=$('#alMs'),L=[],mal=[];for(const f of files){const x=f.name.match(/\d+/),n=x?+x[0]:0;if(n>=1&&n<=160&&!L.some(y=>y[0]===n))L.push([n,f]);else mal.push(f.name)}
 if(!L.length){toast('Ningún archivo tiene un número del 1 al 160 en su nombre.');return}let hechas=0;const nv={};
 const ok=await act(async()=>{try{for(const [n,f] of L){const t=Date.now();let d;try{d=await albRed(f)}catch(e){mal.push(f.name);continue}await db.doc('albfig/'+n).set({n,d,t},{merge:true});nv[n]=t;hechas++;const e=$('#alMs');if(e)e.textContent='Subiendo… '+hechas+' de '+L.length}}finally{if(hechas)await db.doc('albcfg/x').set({f:nv},{merge:true})}});
 toast((ok?'Listo: ':'Se cortó: ')+hechas+' figuritas cargadas.'+(mal.length?' No se usaron '+mal.length+': '+mal.slice(0,3).join(', ')+(mal.length>3?'…':''):''))}
document.addEventListener('change',async e=>{{const t=e.target,g=t.dataset&&t.dataset.fg;if(g){if(t.type==='file'){const f=t.files[0];t.value='';if(f)albFoSube(g,f)}else{const v=+t.value;if(await act(()=>db.doc('albcfg/x').set({fo:{[g]:v}},{merge:true})))toast('Listo: el fondo cambió para todos.');else renderAlb()}return}}
 {const t=e.target,g=t.dataset&&t.dataset.sg;if(g){if(t.type==='file'){if(t.files[0])albSoSube(g,t.files[0]);t.value=''}
  else if(t.type==='radio'){const v=+t.value;if(await act(()=>db.doc('albcfg/x').set({so:{[g]:v}},{merge:true})))toast('Listo: ahora todos escuchan «'+(ALSND[g][1][v-1]||'tu sonido')+'».');else renderAlb()}
  else if(t.type==='range'){if(await act(()=>db.doc('albcfg/x').set({vo:{[g]:+t.value}},{merge:true}))){toast('Volumen guardado para todos: '+t.value+' %.');albSoOye(g,albC().so[g])}else renderAlb()}return}}
 if(e.target.id==='alOn'){const l=$('#alSoL');if(l)l.hidden=$('#alSo2L').hidden=e.target.value!=='1'}
 if(e.target.id==='alMul'&&e.target.files.length){albMult([...e.target.files]);e.target.value=''}});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-al]');if(!b)return;const k=b.dataset.al,n=+b.dataset.n;
 if(k==='ant')albPaso(-1);else if(k==='sig')albPaso(1);else if(k==='ir')albIr(n);else if(k==='n'){if(Date.now()-n0(albPegar.arr)>350)albVer(n)}else if(k==='camb')albCamIni(n);else if(k==='camcon')albCamCon(b.dataset.id);else if(k==='camsel'){alX[b.dataset.l]=n;albCamMar()}else if(k==='camenv')albCamEnv(b);else if(k==='camok')albCamOk(b.dataset.id,b);else if(k==='camno')albCamFin(b.dataset.id,'no');else if(k==='camanul')albCamFin(b.dataset.id,'anul')
 else if(k==='sobre')albPide(false);else if(k==='canjear')albPide(true);else if(k==='una'){b.disabled=true;albCompra(n)}
 else if(k==='comprasi'||k==='canjeasi'){b.disabled=true;b.textContent='Preparando tu sobre…';albCompra(0,k==='canjeasi').then(()=>{if(b.isConnected&&$('#ed').open)$('#ed').close()})}
 else if(k==='demo')albDemo(n||0);else if(k==='fopega')albFoPega(b.dataset.g);else if(k==='foquita')albFoQuita(b.dataset.g);else if(k==='oir')albSoOye(b.dataset.g,n);else if(k==='soquita')albSoQuita(b.dataset.g);else if(k==='mudo'){ls('club-alb-mudo',albMudo()?'0':'1');if(b.classList.contains('sbmu'))b.outerHTML=albMudoB();else renderAlb()}
 else if(k==='romper')albRomper();else if(k==='mzsig')albMzVa(1);else if(k==='mzant')albMzVa(-1);else if(k==='mzfin'){if(!albAnt.ocu)albFin()}else if(k==='cerrarsob')$('#alOv').close();else if(k==='irpegar')albGrande(n);else if(k==='grande')albGrande();else if(k==='chico')$('#alBig').close();else if(k==='gira')albGira();else if(k==='zp')albZoom(.5);else if(k==='zm')albZoom(-.5)
 else if(k==='sel'){if(Date.now()-n0(albPegar.arr)>350)albElige(n)}
 else if(k==='vaciar'){const x=mAny(b.dataset.id);if(confirm('¿Quitar TODAS las figuritas de '+(x?x.nombre:'este conquistador')+'? Su álbum queda vacío, y se le devuelven los pioneros que gastó en él. No se puede deshacer.')&&await act(()=>db.doc('albm/'+b.dataset.id).delete()))toast('Su álbum quedó vacío.')}
 else if(k==='diam'){const f=$('#alDf').value;if(!f){toast('Elige una fecha.');return}if(await act(()=>db.doc('albdia/'+f).set({f,t:Date.now()}))){toast('Día agregado.');albDias()}}
 else if(k==='diax'){if(await act(()=>db.doc('albdia/'+b.dataset.f).delete())){toast('Día quitado.');albDias()}}
 else if(k==='subir')albSubir(n,b);
 else if(k==='quitar'){if(confirm('¿Quitar la imagen de esta figurita? Quien ya la tiene la conserva, pero no se verá hasta que pongas otra.')&&await act(async()=>{await db.doc('albcfg/x').set({f:{[n]:0}},{merge:true});await db.doc('albfig/'+n).set({n,d:'',t:Date.now()})})){$('#ed').close();toast('Imagen quitada.')}}
 else if(k==='prem'){if(await act(()=>db.doc('albm/'+b.dataset.id).set({prem:hoy()},{merge:true})))toast('Premio marcado como entregado.')}
 else if(k==='cfg'){const ps=Math.floor(n0($('#alPs').value)),kk=Math.floor(n0($('#alK').value)),pd=Math.floor(n0($('#alPd').value)),cr=Math.floor(n0($('#alCr').value)),pc=Math.floor(n0($('#alPc').value)),px=Math.floor(n0($('#alPx').value)),sr=Math.floor(n0($('#alSr').value)),vt=$('#alOn').value,on=vt!=='0',so=vt==='1'?$('#alSo').value:'',so2=so&&$('#alSo2').value!==so?$('#alSo2').value:'',hy=albHay().length;if(ps<1||pd<1||pc<1||px<1||kk<1||kk>10){toast('Revisa los precios y la cantidad por sobre (de 1 a 10).');return}if(cr<1||cr>50||sr<1||sr>50){toast('La dificultad va de 1 (igual que las demás) a 50.');return}
  if(vt==='1'&&!so){toast('Elige para qué conquistador se abre la venta de prueba.');return}
  if(on&&hy<kk){toast('Primero carga al menos '+kk+' figuritas: hay '+hy+'.');return}if(await act(()=>db.doc('albcfg/x').set({ps,k:kk,pd,pc,px,cr,sr,on,solo:[so,so2].filter(Boolean)},{merge:true})))toast(so?'Guardado. La venta está abierta solo para '+[so,so2].filter(Boolean).map(i=>(mById(i)||{}).nombre||'esa persona').join(' y ')+'.':on?'Guardado. La venta está abierta para todos.':'Guardado. La venta está cerrada.')}});
addEventListener('hashchange',()=>setTimeout(renderAlb,0));{let an='';addEventListener('resize',()=>{const x=albAng()+'|'+albVert();if(x!==an){an=x;renderAlb()}})}
$('#alBig').addEventListener('close',()=>{albG=false;albSel=0;renderAlb()});$('#alOv').addEventListener('close',()=>{albAnt.lis=true;albSoCalla();$('#alOv').innerHTML=''});
document.addEventListener('keydown',e=>{if(albG&&!$('#ed').open&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))albPaso(e.key==='ArrowRight'?1:-1)});
{let x0=null,y0=0;document.addEventListener('touchstart',e=>{const v=e.target.closest&&e.target.closest('#alV');x0=v&&e.touches.length===1&&albZ===1&&!(albG&&albR&&albVert())?e.touches[0].clientX:null;y0=x0==null?0:e.touches[0].clientY},{passive:true});document.addEventListener('touchend',e=>{if(x0==null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)albPaso(dx<0?1:-1)},{passive:true})}

/* ---------- especialidades por mes, premios por puesto y banco de preguntas aparte ---------- */
const esMx=()=>Math.max(1,uCf('esMx',3));
const esPz=()=>['es1','es2','es3','es4'].map(pcf);
const pzTx=z=>`1.º ${z[0]} · 2.º ${z[1]} · 3.º ${z[2]} · los demás ${z[3]}`;
const mesAct=()=>hoy().slice(0,7);
const mesL=(k,y)=>{const [a,m]=String(k||'').split('-');return MESES[+m-1]?MESES[+m-1].toLowerCase()+(y?' de '+a:''):''};
const carpEst=c=>c.on===false?'oculta':!c.mes?'libre':c.mes===mesAct()?'mes':c.mes>mesAct()?'pronto':'cerrada';
const carpAb=c=>['libre','mes'].includes(carpEst(c));
const carpNo=c=>{const e=carpEst(c);return e==='pronto'?`Se abre en ${mesL(c.mes,1)}.`:e==='cerrada'?`Se trabajó en ${mesL(c.mes,1)} y ya cerró.`:e==='oculta'?'Está oculta.':''};
/* las preguntas viven aparte (espban) para que la página abra rápido y el conquistador solo las reciba al empezar su examen; bn = cuántas hay */
const bnN=c=>c.bn!=null?n0(c.bn):bancoOf(c).length;
async function bnGet(c){if(c.bn==null)return bancoOf(c);const d=await db.doc('espban/'+c.id).get();return d.exists?((d.data()||{}).q||[]).filter(q=>q&&q.q):[]}
/* completa = ficha aprobada y, si hay examen, examen aprobado. El puesto es por orden de término; cada ficha guarda los premios que valían al aprobarla */
function espFin(per){const by={};(S.espfichas||[]).forEach(x=>{if(x.estado!=='aprobada'||!Array.isArray(x.pz)||perOf(x)!==per)return;let t=n0(x.tr);if(x.exq){const r=myEx(x.mid,x.carp);if(!exAp(r,mById(x.mid)))return;t=Math.max(t,n0(r.t))}(by[x.carp]=by[x.carp]||[]).push({x,t,mid:x.mid})});
 for(const k in by)by[k].sort((a,b)=>a.t-b.t||String(a.mid).localeCompare(String(b.mid))).forEach((o,i)=>{o.pos=i+1;o.pts=n0(o.x.pz[Math.min(i,3)])});return by}
const pzBox=z=>`<div class="pzs">${['1.º puesto','2.º puesto','3.º puesto','Los demás'].map((t,i)=>`<div class="pz${i}"><b>${n0(z[i])}</b><span>${t}</span></div>`).join('')}</div>`;
function carpPodio(c,sx){if(!okFiles(c.hoja).length&&!(c.req||[]).length)return '';const fin=espFin(P)[c.id]||[],m=sx?null:actor(),r=m&&myFi(m.id,c.id),x=m&&myEx(m.id,c.id),ex=!!(c.exOn&&bnN(c)),o=m&&fin.find(q=>q.mid===m.id);
 const li=(ok,t)=>`<li class="${ok?'ok':''}"><i aria-hidden="true">${ok?'&#10003;':''}</i>${t}</li>`;
 return `<section class="cvg cvpz"><h4>&#127942; Pioneros por completarla</h4>${pzBox(esPz())}
 ${m?o?`<p class="cvok">¡La completaste! Quedaste en el <b>${o.pos}.º puesto</b> y ganaste <b>${o.pts} pioneros</b>.</p>`:`<ul class="cvst">${li(r,'Enviar tu ficha completa')}${li(r&&r.estado==='aprobada','Que aprueben tu ficha')}${ex?li(exAp(x,m),'Aprobar el examen en línea'):''}</ul>`:''}
 <p class="note" style="margin:8px 0 0">El puesto va por orden: cuenta desde que tienes ${ex?'la ficha y el examen aprobados':'la ficha aprobada'}.</p>
 ${(owner||ses||myId)&&fin.length?`<h5 class="cvh5">Ya la completaron</h5><ul class="ppl">${fin.map(q=>{const w=mById(q.mid);return `<li><span class="who2"><b class="pos">${q.pos}°</b>${w?av(w,'s'):''}${h(short((w&&w.nombre)||q.x.nombreM||''))}</span><b class="num">+${q.pts}</b></li>`}).join('')}</ul>`:''}</section>`}
function renderCarp(fz){const box=$('#esCarp');if(!box)return;const ae=document.activeElement;if(fz!==1&&ae&&ae.tagName==='SELECT'&&box.contains(ae))return;
 const ed=admin||can('secretaria'),sx=staffEx(),m=sx?null:actor(),F=espFin(P),Y=String(P),ma=mesAct(),mx=esMx();
 const cs=S.espcarp.filter(c=>sx||c.on!==false).slice().sort((a,b)=>String(a.nombre).localeCompare(String(b.nombre),'es')),nM=k=>S.espcarp.filter(c=>c.on!==false&&c.mes===k).length;
 const op=(v,t,s)=>`<option value="${v}"${s?' selected':''}>${t}</option>`;
 const sel=c=>{const v=c.on===false?'x':c.mes||'',ks=[...new Set([...MESES.map((_,i)=>Y+'-'+pad(i+1)),...(c.mes?[c.mes]:[])])].sort();return `<label class="carpm">¿Cuándo se trabaja?<select data-esmes="${h(c.id)}">${op('x','Oculta',v==='x')}${op('','Abierta todo el año',v==='')}${ks.map(k=>op(k,MESES[+k.slice(5)-1]+(k.slice(0,4)===Y?'':' '+k.slice(0,4))+` (${nM(k)} de ${mx})`,v===k)).join('')}</select></label>`};
 const card=c=>{const n=carpN(c),e=carpEst(c),bl=!sx&&e==='pronto',fin=F[c.id]||[],o=m&&fin.find(q=>q.mid===m.id),r=m&&myFi(m.id,c.id);
  const es=o?`<i class="carpt1 ok">Completa: ${o.pos}.º puesto, +${o.pts}</i>`:r?`<i class="carpt1">Ficha ${r.estado==='aprobada'?'aprobada: falta el examen':r.estado==='observada'?'no aprobada':'enviada'}</i>`:'';
  return `<div class="carpw1${e==='oculta'?' off':''}${bl?' blk':''}"><button type="button" class="carpc" data-act="carpopen" data-id="${h(c.id)}"${bl?' disabled':''}><span class="carpi">${espPh(c.nombre,'emlg s')}</span><span class="carpt"><b>${h(c.nombre)}</b><small>${h(c.area||'Especialidad')} · ${bl?'se abre en '+mesL(c.mes):e==='cerrada'?'fue en '+mesL(c.mes):n+(n===1?' archivo':' archivos')}${fin.length?` · ${fin.length} ${fin.length===1?'la completó':'la completaron'}`:''}</small>${es}</span><span class="carpgo" aria-hidden="true">${bl?'&#128274;':'&#8250;'}</span></button>${admin?sel(c):''}</div>`};
 const G=[['mes',`Las de ${mesL(ma,1)}`,'Solo se pueden hacer durante este mes.'],['libre','Abiertas todo el año',''],['pronto','Más adelante','Se abren solas el primer día de su mes.'],['cerrada','Meses anteriores','Ya cerraron: se pueden mirar, pero no enviar fichas ni rendir exámenes.'],['oculta','Ocultas','Solo las ve la directiva. Ponles un mes para que los conquistadores las trabajen.']];
 st.carpO=st.carpO||{};box.querySelectorAll('details[data-cg]').forEach(d=>st.carpO[d.dataset.cg]=d.open);
 const gr=G.map(([k,t,p])=>{const l=cs.filter(c=>carpEst(c)===k);if(!l.length)return k==='mes'&&cs.some(c=>c.mes)?`<h3 class="carph">${t}</h3><p class="note">Este mes no hay una especialidad elegida.</p>`:'';if(k==='pronto')l.sort((a,b)=>String(a.mes).localeCompare(b.mes));if(k==='cerrada')l.sort((a,b)=>String(b.mes).localeCompare(a.mes));const g=`${p?`<p class="note">${p}</p>`:''}<div class="carpg">${l.map(card).join('')}</div>`;
  return k==='oculta'||k==='cerrada'?`<details class="carpd" data-cg="${k}"${st.carpO[k]?' open':''}><summary>${t} <span class="tag">${l.length}</span></summary>${g}</details>`:`<h3 class="carph">${t}</h3>${g}`}).join('');
 const cal=admin?`<details class="carpd" data-cg="cal"${st.carpO.cal?' open':''}><summary>&#128197; Calendario ${h(Y)}: hasta ${mx} por mes</summary><label class="carpmx">Especialidades por mes, como máximo<select data-esmax>${[1,2,3,4,5,6].map(i=>op(i,i,i===mx)).join('')}</select></label><div class="carpcal">${MESES.map((n,i)=>{const k=Y+'-'+pad(i+1),l=S.espcarp.filter(c=>c.on!==false&&c.mes===k);return `<div class="${k===ma?'now':''}"><b>${n}</b>${l.map(c=>`<span>${h(c.nombre)}</span>`).join('')||'<span class="note">Sin elegir</span>'}</div>`}).join('')}</div></details>`:'';
 box.innerHTML=`<div class="panel carpw"><div class="head"><div><h2>Desarrolla una especialidad conmigo</h2><p>Abre la carpeta, descarga la ficha, complétala y súbela una sola vez. Después rinde el examen en línea. Pioneros por cada especialidad completa: ${pzTx(esPz())}.</p></div>${ed?'<button class="pri sm" data-act="carpnew">Nueva carpeta</button>':''}</div>
 ${admin?'<p class="note">Elige en qué mes se trabaja cada una: solo se podrá hacer en ese mes, y se abre y se cierra sola.</p>':''}${cal}${gr||empty(sx?'Aún no hay carpetas. La secretaría o la dirección pueden crear la primera.':'Todavía no hay especialidades habilitadas.')}</div>`}
document.addEventListener('change',async e=>{const s=e.target,D=s&&s.dataset;if(!D)return;
 if(D.esmax!==undefined){if(!admin)return;const v=+s.value;s.blur();if(await act(()=>db.doc('club/config').set({esMx:v},{merge:true})))toast(`Listo: hasta ${v} ${v===1?'especialidad':'especialidades'} por mes.`);renderCarp(1)}
 else if(D.esmes!==undefined){if(!admin)return;const c=S.espcarp.find(x=>x.id===D.esmes),v=s.value;s.blur();if(!c)return;
  if(/^\d/.test(v)){const n=S.espcarp.filter(x=>x.id!==c.id&&x.on!==false&&x.mes===v).length;if(n>=esMx()){toast(`${MESES[+v.slice(5)-1]} ya tiene ${n} ${n===1?'especialidad':'especialidades'}, que es el máximo por mes. Mueve una o sube el máximo en el calendario.`);renderCarp(1);return}}
  if(await act(()=>db.doc('espcarp/'+c.id).update(v==='x'?{on:false,mes:''}:{on:true,mes:v})))toast(v==='x'?`${c.nombre}: oculta para los conquistadores.`:v?`${c.nombre}: solo se podrá hacer en ${mesL(v,1)}.`:`${c.nombre}: abierta todo el año.`);renderCarp(1)}});

/* ---------- unidades: al quitar una, todos pasan solos a la que corresponde ---------- */
const uRg=u=>{const t=String((S.unidades.find(x=>x.nombre===u)||{}).edad||'').match(/(\d+)(?:\D+(\d+))?/);return t?[+t[1],+(t[2]||t[1])]:null};
/* us = unidades que se quitan; sin us, las que no llegan al mínimo. Destino: mismo género, con sitio para todos y las edades más cercanas; si ninguna tiene sitio, se reparten */
function uMezcla(us,T){const sim={},av=[],fuera=[],no=new Set();unidades().forEach(u=>sim[u]={m:asMs(u,T),l:consDe(u)});
 const md=u=>{const x=uRg(u);return x?(x[0]+x[1])/2:12.5},n=x=>sim[x].m.length;
 const una=u=>{const c=Object.keys(sim).filter(x=>x!==u&&!(us||[]).includes(x)&&UGEN(x)===UGEN(u));if(!sim[u]||!c.length){av.push(`${u} no se puede unir: no hay otra unidad del mismo género.`);return false}
  const {m,l}=sim[u],ord=(a,b)=>Math.abs(md(a)-md(u))-Math.abs(md(b)-md(u))||n(a)-n(b);
  let d=c.filter(x=>n(x)+m.length<=uMax()).sort((a,b)=>(n(b)>=uMin())-(n(a)>=uMin())||ord(a,b))[0];
  if(d)sim[d].m=sim[d].m.concat(m);
  else{const q={};m.forEach(x=>{let k=c.filter(y=>n(y)<uMax()).sort(ord)[0];if(!k)k=c.slice().sort((a,b)=>n(a)-n(b))[0];sim[k].m=sim[k].m.concat(x);q[k]=(q[k]||0)+1});d=Object.keys(q).sort((a,b)=>q[b]-q[a])[0]||c.slice().sort(ord)[0]}
  sim[d].l=sim[d].l.concat(l);delete sim[u];fuera.push({de:u,a:d});return true};
 if(us)us.forEach(una);else{let u;while((u=Object.keys(sim).filter(x=>!no.has(x)&&n(x)<uMin()).sort((a,b)=>n(a)-n(b))[0]))if(!una(u))no.add(u)}
 const mv=[],lv=[];Object.entries(sim).forEach(([d,s])=>{const vis=new Set();s.m.forEach(m=>{const o=pvAt(m,'unidad',T),k=String(pvAt(m,'cargoU',T)||''),dup=!!k&&vis.has(k);if(k)vis.add(k);if(o!==d)mv.push({m,de:o,a:d,c:k,q:dup})});s.l.forEach(l=>{if(l.unidad!==d)lv.push({l,de:l.unidad,a:d})})});
 /* destino que se muestra: a donde va la mayoría */
 fuera.forEach(f=>{const q={};mv.filter(x=>x.de===f.de).forEach(x=>q[x.a]=(q[x.a]||0)+1);const k=Object.keys(q).sort((a,b)=>q[b]-q[a])[0]||(lv.find(x=>x.de===f.de)||{}).a;if(k)f.a=k;else{let g=0;while(!sim[f.a]&&g++<20){const z=fuera.find(y=>y.de===f.a);if(!z)break;f.a=z.a}}});
 [...new Set([...mv,...lv].map(x=>x.a))].forEach(d=>{if(n(d)>uMax())av.push(`${d} queda con ${n(d)} conquistadores (el máximo es ${uMax()}): no hay más sitio en otra unidad.`);if(sim[d].l.length>uLid()&&lv.some(x=>x.a===d))av.push(`${d} queda con ${sim[d].l.length} consejeros (el máximo es ${uLid()}): puedes cambiar a alguno en Miembros.`)});
 return {mv,lv,av:[...new Set(av)],fuera,T}}
const uMezHtml=r=>`${r.fuera.map(f=>`<div class="umez"><h4>${h(f.de)} &#8594; ${h(f.a)}</h4><ul class="ppl">${r.mv.filter(x=>x.de===f.de).map(x=>`<li><span class="who2">${av(x.m,'s')}${h(short(x.m.nombre))}</span><span class="note">pasa a <b>${h(x.a)}</b>${x.q?' · deja el cargo de '+h(x.c):''}</span></li>`).join('')}${r.lv.filter(x=>x.de===f.de).map(x=>`<li><span class="who2">${av(x.l,'s')}${h(short(x.l.nombre))} <span class="tag consj">Consejero(a)</span></span><span class="note">pasa a <b>${h(x.a)}</b></span></li>`).join('')}${r.mv.some(x=>x.de===f.de)||r.lv.some(x=>x.de===f.de)?'':'<li class="note">No tiene integrantes ni consejeros.</li>'}</ul></div>`).join('')}${r.av.map(x=>`<p class="aviso">${h(x)}</p>`).join('')}`;
async function uAplica(r,auto){const T=r.T,ed=[];const ok=await act(async()=>{
  for(const x of r.mv)await db.doc('miembros/'+x.m.id).update({p:{[T]:{unidad:x.a,...(x.q?{cargoU:''}:{})}}});
  for(const x of r.lv)await db.doc('lideres/'+x.l.id).update({unidad:x.a});
  for(const d of [...new Set(r.mv.map(x=>x.a))]){const i=S.unidades.find(x=>x.nombre===d);if(!i)continue;const rs=[uRg(d),...r.fuera.filter(f=>r.mv.some(x=>x.de===f.de&&x.a===d)).map(f=>uRg(f.de))].filter(Boolean);if(!rs.length)continue;const a=Math.min(...rs.map(x=>x[0])),b=Math.max(...rs.map(x=>x[1])),nu=`${a} a ${b} años`,o=uRg(d);if(o&&o[0]===a&&o[1]===b)continue;ed.push({id:i.id,edad:i.edad||''});await db.doc('unidades/'+i.id).update({edad:nu})}
  await db.doc('club/config').update({unidadesList:UNIDADES.filter(u=>!r.fuera.some(f=>f.de===u)),uniFus:{t:Date.now(),per:T,auto:!!auto,por:keyN(myKey())||'',fuera:r.fuera,mv:r.mv.map(x=>({id:x.m.id,de:x.de,a:x.a,c:x.c})),lv:r.lv.map(x=>({id:x.l.id,de:x.de,a:x.a})),ed},...(auto?{uniAutoF:uPlazo()}:{})})});
 if(ok){r.fuera.forEach(f=>{const g=[...r.mv.filter(x=>x.de===f.de).map(x=>['m:'+x.m.id,x.a]),...r.lv.filter(x=>x.de===f.de).map(x=>['l:'+x.l.id,x.a])],by={};g.forEach(([k,a])=>(by[a]=by[a]||[]).push(k));for(const a in by)avisar(by[a],'Cambio de unidad',`La unidad ${f.de} se unió a otra. Desde hoy perteneces a la unidad ${a}. ¡Bienvenido!`,'#unidad')})}return ok}
async function uDeshacer(b){const f=S.config.uniFus;if(!owner||!f)return;if(!b.dataset.s){b.dataset.s=1;b.textContent='¿Regresar a todos a su unidad anterior? Toca otra vez';return}b.disabled=true;
 if(await act(async()=>{for(const x of f.mv||[]){const m=mAny(x.id);if(m&&pvAt(m,'unidad',f.per)===x.a)await db.doc('miembros/'+x.id).update({p:{[f.per]:{unidad:x.de,cargoU:x.c||''}}})}
  for(const x of f.lv||[]){const l=S.lideres.find(y=>y.id===x.id);if(l&&l.unidad===x.a)await db.doc('lideres/'+x.id).update({unidad:x.de})}
  for(const x of f.ed||[])await db.doc('unidades/'+x.id).update({edad:x.edad});
  await db.doc('club/config').update({unidadesList:[...new Set([...UNIDADES,...(f.fuera||[]).map(y=>y.de)])],uniFus:null,uniAutoF:uPlazo()})}))toast('Listo: cada uno regresó a su unidad anterior.')}
function openUnrem(u,T){if(!owner)return;const r=uMezcla(u?[u]:null,T||P),f=$('#edf');
 f.innerHTML=`<h3>${u?'Quitar la unidad '+h(u):'Unidades que no llegan al mínimo'}</h3>${r.fuera.length?`<p class="note">Todos pasan solos a la unidad que corresponde: del mismo género, con sitio y con las edades más cercanas. ${u?'Su':'Cada una guarda su'} logo y sus datos se guardan por si vuelve.</p>${uMezHtml(r)}`:`${r.av.map(x=>`<p class="aviso">${h(x)}</p>`).join('')||`<p>Todas las unidades tienen por lo menos ${uMin()} integrantes: no hace falta mover a nadie.</p>`}`}
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button>${r.fuera.length?`<button type="submit" class="pri">${u?'Quitarla y pasar a todos':'Hacer el cambio ahora'}</button>`:''}</div>`;
 $('#edX').onclick=()=>$('#ed').close();f.onsubmit=async e=>{e.preventDefault();const s=f.querySelector('[type=submit]');if(!s||s.disabled)return;s.disabled=true;s.textContent='Pasando a todos…';if(await uAplica(r)){$('#ed').close();st.unSel=r.fuera[0].a;toast('Listo: '+r.fuera.map(x=>x.de+' pasó a '+x.a).join(', ')+'.');render()}else s.disabled=false};
 dlgClean(f);$('#ed').showModal()}
/* al pasar el plazo se hace solo, una vez, cuando entra el director */
function uAuto(){const p=uPlazo();if(uAuto.on||!owner||!db||!p||hoy()<=p||S.config.uniAutoF===p||!S.miembros.length||!S.lideres.length||!S.unidades.length)return;uAuto.on=1;
 setTimeout(async()=>{const T=perAct(),r=uMezcla(null,T);if(!r.fuera.length){await act(()=>db.doc('club/config').update({uniAutoF:p}));return}
  if(await uAplica(r,1)&&!document.querySelector('dialog[open]')){$('#edf').innerHTML=`<h3>Las unidades se unieron solas</h3><p>Pasó el plazo del ${h(fD(p,{day:'numeric',month:'long',year:'numeric'}))} y estas unidades no llegaron a ${uMin()} integrantes:</p>${uMezHtml(r)}<p class="note">Si no estás de acuerdo, en Tu unidad, «Reglas de las unidades», puedes deshacerlo.</p><div class="acts"><button type="button" class="pri" data-act="close">Entendido</button></div>`;$('#ed').showModal()}},4000)}

/* ---------- concursos ---------- */
const ccA=()=>admin||can('secretaria');
const ccEst=c=>c.cerrado?'fin':c.ini&&hoy()<c.ini?'pronto':c.fin&&hoy()>c.fin?'esp':'ab';
const ccIns=id=>(S.concins||[]).filter(x=>x.cid===id).sort((a,b)=>n0(a.t)-n0(b.t));
/* virtual: suben su trabajo aquí; físico: lo entregan o lo presentan en el club */
const ccVir=c=>c.mod?c.mod==='virtual':c.tipo!=='uni';
const ccAbre=c=>ccEst(c)==='ab'&&(c.tipo!=='uni'||ccVir(c));
/* foto del concurso y del ganador: cada una en su documento; se piden solo cuando se ven y quedan guardadas en el equipo */
const CCI=new Map();
function ccImg(id){if(!CCI.has(id))CCI.set(id,(async()=>{const r=db.doc('concimg/'+id);let s=null;try{s=await r.get({source:'cache'})}catch(e){}if(!s||!s.exists)s=await r.get();const d=s.exists&&s.data().d;if(!/^data:image\/jpeg;base64,[\w+/=]+$/.test(d||''))throw 0;return d})().catch(e=>{CCI.delete(id);throw e}));return CCI.get(id)}
const ccPon=im=>ccImg(im.dataset.ci).then(u=>{im.src=u;im.closest('.ccph,.ccpv').classList.add('ok')}).catch(()=>{const p=im.closest('.ccph');if(p)p.hidden=true});
let ccOb=null;function ccFotos(box){const l=box.querySelectorAll('img[data-ci]:not([src])');if(!('IntersectionObserver' in window)){l.forEach(ccPon);return}
 ccOb=ccOb||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ccOb.unobserve(e.target);ccPon(e.target)}}),{rootMargin:'200px'});l.forEach(i=>ccOb.observe(i))}
/* campo para poner, cambiar o quitar una foto en un formulario */
const ccFpH=(t,n)=>`<div class="ccfp"><b>${t}</b><p class="note" style="margin:0">${n}</p><div class="ccpv" id="ccPv"></div><div class="acts"><label class="btn sm"><span id="ccFt">Subir foto</span><input type="file" id="ccFi" accept="image/jpeg,image/png,image/webp" hidden></label><button type="button" class="sm" id="ccFq" hidden>Quitar foto</button></div></div>`;
function ccFpU(cur){const s={cur:cur||'',d:'',q:false},pv=$('#ccPv');const ver=()=>{const hay=s.d||(s.cur&&!s.q);pv.innerHTML=s.d?`<img src="${s.d}" alt="Vista de la foto">`:hay?`<img data-ci="${h(s.cur)}" alt="Foto actual">`:'';if(hay&&!s.d)ccPon(pv.firstChild);$('#ccFt').textContent=hay?'Cambiar foto':'Subir foto';$('#ccFq').hidden=!hay};ver();
 $('#ccFi').onchange=async e=>{const fl=e.target.files[0];e.target.value='';if(!fl)return;try{s.d=await lfFoto(fl);s.q=false;ver()}catch(x){toast('No se pudo leer esa foto. Prueba con otra en JPG o PNG.')}};
 $('#ccFq').onclick=()=>{s.d='';s.q=true;ver()};return s}
/* guarda la foto y devuelve su código; la anterior se borra cuando el concurso ya quedó guardado */
const ccFpG=async s=>s.d?(await db.collection('concimg').add({d:s.d,t:Date.now()})).id:s.q?'':s.cur;
const ccBorra=async(col,id)=>{if(id)try{await db.doc(col+'/'+id).delete()}catch(e){console.warn(e)}};
const CCS=['Concurso bíblico','Concurso de nudos','Concurso de canto','Concurso de dibujo','Concurso de orden cerrado','Concurso de oratoria','Concurso de primeros auxilios','Concurso de fotografía','Concurso de manualidades','Grito de unidad','Mejor uniforme'];
const POSN=['','1.º puesto','2.º puesto','3.º puesto','Participó'];
function renderConc(){const box=$('#ccBox');if(!box)return;const ed=ccA(),m=sesM(),nb=$('#ccNew');nb.innerHTML=ed?'<button type="button" class="pri" data-cq="new">Nuevo concurso</button>':'';
 const L=(S.concursos||[]).filter(inP).sort((a,b)=>String(b.fin||'').localeCompare(a.fin||'')),dl=(f,o)=>f?fD(f,{day:'numeric',month:'long',...o}):'';
 const card=c=>{const e=ccEst(c),uni=c.tipo==='uni',vir=ccVir(c),I=ccIns(c.id).filter(x=>!uni||(x.files||[]).length),mi=m&&I.find(x=>x.mid===m.id),pz=c.pz||[0,0,0,0],nf=mi?(mi.files||[]).length:0,mu=m&&uni?pv(m,'unidad'):'',co=mu?I.find(x=>x.u===mu&&x.mid!==m.id):null;
  const tg=e==='ab'?`<span class="tag ok">Abierto hasta el ${h(dl(c.fin))}</span>`:e==='pronto'?`<span class="tag p">Empieza el ${h(dl(c.ini))}</span>`:e==='esp'?'<span class="tag p">Cerrado: faltan los resultados</span>':'<span class="tag">Terminado</span>';
  const gan=uni?Object.entries(c.resU||{}).map(([u,p])=>({n:u,p:+p,i:ulogo(u)?`<img class="ulm" src="${h(ulogo(u))}" alt="">`:''})):Object.entries(c.res||{}).map(([id,p])=>{const w=mById(id);return {n:short((w&&w.nombre)||''),p:+p,i:w?av(w,'s'):'',pt:(c.premios||{})[id]}});gan.sort((a,b)=>a.p-b.p||a.n.localeCompare(b.n,'es'));
  const f3=gan.filter(x=>x.p<4),ot=gan.filter(x=>x.p===4);
  const g1=f3.filter(x=>x.p===1).map(x=>x.n).join(', ');
  return `<article class="panel cc cc-${e}">${c.img?`<button type="button" class="ccph" data-cq="ver" data-id="${h(c.id)}" data-v="img" aria-label="Ver en grande la foto del concurso"><img data-ci="${h(c.img)}" alt="Foto del concurso ${h(c.titulo)}"></button>`:''}<header><span class="cci" aria-hidden="true">${uni?'&#128737;&#65039;':'&#127942;'}</span><div>${tg}<h3>${h(c.titulo)}</h3><p class="note" style="margin:2px 0 0">${uni?'Compiten las unidades':'Individual'} · ${vir?'&#128241; Virtual':'&#129309; En físico'}${!uni&&I.length?` · ${I.length} ${I.length===1?'participante':'participantes'}`:''}</p></div></header>
  ${c.desc?`<p class="ccd">${h(c.desc)}</p>`:''}${c.pide&&e!=='fin'?`<p class="ccd ccpi"><b>${vir?'Qué tienes que subir':'Qué tienes que entregar o presentar'}:</b> ${h(c.pide)}</p>`:''}${pzBox(pz)}${uni?'<p class="note" style="margin:6px 0 0">Los pioneros son para cada integrante de la unidad.</p>':''}
  ${e==='fin'&&c.gimg?`<button type="button" class="ccph win" data-cq="ver" data-id="${h(c.id)}" data-v="gimg" aria-label="Ver en grande la foto del ganador"><img data-ci="${h(c.gimg)}" alt="Foto de quien ganó: ${h(g1)}"><span>&#127942; ${h(g1||'Ganador del concurso')}</span></button>`:''}${e==='fin'?`<ul class="ppl ccg">${f3.map(x=>`<li class="g${x.p}"><span class="who2"><b class="pos">${x.p}°</b>${x.i}${h(x.n)}</span><b class="num">+${n0(pz[x.p-1])}</b></li>`).join('')||'<li class="note">Sin ganadores registrados.</li>'}</ul>${ot.length?`<p class="note">También ${ot.length===1?'participó':'participaron'} (+${n0(pz[3])}): ${h(ot.map(x=>x.n).join(', '))}.</p>`:''}`:''}
  ${m&&ccAbre(c)&&(!uni||mu)?vir?mi&&nf?`<div class="ccm"><p><b>&#10003; ${uni?'Enviaste el trabajo de tu unidad':'Ya enviaste tu trabajo'}</b> (${nf} ${nf===1?'archivo':'archivos'}). Puedes cambiarlo hasta el ${h(dl(c.fin))}.</p><div class="acts"><button type="button" class="sm" data-cq="tra" data-id="${h(c.id)}" data-m="${h(m.id)}">Ver lo que envié</button><button type="button" class="sm" data-cq="sub" data-id="${h(c.id)}">Cambiar</button><button type="button" class="sm" data-cq="out" data-id="${h(c.id)}">Retirarme</button></div></div>`
   :mi?`<div class="ccm falta"><p><b>Ya estás participando, pero falta subir tu trabajo.</b> Tienes hasta el ${h(dl(c.fin))}.</p><div class="acts"><button type="button" class="pri" data-cq="sub" data-id="${h(c.id)}">Subir mi trabajo</button><button type="button" class="sm" data-cq="out" data-id="${h(c.id)}">Retirarme</button></div></div>`
   :co?`<div class="ccm"><p><b>&#10003; Tu unidad ya envió su trabajo.</b> Lo subió ${h(short((mById(co.mid)||{}).nombre||co.nombreM||''))}.</p></div>`:`<div class="acts"><button type="button" class="pri" data-cq="${uni?'sub':'in'}" data-id="${h(c.id)}">${uni?'Participar por mi unidad':'Participar'}</button></div>`
   :mi?`<div class="ccm"><p><b>&#10003; Ya estás participando.</b> ${mi.rec?'La directiva ya recibió tu trabajo.':'Se entrega o se presenta en físico, en el club.'}</p>${mi.rec?'':`<div class="acts"><button type="button" class="sm" data-cq="out" data-id="${h(c.id)}">Retirarme</button></div>`}</div>`:`<div class="acts"><button type="button" class="pri" data-cq="in" data-id="${h(c.id)}">Participar</button></div>`:''}
  ${I.length&&(ed||(!uni&&e!=='fin'))?`<details class="mt" data-cc="${h(c.id)}"${(st.ccO||{})[c.id]?' open':''}><summary>${uni?'Trabajos enviados':'Participantes'} (${I.length})</summary><ul class="ppl">${I.map(x=>{const w=mById(x.mid),n=(x.files||[]).length;return `<li><span class="who2">${w?av(w,'s'):''}${h((uni?x.u+' · ':'')+short((w&&w.nombre)||x.nombreM||''))}</span><span class="acts">${ed?n?`<button type="button" class="sm" data-cq="tra" data-id="${h(c.id)}" data-m="${h(x.mid)}">Ver trabajo${n>1?' ('+n+')':''}</button>`:vir?'<span class="note">Falta su trabajo</span>':`<button type="button" class="sm${x.rec?' on':''}" data-cq="rec" data-id="${h(c.id)}" data-m="${h(x.mid)}" aria-pressed="${!!x.rec}">${x.rec?'&#10003; Recibido':'Marcar recibido'}</button>`:''}</span></li>`}).join('')}</ul></details>`:''}
  ${ed?`<div class="acts ccad"><button type="button" class="sm${e==='esp'?' pri':''}" data-cq="res" data-id="${h(c.id)}">${e==='fin'?'Corregir resultados':'Poner resultados'}</button><button type="button" class="sm" data-cq="ed" data-id="${h(c.id)}">Editar</button><button type="button" class="sm dan" data-cq="del" data-id="${h(c.id)}">Eliminar</button></div>`:''}</article>`};
 st.ccO=st.ccO||{};box.querySelectorAll('details[data-cc]').forEach(d=>st.ccO[d.dataset.cc]=d.open);
 const G=[['Abiertos',['ab','esp']],['Próximos',['pronto']],['Terminados',['fin']]];
 const x=G.map(([t,k])=>{const l=L.filter(c=>k.includes(ccEst(c)));return l.length?`<h3 class="carph">${t}</h3><div class="ccs">${l.map(card).join('')}</div>`:''}).join('')||empty(ed?'Aún no hay concursos. Crea el primero con «Nuevo concurso».':'Todavía no hay concursos. Cuando la directiva abra uno, te llegará un aviso.');
 if(box.dataset.h!==x){box.dataset.h=x;box.innerHTML=x;ccFotos(box)}}
function openConc(id){if(!ccA())return;const c=(S.concursos||[]).find(x=>x.id===id)||{},f=$('#edf'),pz=c.pz||esPz(),hoy1=hoy();
 f.innerHTML=`<h3>${id?'Editar concurso':'Nuevo concurso'}</h3><label for="ccT">Nombre<input id="ccT" list="ccDl" required maxlength="80" value="${h(c.titulo||'')}" placeholder="Concurso bíblico"></label><datalist id="ccDl">${CCS.map(x=>`<option>${h(x)}</option>`).join('')}</datalist>
 <label for="ccD">De qué trata y qué deben hacer<textarea id="ccD" style="min-height:90px" placeholder="Ej.: preguntas de los evangelios. Traer Biblia.">${h(c.desc||'')}</textarea></label>
 <div class="cols"><label for="ccM">Cómo participan<select id="ccM"><option value="virtual"${ccVir(c)?' selected':''}>Virtual (suben su trabajo)</option><option value="fisico"${ccVir(c)?'':' selected'}>En físico (en el club)</option></select></label>
 <label for="ccK">Quiénes compiten<select id="ccK"><option value="ind"${c.tipo!=='uni'?' selected':''}>Cada conquistador</option><option value="uni"${c.tipo==='uni'?' selected':''}>Las unidades</option></select></label></div>
 <label for="ccQ"><span id="ccQl"></span><input id="ccQ" maxlength="200" value="${h(c.pide||'')}"></label>
 ${ccFpH('Foto del concurso (opcional)','Un afiche o una imagen: sale arriba en el concurso.')}
 <div class="cols"><label for="ccI">Empieza<input id="ccI" type="date" required value="${h(c.ini||hoy1)}"></label><label for="ccF">Termina<input id="ccF" type="date" required value="${h(c.fin||'')}"></label></div>
 <h4 style="margin:4px 0 0">Pioneros</h4><div class="cols">${['1.º puesto','2.º puesto','3.º puesto','Los demás que participen'].map((t,i)=>`<label for="ccP${i}">${t}<input id="ccP${i}" type="number" inputmode="numeric" min="0" max="1000" step="5" required value="${n0(pz[i])}"></label>`).join('')}</div>
 ${id?'':'<label class="ck"><input type="checkbox" id="ccV" checked>Avisar a todos los conquistadores</label>'}<p class="minus" id="ccE" role="alert"></p>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar</button></div>`;
 $('#edX').onclick=()=>$('#ed').close();const fp=ccFpU(c.img),qq=()=>{const v=$('#ccM').value==='virtual';$('#ccQl').textContent=v?'Qué deben subir':'Qué deben entregar o presentar';$('#ccQ').placeholder=v?'Ej.: una foto clara de tu dibujo terminado':'Ej.: tu dibujo en cartulina, el domingo antes de la formación'};$('#ccM').onchange=qq;qq();
 f.onsubmit=async e=>{e.preventDefault();const ini=$('#ccI').value,fin=$('#ccF').value,titulo=$('#ccT').value.trim();if(!titulo)return;if(fin<ini){$('#ccE').textContent='La fecha en que termina no puede ser antes de la que empieza.';return}const sb=f.querySelector('[type=submit]');sb.disabled=true;
  let img=c.img||'';try{img=await ccFpG(fp)}catch(x){sb.disabled=false;toast('No se pudo subir la foto. Prueba otra vez.');return}
  const d={titulo,desc:$('#ccD').value.trim(),mod:$('#ccM').value,pide:$('#ccQ').value.trim(),img,tipo:$('#ccK').value,ini,fin,pz:[0,1,2,3].map(i=>Math.min(1000,Math.max(0,Math.round(n0($('#ccP'+i).value)))))},av1=$('#ccV')&&$('#ccV').checked;
  if(id&&c.cerrado)d.premios=ccPrem({...c,...d});
  const ok=await act(()=>id?(({id:_x,...z})=>db.doc('concursos/'+id).set({...z,...d}))(c):db.collection('concursos').add({...d,cerrado:false,per:P,por:keyN(myKey())||'',t:Date.now()}));sb.disabled=false;if(img!==(c.img||''))ccBorra('concimg',ok?c.img:img);
  if(ok){$('#ed').close();toast(id?'Concurso guardado.':'Concurso creado.');if(!id&&av1)avisar(S.miembros.filter(x=>pv(x,'unidad')).map(x=>'m:'+x.id),'Nuevo concurso: '+titulo,`${d.tipo==='uni'?'¡Prepárate con tu unidad!':d.mod==='virtual'?'Es virtual: toca «Participar» en Concursos y sube tu trabajo.':'Es en físico: toca «Participar» en Concursos y entrégalo en el club.'} Termina el ${fD(fin,{day:'numeric',month:'long'})}. Primer puesto: ${d.pz[0]} pioneros.`,'#concursos')}};
 dlgClean(f);$('#ed').showModal()}
/* pioneros de cada conquistador según los puestos */
function ccPrem(c){const o={},z=c.pz||[];if(c.tipo==='uni')Object.entries(c.resU||{}).forEach(([u,p])=>asMs(u,perOf(c)).forEach(m=>{const v=n0(z[p-1]);if(v)o[m.id]=v}));else Object.entries(c.res||{}).forEach(([id,p])=>{const v=n0(z[p-1]);if(v)o[id]=v});return o}
function openConcRes(id){const c=(S.concursos||[]).find(x=>x.id===id);if(!c||!ccA())return;const uni=c.tipo==='uni',f=$('#edf'),R=uni?{...(c.resU||{})}:{...(c.res||{})};
 const I0=uni?[]:ccIns(id),hay=ccVir(c)?!!c.mod:I0.some(x=>x.rec),cumple=x=>!hay||(ccVir(c)?(x.files||[]).length>0:!!x.rec),no=c.cerrado?[]:I0.filter(x=>!cumple(x)&&!R[x.mid]);if(!uni&&!c.cerrado)I0.filter(cumple).forEach(x=>{if(!R[x.mid])R[x.mid]=4});if(uni&&!c.cerrado)unidades().filter(u=>asMs(u,P).length).forEach(u=>R[u]=R[u]||4);
 const nom=k=>uni?k:short((mById(k)||{}).nombre||k);
 const draw=()=>{const ks=Object.keys(R).sort((a,b)=>nom(a).localeCompare(nom(b),'es'));$('#crL').innerHTML=ks.map(k=>`<li><span>${h(nom(k))}</span><span class="acts"><select data-cr="${h(k)}" aria-label="Puesto de ${h(nom(k))}">${[1,2,3,4].map(i=>`<option value="${i}"${+R[k]===i?' selected':''}>${POSN[i]} (+${n0((c.pz||[])[i-1])})</option>`).join('')}</select><button type="button" class="sm" data-crx="${h(k)}" aria-label="Quitar a ${h(nom(k))}">&times;</button></span></li>`).join('')||'<li class="note">Todavía no agregaste a nadie.</li>';
  const fl=uni?unidades():S.miembros.filter(m=>pv(m,'unidad')).sort(byName).map(m=>m.id);$('#crA').innerHTML='<option value="">Agregar…</option>'+fl.filter(k=>!R[k]).map(k=>`<option value="${h(k)}">${h(uni?k:(mById(k)||{}).nombre||k)}</option>`).join('')};
 f.innerHTML=`<h3>Resultados: ${h(c.titulo)}</h3><p class="note">Elige el puesto de cada ${uni?'unidad':'participante'}. Si alguien no compitió, quítalo con la &times;. Puede haber empates.</p>${no.length?`<p class="aviso">${ccVir(c)?'No están en la lista porque no subieron su trabajo':'No están en la lista porque su trabajo no está marcado como recibido'}: ${h(no.map(x=>nom(x.mid)).join(', '))}. Si corresponde, agrégalos abajo.</p>`:''}<ul class="ppl" id="crL"></ul><label for="crA">Agregar ${uni?'una unidad':'a un conquistador'}<select id="crA"></select></label>${ccFpH('Foto del ganador (opcional)','Solo la ven los conquistadores y líderes con su cuenta.')}<p class="note">Al guardar, los pioneros pasan solos a su saldo digital y a cada uno le llega un aviso.</p><div class="acts" style="justify-content:flex-end"><button type="button" id="edX">Cancelar</button><button type="submit" class="pri">Guardar resultados</button></div>`;
 draw();$('#edX').onclick=()=>$('#ed').close();const fp=ccFpU(c.gimg);
 f.onclick=e=>{const x=e.target.closest('[data-crx]');if(x){delete R[x.dataset.crx];draw()}};
 f.onchange=e=>{const t=e.target;if(t.dataset.cr)R[t.dataset.cr]=+t.value;else if(t.id==='crA'&&t.value){R[t.value]=4;draw()}};
 f.onsubmit=async e=>{e.preventDefault();if(!Object.keys(R).length){toast('Agrega por lo menos a un participante.');return}const sb=f.querySelector('[type=submit]');sb.disabled=true;let gimg=c.gimg||'';try{gimg=await ccFpG(fp)}catch(x){sb.disabled=false;toast('No se pudo subir la foto. Prueba otra vez.');return}
  const d=uni?{resU:R,gimg}:{res:R,gimg},prem=ccPrem({...c,...d,cerrado:true}),ant=c.premios||{};
  /* se reemplaza el documento entero para que no queden puestos viejos */
  const {id:_i,...lim}=c,ok=await act(()=>db.doc('concursos/'+id).set({...lim,...d,premios:prem,cerrado:true,cerF:c.cerF||hoy(),cerPor:keyN(myKey())||''}));sb.disabled=false;if(gimg!==(c.gimg||''))ccBorra('concimg',ok?c.gimg:gimg);
  if(ok){$('#ed').close();toast('Resultados guardados: los pioneros ya están en sus cuentas.');const by={};Object.keys(prem).forEach(k=>{if(ant[k]===prem[k])return;const p=uni?R[pvAt(mById(k),'unidad',perOf(c))]:R[k];(by[p]=by[p]||[]).push('m:'+k)});for(const p in by)avisar(by[p],'Resultados: '+c.titulo,`${+p<4?`¡${uni?'Tu unidad quedó':'Quedaste'} en el ${POSN[p]}!`:'¡Gracias por participar!'} Ganaste ${n0((c.pz||[])[p-1])} pioneros.`,'#concursos')}};
 dlgClean(f);$('#ed').showModal()}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-cq]');if(!b)return;const k=b.dataset.cq,id=b.dataset.id,c=(S.concursos||[]).find(x=>x.id===id),m=sesM();
 if(k==='new')openConc('');else if(k==='ed')openConc(id);else if(k==='res')openConcRes(id);
 else if(k==='del'){if(!c||!ccA())return;if(!b.dataset.s){b.dataset.s=1;b.textContent=c.cerrado?'¿Eliminar? Se quitan sus pioneros. Toca otra vez':'¿Seguro? Toca otra vez';return}b.disabled=true;const I=ccIns(id);let que=0;if(await act(async()=>{const T=(await db.collection('conctra').where('cid','==',id).get()).docs.filter(z=>z.data().cid===id);
  for(const z of T){if(z.data().drv&&BK.drive)try{await BK.drive.borrar('conctra/'+z.id);continue}catch(e){if(e.cod!=='nohay')que++}await db.doc('conctra/'+z.id).delete()}
  for(const x of I)await db.doc('concins/'+x.id).delete();await db.doc('concursos/'+id).delete()})){ccBorra('concimg',c.img);ccBorra('concimg',c.gimg);toast(que?`Concurso eliminado. ${que===1?'Quedó 1 archivo':'Quedaron '+que+' archivos'} en la carpeta «Concursos» del Drive del club.`:'Concurso eliminado.')}else b.disabled=false}
 else if(k==='ver'){if(c&&c[b.dataset.v])ccVerFoto(c,b.dataset.v)}
 else if(k==='tra')ccVerTra(c,b.dataset.m);
 else if(k==='sub'){if(c&&m&&ccAbre(c))openCcSub(c)}
 else if(k==='rec'){const x=ccIns(id).find(y=>y.mid===b.dataset.m);if(!x||!ccA())return;b.disabled=true;const r=x.rec?0:Date.now();if(await act(()=>db.doc('concins/'+x.id).update({rec:r})))toast(r?'Marcado como recibido.':'Se quitó la marca.');b.disabled=false}
 else if(k==='in'){if(!c||!m)return;b.disabled=true;if(await act(()=>db.doc('concins/'+id+'_'+m.id).set({cid:id,mid:m.id,nombreM:m.nombre||'',u:pv(m,'unidad')||'',files:[],per:P,t:Date.now()}))){toast(ccVir(c)?'¡Ya estás participando! Ahora sube tu trabajo.':'¡Ya estás participando! Prepárate y mucho éxito.');if(ccVir(c))openCcSub(c)}else b.disabled=false}
 else if(k==='out'){if(!m)return;const x=ccIns(id).find(y=>y.mid===m.id),nf=x&&(x.files||[]).length;if(!b.dataset.s){b.dataset.s=1;b.textContent=nf?'¿Retirarte? Se borra tu trabajo. Toca otra vez':'¿Retirarte? Toca otra vez';return}b.disabled=true;if(await act(async()=>{if(x)await ccLimpia(x.files);await db.doc('concins/'+id+'_'+m.id).delete()}))toast('Te retiraste del concurso.');else b.disabled=false}});
/* trabajos: cada archivo va partido en documentos privados (conctra); en la inscripción solo queda la lista */
const CCMX=8*1024*1024,CCH=700000,ccPeso=n=>n>=1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';
const ccLimpia=async fs=>{for(const f of fs||[])if(f.b){if(f.v&&BK.drive)try{await BK.drive.borrar('conctra/'+f.b+'_0');continue}catch(e){console.warn('Drive',e);if(['red','drive','lecturas'].includes(e.cod))continue/* queda su nota: se limpia al eliminar el concurso */}for(let j=0;j<n0(f.k);j++)await db.doc('conctra/'+f.b+'_'+j).delete()}};
const ccLee=fl=>new Promise((r,j)=>{const x=new FileReader();x.onload=()=>r(x.result);x.onerror=()=>j(x.error);x.readAsDataURL(fl)});
const ccEnl=u=>{try{const x=new URL(u);return x.protocol==='https:'&&x.hostname.includes('.')?x.href:''}catch(e){return ''}};
/* con Drive: el archivo va al Drive del club y aquí queda su nota privada */
async function ccDrv(x,base,n,de,avisa){const p='conctra/'+base+'_0',bl=x.d?await (await fetch(x.d)).blob():x.fl,r=await BK.drive.subir(new File([bl],n,{type:x.ty}),p,avisa);try{await db.doc(p).set({...de,d:'',t:Date.now(),...r})}catch(e){BK.drive.anular(p,r).catch(()=>{});throw e}}
function openCcSub(c){const m=sesM();if(!m)return;const id=c.id,uni=c.tipo==='uni',ya=ccIns(id).find(x=>x.mid===m.id),an=(ya&&ya.files)||[],F=[],f=$('#edf');let mx=CCMX,drv=false;const tp=drvTope().then(t=>{if(t){drv=true;mx=t*1048576;const e=$('#ccMx');if(e)e.textContent=`Hasta 5 archivos y ${t} MB en total: fotos, videos, PDF, Word o audio.`}}).catch(()=>{});
 f.innerHTML=`<h3>${uni?'Trabajo de la unidad '+h(pv(m,'unidad')):'Mi trabajo'}: ${h(c.titulo)}</h3>${c.pide?`<p class="aviso"><b>Lo que se pide:</b> ${h(c.pide)}</p>`:''}${an.length?'<p class="note">Lo que subas ahora reemplaza lo que enviaste antes.</p>':''}
 <ul class="ppl" id="ccL"></ul><label class="btn" id="ccLb">Elegir fotos o archivos<input type="file" id="ccA" multiple accept="image/*,video/*,audio/*,application/pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx" hidden></label>
 <p class="note" style="margin:0" id="ccMx">Hasta 5 archivos y 8 MB en total: fotos, PDF, Word, audio o un video corto.</p>
 <label for="ccU">Si tu video es largo, pega aquí su enlace de YouTube o Drive (opcional)<input id="ccU" type="url" inputmode="url" placeholder="https://…" value="${h((an.find(x=>x.u)||{}).u||'')}"></label><p class="minus" id="ccE" role="alert"></p>
 <div class="acts" style="justify-content:flex-end"><button type="button" id="edX">${an.length?'Cancelar':'Lo subo después'}</button><button type="submit" class="pri">Enviar mi trabajo</button></div>`;
 const er=t=>{$('#ccE').textContent=t},pinta=()=>{$('#ccL').innerHTML=F.map((x,i)=>`<li><span style="overflow-wrap:anywhere">${h(x.n)} <span class="note">${ccPeso(x.s)}</span></span><button type="button" class="sm" data-ccx="${i}" aria-label="Quitar ${h(x.n)}">&times;</button></li>`).join('');$('#ccLb').classList.toggle('dis',F.length>4)};
 $('#edX').onclick=()=>$('#ed').close();f.onclick=e=>{const x=e.target.closest('[data-ccx]');if(x){F.splice(+x.dataset.ccx,1);er('');pinta()}};
 $('#ccA').onchange=async e=>{const l=[...e.target.files];e.target.value='';er('');await tp;for(const fl of l){if(F.length>4){er('Puedes enviar hasta 5 archivos.');break}
   let d='',ty=fl.type||'application/octet-stream',s=fl.size;if(/^image\/(jpeg|png|webp|gif|bmp)/.test(ty))try{d=await lfFoto(fl);ty='image/jpeg';s=Math.round((d.length-23)*.75)}catch(x){d=''}
   if(F.reduce((t,x)=>t+x.s,0)+s>mx){er(`«${fl.name}» pesa mucho: el límite es ${mx/1048576} MB en total. ${/^video/.test(ty)?'Súbelo a YouTube o Drive y pega el enlace abajo.':'Redúcelo o envía menos archivos.'}`);continue}
   if(!s){er(`«${fl.name}» está vacío.`);continue}F.push({n:fl.name,ty,s,d,fl})}pinta()};
 f.onsubmit=async e=>{e.preventDefault();er('');const uu=$('#ccU').value.trim(),en=uu?ccEnl(uu):'';if(uu&&!en){er('Ese enlace no es válido: debe empezar con https://');return}if(!F.length&&!en){er('Elige por lo menos un archivo o pega un enlace.');return}
  const sb=f.querySelector('[type=submit]');sb.disabled=true;const est=Date.now().toString(36),files=[],sub=[],tot=F.reduce((t,x)=>t+x.s,0);await tp;
  const ok=await act(async()=>{try{for(let i=0;i<F.length;i++){sb.textContent=`Subiendo ${i+1} de ${F.length}…`;const x=F[i],base=id+'_'+m.id+'_'+est+'_'+i,it={n:x.n.slice(0,120),ty:x.ty.slice(0,90),s:x.s,b:base,k:0};sub.push(it);
     if(drv)try{await ccDrv(x,base,`${c.titulo} - ${short(m.nombre)} - ${x.n}`,{cid:id,mid:m.id},p=>{sb.textContent=`Subiendo ${i+1} de ${F.length}: ${Math.round(p*100)} %`});it.k=it.v=1;files.push(it);continue}catch(e){if(tot>CCMX||!['red','drive','lleno','cupo'].includes(e.cod))throw e;console.warn('Drive',e)}
     const u=x.d||await ccLee(x.fl),b=u.slice(u.indexOf(',')+1),k=Math.ceil(b.length/CCH);for(let j=0;j<k;j++){await db.doc('conctra/'+base+'_'+j).set({cid:id,mid:m.id,d:b.slice(j*CCH,(j+1)*CCH),t:Date.now()});it.k=j+1}files.push(it)}
    if(en)files.push({n:'Enlace',u:en});
    if(ya)await db.doc('concins/'+id+'_'+m.id).update({files,tF:Date.now()});else await db.doc('concins/'+id+'_'+m.id).set({cid:id,mid:m.id,nombreM:m.nombre||'',u:pv(m,'unidad')||'',files,tF:Date.now(),per:P,t:Date.now()})}catch(x){ccLimpia(sub).catch(()=>{});throw x}});
  sb.disabled=false;sb.textContent='Enviar mi trabajo';if(!ok)return;$('#ed').close();toast('¡Listo! Tu trabajo quedó enviado.');ccLimpia(an).catch(x=>console.warn(x));
  if(!an.length)avisar([...secKeys(),...dirKeys()],'Trabajo de concurso',`${short(m.nombre)}${uni?' (unidad '+pv(m,'unidad')+')':''} envió su trabajo para «${c.titulo}».`,'#concursos')};
 pinta();dlgClean(f);if(!$('#ed').open)$('#ed').showModal()}
/* ventana grande para mirar fotos y trabajos */
function ccVent(k,t,s,cuerpo){const d=$('#cvd'),b=$('#cvb');b.innerHTML=`<header class="cvh"><div><span class="cvk">${h(k)}</span><h3>${h(t)}</h3><span>${h(s)}</span></div><button type="button" class="cvx0" data-cvclose aria-label="Cerrar">&times;</button></header>${cuerpo}`;d.onclick=e=>{if(e.target===d||e.target.closest('[data-cvclose]'))d.close()};if(!d.open)d.showModal();b.scrollTop=0;return b}
function ccVerFoto(c,k){const b=ccVent(k==='img'?'Foto del concurso':'Foto del ganador',c.titulo,'','<div class="ccph gr"><img alt=""></div>'),i=b.querySelector('img');ccImg(c[k]).then(u=>{i.src=u}).catch(()=>{i.parentNode.innerHTML='<p class="note">No se pudo abrir la foto.</p>'})}
const ccTy=t=>/^(image\/(jpeg|png|webp)|application\/pdf|audio\/[\w.+-]+|video\/[\w.+-]+)$/.test(t||'')?t:'application/octet-stream';
const ccBlob=async(x,avisa)=>{if(x.v){const b=await BK.drive.leer('conctra/'+x.b+'_0','application/octet-stream',avisa);return b.slice(0,b.size,ccTy(x.ty))}const p=[];for(let j=0;j<n0(x.k);j++){const s=await db.doc('conctra/'+x.b+'_'+j).get();if(!s.exists)throw 0;p.push(s.data().d)}const bin=atob(p.join('')),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:ccTy(x.ty)})};
function ccVerTra(c,mid){const x=c&&ccIns(c.id).find(y=>y.mid===mid),me0=sesM();if(!x||!(ccA()||(me0&&me0.id===mid)))return;const w=mById(mid),L=x.files||[];
 const b=ccVent('Trabajo enviado',short((w&&w.nombre)||x.nombreM||''),c.titulo+(x.tF?' · '+fT(x.tF):''),`<div class="ccvl">${L.map((y,j)=>`<section class="ccvf"><div class="price"><strong style="overflow-wrap:anywhere">${h(y.u?'Enlace':y.n)}</strong>${y.u?`<a class="btn sm" href="${h(ccEnl(y.u)||'#concursos')}" target="_blank" rel="noopener noreferrer">Abrir enlace</a>`:y.url?dlA(y.url,y.n,'btn sm'):`<button type="button" class="sm" data-ccd="${j}">Descargar</button>`}</div>${y.u?`<p class="note" style="overflow-wrap:anywhere">${h(y.u)}</p>`:y.b?`<div class="ccvb" data-ccv="${j}">${/^image\/jpeg$/.test(y.ty)?'<p class="note">Cargando…</p>':/^(application\/pdf|audio\/|video\/)/.test(y.ty)?`<button type="button" class="sm pri" data-ccb="${j}">${/pdf/.test(y.ty)?'Ver aquí':'Reproducir'}</button>`:''}</div>`:''}</section>`).join('')||'<p class="note">Todavía no envió nada.</p>'}</div>`);
 const U={},url=async(j,av)=>U[j]||(U[j]=URL.createObjectURL(await ccBlob(L[j],av))),mal=v=>{v.innerHTML='<p class="note">No se pudo abrir este archivo.</p>'};
 (async()=>{for(const v of b.querySelectorAll('[data-ccv]')){const j=+v.dataset.ccv;if(!/^image\/jpeg$/.test(L[j].ty))continue;try{const u=await url(j);v.innerHTML='<img alt="">';v.firstChild.alt=L[j].n;v.firstChild.src=u}catch(e){mal(v)}}})();
 b.querySelector('.ccvl').onclick=async e=>{const t=e.target.closest('[data-ccd],[data-ccb]');if(!t)return;const j=+(t.dataset.ccd||t.dataset.ccb),v=b.querySelector(`[data-ccv="${j}"]`);t.disabled=true;const tx=t.textContent;
  try{const u=await url(j,p=>{t.textContent=p<1?`Cargando ${Math.round(p*100)} %`:tx});t.textContent=tx;if(t.dataset.ccd){const l=document.createElement('a');l.href=u;l.download=L[j].n||'trabajo';document.body.appendChild(l);l.click();l.remove()}else if(/pdf/.test(L[j].ty)){v.innerHTML='';await showPdf(v,u,L[j].n)}else{const g=document.createElement(/^video/.test(L[j].ty)?'video':'audio');g.controls=true;g.src=u;v.replaceChildren(g);g.play().catch(()=>{})}}catch(x){t.textContent=tx;x&&x.cod?toast('No se pudo abrir: '+x.message):mal(v)}t.disabled=false};
 $('#cvd').addEventListener('close',()=>{b.querySelectorAll('audio,video').forEach(g=>g.pause());setTimeout(()=>Object.values(U).forEach(u=>URL.revokeObjectURL(u)),60000)},{once:true})}
}

/* botón Recargar (arriba, junto al rol) */
{const b=document.getElementById('rldBtn');if(b)b.onclick=async()=>{b.classList.add('on');b.textContent='Recargando…';try{await fetch(location.pathname,{cache:'reload'})}catch(e){}location.reload()}}
