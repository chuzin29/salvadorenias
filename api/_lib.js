/* Utilidades del panel de admin: verificación de Google y escritura en GitHub. */
const GH = "https://api.github.com";

function env() {
  return {
    clientId: process.env.GOOGLE_CLIENT_ID || "",
    admin: (process.env.ADMIN_EMAIL || "").trim().toLowerCase(),
    token: process.env.GITHUB_TOKEN || "",
    repo: process.env.GITHUB_REPO || "",
    branch: (process.env.GITHUB_BRANCH || "").trim(),
  };
}

class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }

/** Verifica el token de Google y que sea EXACTAMENTE la cuenta del administrador. */
async function verificar(idToken) {
  const E = env();
  if (!E.clientId || !E.admin || !E.token || !E.repo) throw new HttpError(500, "Faltan variables de entorno en Vercel (GOOGLE_CLIENT_ID, ADMIN_EMAIL, GITHUB_TOKEN, GITHUB_REPO).");
  if (typeof idToken !== "string" || idToken.length < 100 || idToken.length > 4000) throw new HttpError(401, "Inicia sesión con Google.");
  const r = await fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(idToken));
  if (!r.ok) throw new HttpError(401, "La sesión de Google venció. Vuelve a iniciar sesión.");
  const t = await r.json();
  if (t.aud !== E.clientId) throw new HttpError(401, "Token de otra aplicación.");
  if (String(t.email_verified) !== "true") throw new HttpError(401, "Correo sin verificar.");
  if (!(Number(t.exp) > Date.now() / 1000)) throw new HttpError(401, "La sesión venció.");
  if (String(t.email || "").toLowerCase() !== E.admin) throw new HttpError(403, "Esta cuenta no tiene permiso.");
  return t.email;
}

async function gh(path, opts) {
  const E = env();
  const r = await fetch(GH + "/repos/" + E.repo + path, Object.assign({}, opts, { headers: Object.assign({ Authorization: "Bearer " + E.token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "admin-panel" }, (opts && opts.headers) || {}) }));
  const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
  if (!r.ok) throw new HttpError(r.status === 404 ? 404 : 502, "GitHub " + r.status + ": " + ((j && j.message) || "error") + " (" + E.repo + path.split("?")[0] + ")");
  return j;
}

/** Rama a usar: GITHUB_BRANCH si existe; si no, la rama principal del repo. También comprueba que el repo y el token sirvan. */
async function rama() {
  const E = env(); let j;
  try { j = await gh(""); } catch (e) {
    if (e.status === 404) throw new HttpError(404, "No encuentro el repositorio «" + E.repo + "» o el token no tiene acceso a él. Revisa GITHUB_REPO (formato dueño/nombre) y que el token incluya este repositorio.");
    throw e;
  }
  return E.branch || j.default_branch || "main";
}

async function leerArchivo(path) {
  const E = env();
  const j = await gh("/contents/" + path.split("/").map(encodeURIComponent).join("/") + "?ref=" + encodeURIComponent(await rama()));
  return { sha: j.sha, texto: Buffer.from(j.content || "", "base64").toString("utf8") };
}

async function escribirArchivo(path, contenido, mensaje, sha) {
  const E = env();
  const body = { message: mensaje, content: Buffer.isBuffer(contenido) ? contenido.toString("base64") : Buffer.from(contenido, "utf8").toString("base64"), branch: await rama() };
  if (sha) body.sha = sha;
  return gh("/contents/" + path.split("/").map(encodeURIComponent).join("/"), { method: "PUT", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } });
}

async function shaDe(path) { try { return (await leerArchivo(path)).sha; } catch (e) { if (e.status === 404) return null; throw e; } }

const idOk = (id) => typeof id === "string" && /^[a-z0-9]{2,12}$/.test(id);
const rutaDatos = (id) => "assets/js/datos/" + id + ".js";
const RUTA_UNICA = "assets/js/jugadoras.js";

/** Varios equipos (assets/js/datos/<id>.js) o un solo equipo (assets/js/jugadoras.js). */
const CAMPOS_MULTI = [["nombre", "Nombre"], ["corta", "Categoría corta"], ["temporada", "Temporada"], ["categoria", "Texto largo"]];
const CAMPOS_UNICO = [["nombre", "Nombre"], ["lema", "Lema"], ["temporada", "Temporada"], ["categoria", "Texto largo"], ["instagram", "Instagram (enlace)"]];
async function layout() {
  try { const lista = await gh("/contents/assets/js/datos?ref=" + encodeURIComponent(await rama())); return { tipo: "multi", lista }; }
  catch (e) { if (e.status === 404) return { tipo: "unico" }; throw e; }
}

/** El archivo de datos de varios equipos es JS con un JSON dentro: (window.EQUIPOS = ...).push({...}); */
function extraer(texto) {
  const a = texto.indexOf(".push("), b = texto.lastIndexOf(");");
  if (a < 0 || b < a) throw new HttpError(500, "No se pudo leer el archivo de datos.");
  return { cabecera: texto.slice(0, texto.indexOf("(window.EQUIPOS")), datos: JSON.parse(texto.slice(a + 6, b)) };
}
function armar(cabecera, datos) { return cabecera + "(window.EQUIPOS = window.EQUIPOS || []).push(" + JSON.stringify(datos, null, 1) + ");\n"; }

/** Archivo de un solo equipo: window.EQUIPO / JUGADORAS / SEMANAS. Se lee en un contexto aislado. */
function extraerUnico(texto) {
  const vm = require("vm"), w = {};
  vm.runInNewContext(texto, { window: w }, { timeout: 1000 });
  if (!w.EQUIPO || !Array.isArray(w.JUGADORAS)) throw new HttpError(500, "No se pudo leer el archivo de datos.");
  const i = texto.indexOf("window.EQUIPO");
  return { cabecera: i > 0 ? texto.slice(0, i) : "", equipo: w.EQUIPO, jugadoras: w.JUGADORAS, semanas: w.SEMANAS || [] };
}
function armarUnico(cabecera, equipo, jugadoras, semanas) {
  return cabecera + "window.EQUIPO = " + JSON.stringify(equipo, null, 1) + ";\n\nwindow.JUGADORAS = " + JSON.stringify(jugadoras, null, 1) + ";\n\nwindow.SEMANAS = " + JSON.stringify(semanas, null, 1) + ";\n";
}

async function listar() {
  const L = await layout();
  if (L.tipo === "unico") { const { texto } = await leerArchivo(RUTA_UNICA); return [{ id: "equipo", nombre: extraerUnico(texto).equipo.nombre }]; }
  const equipos = [];
  for (const f of L.lista.filter((x) => /^[a-z0-9]{2,12}\.js$/.test(x.name))) { const { datos } = extraer((await leerArchivo(f.path)).texto); equipos.push({ id: datos.id, nombre: datos.nombre }); }
  return equipos;
}
async function leerEquipo(id) {
  const L = await layout();
  if (L.tipo === "unico") {
    if (id !== "equipo") throw new HttpError(400, "Equipo inválido.");
    const x = extraerUnico((await leerArchivo(RUTA_UNICA)).texto);
    return { campos: CAMPOS_UNICO, datos: Object.assign({}, x.equipo, { id: "equipo", genero: "f", jugadoras: x.jugadoras, semanas: x.semanas }) };
  }
  if (!idOk(id)) throw new HttpError(400, "Equipo inválido.");
  return { campos: CAMPOS_MULTI, datos: extraer((await leerArchivo(rutaDatos(id))).texto).datos };
}
async function guardarEquipo(id, d, email) {
  const L = await layout();
  if (L.tipo === "unico") {
    if (id !== "equipo") throw new HttpError(400, "Equipo inválido.");
    const limpio = limpiar(d, "equipo", CAMPOS_UNICO), actual = await leerArchivo(RUTA_UNICA), x = extraerUnico(actual.texto);
    const equipo = Object.assign({}, x.equipo); CAMPOS_UNICO.forEach(([k]) => { if (limpio[k] != null) equipo[k] = limpio[k]; else if (k in equipo) equipo[k] = ""; });
    await escribirArchivo(RUTA_UNICA, armarUnico(x.cabecera, equipo, limpio.jugadoras, limpio.semanas), "Admin: actualizar " + equipo.nombre + " (" + email + ")", actual.sha);
    return;
  }
  if (!idOk(id)) throw new HttpError(400, "Equipo inválido.");
  const limpio = limpiar(d, id, CAMPOS_MULTI); limpio.genero = d.genero === "m" ? "m" : "f";
  const actual = await leerArchivo(rutaDatos(id)), { cabecera, datos } = extraer(actual.texto);
  await escribirArchivo(rutaDatos(id), armar(cabecera, Object.assign({}, datos, limpio)), "Admin: actualizar " + limpio.nombre + " (" + email + ")", actual.sha);
}

const str = (v, max, req) => { if (v == null || v === "") { if (req) throw new HttpError(400, "Falta un texto obligatorio."); return undefined; } if (typeof v !== "string" || v.length > max) throw new HttpError(400, "Texto inválido o muy largo."); return v.trim(); };
const numOrNull = (v) => { if (v == null || v === "") return null; const n = Number(v); if (!Number.isFinite(n) || Math.abs(n) > 100000) throw new HttpError(400, "Número inválido."); return n; };
const ruta = (v) => { if (v == null || v === "") return undefined; if (typeof v !== "string" || !/^assets\/fotos\/[A-Za-z0-9._-]{1,80}$/.test(v)) throw new HttpError(400, "Ruta de foto inválida."); return v; };

/** Valida y limpia lo que manda el navegador; nunca se escribe nada que no pase por aquí. */
function limpiar(d, id, campos) {
  if (!d || typeof d !== "object" || d.id !== id) throw new HttpError(400, "Datos inválidos.");
  if (!Array.isArray(d.jugadoras) || d.jugadoras.length > 40) throw new HttpError(400, "Lista de jugadores inválida.");
  const out = { id }; (campos || []).forEach(([k]) => { out[k] = str(d[k], 140, k === "nombre"); });
  const STATS = ["pj", "pts", "ppp", "rpp", "app", "rop", "tl"], EXT_N = ["ast", "reb", "rec", "blq", "tri", "ef", "pm", "per"];
  out.jugadoras = d.jugadoras.map((j) => {
    const o = { nombre: str(j.nombre, 40, true), apellido: str(j.apellido, 40, true), numero: j.numero == null || j.numero === "" ? null : Math.round(numOrNull(j.numero)), posicion: str(j.posicion, 30) || "Jugador" };
    if (o.numero != null && (o.numero < 0 || o.numero > 99)) throw new HttpError(400, "Número de camiseta inválido.");
    const rol = str(j.rol, 30); if (rol) o.rol = rol;
    const e = j.ext || {}, ext = {}; const mpj = str(e.mpj, 8); if (mpj) ext.mpj = mpj; EXT_N.forEach((k) => { const v = numOrNull(e[k]); if (v != null) ext[k] = v; }); o.ext = ext;
    if (j.alt != null && j.alt !== "") { const al = /^\d+(\.\d+)?$/.test(String(j.alt)) ? Number(j.alt) : str(String(j.alt), 20); if (al) o.alt = al; }
    const enc = str(j.enc, 20); if (enc && /^[0-9.% -]+$/.test(enc)) o.enc = enc;
    o.frase = str(j.frase, 160) || "";
    o.stats = {}; STATS.forEach((k) => { o.stats[k] = numOrNull((j.stats || {})[k]); });
    const f = ruta(j.foto), a = ruta(j.accion); if (f) o.foto = f; if (a) { o.accion = a; o.modo = "foto"; }
    return o;
  });
  const dup = new Set(); out.jugadoras.forEach((j) => { if (j.numero != null) { if (dup.has(j.numero)) throw new HttpError(400, "Hay dos jugadores con el número " + j.numero + "."); dup.add(j.numero); } });
  out.semanas = (Array.isArray(d.semanas) ? d.semanas : []).slice(0, 60).map((s) => {
    const l = s.linea || {}, o = { juego: Math.round(numOrNull(s.juego) || 0), mvp: Math.round(numOrNull(s.mvp)), linea: { pts: numOrNull(l.pts) || 0, reb: numOrNull(l.reb) || 0, ast: numOrNull(l.ast) || 0, rec: numOrNull(l.rec) || 0, ef: numOrNull(l.ef) || 0 } };
    const rv = str(s.rival, 60), mc = str(s.marcador, 20); if (rv) o.rival = rv; if (mc) o.marcador = mc;
    o.podio = (Array.isArray(s.podio) ? s.podio : []).slice(0, 3).map((p) => ({ num: Math.round(numOrNull(p.num)), ef: numOrNull(p.ef) || 0 }));
    if (!out.jugadoras.some((j) => j.numero === o.mvp)) throw new HttpError(400, "El MVP del juego " + o.juego + " no coincide con ningún número de camiseta.");
    return o;
  });
  return out;
}

async function cuerpo(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > 3e6) throw new HttpError(413, "Demasiado grande."); chunks.push(c); }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); } catch (e) { throw new HttpError(400, "JSON inválido."); }
}

function manejar(fn, metodo) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      if (req.method !== metodo) throw new HttpError(405, "Método no permitido.");
      const out = await fn(await cuerpo(req), req);
      res.status(200).json(out);
    } catch (e) { res.status(e.status || 500).json({ error: e.message || "Error" }); }
  };
}

module.exports = { env, HttpError, verificar, leerArchivo, escribirArchivo, shaDe, idOk, listar, leerEquipo, guardarEquipo, limpiar, manejar, gh };
