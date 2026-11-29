/* Jugadora de la semana (MVP de cada juego). Datos en window.SEMANAS (jugadoras.js). */
(function () {
  "use strict";
  var S = window.SEMANAS || [], J = window.JUGADORAS || [], kit = window.CAP, sec = document.getElementById("mvp");
  if (!sec || !S.length || !kit) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var idx = function (n) { return J.findIndex(function (j) { return j.numero === n; }); };
  var CROWN = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>';
  var cur = S.length - 1;
  sec.hidden = false;
  var tabs = S.length > 1 ? '<div class="mvp-tabs" role="tablist" aria-label="Juegos">' + S.map(function (s, i) { return '<button type="button" role="tab" data-i="' + i + '">Juego ' + s.juego + "</button>"; }).join("") + "</div>" : "";
  sec.innerHTML = '<span class="eyebrow">MVP del juego</span><h2>La jugadora de la semana.</h2>' + tabs + '<div class="mvp" id="mvpBox"></div>';
  var box = document.getElementById("mvpBox");
  var TITULO = { 2: "Dupla galáctica", 3: "Triplete galáctico" };
  function grupo(s) { return [{ num: s.mvp, linea: s.linea }].concat((s.tambien || []).map(function (t) { return { num: t.mvp, linea: t.linea }; })); }
  function galaxia(s) {
    var g = grupo(s).filter(function (m) { return idx(m.num) >= 0; }); if (g.length < 2) return false;
    var top = (s.podio || []).slice(0, 6), mx = Math.max.apply(null, top.map(function (t) { return t.ef; }).concat([1]));
    box.classList.add("gx-on"); box.style.setProperty("--n", g.length);
    box.innerHTML = '<div class="gx-stars" aria-hidden="true"></div><p class="mvp-tag gx-tag">' + CROWN + " " + (TITULO[g.length] || "Galácticas") + " · juego " + s.juego + (s.rival ? " · vs " + esc(s.rival) : "") + '</p>' +
      '<div class="gx-row">' + g.map(function (m, k) { var p = J[idx(m.num)], l = m.linea; return '<div class="gx-p" style="--k:' + k + '"><div class="mvp-card"><i class="mvp-ring" aria-hidden="true"></i><span class="mvp-crown">' + CROWN + '</span><article class="card mvp-c" tabindex="0" data-i="' + idx(m.num) + '"></article></div>' +
        '<h3 class="mvp-name"><em>' + esc(p.nombre) + "</em> " + esc(p.apellido) + '</h3><ul class="mvp-stats">' + [["Puntos", l.pts], ["Rebotes", l.reb], ["Asistencias", l.ast], ["Robadas", l.rec]].map(function (x, i) { return '<li><b data-to="' + x[1] + '">' + x[1] + "</b><span>" + x[0] + "</span></li>"; }).join("") + '</ul>' +
        '<p class="mvp-ef"><b data-to="' + l.ef + '">' + l.ef + '</b> de eficiencia</p><a class="pill" href="#perfil-' + p.numero + '">Ver su perfil</a></div>'; }).join("") + '</div>' +
      '<ol class="mvp-pod gx-pod">' + top.map(function (t, k) { var q = J[idx(t.num)]; return q ? '<li style="--k:' + k + ';--w:' + (t.ef / mx).toFixed(3) + '"><span>' + (k + 1) + '.º ' + esc(q.nombre) + '</span><i></i><b>' + t.ef + "</b></li>" : ""; }).join("") + '</ol>';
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
