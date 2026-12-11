/* © 2026 chuzin29. MVP de la temporada: ranking por impacto real (eficiencia, aporte al equipo y reconocimientos). */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], EQ = window.EQUIPO || {}, S = window.SEMANAS || [], G = EQ.genero !== "m", kit = window.CAP;
  var anchor = document.getElementById("mvp"); if (!anchor || !S.length || J.length < 3) return;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var r1 = function (n) { return Math.round(n * 10) / 10; };

  /* Reconocimientos por juego */
  var R = {};
  S.forEach(function (s) {
    (s.podio && s.podio.length ? s.podio : [{ num: s.mvp }]).slice(0, 3).forEach(function (t, k) {
      var x = R[t.num] || (R[t.num] = { mvp: 0, pod: 0, pts: 0, g: {} });
      x.pod++; x.pts += 3 - k; x.g[s.juego] = k === 0 ? "mvp" : "pod"; if (k === 0) x.mvp++;
    });
  });
  var juegos = S.map(function (s) { return s.juego; });

  /* Métricas por jugador */
  var tot = { ppp: 0, rpp: 0, app: 0, rop: 0 };
  J.forEach(function (j) { ["ppp", "rpp", "app", "rop"].forEach(function (k) { tot[k] += j.stats[k] || 0; }); });
  var P = J.map(function (j, i) {
    var r = R[j.numero] || { mvp: 0, pod: 0, pts: 0, g: {} }, pj = j.stats.pj || 0;
    var efj = (j.ext && j.ext.ef != null && pj) ? j.ext.ef / pj : null;
    var sh = { pts: tot.ppp ? (j.stats.ppp || 0) / tot.ppp : 0, reb: tot.rpp ? (j.stats.rpp || 0) / tot.rpp : 0, ast: tot.app ? (j.stats.app || 0) / tot.app : 0, rec: tot.rop ? (j.stats.rop || 0) / tot.rop : 0 };
    var prod = (j.stats.ppp || 0) + 1.2 * (j.stats.rpp || 0) + 1.5 * (j.stats.app || 0) + 2 * (j.stats.rop || 0) + (j.ext && j.ext.blq != null && pj ? 2 * j.ext.blq / pj : 0);
    return { i: i, j: j, r: r, efj: efj, sh: sh, prod: prod };
  }).filter(function (p) { return p.r.pod > 0 || (p.efj != null && p.efj > 0); });
  var mx = function (f) { return Math.max.apply(null, P.map(f).concat([0.0001])); };
  var mEf = mx(function (p) { return p.efj == null ? 0 : p.efj; }), mPr = mx(function (p) { return p.prod; }), mRe = mx(function (p) { return p.r.mvp * 3 + p.r.pts; });
  var hayEf = P.some(function (p) { return p.efj != null; });
  P.forEach(function (p) {
    var a = p.efj == null ? 0 : Math.max(0, p.efj) / mEf, b = p.prod / mPr, c = (p.r.mvp * 3 + p.r.pts) / mRe;
    p.c = { ef: a, ap: b, re: c };
    p.score = Math.round(100 * (hayEf ? .4 * a + .3 * b + .3 * c : .5 * b + .5 * c));
  });
  P.sort(function (a, b) { return b.score - a.score || b.r.mvp - a.r.mvp; });
  P = P.slice(0, 5); if (P.length < 3) return;
  var top = P[0];
  var rank = function (f) { var v = f(top), n = 1; P.forEach(function (q) { if (f(q) > v) n++; }); return n; };

  /* Razones de por qué merece el puesto */
  function motivos(p) {
    var m = [], allEf = J.map(function (j) { return (j.ext && j.ext.ef != null && j.stats.pj) ? j.ext.ef / j.stats.pj : -99; });
    if (p.efj != null && p.efj >= Math.max.apply(null, allEf)) m.push("La mejor eficiencia por juego del equipo (" + r1(p.efj) + ")");
    else if (p.efj != null) m.push(r1(p.efj) + " de eficiencia por juego");
    var cat = [["pts", "de los puntos"], ["reb", "de los rebotes"], ["ast", "de las asistencias"], ["rec", "de los robos"]].sort(function (a, b) { return p.sh[b[0]] - p.sh[a[0]]; })[0];
    if (p.sh[cat[0]] > 0) m.push("Aporta el " + Math.round(p.sh[cat[0]] * 100) + " % " + cat[1] + " del equipo");
    if (p.r.mvp) m.push(p.r.mvp + (p.r.mvp === 1 ? " MVP" : " MVP") + " en " + juegos.length + (juegos.length === 1 ? " juego" : " juegos"));
    else m.push(p.r.pod + (p.r.pod === 1 ? " podio" : " podios") + " en " + juegos.length + (juegos.length === 1 ? " juego" : " juegos"));
    return m.slice(0, 3);
  }
  var face = function (j) { return j.foto ? '<img src="' + esc(j.foto) + '" alt="" loading="lazy">' : '<span class="tp-ini">' + esc((j.nombre[0] || "") + (j.apellido[0] || "")) + "</span>"; };
  var key = function (p) { return p.j.numero == null ? "j" + p.i : p.j.numero; };
  var dots = function (p) { return '<span class="tp-gm" aria-label="Juego a juego">' + juegos.map(function (g) { var t = p.r.g[g]; return '<i class="' + (t === "mvp" ? "g-w" : t === "pod" ? "g-p" : "") + '" title="Juego ' + g + (t === "mvp" ? ": MVP" : t === "pod" ? ": podio" : "") + '"></i>'; }).join("") + "</span>"; };
  var RING = 2 * Math.PI * 52;
  var bars = [["pts", "Puntos"], ["reb", "Rebotes"], ["ast", "Asistencias"], ["rec", "Robos"]];
  var maxSh = Math.max.apply(null, bars.map(function (b) { return top.sh[b[0]]; }).concat([.01]));

  window.TEMPORADA = { P: P.map(function (p) { return { j: p.j, i: p.i, score: p.score, motivos: motivos(p) }; }) };
  var sec = document.createElement("section"); sec.id = "temporada"; sec.className = "wrap block tp";
  sec.innerHTML = '<span class="eyebrow">Hasta ahora</span><h2>' + (G ? "La MVP de la temporada." : "El MVP de la temporada.") + '</h2>' +
    '<p class="tp-lead">No gana quien más veces salió en la foto: se mide cuánto rinde (eficiencia), cuánto aporta al equipo y cuántas veces fue ' + (G ? "la mejor" : "el mejor") + ' de un juego.</p>' +
    '<div class="tp-main"><div class="mvp-card tp-card"><i class="mvp-ring" aria-hidden="true"></i><span class="mvp-crown"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18l-1-11 5 4 5-8 5 8 5-4-1 11z" fill="currentColor"/></svg></span><article class="card tp-c" tabindex="0"></article></div>' +
    '<div class="tp-info"><p class="tp-tag">Líder de la temporada</p><h3 class="tp-name"><em>' + esc(top.j.nombre) + "</em> " + esc(top.j.apellido) + '</h3>' +
    '<div class="tp-score"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="' + RING.toFixed(1) + '" stroke-dashoffset="' + RING.toFixed(1) + '" data-off="' + (RING * (1 - top.score / 100)).toFixed(1) + '"/></svg><b data-to="' + top.score + '">' + top.score + '</b><small>de 100</small></div>' +
    '<ul class="tp-why">' + motivos(top).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul>' +
    '<div class="tp-bars">' + bars.map(function (b, k) { var v = top.sh[b[0]]; return '<div class="tp-bar" style="--k:' + k + ';--w:' + (v / maxSh).toFixed(3) + '"><span>' + b[1] + '</span><i><u></u></i><b>' + Math.round(v * 100) + ' %</b></div>'; }).join("") + '</div><p class="tp-cap">Porcentaje de lo que hace todo el equipo.</p>' + dots(top) + '<button type="button" class="pill tp-share"><img src="assets/instagram.png" alt="" width="20" height="20" style="border-radius:6px">Compartir como MVP de la temporada</button></div></div>' +
    '<ol class="tp-list">' + P.slice(1).map(function (p, k) {
      return '<li class="tp-row" style="--k:' + k + ';--w:' + (p.score / 100).toFixed(3) + '"><a href="#perfil-' + esc(key(p)) + '"><span class="tp-pos">' + (k + 2) + '</span><span class="tp-av">' + face(p.j) + '</span>' +
        '<span class="tp-who"><b>' + esc(p.j.nombre) + " " + esc(p.j.apellido) + '</b><span class="tp-meter"><i></i></span>' + dots(p) + '</span>' +
        '<span class="tp-num"><b>' + p.score + '</b><small>' + (p.efj != null ? r1(p.efj) + " ef/juego" : "") + (p.r.mvp ? " · " + p.r.mvp + " MVP" : "") + '</small></span></a></li>';
    }).join("") + '</ol>' +
    '<details class="tp-how"><summary>¿Cómo se calcula?</summary><p>Cada jugador' + (G ? "a" : "") + ' recibe una nota de 0 a 100 que se compara con ' + (G ? "las compañeras" : "los compañeros") + ' del equipo: <b>40 %</b> eficiencia por juego, <b>30 %</b> aporte (puntos, rebotes, asistencias, robos y tapones por juego) y <b>30 %</b> reconocimientos (MVP de juego y podios). ' + (hayEf ? "" : "Mientras no haya eficiencia de temporada, el aporte y los reconocimientos valen mitad y mitad. ") + 'Los puntos del podio de cada juego son 3, 2 y 1.</p></details>';
  anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  var card = sec.querySelector(".tp-c"); if (kit && kit.mount) kit.mount(card, top.j, top.i);

  var go = function () {
    sec.classList.add("in");
    var ring = sec.querySelector(".tp-score .fg"); if (ring) ring.style.strokeDashoffset = ring.dataset.off;
    var n = sec.querySelector(".tp-score b"); if (n && !reduce) { var t0 = performance.now(), to = +n.dataset.to; (function f(t) { var k = Math.min(1, (t - t0) / 1100); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0); }
  };
  if (reduce || !window.IntersectionObserver) { go(); return; }
  var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { go(); io.disconnect(); } }, { threshold: .2 }); io.observe(sec);
})();
