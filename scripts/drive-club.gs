/* Club Emanuel: guarda en ESTE Google Drive los archivos que se suben en la página del club.
   Se pega en script.google.com con la cuenta de Google del club y se publica como «Aplicación web»
   (ejecutar como: yo · acceso: cualquier usuario). Solo puede tocar los archivos que él mismo crea.

   Quién puede ver, subir o borrar NO se decide aquí: cada pedido trae la sesión de la persona y se consulta
   con ella a la base de datos del club. Si la base de datos no le deja leer la nota del archivo, no se entrega. */

const BD = 'https://firestore.googleapis.com/v1/projects/club-emanuel/databases/(default)/documents/';
const GD = 'https://www.googleapis.com/drive/v3/';
const GS = 'https://www.googleapis.com/upload/drive/v3/files';
const RUTA = /^(blobs\/[A-Za-z0-9]{20}|conctra\/[A-Za-z0-9]+_[A-Za-z0-9]+_[a-z0-9]{1,12}_[0-4]_0)$/;
const MB = 1048576;
const MAX = 200 * MB;        // tope por archivo
const TROZO = 4 * MB;        // cada pedido lleva un pedazo (múltiplo de 256 KB)
const CUPO = 1024 * MB;      // lo máximo que una sola persona puede subir en 6 horas
const RAIZ = 'Club Emanuel - Archivos de la página';

function doGet() { return sale({ ok: true, club: 'emanuel' }); }

function doPost(e) {
  let r;
  try {
    const q = JSON.parse(e.postData.contents);
    const F = { estado: estado, ini: ini, parte: parte, sigue: sigue, lee: lee, borra: borra, anula: anula };
    if (!q || !Object.prototype.hasOwnProperty.call(F, q.a)) throw new Error('pedido');
    r = F[q.a](q);
    r.ok = true;
  } catch (x) {
    const m = String((x && x.message) || x);
    r = { ok: false, e: /^(pedido|sesion|permiso|lecturas|tamano|cupo|lleno|nohay|drive)$/.test(m) ? m : 'drive' };
    if (r.e === 'drive') console.error(m);
  }
  return sale(r);
}

function sale(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* Se ejecuta una vez desde el editor: pide el permiso de Google y crea las carpetas */
function preparar() {
  carpeta('blobs/');
  carpeta('conctra/');
  const c = cuota();
  console.log('Listo. Espacio usado: ' + (c.usado / 1073741824).toFixed(2) + ' GB de ' + (c.total / 1073741824).toFixed(0) + ' GB');
}

/* ---------- quién pide ---------- */
function resumen(t) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t));
}

function base(p, tok, metodo) {
  const r = UrlFetchApp.fetch(encodeURI(BD + p), { method: metodo || 'get', headers: { Authorization: 'Bearer ' + tok }, muteHttpExceptions: true });
  const c = r.getResponseCode();
  if (c === 401) throw new Error('sesion');
  if (c === 429) throw new Error('lecturas');
  if (c >= 500) throw new Error('drive');
  return { c: c, d: c === 200 ? JSON.parse(r.getContentText() || '{}') : null };
}

/* conquistador o líder con su sesión: la base de datos responde 403 a cualquier otro */
function miembro(tok) {
  if (typeof tok !== 'string' || tok.length < 20 || tok.length > 4000) throw new Error('sesion');
  const k = 'm' + resumen(tok), ch = CacheService.getScriptCache(), ya = ch.get(k);
  if (ya) return ya;
  const c = base('drvcfg/acceso', tok).c;
  if (c !== 200 && c !== 404) throw new Error('permiso');
  // la base de datos ya aceptó la sesión: recién ahora se le puede creer lo que dice
  const j = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(tok.split('.')[1])).getDataAsString());
  const uid = String(j.user_id || j.sub), queda = Math.floor(Number(j.exp) - Date.now() / 1000);
  if (queda > 60) ch.put(k, uid, Math.min(queda, 1800));
  return uid;
}

function firma(t) {
  const P = PropertiesService.getScriptProperties();
  let s = P.getProperty('S');
  if (!s) {
    const l = LockService.getScriptLock();
    l.waitLock(20000);
    try {
      s = P.getProperty('S');
      if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); P.setProperty('S', s); }
    } finally { l.releaseLock(); }
  }
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(t, s));
}

/* ---------- Drive ---------- */
function drive(u, o) {
  o = o || {};
  o.headers = Object.assign({ Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, o.headers || {});
  o.muteHttpExceptions = true;
  o.followRedirects = false;
  return UrlFetchApp.fetch(u, o);
}

function cabeza(r, n) {
  const H = r.getHeaders();
  for (const k in H) if (k.toLowerCase() === n) return String(H[k]);
  return '';
}

function cuota() {
  const ch = CacheService.getScriptCache(), ya = ch.get('q');
  if (ya) return JSON.parse(ya);
  const r = drive(GD + 'about?fields=storageQuota');
  if (r.getResponseCode() !== 200) throw new Error('about ' + r.getResponseCode() + ' ' + r.getContentText().slice(0, 300));
  const s = JSON.parse(r.getContentText()).storageQuota, o = { usado: Number(s.usage || 0), total: Number(s.limit || 0) };
  ch.put('q', JSON.stringify(o), 300);
  return o;
}

function creaCarpeta(nombre, padre) {
  const d = { name: nombre, mimeType: 'application/vnd.google-apps.folder' };
  if (padre) d.parents = [padre];
  const r = drive(GD + 'files?fields=id', { method: 'post', contentType: 'application/json', payload: JSON.stringify(d) });
  if (r.getResponseCode() !== 200) throw new Error('carpeta ' + r.getResponseCode() + ' ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText()).id;
}

function carpeta(p, nueva) {
  const k = p.indexOf('conctra/') === 0 ? 'Concursos' : 'Archivos', P = PropertiesService.getScriptProperties();
  let id = nueva ? '' : P.getProperty('C_' + k);
  if (id) return id;
  const l = LockService.getScriptLock();
  l.waitLock(20000);
  try {
    id = nueva ? '' : P.getProperty('C_' + k);
    if (id) return id;
    let r = nueva ? '' : P.getProperty('C');
    if (!r) { r = creaCarpeta(RAIZ); P.setProperty('C', r); }
    id = creaCarpeta(k, r);
    P.setProperty('C_' + k, id);
    return id;
  } finally { l.releaseLock(); }
}

/* ---------- pedidos ---------- */
function estado(q) {
  miembro(q.tok);
  const c = cuota();
  return { usado: c.usado, total: c.total };
}

function ini(q) {
  const uid = miembro(q.tok), s = Number(q.s), ch = CacheService.getScriptCache();
  if (!RUTA.test(q.p)) throw new Error('pedido');
  if (!(s > 0 && s <= MAX && s === Math.floor(s))) throw new Error('tamano');
  const van = Number(ch.get('c' + uid) || 0) + s;
  if (van > CUPO) throw new Error('cupo');
  const c = cuota();
  if (c.total && c.total - c.usado < s + 50 * MB) throw new Error('lleno');
  let ty = String(q.ty || '');
  if (!/^[\w.+-]+\/[\w.+-]+$/.test(ty) || ty.indexOf('application/vnd.google-apps') === 0) ty = 'application/octet-stream';
  const n = String(q.n || 'archivo').replace(/[\u0000-\u001f\\\/]+/g, ' ').trim().slice(0, 150) || 'archivo';
  const abre = nueva => drive(GS + '?uploadType=resumable&fields=id', {
    method: 'post', contentType: 'application/json; charset=UTF-8',
    headers: { 'X-Upload-Content-Type': ty, 'X-Upload-Content-Length': String(s) },
    payload: JSON.stringify({ name: n, mimeType: ty, parents: [carpeta(q.p, nueva)] })
  });
  let r = abre(false);
  if (r.getResponseCode() === 404) r = abre(true);      // alguien borró la carpeta: se crea otra
  const u = cabeza(r, 'location');
  if (r.getResponseCode() !== 200 || u.indexOf('https://www.googleapis.com/upload/drive/') !== 0) throw new Error('ini ' + r.getResponseCode() + ' ' + r.getContentText().slice(0, 300));
  ch.put('c' + uid, String(van), 21600);
  ch.remove('q');
  return { u: u, f: firma('u|' + u + '|' + q.p + '|' + s), tz: TROZO };
}

function pasa(q) {
  if (typeof q.u !== 'string' || q.f !== firma('u|' + q.u + '|' + q.p + '|' + q.s)) throw new Error('permiso');
}

function respuesta(r, q) {
  const c = r.getResponseCode();
  if (c === 200 || c === 201) {
    const id = JSON.parse(r.getContentText()).id;
    return { id: id, h: firma('a|' + q.p + '|' + id) };
  }
  if (c === 308) {
    const m = /(\d+)$/.exec(cabeza(r, 'range'));
    return { va: m ? Number(m[1]) + 1 : 0 };
  }
  throw new Error('parte ' + c + ' ' + r.getContentText().slice(0, 300));
}

function parte(q) {
  pasa(q);
  const b = Utilities.base64Decode(q.d), s = Number(q.s), i = Number(q.i), fin = i + b.length;
  if (!(i >= 0 && b.length > 0 && b.length <= TROZO && fin <= s)) throw new Error('pedido');
  return respuesta(drive(q.u, { method: 'put', contentType: 'application/octet-stream', headers: { 'Content-Range': 'bytes ' + i + '-' + (fin - 1) + '/' + s }, payload: b }), q);
}

/* si se cortó la señal: hasta dónde llegó */
function sigue(q) {
  pasa(q);
  return respuesta(drive(q.u, { method: 'put', headers: { 'Content-Range': 'bytes */' + Number(q.s) }, payload: '' }), q);
}

function nota(p, tok) {
  if (!RUTA.test(p)) throw new Error('pedido');
  if (typeof tok !== 'string' || tok.length < 20) throw new Error('sesion');
  const r = base(p, tok);
  if (r.c === 404) throw new Error('nohay');
  if (r.c !== 200) throw new Error('permiso');
  const f = r.d.fields || {}, id = f.drv && f.drv.stringValue, h = f.dh && f.dh.stringValue;
  if (!id || h !== firma('a|' + p + '|' + id)) throw new Error('permiso');
  return id;
}

function lee(q) {
  const ch = CacheService.getScriptCache(), k = 'l' + resumen(q.tok + '|' + q.p), i = Math.floor(Number(q.i) || 0);
  let id = ch.get(k);
  if (!id) { id = nota(q.p, q.tok); ch.put(k, id, 300); }
  const r = drive(GD + 'files/' + encodeURIComponent(id) + '?alt=media', { headers: { Range: 'bytes=' + i * TROZO + '-' + ((i + 1) * TROZO - 1) } }), c = r.getResponseCode();
  if (c === 404) throw new Error('nohay');
  if (c !== 200 && c !== 206) throw new Error('lee ' + c + ' ' + r.getContentText().slice(0, 300));
  const b = r.getContent(), m = /\/(\d+)$/.exec(cabeza(r, 'content-range'));
  return { d: Utilities.base64Encode(b), tot: m ? Number(m[1]) : b.length, tz: TROZO };
}

/* la nota se borra con la sesión de la persona: si la base de datos no se lo permite, el archivo queda */
function borra(q) {
  const id = nota(q.p, q.tok);
  if (base(q.p, q.tok, 'delete').c !== 200) throw new Error('permiso');
  tacho(id);
  CacheService.getScriptCache().remove('l' + resumen(q.tok + '|' + q.p));
  return {};
}

/* se subió pero la nota no se pudo guardar: el archivo suelto va a la papelera */
function anula(q) {
  miembro(q.tok);
  if (!RUTA.test(q.p) || q.h !== firma('a|' + q.p + '|' + q.id)) throw new Error('permiso');
  if (base(q.p, q.tok).c === 200) throw new Error('permiso');
  tacho(q.id);
  return {};
}

/* a la papelera (30 días para recuperarlo), nunca borrado definitivo */
function tacho(id) {
  const r = drive(GD + 'files/' + encodeURIComponent(id) + '?fields=id', { method: 'patch', contentType: 'application/json', payload: '{"trashed":true}' });
  if (r.getResponseCode() !== 200 && r.getResponseCode() !== 404) throw new Error('tacho ' + r.getResponseCode());
  CacheService.getScriptCache().remove('q');
}
