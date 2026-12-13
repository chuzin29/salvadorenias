/* © 2026 chuzin29. Calendario del Clausura: próximo juego con cuenta regresiva y resultados. */
(function () {
  "use strict";
  var C = window.CALENDARIO || [], EQ = window.EQUIPO || {}, anchor = document.getElementById("mvp");
  if (!C.length || !anchor) return;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"], DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var fecha = function (g) { var p = g.fecha.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); };
  var corta = function (g) { var d = fecha(g); return d.getDate() + " " + MES[d.getMonth()]; };
  var ini = function (n) { return n.split(/\s+/).filter(function (w) { return w.length > 2; }).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase() || n[0]; };
  var W = function (g) { return g.def != null ? g.def : g.a > g.b; };
  var hechos = C.filter(function (g) { return g.a != null; }), prox = C.filter(function (g) { return g.a == null; })[0];
  var gan = hechos.filter(W).length, per = hechos.length - gan;
  var pf = hechos.reduce(function (s, g) { return s + g.a; }, 0), pc = hechos.reduce(function (s, g) { return s + g.b; }, 0);
  var racha = 0; for (var i = hechos.length - 1; i >= 0 && W(hechos[i]) === W(hechos[hechos.length - 1]); i--) racha++;
  var ult = hechos[hechos.length - 1], rachaT = ult ? (W(ult) ? racha + (racha === 1 ? " victoria seguida" : " victorias seguidas") : racha + (racha === 1 ? " derrota seguida" : " derrotas seguidas")) : "";
  var sec = document.createElement("section"); sec.id = "calendario"; sec.className = "wrap block cal";
  var nxt = "";
  if (prox) {
    var d = fecha(prox);
    nxt = '<div class="cal-next"><p class="cal-tag">Próximo juego</p><div class="cal-vs"><span class="cal-av cal-us"><img src="assets/logo.png" alt=""></span><b>VS</b><span class="cal-av">' + esc(ini(prox.rival)) + '</span></div>' +
      '<h3>' + esc(prox.rival) + '</h3><p class="cal-when">' + DIA[d.getDay()] + " " + d.getDate() + " de " + ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][d.getMonth()] + (prox.hora ? " · " + esc(prox.hora) : "") + '</p>' + (prox.sede ? '<p class="cal-sede">' + esc(prox.sede) + '</p>' : "") +
      '<div class="cal-count" id="calCount" aria-live="off"><span><b data-u="d">0</b>días</span><span><b data-u="h">0</b>horas</span><span><b data-u="m">0</b>min</span></div></div>';
  }
  sec.innerHTML = '<span class="eyebrow">Clausura 2026</span><h2>Calendario y resultados.</h2>' +
    '<div class="cal-top"><div class="cal-rec"><b>' + gan + '</b><span>ganados</span><b>' + per + '</b><span>perdidos</span></div><p class="cal-sub">' + pf + ' puntos a favor, ' + pc + ' en contra' + (rachaT ? " · " + rachaT : "") + '</p></div>' +
    '<div class="cal-grid">' + nxt + '<ol class="cal-list">' + hechos.slice().reverse().map(function (g, k) {
      var w = W(g);
      return '<li class="' + (w ? "w" : "l") + '" style="--k:' + k + '"><span class="cal-r">' + (w ? "G" : "P") + '</span><span class="cal-fe"><b>Juego ' + g.juego + '</b><small>' + corta(g) + '</small></span><span class="cal-ri">' + esc(g.rival) + '</span><span class="cal-sc">' + g.a + " - " + g.b + (g.def != null ? '<small style="display:block;font-size:.62em;opacity:.7">por default</small>' : '') + '</span></li>';
    }).join("") + '</ol></div>';
  anchor.parentNode.insertBefore(sec, anchor);
  if (!prox) return;
  var cuando = (function () { var p = prox.fecha.split("-").map(Number), h = (prox.hora || "12:00").split(":").map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2], h[0] + 6, h[1])); })();
  var el = document.getElementById("calCount"), tick = function () {
    var ms = cuando - Date.now();
    if (ms <= 0) { el.innerHTML = '<span class="cal-live">' + (ms > -9e6 ? "Jugándose ahora" : "Resultado pronto") + "</span>"; return; }
    var m = Math.floor(ms / 6e4); el.querySelector('[data-u="d"]').textContent = Math.floor(m / 1440); el.querySelector('[data-u="h"]').textContent = Math.floor(m % 1440 / 60); el.querySelector('[data-u="m"]').textContent = m % 60;
  };
  tick(); setInterval(tick, 30000);
})();
