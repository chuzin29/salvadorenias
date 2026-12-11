/* Perfil individual de cada jugadora: #perfil-<número> */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], EQ = window.EQUIPO || {}, kit = window.CAP;
  if (!J.length || !kit) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fmt = function (v) { return v == null ? "—" : String(Math.round(v * 100) / 100); };
  var M = [
    { k: "ppp", t: "Puntos por juego", s: "Puntos", dec: 2 },
    { k: "rpp", t: "Rebotes por juego", s: "Rebotes", dec: 2 },
    { k: "app", t: "Asistencias por juego", s: "Asist.", dec: 2 },
    { k: "rop", t: "Robadas por juego", s: "Robadas", dec: 2 },
    { k: "tl", t: "Tiros libres", s: "TL %", dec: 2, u: "%" }
  ];
  var max = {}, avg = {};
  M.forEach(function (m) {
    var v = J.map(function (j) { return j.stats && j.stats[m.k]; }).filter(function (x) { return x != null; });
    max[m.k] = Math.max.apply(null, v.concat([0])); avg[m.k] = v.length ? v.reduce(function (a, b) { return a + b; }, 0) / v.length : 0;
  });
  function rank(j, k) { var v = j.stats[k]; if (v == null) return null; return 1 + J.filter(function (o) { return o.stats && o.stats[k] != null && o.stats[k] > v; }).length; }
  var ICON = { back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', share: '<path d="M12 16V4M7 9l5-5 5 5M5 14v5h14v-5"/>', up: '<path d="M12 19V5M5 12l7-7 7 7"/>', down: '<path d="M12 5v14M5 12l7 7 7-7"/>' };
  var svg = function (d, c) { return '<svg class="' + (c || "") + '" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[d] + "</svg>"; };

  var pf = document.createElement("div");
  pf.className = "pf"; pf.id = "pf"; pf.hidden = true; pf.setAttribute("role", "dialog"); pf.setAttribute("aria-modal", "true"); pf.setAttribute("aria-label", "Perfil de jugadora");
  pf.innerHTML = '<div class="pf-bg" aria-hidden="true"></div><header class="pf-top"><button class="pf-btn" id="pfClose" type="button" aria-label="Cerrar perfil">' + svg("back") + '</button><span class="pf-title">Perfil</span><span class="pf-tools"><button class="pf-btn" id="pfPrev" type="button" aria-label="Jugadora anterior">' + svg("back") + '</button><button class="pf-btn" id="pfNext" type="button" aria-label="Jugadora siguiente">' + svg("next") + '</button><button class="pf-btn" id="pfShare" type="button" aria-label="Compartir perfil">' + svg("share") + '</button></span></header><div class="pf-scroll" id="pfScroll"><div class="pf-body" id="pfBody"></div></div><div class="pf-toast" id="pfToast" role="status"></div>';
  document.body.appendChild(pf);
  var body = $("#pfBody"), cur = -1, viaUI = false;

  function ring(m, j, k) {
    var v = j.stats[m.k], r = max[m.k] ? Math.min(1, (v || 0) / max[m.k]) : 0, off = 264 * (1 - r);
    return '<div class="pf-ring pf-sec" style="--k:' + k + '"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="ring-bg" cx="50" cy="50" r="42"/><circle class="ring-f" cx="50" cy="50" r="42" style="--off:' + off.toFixed(1) + '"/></svg><b data-to="' + (v || 0) + '" data-u="' + (m.u || "") + '">' + fmt(v) + (m.u || "") + '</b><span>' + m.t + "</span></div>";
  }
  function radar(j) {
    var C = 120, R = 78, n = M.length;
    function pt(i, r) { var a = (-90 + i * 360 / n) * Math.PI / 180; return (C + Math.cos(a) * R * r).toFixed(1) + "," + (C + Math.sin(a) * R * r).toFixed(1); }
    var me = M.map(function (m, i) { return pt(i, max[m.k] ? Math.min(1, (j.stats[m.k] || 0) / max[m.k]) : 0); }).join(" ");
    var tm = M.map(function (m, i) { return pt(i, max[m.k] ? avg[m.k] / max[m.k] : 0); }).join(" ");
    var grid = [.33, .66, 1].map(function (r) { return '<polygon class="rad-g" points="' + M.map(function (m, i) { return pt(i, r); }).join(" ") + '"/>'; }).join("");
    var ax = M.map(function (m, i) { var p = pt(i, 1).split(","), l = pt(i, 1.3).split(","); return '<line class="rad-a" x1="' + C + '" y1="' + C + '" x2="' + p[0] + '" y2="' + p[1] + '"/><text class="rad-t" x="' + l[0] + '" y="' + l[1] + '" text-anchor="middle" dominant-baseline="middle">' + m.s + "</text>"; }).join("");
    return '<svg class="radar" viewBox="0 0 240 240" role="img" aria-label="Comparación con el promedio del equipo">' + grid + ax + '<polygon class="rad-team" points="' + tm + '"/><polygon class="rad-me" points="' + me + '"/></svg>';
  }
  function ordinal(n) { return n + ".º"; }
  function rows(j) {
    return M.map(function (m, i) {
      var v = j.stats[m.k], r = rank(j, m.k), w = max[m.k] ? Math.min(1, (v || 0) / max[m.k]) : 0;
      return '<li class="pf-row" style="--i:' + i + '"><span class="pf-rl">' + m.t + '</span><span class="pf-bar"><i style="--w:' + w.toFixed(3) + '"></i></span><b>' + fmt(v) + (m.u || "") + '</b><em class="' + (r === 1 ? "top" : "") + '">' + (r ? ordinal(r) : "—") + "</em></li>";
    }).join("");
  }
  function facts(j) {
    var s = j.stats, e = j.ext || {}, f = [["Partidos jugados", s.pj], ["Puntos totales", s.pts]];
    if (e.mpj) f.push(["Minutos por juego", e.mpj]); if (e.tce != null) f.push(["Tiros de campo", fmt(e.tce) + "%"]);
    if (e.ast != null) f.push(["Asistencias", e.ast]); if (e.reb != null) f.push(["Rebotes", e.reb]); if (e.rec != null) f.push(["Recuperaciones", e.rec]); if (e.blq != null) f.push(["Bloqueos", e.blq]);
    if (e.tri != null) f.push(["Triples anotados", e.tri]); if (e.ef != null) f.push(["Eficiencia", e.ef]); if (e.pm != null) f.push(["+/- con ella en cancha", (e.pm > 0 ? "+" : "") + e.pm]);
    if (e.per != null) f.push(["Juegos perdidos", e.per]);
    if (j.alt) f.push(["Estatura", j.alt + " cm"]);
    return '<section class="pf-sec pf-facts" style="--k:8">' + f.map(function (x) { return '<div><b>' + esc(x[1] == null ? "—" : x[1]) + "</b><span>" + x[0] + "</span></div>"; }).join("") + "</section>";
  }
  function parecido(j) {
    var P = window.PARECIDO && window.PARECIDO(j); if (!P) return "";
    function ini(n) { return n.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join(""); }
    function card(liga, x) { return '<div class="pf-sim-c"><span class="pf-sim-av" aria-hidden="true"><svg viewBox="0 0 48 48" width="100%" height="100%"><circle cx="24" cy="24" r="23" fill="currentColor" opacity=".16"/><path d="M4 24h40M24 1v46M9 8c9 7 9 25 0 32M39 8c-9 7-9 25 0 32" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".4"/></svg><b>' + esc(ini(x.nombre)) + '</b></span><div class="pf-sim-t"><span class="pf-sim-l">' + liga + '</span><b class="pf-sim-n">' + esc(x.nombre) + '</b><span class="pf-bar"><i style="--w:' + (x.pct / 100).toFixed(3) + '"></i></span><em class="pf-sim-p">' + x.pct + '% de afinidad de estilo</em><p>' + (x.por.length ? "Se parecen en " + x.por.join(" y ") + "." : "Estilo de juego parecido.") + '</p></div></div>'; }
    return '<section class="pf-sec pf-sim" style="--k:9"><h3>Su juego se parece al de…</h3><div class="pf-sim-g' + (P.wnba ? "" : " uno") + '">' + (P.wnba ? card("WNBA", P.wnba) : "") + card("NBA", P.nba) + '</div><p class="pf-note">Comparación de estilo con promedios aproximados, solo por diversión: no mide nivel.</p></section>';
  }
  function chips(j) {
    var out = [];
    M.forEach(function (m) { var r = rank(j, m.k); if (r && r <= 2 && j.stats[m.k] > 0) out.push('<span class="pf-chip' + (r === 1 ? " top" : "") + '">' + ordinal(r) + " del equipo en " + m.t.toLowerCase() + "</span>"); });
    return out.join("");
  }
  function render(i, dir) {
    cur = (i + J.length) % J.length; var j = J[cur], nm = j.nombre + " " + j.apellido;
    body.innerHTML =
      '<section class="pf-hero"><div class="pf-cardwrap pf-sec" style="--k:0"><article class="card pf-card" tabindex="0"></article><p class="pf-tip">Toca la tarjeta para voltearla</p></div>' +
      '<div class="pf-id"><span class="pf-num pf-sec" style="--k:1">#' + j.numero + '</span><h2 class="pf-name pf-sec" style="--k:2"><em>' + esc(j.nombre) + "</em> " + esc(j.apellido) + '</h2><p class="pf-sub pf-sec" style="--k:3">' + esc(EQ.nombre || "") + " · " + esc(EQ.categoria || "") + " · " + esc(EQ.temporada || "") + (j.rol ? " · " + esc(j.rol) : "") + '</p><p class="pf-quote pf-sec" style="--k:4">“' + esc(j.frase || "") + '”</p><div class="pf-chips pf-sec" style="--k:5">' + chips(j) + "</div></div></section>" +
      '<section class="pf-rings">' + M.slice(0, 4).map(function (m, i) { return ring(m, j, 5 + i); }).join("") + "</section>" +
      '<section class="pf-two"><div class="pf-sec pf-card-s" style="--k:6"><h3>Contra el promedio del equipo</h3>' + radar(j) + '<p class="pf-note"><span class="dot c"></span>' + esc(j.nombre) + ' <span class="dot t"></span>Promedio del equipo</p></div>' +
      '<div class="pf-sec pf-card-s" style="--k:7"><h3>Su lugar en el equipo</h3><ul class="pf-list">' + rows(j) + '</ul><p class="pf-note">Comparado con las ' + J.length + " jugadoras de la página.</p></div></section>" +
      facts(j) + (window.LOGROS ? window.LOGROS(j) : "") + parecido(j);
    var c = $(".pf-card", body); kit.mount(c, j, cur); c.addEventListener("click", function () { c.classList.add("flipping"); c.classList.toggle("flip"); clearTimeout(c._ft); c._ft = setTimeout(function () { c.classList.remove("flipping"); }, 900); });
    $("#pfScroll").scrollTop = 0;
    pf.classList.remove("go"); void pf.offsetWidth; pf.classList.add("go");
    pf.setAttribute("aria-label", "Perfil de " + nm); document.title = nm + " · " + (EQ.nombre || "");
    if (!reduce) [].forEach.call(body.querySelectorAll(".pf-ring b"), function (b) { var to = +b.dataset.to, u = b.dataset.u, t0 = performance.now(); (function s(n) { var p = Math.min(1, (n - t0) / 1100), e = 1 - Math.pow(1 - p, 4); b.textContent = fmt(to * e) + u; if (p < 1) requestAnimationFrame(s); else b.textContent = fmt(to) + u; })(t0); });
  }
  var base = document.title;
  function open(i, ui) {
    var lbClose = $("#lbClose"); if (!$("#lb").hidden && lbClose) lbClose.click();
    viaUI = !!ui; pf.hidden = false; document.documentElement.classList.add("pf-lock"); document.body.classList.add("pf-on");
    render(i); requestAnimationFrame(function () { pf.classList.add("open"); }); $("#pfClose").focus({ preventScroll: true });
  }
  function close() {
    if (pf.hidden) return; pf.classList.remove("open"); document.documentElement.classList.remove("pf-lock"); document.body.classList.remove("pf-on"); document.title = base;
    setTimeout(function () { pf.hidden = true; }, reduce ? 0 : 380);
    if (/^#perfil-/.test(location.hash)) { if (viaUI) history.back(); else history.replaceState(null, "", location.pathname + location.search); }
  }
  function go(d) { var n = (cur + d + J.length) % J.length; history.replaceState(null, "", "#perfil-" + J[n].numero); render(n); }
  function fromHash() {
    var m = /^#perfil-(\d+)$/.exec(location.hash);
    if (m) { var i = J.findIndex(function (j) { return j.numero === +m[1]; }); if (i >= 0) { if (pf.hidden) open(i, false); else render(i); return; } }
    if (!pf.hidden) { viaUI = false; close(); }
  }
  addEventListener("hashchange", fromHash);
  $("#pfClose").addEventListener("click", close);
  $("#pfPrev").addEventListener("click", function () { go(-1); });
  $("#pfNext").addEventListener("click", function () { go(1); });
  $("#pfShare").addEventListener("click", function () {
    var url = location.origin + location.pathname + "#perfil-" + J[cur].numero, t = $("#pfToast");
    function done(msg) { t.textContent = msg; t.classList.add("on"); setTimeout(function () { t.classList.remove("on"); }, 1800); }
    if (navigator.share) navigator.share({ title: J[cur].nombre + " " + J[cur].apellido, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { done("Enlace copiado"); }, function () { done(url); });
    else done(url);
  });
  addEventListener("keydown", function (e) { if (pf.hidden) return; if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1); });
  var lbBtn = $("#lbProfile");
  if (lbBtn) lbBtn.addEventListener("click", function () { open(+$("#lbCard").dataset.i || 0, true); location.hash = "perfil-" + J[+$("#lbCard").dataset.i || 0].numero; });
  kit.tilt(pf);
  fromHash();
})();
