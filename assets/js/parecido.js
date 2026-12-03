/* © 2026 chuzin29. Parecido de estilo con jugadoras/es profesionales (aproximado, por diversión). */
(function () {
  "use strict";
  // Perfil aproximado por 36 min: [pts, reb, ast, rob, tap]
  var W = [["A'ja Wilson", 22, 9.5, 2.2, 1.5, 2], ["Breanna Stewart", 21, 8, 3.5, 1.3, 1.8], ["Napheesa Collier", 20, 7.5, 3.5, 2, 1], ["Caitlin Clark", 21, 6, 8.5, 1.5, .3], ["Sabrina Ionescu", 19, 6, 6, 1.1, .3], ["Alyssa Thomas", 12, 9, 8, 1.8, .5], ["Courtney Vandersloot", 12, 4, 9, 1.2, .2], ["Natasha Cloud", 11, 4.5, 7, 1.5, .3], ["Jonquel Jones", 17, 10, 2.5, 1, 1.3], ["Sylvia Fowles", 16, 11, 1.8, 1.2, 1.8], ["Brittney Griner", 20, 8, 1.7, .7, 2.7], ["Kelsey Plum", 21, 3, 5.5, 1, .2], ["Ariel Atkins", 13, 4, 2.5, 1.6, .4], ["Jewell Loyd", 21, 4.5, 3.5, 1.2, .4], ["Skylar Diggins", 17, 3.5, 6, 1.3, .2], ["Kahleah Copper", 20, 5.5, 2.5, 1.5, .4], ["Aliyah Boston", 14, 9, 3, 1, 1.3], ["Angel Reese", 14, 12, 2.5, 1.6, .5], ["Paige Bueckers", 20, 5, 5, 1.5, .5]];
  var N = [["Nikola Jokić", 26, 12, 9, 1.4, .9], ["Stephen Curry", 26, 5, 6, 1.4, .3], ["Draymond Green", 9, 7.5, 7, 1.5, 1], ["Chris Paul", 15, 5, 10, 2, .2], ["Dennis Rodman", 7, 17, 2.5, .8, .6], ["Rudy Gobert", 14, 14, 1.5, .8, 2.3], ["Giannis Antetokounmpo", 30, 12, 5.5, 1.2, 1.2], ["Kawhi Leonard", 26, 6.5, 3.5, 1.7, .6], ["Jrue Holiday", 17, 5.5, 6, 1.4, .5], ["Marcus Smart", 14, 4.5, 5, 1.8, .4], ["Luka Dončić", 29, 9, 9, 1.3, .5], ["Kevin Durant", 28, 7, 4.5, 1, 1.2], ["Ben Wallace", 8, 14, 1.5, 1.5, 2.5], ["Tim Duncan", 22, 12, 3.5, .8, 2.2], ["Steve Nash", 16, 3.5, 10, .7, .1], ["Patrick Beverley", 10, 6, 4, 1.7, .6], ["Jimmy Butler", 22, 6, 5, 1.6, .4], ["Allen Iverson", 28, 4, 6, 2.2, .2], ["Scottie Pippen", 19, 7, 6, 2, .9], ["Victor Wembanyama", 26, 12, 3.5, 1.2, 3.5]];
  var DIM = ["anotar", "rebotear", "repartir asistencias", "robar balones", "poner tapones"];
  function rel(v, m) { return v.map(function (x, i) { return Math.max(-1, Math.min(2, x / (m[i] || 1) - 1)); }); }
  function media(A) { var m = [0, 0, 0, 0, 0]; A.forEach(function (v) { v.forEach(function (x, i) { m[i] += x / A.length; }); }); return m; }
  function prep(L) { var A = L.map(function (p) { return p.slice(1); }), m = media(A); return { L: L, u: A.map(function (v) { return rel(v, m); }) }; }
  var PW = prep(W), PN = prep(N);
  function minutos(j) { var t = String((j.ext && j.ext.mpj) || "").split(":"); return t.length === 2 ? (+t[0]) + (+t[1]) / 60 : 0; }
  function vec(j) {
    var pj = (j.stats && j.stats.pj) || 0, mn = minutos(j), e = j.ext || {}; if (!pj || !mn) return null;
    return [j.stats.pts, e.reb, e.ast, e.rec, e.blq].map(function (t) { return (+t || 0) / pj / mn * 36; });
  }
  function mejor(P, u) {
    var best = null;
    P.u.forEach(function (w, k) {
      var d = 0, a = 0, b = 0; for (var i = 0; i < 5; i++) { d += u[i] * w[i]; a += u[i] * u[i]; b += w[i] * w[i]; }
      var c = d / (Math.sqrt(a * b) || 1); if (!best || c > best.c) best = { c: c, k: k, w: w };
    });
    var r = u.map(function (x, i) { return [x > .15 && best.w[i] > .15 ? x * best.w[i] : -1, i]; }).sort(function (x, y) { return y[0] - x[0]; }).filter(function (x) { return x[0] > 0; }).slice(0, 2).map(function (x) { return DIM[x[1]]; });
    return { nombre: P.L[best.k][0], pct: Math.round(62 + 34 * Math.max(0, best.c)), por: r };
  }
  window.PARECIDO = function (j) {
    var v = vec(j); if (!v) return null;
    var A = (window.JUGADORAS || []).map(vec).filter(Boolean), u = rel(v, media(A));
    return { wnba: (window.EQUIPO || {}).genero === "m" ? null : mejor(PW, u), nba: mejor(PN, u) };
  };
})();
