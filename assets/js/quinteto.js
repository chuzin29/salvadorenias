/* © 2026 chuzin29. Armá tu quinteto: elige 5 jugadoras y mira cómo rinden juntas. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], EQ = window.EQUIPO || {}, G = EQ.genero !== "m"; if (J.length < 5) return;
  var anchor = document.getElementById("equipo"); if (!anchor) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var POS = [[50, 82, "Base"], [14, 60, "Escolta"], [86, 60, "Alero"], [26, 30, "Ala-pívot"], [74, 30, "Pívot"]];
  var M = [["pts", "Puntos", function (j) { return j.stats.ppp || 0; }], ["reb", "Rebotes", function (j) { return j.stats.rpp || 0; }], ["ast", "Asistencias", function (j) { return j.stats.app || 0; }], ["rec", "Robadas", function (j) { return j.stats.rop || 0; }]];
  var best = M.map(function (m) { return J.map(m[2]).sort(function (a, b) { return b - a; }).slice(0, 5).reduce(function (a, b) { return a + b; }, 0) || 1; });
  var sel = [];
  var sec = document.createElement("section"); sec.id = "quinteto"; sec.className = "wrap block qn";
  sec.innerHTML = '<span class="eyebrow">Juega al entrenador</span><h2>Arma tu quinteto.</h2><p class="qn-lead">Elige cinco '+(G?"jugadoras":"jugadores")+' y mira qué tan fuertes son juntas.</p>' +
    '<div class="qn-grid"><div class="qn-court" id="qnCourt"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="98" height="98" rx="3"/><rect x="33" y="1" width="34" height="38"/><circle cx="50" cy="39" r="12"/><path d="M12 1v26a38 38 0 0 0 76 0V1"/><circle cx="50" cy="9" r="2.6"/><path d="M42 6h16"/></svg></div>' +
    '<div class="qn-side"><div class="qn-res" id="qnRes"></div><div class="qn-act"><button type="button" class="pill ghost" id="qnBest">Mejor quinteto</button><button type="button" class="pill ghost" id="qnRand">Al azar</button><button type="button" class="pill ghost" id="qnClr">Limpiar</button><button type="button" class="pill" id="qnLink">Copiar mi quinteto</button></div></div></div>' +
    '<ul class="qn-pool" id="qnPool" aria-label="'+(G?"Jugadoras":"Jugadores")+' disponibles"></ul><p class="qn-toast" id="qnToast" role="status"></p>';
  anchor.parentNode.insertBefore(sec, anchor);
  var court = sec.querySelector("#qnCourt"), pool = sec.querySelector("#qnPool"), res = sec.querySelector("#qnRes"), toast = sec.querySelector("#qnToast");
  function face(j, cls) { return j.foto ? '<img class="' + cls + '" src="' + esc(j.foto) + '" alt="" loading="lazy" style="object-position:' + esc(j.enc || "50% 20%") + '">' : '<span class="' + cls + ' qn-ini">' + esc((j.nombre[0] || "") + (j.apellido[0] || "")) + "</span>"; }
  court.insertAdjacentHTML("beforeend", POS.map(function (p, k) { return '<button type="button" class="qn-slot" data-k="' + k + '" style="left:' + p[0] + "%;top:" + p[1] + '%" aria-label="Puesto ' + p[2] + '"></button>'; }).join(""));
  pool.innerHTML = J.map(function (j, i) { return '<li><button type="button" class="qn-chip" data-i="' + i + '" aria-pressed="false">' + face(j, "qn-face") + "<span>" + esc(j.nombre) + "</span></button></li>"; }).join("");
  function paint(animate) {
    [].forEach.call(court.querySelectorAll(".qn-slot"), function (b, k) {
      var i = sel[k], j = J[i], on = j != null; b.classList.toggle("full", on);
      b.innerHTML = on ? face(j, "qn-face") + '<b>' + esc(j.nombre) + '</b><small>#' + esc(j.numero == null ? "" : j.numero) + "</small>" : '<span class="qn-plus">+</span><small>' + POS[k][2] + "</small>";
      if (on && animate === k) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
    });
    [].forEach.call(pool.querySelectorAll(".qn-chip"), function (c) { var u = sel.indexOf(+c.dataset.i) >= 0; c.classList.toggle("on", u); c.setAttribute("aria-pressed", u); });
    var P = sel.map(function (i) { return J[i]; }), tot = M.map(function (m) { return P.reduce(function (a, j) { return a + m[2](j); }, 0); });
    var ef = P.reduce(function (a, j) { return a + ((j.ext && j.stats.pj) ? j.ext.ef / j.stats.pj : 0); }, 0);
    var pot = P.length ? Math.round(100 * tot.reduce(function (a, v, i) { return a + Math.min(1, v / best[i]); }, 0) / M.length) : 0;
    var rat = tot.map(function (v, i) { return v / best[i]; }), top = rat.indexOf(Math.max.apply(null, rat));
    var tit = P.length < 5 ? "Faltan " + (5 - P.length) + " para completar" : (pot >= 98 ? "El quinteto perfecto" : ["Quinteto anotador", "Muralla de rebotes", "Cerebros del pase", "Defensa de ladronas"][top]);
    res.innerHTML = '<h3 class="qn-tit">' + tit + '</h3><div class="qn-pot"><b>' + pot + '%</b><span>del máximo posible</span></div>' + '<ul class="qn-bars">' + M.map(function (m, i) { return '<li><span>' + m[1] + '</span><i style="--w:' + Math.min(1, rat[i]).toFixed(3) + '"></i><b>' + tot[i].toFixed(1) + "</b></li>"; }).join("") + '</ul><p class="qn-ef">Eficiencia sumada por juego: <b>' + ef.toFixed(1) + "</b></p>";
  }
  function setSel(a, k) { sel = a.slice(0, 5); paint(k); }
  court.addEventListener("click", function (e) { var b = e.target.closest(".qn-slot"); if (!b) return; var k = +b.dataset.k; if (sel[k] != null) { sel.splice(k, 1); paint(); } });
  pool.addEventListener("click", function (e) {
    var c = e.target.closest(".qn-chip"); if (!c) return; var i = +c.dataset.i, p = sel.indexOf(i);
    if (p >= 0) { sel.splice(p, 1); paint(); } else if (sel.length < 5) { sel.push(i); paint(sel.length - 1); } else { say("Ya tienes cinco. Quita a una para cambiarla."); }
  });
  function say(t) { toast.textContent = t; toast.classList.add("on"); clearTimeout(say.t); say.t = setTimeout(function () { toast.classList.remove("on"); }, 2200); }
  function ef(j) { return j.ext && j.stats.pj ? j.ext.ef / j.stats.pj : 0; }
  function potOf(c) { var t = M.map(function (m) { return c.reduce(function (a, i) { return a + m[2](J[i]); }, 0); }); return t.reduce(function (a, v, k) { return a + Math.min(1, v / best[k]); }, 0) / M.length; }
  function mejor5() { var top = null, n = J.length; (function rec(st, c) { if (c.length === 5) { var p = potOf(c), e = c.reduce(function (a, i) { return a + ef(J[i]); }, 0); if (!top || p > top.p + 1e-9 || (Math.abs(p - top.p) <= 1e-9 && e > top.e)) top = { c: c.slice(), p: p, e: e }; return; } for (var i = st; i < n; i++) { c.push(i); rec(i + 1, c); c.pop(); } })(0, []); return top.c.sort(function (a, b) { return ef(J[b]) - ef(J[a]); }); }
  sec.querySelector("#qnBest").addEventListener("click", function () { var o = mejor5(); sel = []; o.forEach(function (i, n) { setTimeout(function () { sel.push(i); paint(n); }, reduce ? 0 : n * 140); }); });
  sec.querySelector("#qnRand").addEventListener("click", function () { var o = J.map(function (j, i) { return i; }).sort(function () { return Math.random() - .5; }).slice(0, 5); sel = []; o.forEach(function (i, n) { setTimeout(function () { sel.push(i); paint(n); }, reduce ? 0 : n * 140); }); });
  sec.querySelector("#qnClr").addEventListener("click", function () { sel = []; paint(); });
  sec.querySelector("#qnLink").addEventListener("click", function () {
    if (sel.length < 5) return say("Completa los cinco puestos primero.");
    var url = location.href.split("#")[0] + "#quinteto=" + sel.map(function (i) { return J[i].numero == null ? "i" + i : J[i].numero; }).join("-");
    history.replaceState(null, "", url.slice(url.indexOf("#")));
    if (navigator.share) navigator.share({ title: "Mi quinteto de " + (EQ.nombre || ""), url: url }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { say("Enlace copiado"); }, function () { say(url); }); else say(url);
  });
  var m = /#quinteto=([\w-]+)/.exec(location.hash);
  if (m) { var a = m[1].split("-").map(function (t) { return t[0] === "i" ? +t.slice(1) : J.findIndex(function (j) { return j.numero === +t; }); }).filter(function (i) { return i >= 0 && i < J.length; }); sel = a.filter(function (v, i, r) { return r.indexOf(v) === i; }).slice(0, 5); }
  paint(); if (m) setTimeout(function () { sec.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }, 400);
})();
