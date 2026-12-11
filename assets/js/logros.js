/* © 2026 chuzin29. Logros de cada jugador, según sus números de la temporada. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], S = window.SEMANAS || [];
  var ic = {
    star: '<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
    ring: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="12" cy="12" r="2.5"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',
    flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',
    crown: '<path d="M3 18l-1-11 5 4 5-8 5 8 5-4-1 11z"/>'
  };
  var max = function (f) { return Math.max.apply(null, J.map(function (z) { return f(z) || 0; })); };
  function logros(j) {
    var st = j.stats || {}, L = [], pj = st.pj || 0;
    var lider = function (k, t, d, i) { var m = max(function (z) { return z.stats[k]; }); if (st[k] && st[k] === m) L.push([i, "Líder en " + t, d]); };
    lider("ppp", "puntos", "Anota más que nadie en el equipo", "bolt"); lider("rpp", "rebotes", "La que más rebotes agarra", "shield");
    lider("app", "asistencias", "La que mejor reparte el balón", "ring"); lider("rop", "robos", "La que más recupera el balón", "flame");
    var mv = S.filter(function (s) { return s.mvp === j.numero; }).length, po = S.filter(function (s) { return (s.podio || []).some(function (t) { return t.num === j.numero; }); }).length;
    if (mv) L.push(["crown", "MVP de juego" + (mv > 1 ? " ×" + mv : ""), mv > 1 ? "Fue la mejor de " + mv + " juegos" : "Fue la mejor de un juego", ]);
    if (po >= 3) L.push(["star", "Habitual del podio", "Estuvo en el podio de " + po + " juegos"]);
    if (st.ppp >= 10) L.push(["bolt", "10 puntos por juego", "Promedia dos dígitos"]);
    if (st.rop >= 3) L.push(["flame", "Ladrona de balones", "3 o más robos por juego"]);
    if (st.app >= 3) L.push(["ring", "Armadora", "3 o más asistencias por juego"]);
    if (st.rpp >= 6) L.push(["shield", "Dueña del rebote", "6 o más rebotes por juego"]);
    if (j.ext && j.ext.tri >= 1) L.push(["star", "Con triples", "Ya metió " + j.ext.tri + (j.ext.tri === 1 ? " triple" : " triples")]);
    if (j.ext && j.ext.blq >= 2) L.push(["shield", "Pone tapones", j.ext.blq + " tapones en la temporada"]);
    if (pj && pj === max(function (z) { return z.stats.pj; }) && pj >= 6) L.push(["ring", "Siempre presente", "Jugó todos los juegos"]);
    var seen = {}; L = L.filter(function (l) { return seen[l[1]] ? false : (seen[l[1]] = 1); }).slice(0, 8);
    if (!L.length) return "";
    var G = (window.EQUIPO || {}).genero !== "m";
    return '<section class="pf-sec pf-lg" style="--k:8"><h3>Logros</h3><ul class="lg-l">' + L.map(function (l) { return '<li><span class="lg-i"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ic[l[0]] + '</svg></span><span><b>' + l[1].replace("Dueña del", G ? "Dueña del" : "Dueño del").replace("Ladrona", G ? "Ladrona" : "Ladrón").replace("Armadora", G ? "Armadora" : "Armador") + '</b><small>' + l[2] + '</small></span></li>'; }).join("") + '</ul></section>';
  }
  window.LOGROS = logros;
})();
