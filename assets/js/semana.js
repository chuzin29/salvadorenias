/* Jugadora de la semana (MVP de cada juego). Datos en window.SEMANAS (jugadoras.js). */
(function () {
  "use strict";
  var S = window.SEMANAS || [], J = window.JUGADORAS || [], kit = window.CAP, sec = document.getElementById("mvp");
  if (!sec || !S.length || !kit) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var idx = function (n) { return J.findIndex(function (j) { return j.numero === n; }); };
  var CROWN = '<svg class="corona" viewBox="0 3 100 109" width="1em" height="1.09em" fill="currentColor" aria-hidden="true"><circle cx="13" cy="28" r="5"/><circle cx="30" cy="15" r="5"/><circle cx="50" cy="9" r="5"/><circle cx="70" cy="15" r="5"/><circle cx="87" cy="28" r="5"/><path d="M27 50L17 35L34 41L33 23L43 39L50 17L57 39L67 23L66 41L83 35L73 50Q50 43 27 50ZM27 53Q50 46 73 53L71 58Q50 52 29 58Z"/><circle cx="50" cy="85" r="26"/><path class="seam" d="M24.5 79Q38 83 50 74T72.500 70M24.200 87Q50 93 75.800 84M41 61Q31 82 44 108M31 102Q50 91 68 104" fill="none" stroke-width="2.8" stroke-linecap="round"/></svg>';
  var cur = S.length - 1;
  sec.hidden = false;
  var tabs = S.length > 1 ? '<div class="mvp-tabs" role="tablist" aria-label="Juegos">' + S.map(function (s, i) { return '<button type="button" role="tab" data-i="' + i + '">Juego ' + s.juego + "</button>"; }).join("") + "</div>" : "";
  sec.innerHTML = '<span class="eyebrow">MVP del juego</span><h2>La jugadora de la semana.</h2>' + tabs + '<div class="mvp" id="mvpBox"></div>';
  var box = document.getElementById("mvpBox");
  var PUESTO = ["1.º · MVP", "2.º", "3.º"];
  function galaxia(s) {
    var g = (s.podio || []).slice(0, 3).map(function (t, k) { return { num: t.num, ef: t.ef, linea: k === 0 ? s.linea : t.linea }; }).filter(function (m) { return idx(m.num) >= 0; }); if (g.length < 2) return false;
    var mx = Math.max.apply(null, g.map(function (t) { return t.ef; }).concat([1]));
    box.classList.add("gx-on"); box.style.setProperty("--n", g.length);
    box.innerHTML = '<div class="gx-stars" aria-hidden="true"></div><p class="mvp-tag gx-tag">' + CROWN + " Triplete galáctico · juego " + s.juego + (s.rival ? " · vs " + esc(s.rival) : "") + (s.marcador ? " · " + esc(s.marcador) : "") + '</p>' +
      '<div class="gx-row">' + g.map(function (m, k) { var p = J[idx(m.num)], l = m.linea; return '<div class="gx-p' + (k === 0 ? " gx-1" : "") + '" style="--k:' + k + '"><span class="gx-rank">' + PUESTO[k] + '</span><div class="mvp-card"><i class="mvp-ring" aria-hidden="true"></i>' + (k === 0 ? '<span class="mvp-crown">' + CROWN + '</span>' : "") + '<article class="card mvp-c" tabindex="0" data-i="' + idx(m.num) + '"></article></div>' +
        '<h3 class="mvp-name"><em>' + esc(p.nombre) + "</em> " + esc(p.apellido) + '</h3>' + (l ? '<ul class="mvp-stats">' + [["Puntos", l.pts], ["Rebotes", l.reb], ["Asistencias", l.ast], ["Robadas", l.rec]].map(function (x) { return '<li><b data-to="' + x[1] + '">' + x[1] + "</b><span>" + x[0] + "</span></li>"; }).join("") + '</ul>' : "") +
        '<p class="mvp-ef"><b data-to="' + m.ef + '">' + m.ef + '</b> de eficiencia</p><a class="pill" href="#perfil-' + p.numero + '">Ver su perfil</a></div>'; }).join("") + '</div>' +
      '<button type="button" class="pill gx-share" data-juego="' + s.juego + '"><img src="assets/instagram.png" alt="" width="20" height="20" style="border-radius:6px">Compartir podio</button>';
    [].forEach.call(box.querySelectorAll(".mvp-c"), function (el) { var i = +el.dataset.i; kit.mount(el, J[i], i); });
    [].forEach.call(sec.querySelectorAll(".mvp-tabs button"), function (b) { b.setAttribute("aria-selected", +b.dataset.i === cur ? "true" : "false"); });
    box.classList.remove("go"); void box.offsetWidth; box.classList.add("go");
    if (!reduce) [].forEach.call(box.querySelectorAll("b[data-to]"), function (b) { var to = +b.dataset.to, t0 = performance.now(); (function f(n) { var q = Math.min(1, (n - t0) / 1000); b.textContent = Math.round(to * (1 - Math.pow(1 - q, 3))); if (q < 1) requestAnimationFrame(f); })(t0); });
    return true;
  }
  function render(i) {
    cur = i; var s = S[i], pi = idx(s.mvp); if (pi < 0) return;
    box.classList.remove("gx-on"); if (galaxia(s)) return; var p = J[pi], l = s.linea;
    var stat = [["Puntos", l.pts], ["Rebotes", l.reb], ["Asistencias", l.ast], ["Robadas", l.rec]];
    var top = (s.podio || []).slice(0, 3), mx = Math.max.apply(null, top.map(function (t) { return t.ef; }).concat([1]));
    box.innerHTML = '<div class="mvp-card"><i class="mvp-ring" aria-hidden="true"></i><span class="mvp-crown">' + CROWN + '</span><article class="card mvp-c" tabindex="0"></article></div>' +
      '<div class="mvp-info"><p class="mvp-tag">' + CROWN + " MVP del juego " + s.juego + (s.rival ? " · vs " + esc(s.rival) : "") + '</p><h3 class="mvp-name"><em>' + esc(p.nombre) + "</em> " + esc(p.apellido) + '</h3>' +
      '<ul class="mvp-stats">' + stat.map(function (x, k) { return '<li style="--k:' + k + '"><b data-to="' + x[1] + '">' + x[1] + "</b><span>" + x[0] + "</span></li>"; }).join("") + '</ul>' +
      '<p class="mvp-ef"><b data-to="' + l.ef + '">' + l.ef + '</b> de eficiencia en el partido</p>' +
      '<ol class="mvp-pod">' + top.map(function (t, k) { var q = J[idx(t.num)]; return q ? '<li style="--k:' + k + ';--w:' + (t.ef / mx).toFixed(3) + '"><span>' + (k + 1) + '.º ' + esc(q.nombre) + '</span><i></i><b>' + t.ef + "</b></li>" : ""; }).join("") + '</ol>' +
      '<a class="pill" href="#perfil-' + p.numero + '">Ver su perfil</a></div>';
    kit.mount(box.querySelector(".mvp-c"), p, pi);
    [].forEach.call(sec.querySelectorAll(".mvp-tabs button"), function (b) { b.setAttribute("aria-selected", +b.dataset.i === i ? "true" : "false"); });
    box.classList.remove("go"); void box.offsetWidth; box.classList.add("go");
    if (!reduce) [].forEach.call(box.querySelectorAll("b[data-to]"), function (b) { var to = +b.dataset.to, t0 = performance.now(); (function f(n) { var q = Math.min(1, (n - t0) / 1000); b.textContent = Math.round(to * (1 - Math.pow(1 - q, 3))); if (q < 1) requestAnimationFrame(f); })(t0); });
  }
  sec.addEventListener("click", function (e) { var b = e.target.closest(".mvp-tabs button"); if (b) render(+b.dataset.i); });
  var played = false;
  new IntersectionObserver(function (en, io) { if (en[0].isIntersecting && !played) { played = true; render(cur); io.disconnect(); } }, { threshold: 0.2 }).observe(sec);
  render(cur);
  played = false;
})();
