/* © 2026 chuzin29. Dúos: qué jugadoras se complementan mejor (según sus estadísticas individuales). */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], G = (window.EQUIPO || {}).genero !== "m"; if (J.length < 3) return;
  var anchor = document.getElementById("quinteto") || document.getElementById("equipo"); if (!anchor) return;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var D = [["pts", "Puntos", function (j) { return j.stats.ppp || 0; }, "anota"], ["reb", "Rebotes", function (j) { return j.stats.rpp || 0; }, "domina los rebotes"], ["ast", "Asistencias", function (j) { return j.stats.app || 0; }, "reparte el juego"], ["rec", "Robadas", function (j) { return j.stats.rop || 0; }, "roba balones"], ["blq", "Tapones", function (j) { return j.ext && j.stats.pj ? j.ext.blq / j.stats.pj : 0; }, "pone tapones"]];
  var mx = D.map(function (d) { return Math.max.apply(null, J.map(d[2])) || 1; });
  function efg(j) { return j.ext && j.stats.pj ? j.ext.ef / j.stats.pj : 0; }
  function pmg(j) { return j.ext && j.stats.pj ? j.ext.pm / j.stats.pj : 0; }
  function raw(a, b) {
    var ra = D.map(function (d, i) { return d[2](a) / mx[i]; }), rb = D.map(function (d, i) { return d[2](b) / mx[i]; });
    var cov = ra.reduce(function (s, x, i) { return s + Math.max(x, rb[i]); }, 0) / D.length;
    return { ra: ra, rb: rb, cov: cov, ef: efg(a) + efg(b), pm: pmg(a) + pmg(b) };
  }
  var pairs = []; for (var x = 0; x < J.length; x++) for (var y = x + 1; y < J.length; y++) { var r = raw(J[x], J[y]); r.a = x; r.b = y; pairs.push(r); }
  function rng(k) { var v = pairs.map(function (p) { return p[k]; }); return [Math.min.apply(null, v), Math.max.apply(null, v)]; }
  var RE = rng("ef"), RP = rng("pm"), RC = rng("cov");
  var nz = function (v, r) { return r[1] === r[0] ? .5 : (v - r[0]) / (r[1] - r[0]); };
  pairs.forEach(function (p) { p.s = .4 * nz(p.cov, RC) + .4 * nz(p.ef, RE) + .2 * nz(p.pm, RP); });
  pairs.sort(function (a, b) { return b.s - a.s; });
  pairs.forEach(function (p, i) { p.rank = i + 1; p.pct = Math.round(60 + 38 * p.s); });
  function frase(p) {
    var A = J[p.a], B = J[p.b], best = [null, -9, 0], i, d;
    var o = []; for (i = 0; i < D.length; i++) o.push([i, p.ra[i] - p.rb[i]]);
    var ia = o.slice().sort(function (u, v) { return v[1] - u[1]; })[0], ib = o.slice().sort(function (u, v) { return u[1] - v[1]; })[0];
    if (ia[1] > .02 && ib[1] < -.02 && ia[0] !== ib[0]) return esc(A.nombre) + " " + D[ia[0]][3] + " y " + esc(B.nombre) + " " + D[ib[0]][3] + ".";
    var sa = p.ra.reduce(function (s, v) { return s + v; }, 0), sb = p.rb.reduce(function (s, v) { return s + v; }, 0), L = sa >= sb ? A : B, F = sa >= sb ? B : A;
    return "Rinden parecido: " + esc(L.nombre) + " y " + esc(F.nombre) + " se reparten el trabajo en toda la cancha.";
  }
  function face(j) { return j.foto ? '<img class="qn-face" src="' + esc(j.foto) + '" alt="" loading="lazy" style="object-position:' + esc(j.enc || "50% 20%") + '">' : '<span class="qn-face">' + esc((j.nombre[0] || "") + (j.apellido[0] || "")) + "</span>"; }
  var CAT = [["Anotación", function (j) { return D[0][2](j); }], ["Rebotes", function (j) { return D[1][2](j); }], ["Pase", function (j) { return D[2][2](j); }], ["Defensa", function (j) { return D[3][2](j) + D[4][2](j); }]];
  function cats() {
    return '<ul class="dd-cat">' + CAT.map(function (c) { var b = null, v = -1; pairs.forEach(function (p) { var t = c[1](J[p.a]) + c[1](J[p.b]); if (t > v) { v = t; b = p; } }); return '<li><span>Mejor dúo en ' + c[0].toLowerCase() + '</span><b>' + esc(J[b.a].nombre) + ' + ' + esc(J[b.b].nombre) + '</b><i>' + v.toFixed(1) + (c[0] === "Defensa" ? " robos y tapones" : c[0] === "Anotación" ? " puntos" : c[0] === "Rebotes" ? " rebotes" : " asistencias") + ' por juego</i></li>'; }).join("") + '</ul>';
  }
  function card(p) {
    var A = J[p.a], B = J[p.b], tot = D.map(function (d) { return d[2](A) + d[2](B); });
    return '<article class="dd-c"><span class="dd-rank">' + (p.rank === 1 ? "La mejor dupla" : "Dúo n.º " + p.rank + " de " + pairs.length) + '</span>' +
      '<div class="dd-faces">' + face(A) + '<i class="dd-link" aria-hidden="true"><b></b></i>' + face(B) + '</div>' +
      '<h3 class="dd-n">' + esc(A.nombre) + ' <span>+</span> ' + esc(B.nombre) + '</h3>' +
      '<div class="dd-pct"><b>' + p.pct + '%</b><span>de química</span></div><span class="pf-bar"><i style="--w:' + (p.pct / 100).toFixed(3) + '"></i></span>' +
      '<p class="dd-t">' + frase(p) + '</p>' +
      '<ul class="dd-s">' + D.map(function (d, i) { return "<li><b>" + tot[i].toFixed(1) + "</b><span>" + d[1] + "</span></li>"; }).join("") + '</ul></article>';
  }
  var sec = document.createElement("section"); sec.id = "duos"; sec.className = "wrap block dd";
  sec.innerHTML = '<span class="eyebrow">Química en la cancha</span><h2>' + (G ? "Las que mejor se complementan." : "Los que mejor se complementan.") + '</h2><p class="qn-lead">Qué pasa cuando juegan juntas: ' + (G ? "lo que una hace, la otra lo completa." : "lo que uno hace, el otro lo completa.") + '</p>' +
    '<div class="dd-grid" id="ddTop">' + pairs.slice(0, 3).map(card).join("") + '</div><h3 class="dd-h">Por categoría</h3>' + cats() +
    '<h3 class="dd-h">Elige tu dúo</h3><p class="qn-lead dd-pick">Toca a dos ' + (G ? "jugadoras" : "jugadores") + ' para ver su química.</p><ul class="qn-pool" id="ddPool"></ul><div class="dd-grid dd-one" id="ddOne"></div>' +
    '<p class="pf-note">Se calcula con las estadísticas individuales de cada una (cuánto cubren entre las dos, eficiencia y +/-). FESABAL no publica los minutos que juegan juntas, así que es una estimación.</p>';
  anchor.parentNode.insertBefore(sec, anchor);
  var pool = sec.querySelector("#ddPool"), one = sec.querySelector("#ddOne"), pick = [];
  pool.innerHTML = J.map(function (j, i) { return '<li><button type="button" class="qn-chip" data-i="' + i + '" aria-pressed="false">' + face(j) + "<span>" + esc(j.nombre) + "</span></button></li>"; }).join("");
  pool.addEventListener("click", function (e) {
    var c = e.target.closest(".qn-chip"); if (!c) return; var i = +c.dataset.i, k = pick.indexOf(i);
    if (k >= 0) pick.splice(k, 1); else { if (pick.length === 2) pick.shift(); pick.push(i); }
    [].forEach.call(pool.querySelectorAll(".qn-chip"), function (b) { var u = pick.indexOf(+b.dataset.i) >= 0; b.classList.toggle("on", u); b.setAttribute("aria-pressed", u); });
    if (pick.length < 2) { one.innerHTML = ""; return; }
    var a = Math.min(pick[0], pick[1]), b = Math.max(pick[0], pick[1]), p = pairs.filter(function (q) { return q.a === a && q.b === b; })[0];
    one.innerHTML = card(p); one.firstChild.classList.add("in");
  });
})();
