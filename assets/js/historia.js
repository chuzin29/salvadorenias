/* Compartir la tarjeta como imagen para historias (1080×1920). Botón dentro del perfil de cada jugador/a. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], EQ = window.EQUIPO || {};
  var bar = document.querySelector(".pf-tools"), share = document.getElementById("pfShare");
  if (!bar || !share) return;
  var css = function (v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }, ON = function () { return css("--on-accent") || "#fff"; };
  var hsl = function (v, a, dl) { var p = css(v).replace(/%/g, "").split(/\s+/).map(parseFloat); return "hsla(" + p[0] + "," + p[1] + "%," + Math.max(0, Math.min(100, p[2] + (dl || 0))) + "%," + (a == null ? 1 : a) + ")"; };
  var hue = function () { return parseFloat(css("--primary")); };
  function img(src) { return new Promise(function (ok) { if (!src) return ok(null); var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function key(j) { return j.numero == null ? "j" + J.indexOf(j) : j.numero; }
  function url(j) { return location.origin + location.pathname + (EQ.id ? "?e=" + EQ.id : "") + "#perfil-" + key(j); }
  var DISP = "'Barlow Condensed','Arial Narrow',Impact,sans-serif", UI = "'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif";
  function ultimoMvp(j) { var S = (window.SEMANAS || []).filter(function (s) { return j.numero != null && s.mvp === j.numero; }), s = S.length ? S[S.length - 1] : null; return s ? { juego: s.juego, rival: s.rival, marcador: s.marcador, linea: s.linea } : null; }
  function fondo(c, W, H, ap) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, hsl("--primary", 1, -36)); g.addColorStop(.5, "#04060b"); g.addColorStop(1, hsl("--primary", 1, -40)); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.translate(W / 2, H / 2); c.rotate(-.42);
    [[-900, 150, "--primary", .22], [-560, 90, "--accent", .2], [-330, 230, "--primary", .14], [60, 70, "--accent", .16], [260, 180, "--primary", .18]].forEach(function (b) { c.fillStyle = hsl(b[2], b[3]); c.fillRect(-1700, b[0], 3400, b[1]); });
    c.restore();
    c.fillStyle = "rgba(255,255,255,.07)"; for (var gx = 0; gx < 14; gx++) for (var gy = 0; gy < 9; gy++) { c.beginPath(); c.arc(640 + gx * 32, 60 + gy * 32, 3.2, 0, 7); c.fill(); }
    c.save(); c.translate(70, 1780); c.rotate(-Math.PI / 2); c.font = "italic 900 330px " + DISP; c.textAlign = "left"; c.lineWidth = 3; c.strokeStyle = "rgba(255,255,255,.12)"; c.strokeText(ap, 0, 0); c.restore();
    var r = c.createRadialGradient(W * .8, 330, 10, W * .8, 330, 760); r.addColorStop(0, hsl("--primary", .6)); r.addColorStop(1, hsl("--primary", 0)); c.fillStyle = r; c.fillRect(0, 0, W, H);
  }
  /* Degradado cromado: plata para apellidos y números; en los colores del equipo para el número */
  function cromo(c, y0, y1, plata) {
    var g = c.createLinearGradient(0, y0, 0, y1);
    if (plata || EQ.platino) { [[0, "#ffffff"], [.3, "#e6ecf0"], [.47, "#aab5bc"], [.53, "#6f7b83"], [.7, "#d4dce1"], [1, "#f6f8fa"]].forEach(function (t) { g.addColorStop(t[0], t[1]); }); }
    else { [[0, 34], [.22, 16], [.45, 0], [.52, -26], [.64, -8], [.84, 18], [1, 36]].forEach(function (t) { g.addColorStop(t[0], hsl("--accent", 1, t[1])); }); }
    return g;
  }
  /* Tarjeta de 880×1180. Con sinStats (podio) el nombre baja y no se dibujan las estadísticas. */
  function tarjeta(c, j, ph, logo, X, Y, sinStats, mvp) {
    var CW = 880, CH = 1180, full = j.modo === "foto", ap = j.apellido.toUpperCase(), num = j.numero != null ? "#" + j.numero : "";
    /* tarjeta */
    c.save(); c.shadowColor = hsl("--accent", .55); c.shadowBlur = 110; rr(c, X, Y, CW, CH, 62); c.fillStyle = hsl("--primary", 1, -40); c.fill(); c.restore();
    c.save(); rr(c, X, Y, CW, CH, 62); c.clip();
    var cg = c.createLinearGradient(X, Y, X + CW, Y + CH); cg.addColorStop(0, hsl("--primary", 1, -26)); cg.addColorStop(.6, "#05070d"); cg.addColorStop(1, hsl("--primary", 1, -38)); c.fillStyle = cg; c.fillRect(X, Y, CW, CH);
    c.fillStyle = hsl("--primary", .55); c.beginPath(); c.moveTo(X, Y); c.lineTo(X + 470, Y); c.lineTo(X, Y + 470); c.fill();
    c.fillStyle = hsl("--accent", .85); c.beginPath(); c.moveTo(X, Y); c.lineTo(X + 190, Y); c.lineTo(X, Y + 190); c.fill();
    if (num) { c.font = "italic 900 640px " + DISP; c.textAlign = "center"; c.lineWidth = 6; c.strokeStyle = "rgba(255,255,255,.2)"; c.strokeText(num, X + CW * .55, Y + 640); }
    if (!full) { var gl = c.createRadialGradient(X + CW / 2, Y + 560, 20, X + CW / 2, Y + 560, 470); gl.addColorStop(0, hsl("--accent", .38)); gl.addColorStop(1, hsl("--accent", 0)); c.fillStyle = gl; c.fillRect(X, Y, CW, CH); }
    if (ph) { var s = full ? Math.max(CW / ph.width, CH / ph.height) : Math.min(CW * 1.05 / ph.width, (CH - 260) / ph.height), w = ph.width * s, h = ph.height * s; if (!full) { c.save(); c.shadowColor = hsl("--accent", .8); c.shadowBlur = 38; } c.drawImage(ph, X + (CW - w) * .5, full ? Y + (CH - h) * .15 : Y + CH - h - 120, w, h); if (!full) c.restore(); }
    else { c.font = "italic 900 560px " + DISP; c.textAlign = "center"; c.fillStyle = hsl("--primary", .4); c.fillText((j.nombre[0] + j.apellido[0]).toUpperCase(), X + CW / 2, Y + 700); }
    var sh = c.createLinearGradient(0, Y + 380, 0, Y + CH); sh.addColorStop(0, "rgba(3,5,10,0)"); sh.addColorStop(.58, "rgba(3,5,10,.8)"); sh.addColorStop(1, "rgba(3,5,10,.97)"); c.fillStyle = sh; c.fillRect(X, Y, CW, CH);
    var fl = c.createLinearGradient(X, Y, X + CW, Y + CH * .5); fl.addColorStop(0, "rgba(255,255,255,.16)"); fl.addColorStop(.35, "rgba(255,255,255,0)"); c.fillStyle = fl; c.fillRect(X, Y, CW, CH);
    c.restore();
    c.lineWidth = 6; rr(c, X, Y, CW, CH, 62); var bg2 = c.createLinearGradient(X, Y, X + CW, Y + CH); bg2.addColorStop(0, hsl("--accent", 1, 12)); bg2.addColorStop(.5, hsl("--primary", 1, 8)); bg2.addColorStop(1, hsl("--accent", 1, 4)); c.strokeStyle = bg2; c.stroke();
    c.lineWidth = 2; rr(c, X + 16, Y + 16, CW - 32, CH - 32, 48); c.strokeStyle = "rgba(255,255,255,.22)"; c.stroke();
    if (logo) { c.save(); c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 24; c.drawImage(logo, X + 44, Y + 44, 140, 140); c.restore(); }
    c.textAlign = "right"; c.fillStyle = "#fff"; c.font = "800 38px " + UI; if (c.letterSpacing !== undefined) c.letterSpacing = "10px"; c.fillText((EQ.nombre || "").toUpperCase().split(" ")[0], X + CW - 46, Y + 92);
    c.font = "600 26px " + UI; if (c.letterSpacing !== undefined) c.letterSpacing = "4px"; c.fillStyle = hsl("--accent", 1, 12); c.fillText((EQ.corta || "").toUpperCase(), X + CW - 46, Y + 136); if (c.letterSpacing !== undefined) c.letterSpacing = "0px";
    /* nombre y número */
    c.textAlign = "left"; var by = Y + CH - (sinStats ? 320 : 470);
    if (num) { c.font = "italic 900 300px " + DISP; var ng = cromo(c, by - 250, by); c.save(); c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = 30; c.lineWidth = 9; c.strokeStyle = "rgba(255,255,255,.95)"; c.strokeText(num, X + 52, by); c.fillStyle = ng; c.fillText(num, X + 52, by); c.restore(); }
    if (j.rol) { c.font = "800 30px " + UI; var rw = c.measureText(j.rol.toUpperCase()).width + 44, rx = X + CW - 52 - rw; rr(c, rx, by - 86, rw, 54, 27); c.fillStyle = hsl("--accent", 1, -4); c.fill(); c.fillStyle = ON(); c.textAlign = "center"; c.fillText(j.rol.toUpperCase(), rx + rw / 2, by - 48); c.textAlign = "left"; }
    c.fillStyle = "#fff"; c.font = "italic 600 90px Georgia,'Times New Roman',serif"; c.fillText(j.nombre, X + 52, by + 104);
    var fz = 176; c.font = "italic 900 " + fz + "px " + DISP; while (c.measureText(ap).width > CW - 104 && fz > 60) { fz -= 6; c.font = "italic 900 " + fz + "px " + DISP; }
    var yb = by + 104 + fz * .86; c.save(); c.shadowColor = hsl("--primary", .9); c.shadowBlur = 36; c.lineJoin = "round"; c.lineWidth = 5; c.strokeStyle = "rgba(0,0,0,.45)"; c.strokeText(ap, X + 52, yb); c.fillStyle = cromo(c, yb - fz * .78, yb, true); c.fillText(ap, X + 52, yb); c.restore();
    if (sinStats) return;
    /* estadísticas */
    var st = mvp ? [["pts", "PTS"], ["reb", "REB"], ["ast", "AST"], ["rec", "ROB"], ["ef", "EF"]] : [["pj", "PJ"], ["ppp", "PPJ"], ["rpp", "RPJ"], ["app", "APJ"], ["rop", "ROB"]], bw = (CW - 104 - 4 * 14) / 5, sy = Y + CH - 156;
    st.forEach(function (q, i) {
      var x = X + 52 + i * (bw + 14), v = mvp ? mvp.linea[q[0]] : j.stats[q[0]], mx = mvp ? 0 : Math.max.apply(null, J.map(function (z) { return z.stats[q[0]] || 0; })), lead = mvp ? q[0] === "ef" : (q[0] !== "pj" && v != null && v > 0 && v === mx);
      rr(c, x, sy, bw, 116, 22); var bgs = c.createLinearGradient(x, sy, x, sy + 116); bgs.addColorStop(0, lead ? hsl("--accent", .85) : "rgba(255,255,255,.14)"); bgs.addColorStop(1, lead ? hsl("--accent", .5, -10) : "rgba(255,255,255,.05)"); c.fillStyle = bgs; c.fill();
      c.textAlign = "center"; c.fillStyle = lead ? ON() : "#fff"; c.font = "800 50px " + UI; c.fillText(v == null ? "—" : String(Math.round(v * 100) / 100), x + bw / 2, sy + 64); c.fillStyle = lead ? ON() : hsl("--accent", 1, 10); c.font = "800 26px " + UI; c.fillText(q[1] + (lead ? " ★" : ""), x + bw / 2, sy + 100);
    });
  }
  /* Corona sencilla sobre un balón (dibujo de 100×112); alto = h */
  function corona(c, cx, y, h, color, lineas) {
    var k = h / 104; c.save(); c.translate(cx - 50 * k, y - 7 * k); c.scale(k, k); c.fillStyle = color;
    [[27, 19], [42, 12], [58, 12], [73, 19]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 5, 0, 7); c.fill(); });
    c.fill(new Path2D("M35 37L28 22L39 28L42 16L50 28L58 16L61 28L72 22L65 37Q50 33 35 37Z")); c.translate(50, 76); c.scale(34 / 26, 34 / 26); c.translate(-50, -85); c.beginPath(); c.arc(50, 85, 26, 0, 7); c.fill();
    c.shadowBlur = 0; c.strokeStyle = lineas; c.lineWidth = 2.2; c.lineCap = "round"; c.stroke(new Path2D("M24.5 79Q38 83 50 74T72.500 70M24.200 87Q50 93 75.800 84M41 61Q31 82 44 108M31 102Q50 91 68 104")); c.restore();
  }
  function distintivo(c, W, y, tx) {
    c.font = "800 38px " + UI; var mw = c.measureText(tx).width + 120, mx0 = (W - mw) / 2; rr(c, mx0, y, mw, 82, 41); var mg = c.createLinearGradient(mx0, 0, mx0 + mw, 0); mg.addColorStop(0, hsl("--accent", 1, 6)); mg.addColorStop(1, hsl("--primary", 1, 0)); c.fillStyle = mg; c.fill(); c.fillStyle = ON(); c.textAlign = "center"; c.fillText(tx, W / 2 + 26, y + 55); corona(c, mx0 + 52, y + 10, 62, ON(), hsl("--primary", 1, -4));
  }
  /* Línea de datos para la historia: mejor puesto en el equipo */
  function infoJ(j) {
    var c = [["ppp", "en puntos"], ["rpp", "en rebotes"], ["app", "en asistencias"], ["rop", "en robos"]], best = null;
    c.forEach(function (q) { var v = j.stats[q[0]]; if (!v) return; var r = 1 + J.filter(function (z) { return (z.stats[q[0]] || 0) > v; }).length; if (r <= 3 && (!best || r < best.r)) best = { r: r, t: q[1] }; });
    return best ? (best.r === 1 ? "Líder " : best.r + ".ª ") + best.t + " del equipo" : "";
  }
  function pie(c, W, y, sub) {
    /* enlace de la página */
    var web = (location.host + location.pathname).replace(/index\.html$/, "").replace(/\/$/, ""), fz = 60;
    c.textAlign = "center"; c.font = "800 " + fz + "px " + UI; while (c.measureText(web).width > W - 180 && fz > 28) { fz -= 2; c.font = "800 " + fz + "px " + UI; }
    var lw = c.measureText(web).width + 80; rr(c, (W - lw) / 2, y + 58, lw, 92, 46); c.fillStyle = hsl("--accent", .22); c.fill(); c.lineWidth = 3; c.strokeStyle = hsl("--accent", 1, 10); c.stroke();
    c.fillStyle = "#fff"; c.textBaseline = "middle"; c.fillText(web, W / 2, y + 106); c.textBaseline = "alphabetic";
    c.fillStyle = "rgba(255,255,255,.8)"; c.font = "500 36px " + UI; var ls = String(sub).split("\n"); ls.forEach(function (t, k) { c.fillText(t, W / 2, y + 192 + k * 46); }); var dy = (ls.length - 1) * 46;
    c.strokeStyle = hsl("--accent", 1, 10); c.lineWidth = 9; c.lineCap = "round"; c.lineJoin = "round"; [0, 34].forEach(function (o) { c.globalAlpha = o ? .45 : 1; c.beginPath(); c.moveTo(W / 2 - 34, y + 240 + o); c.lineTo(W / 2, y + 272 + o); c.lineTo(W / 2 + 34, y + 240 + o); c.stroke(); }); c.globalAlpha = 1;
  }
  /* ---------- Adornos para los espacios vacíos ---------- */
  function estrella(c, x, y, r, a) { c.save(); c.globalAlpha = a; c.fillStyle = hsl("--accent", 1, 18); c.shadowColor = hsl("--accent", 1); c.shadowBlur = r; c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); c.restore(); }
  function balon(c, x, y, r, a) { c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(-.35); c.strokeStyle = hsl("--accent", 1, 10); c.lineWidth = Math.max(3, r / 14); c.beginPath(); c.arc(0, 0, r, 0, 7); c.moveTo(-r, 0); c.lineTo(r, 0); c.moveTo(0, -r); c.lineTo(0, r); c.stroke(); [-1, 1].forEach(function (d) { c.beginPath(); c.moveTo(d * r * .7, -r * .714); c.quadraticCurveTo(d * r * .15, 0, d * r * .7, r * .714); c.stroke(); }); c.restore(); }
  function lema(c, x, y, fz) { c.textAlign = "center"; c.fillStyle = hsl("--accent", 1, 14); c.font = "400 " + fz + "px 'Great Vibes',cursive"; c.fillText(EQ.nombre || "", x, y); }
  function dato(c, x, y, arriba, grande, abajo) { rr(c, x - 125, y, 250, 220, 30); c.fillStyle = "rgba(3,8,14,.6)"; c.fill(); c.lineWidth = 3; c.strokeStyle = hsl("--accent", .7); c.stroke(); c.textAlign = "center"; c.fillStyle = hsl("--accent", 1, 12); c.font = "800 26px " + UI; c.fillText(arriba, x, y + 48, 226); c.fillStyle = "#fff"; c.font = "italic 900 110px " + DISP; c.fillText(grande, x, y + 148, 226); c.font = "700 24px " + UI; c.fillText(abajo, x, y + 190, 226); }
  function lienzo() { var cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1920; return cv; }
  function foto(j) { return img(j.modo === "foto" ? j.accion : (j.accion || j.foto)); }
  async function dibujar(j, esMvp, temp) {
    try { await document.fonts.load("80px 'Great Vibes'"); await document.fonts.ready; } catch (e) {}
    var cv = lienzo(), c = cv.getContext("2d"), W = cv.width, H = cv.height;
    var ph = await foto(j), logo = await img("assets/logo.png");
    var mvp = esMvp ? ultimoMvp(j) : null, Y = (mvp || temp) ? 330 : 270;
    fondo(c, W, H, j.apellido.toUpperCase());
    tarjeta(c, j, ph, logo, 100, Y, false, mvp);
    if (mvp) distintivo(c, W, 190, "MVP · JUEGO " + mvp.juego); else if (temp) distintivo(c, W, 190, temp.badge);
    lema(c, W / 2, (mvp || temp) ? 135 : 180, 96);
    [[130, 110, 30, .9], [215, 205, 15, .6], [945, 130, 34, .9], [865, 230, 16, .6], [55, 620, 18, .7], [1028, 900, 22, .7]].forEach(function (s) { estrella(c, s[0], s[1], s[2], s[3]); });
    balon(c, 115, Y + 1330, 62, .5); balon(c, 965, Y + 1330, 62, .5);
    pie(c, W, Y + 1180, mvp && mvp.rival ? "vs " + (mvp.rival || "") + (mvp.marcador ? " · " + mvp.marcador : "") : infoJ(j) || (EQ.categoria || "").split(" · ")[0] + " · " + (EQ.temporada || ""));
    return cv;
  }
  /* ---------- Podio: las 3 MVP del juego, la número 1 al centro ---------- */
  function podioDe(s) {
    return (s.podio || []).slice(0, 3).map(function (t, k) { return { j: J.filter(function (q) { return q.numero === t.num; })[0], ef: t.ef, linea: k === 0 ? s.linea : t.linea, puesto: k + 1 }; }).filter(function (m) { return m.j; });
  }
  function nombrePodio(n) { return n > 2 ? "Triplete galáctico" : "Dupla galáctica"; }
  async function dibujarPodio(s) {
    try { await document.fonts.load("80px 'Great Vibes'"); await document.fonts.ready; } catch (e) {}
    var cv = lienzo(), c = cv.getContext("2d"), W = cv.width, H = cv.height, g = podioDe(s), logo = await img("assets/logo.png");
    var fotos = await Promise.all(g.map(function (m) { return foto(m.j); }));
    fondo(c, W, H, "PODIO");
    distintivo(c, W, 130, nombrePodio(g.length).toUpperCase() + " · JUEGO " + s.juego);
    /* marcador (el de nuestro equipo va primero) */
    var pts = String(s.marcador || "").match(/\d+/g), rival = (s.rival || "").toUpperCase();
    c.textAlign = "center";
    if (pts && pts.length === 2) {
      c.font = "800 30px " + UI; c.fillStyle = hsl("--accent", 1, 12); c.fillText("MARCADOR FINAL", W / 2, 282);
      c.save(); c.shadowColor = hsl("--primary", .9); c.shadowBlur = 36; c.fillStyle = "#fff"; c.font = "italic 900 190px " + DISP; c.fillText(pts[0] + " - " + pts[1], W / 2, 450); c.restore();
      c.fillStyle = "#fff"; c.font = "800 32px " + UI; c.fillText((EQ.nombre || "").toUpperCase().split(" ")[0] + "  vs  " + rival, W / 2, 510, W - 100);
    } else { c.fillStyle = "#fff"; c.font = "italic 900 108px " + DISP; c.fillText(rival ? "VS " + rival : "LAS MEJORES", W / 2, 390, 660); if (!rival) { c.font = "800 34px " + UI; c.fillStyle = hsl("--accent", 1, 12); c.fillText("DEL JUEGO " + s.juego, W / 2, 465); } }
    /* orden visual: 2.º, 1.º, 3.º */
    var pos = [{ x: 310, w: 460, top: 1260 }, { x: 22, w: 280, top: 1360 }, { x: 778, w: 280, top: 1400 }];
    if (g.length === 2) pos = [{ x: 560, w: 460, top: 1260 }, { x: 60, w: 460, top: 1360 }];
    [2, 1, 0].forEach(function (k) {
      var m = g[k], p = pos[k]; if (!m) return;
      var e = p.w / 880, y = p.top - 28 - 1180 * e, mid = p.x + p.w / 2, uno = k === 0;
      c.save(); c.translate(p.x, y); c.scale(e, e); tarjeta(c, m.j, fotos[k], logo, 0, 0, true, null); c.restore();
      if (uno) { c.save(); c.shadowColor = hsl("--primary", .9); c.shadowBlur = 24; corona(c, mid, y - 92, 88, hsl("--accent", 1, 10), "#14040d"); c.restore(); }
      /* escalón */
      var bx = p.x, bw = p.w, bh = 1640 - p.top;
      rr(c, bx, p.top, bw, bh, 26); c.fillStyle = "#05070d"; c.fill();
      var bg = c.createLinearGradient(0, p.top, 0, 1640); bg.addColorStop(0, uno ? hsl("--accent", .85) : "rgba(255,255,255,.16)"); bg.addColorStop(1, uno ? hsl("--accent", .35, -14) : "rgba(255,255,255,.04)"); c.fillStyle = bg; c.fill();
      c.lineWidth = 3; c.strokeStyle = uno ? hsl("--accent", 1, 12) : "rgba(255,255,255,.22)"; c.stroke();
      var tinta = uno ? ON() : "#fff"; c.textAlign = "center"; c.fillStyle = tinta;
      c.font = "italic 900 " + (uno ? 130 : 96) + "px " + DISP; c.fillText(m.puesto + ".º", mid, p.top + (uno ? 126 : 96));
      c.font = "800 " + (uno ? 38 : 30) + "px " + UI; c.fillText("EF " + m.ef + (uno ? " · MVP" : ""), mid, p.top + (uno ? 188 : 142));
      var l = m.linea; if (l) { c.font = "700 " + (uno ? 30 : 23) + "px " + UI; c.fillText(l.pts + " PTS · " + l.reb + " REB", mid, p.top + (uno ? 250 : 184), bw - 24); c.fillText(l.ast + " AST · " + l.rec + " ROB", mid, p.top + (uno ? 294 : 218), bw - 24); }
    });
    /* datos a los lados de la corona */
    if (pts && pts.length === 2) { var dif = pts[0] - pts[1]; dato(c, 162, 650, dif > 0 ? "VICTORIA" : "DIFERENCIA", (dif > 0 ? "+" : "") + dif, "puntos de diferencia"); }
    else dato(c, 162, 650, "MVP", String(g[0].ef), "de eficiencia");
    var suma = g.every(function (m) { return m.linea; });
    dato(c, 918, 650, g.length > 2 ? "LAS TRES" : "LAS DOS", String(g.reduce(function (t, m) { return t + (suma ? m.linea.pts : m.ef); }, 0)), suma ? "puntos juntas" : "de eficiencia juntas");
    [[105, 100, 22, .8], [985, 105, 28, .9], [160, 360, 34, .9], [920, 330, 22, .7], [95, 520, 16, .6], [990, 500, 30, .8], [235, 930, 20, .8], [850, 945, 14, .7]].forEach(function (s) { estrella(c, s[0], s[1], s[2], s[3]); });
    lema(c, W / 2, 90, 64);
    balon(c, W / 2, 1610 - 20, 30, .7);
    pie(c, W, 1612, (EQ.categoria || "").split(" · ")[0] + " · " + (EQ.temporada || ""));
    return cv;
  }
  var btn = document.createElement("button"); btn.className = "pf-btn"; btn.id = "pfStory"; btn.type = "button"; btn.setAttribute("aria-label", "Compartir en historias"); btn.title = "Compartir en historias";
  btn.innerHTML = '<img src="assets/instagram.png" alt="" width="22" height="22" draggable="false" style="width:1.35em;height:1.35em;border-radius:6px;display:block">';
  share.parentNode.insertBefore(btn, share);
  function actual() { var m = /^#perfil-(\w+)$/.exec(location.hash); if (!m) return null; return J.filter(function (j) { return String(key(j)) === m[1]; })[0] || null; }
  var st = document.createElement("style");
  st.textContent = ".hg{position:fixed;inset:0;z-index:900;display:grid;place-items:end center;background:rgba(0,0,0,.6);padding:12px}.hg[hidden]{display:none}.hg-box{width:min(440px,100%);background:hsl(var(--surface));color:hsl(var(--foreground));border:1px solid hsl(var(--line));border-radius:22px;padding:20px 20px 22px;box-shadow:0 30px 80px rgba(0,0,0,.5)}.hg-box h3{margin:0 0 10px;font-size:1.15rem}.hg-box ol{margin:0 0 14px;padding-left:1.2rem;display:grid;gap:6px;font-size:.93rem;color:hsl(var(--muted-foreground))}.hg-row{display:flex;gap:8px}.hg-row input{flex:1;min-width:0;padding:.7rem .8rem;border-radius:12px;border:1px solid hsl(var(--line));background:hsl(var(--elevated));color:inherit;font:inherit;font-size:.85rem}.hg-row button,.hg-ok{padding:.7rem 1rem;border-radius:12px;border:0;background:hsl(var(--accent));color:var(--on-accent,#fff);font:inherit;font-weight:700;cursor:pointer}.hg-ok{width:100%;margin-top:10px;background:hsl(var(--elevated));color:inherit}";
  document.head.appendChild(st);
  var hg = document.createElement("div"); hg.className = "hg"; hg.hidden = true; hg.setAttribute("role", "dialog"); hg.setAttribute("aria-modal", "true"); hg.setAttribute("aria-label", "Subir a historias");
  hg.innerHTML = '<div class="hg-box"><h3>Ahora súbela a tu historia</h3><ol><li>En Instagram, elige la imagen que acabas de crear.</li><li>Toca el sticker <b>Enlace</b> y pega este enlace.</li><li>Quien toque el sticker entrará a la página.</li></ol><div class="hg-row"><input id="hgUrl" readonly><button id="hgCopy" type="button">Copiar</button></div><button class="hg-ok" id="hgOk" type="button">Listo</button></div>';
  document.body.appendChild(hg);
  hg.addEventListener("click", function (e) { if (e.target === hg || e.target.id === "hgOk") hg.hidden = true; });
  addEventListener("keydown", function (e) { if (e.key === "Escape") hg.hidden = true; });
  document.getElementById("hgCopy").addEventListener("click", function () {
    var i = document.getElementById("hgUrl"), b = this; i.select(); i.setSelectionRange(0, 999);
    var ok = function () { b.textContent = "Copiado"; setTimeout(function () { b.textContent = "Copiar"; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(i.value).then(ok, function () { try { document.execCommand("copy"); ok(); } catch (e) {} }); else { try { document.execCommand("copy"); ok(); } catch (e) {} }
  });
  function guia(link) { document.getElementById("hgUrl").value = link; document.getElementById("hgCopy").textContent = "Copiar"; hg.hidden = false; }
  var hs = document.createElement("div"); hs.className = "hg"; hs.hidden = true; hs.setAttribute("role", "dialog"); hs.setAttribute("aria-modal", "true"); hs.setAttribute("aria-label", "Elegir tarjeta");
  hs.innerHTML = '<div class="hg-box"><h3>¿Qué tarjeta quieres compartir?</h3><div style="display:grid;gap:10px"><button class="hg-ok" id="hsMvp" type="button"></button><button class="hg-ok" id="hsTemp" type="button"></button><button class="hg-ok" id="hsPod" type="button"></button><button class="hg-ok" id="hsNorm" type="button" style="opacity:.85">Tarjeta normal con estadísticas</button></div></div>';
  document.body.appendChild(hs);
  hs.addEventListener("click", function (e) { if (e.target === hs) hs.hidden = true; });
  addEventListener("keydown", function (e) { if (e.key === "Escape") hs.hidden = true; });
  var busy = false;
  btn.addEventListener("click", function () {
    var j = actual(), m = j && ultimoMvp(j); if (!j || busy) return;
    var tp = j && datosTemp(j);
    if (!m && !tp) return compartir(j, false);
    var mb = document.getElementById("hsMvp"); mb.hidden = !m; if (m) mb.textContent = "MVP del juego " + m.juego + " (" + m.linea.pts + " pts, Ef " + m.linea.ef + ")";
    hs.hidden = false;
    mb.onclick = function () { hs.hidden = true; compartir(j, true); };
    var tb = document.getElementById("hsTemp"); tb.hidden = !tp; if (tp) { tb.textContent = tp.badge.charAt(0) + tp.badge.slice(1).toLowerCase() + " (" + tp.score + "/100)"; tb.onclick = function () { hs.hidden = true; compartirTemp(j, tp); }; }
    var pb = document.getElementById("hsPod"), s = m && (window.SEMANAS || []).filter(function (x) { return x.juego === m.juego; })[0], n = s ? podioDe(s).length : 0;
    pb.hidden = n < 2; if (n >= 2) { pb.textContent = nombrePodio(n) + " en podio"; pb.onclick = function () { hs.hidden = true; compartirPodio(s); }; }
    document.getElementById("hsNorm").onclick = function () { hs.hidden = true; compartir(j, false); };
  });
  async function enviar(link, name, crear, say) {
    if (busy) return; busy = true;
    try {
      try { if (navigator.clipboard) navigator.clipboard.writeText(link); } catch (e) {}
      var cv = await crear(), blob = await new Promise(function (ok) { cv.toBlob(ok, "image/png"); });
      var file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); guia(link); }
      else { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); guia(link); }
    } catch (e) { if (e && e.name !== "AbortError") say("No se pudo crear la imagen"); }
    busy = false;
  }
  function aviso(m) { var t = document.getElementById("pfToast"); if (!t) return; t.textContent = m; t.classList.add("on"); setTimeout(function () { t.classList.remove("on"); }, 3200); }
  function compartir(j, esMvp) {
    var name = "tarjeta-" + ((esMvp ? "mvp-" : "") + j.nombre + "-" + j.apellido).toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png";
    return enviar(url(j), name, function () { return dibujar(j, esMvp); }, aviso);
  }
  function compartirPodio(s, say) {
    var link = location.origin + location.pathname + (EQ.id ? "?e=" + EQ.id : "") + "#mvp";
    return enviar(link, "podio-juego-" + s.juego + ".png", function () { return dibujarPodio(s); }, say || aviso);
  }
  /* MVP de la temporada (datos que publica temporada.js) */
  function datosTemp(j) {
    var T = window.TEMPORADA; if (!T || !T.P) return null;
    var k = T.P.findIndex(function (p) { return p.j === j; }); if (k < 0) return null;
    var p = T.P[k], G = EQ.genero !== "m";
    return { n: k + 1, score: p.score, badge: k === 0 ? (G ? "MVP DE LA TEMPORADA" : "MVP DE LA TEMPORADA") : "TOP " + (k + 1) + " DE LA TEMPORADA", sub: "Nota de impacto " + p.score + " / 100" + (p.motivos && p.motivos[0] ? "\n" + p.motivos[0] : "") };
  }
  function compartirTemp(j, tp) {
    var name = "tarjeta-temporada-" + (j.nombre + "-" + j.apellido).toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png";
    return enviar(location.origin + location.pathname + (EQ.id ? "?e=" + EQ.id : "") + "#temporada", name, function () { return dibujar(j, false, tp); }, aviso);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".tp-share"); if (!b) return;
    var T = window.TEMPORADA, j = T && T.P && T.P[0] && T.P[0].j, tp = j && datosTemp(j); if (!tp) return;
    var txt = b.innerHTML;
    compartirTemp(j, tp).then(function () {}, function () {}); 
  });
  /* Botón de la sección MVP (semana.js) */
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".gx-share"); if (!b) return;
    var s = (window.SEMANAS || []).filter(function (x) { return x.juego === +b.dataset.juego; })[0]; if (!s) return;
    var txt = b.innerHTML;
    compartirPodio(s, function (m) { b.textContent = m; setTimeout(function () { b.innerHTML = txt; }, 3200); });
  });
})();
