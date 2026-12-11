/* © 2026 chuzin29. Comparador: dos jugadores frente a frente. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], G = (window.EQUIPO || {}).genero !== "m"; if (J.length < 3) return;
  var anchor = document.getElementById("duos") || document.getElementById("quinteto"); if (!anchor) return;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ef = function (j) { return j.ext && j.stats.pj ? j.ext.ef / j.stats.pj : 0; };
  var A = [["Puntos", function (j) { return j.stats.ppp || 0; }, 1], ["Rebotes", function (j) { return j.stats.rpp || 0; }, 1], ["Asist.", function (j) { return j.stats.app || 0; }, 2], ["Robos", function (j) { return j.stats.rop || 0; }, 2], ["Eficiencia", ef, 1], ["Tiro libre %", function (j) { return j.stats.tl || 0; }, 0]];
  var mx = A.map(function (a) { return Math.max.apply(null, J.map(a[1]).concat([0.01])); });
  var nm = function (j) { return j.nombre + " " + j.apellido; };
  var ord = J.map(function (j, i) { return i; }).sort(function (a, b) { return (J[b].stats.ppp || 0) - (J[a].stats.ppp || 0); });
  var sa = ord[0], sb = ord[1];
  var sec = document.createElement("section"); sec.id = "comparar"; sec.className = "wrap block cmp";
  var opt = function (sel) { return J.map(function (j, i) { return '<option value="' + i + '"' + (i === sel ? " selected" : "") + ">" + esc((j.numero != null ? "#" + j.numero + " " : "") + nm(j)) + "</option>"; }).join(""); };
  sec.innerHTML = '<span class="eyebrow">Frente a frente</span><h2>Compáralos.</h2><p class="tp-lead">Elige ' + (G ? "dos jugadoras" : "dos jugadores") + ' y mira quién gana en cada número.</p>' +
    '<div class="cmp-pick"><label><span class="cmp-dot a"></span><select id="cmpA" aria-label="Primera elección">' + opt(sa) + '</select></label><b>VS</b><label><span class="cmp-dot b"></span><select id="cmpB" aria-label="Segunda elección">' + opt(sb) + '</select></label></div>' +
    '<div class="cmp-body"><svg class="cmp-radar" id="cmpRadar" viewBox="-130 -125 260 250" role="img" aria-label="Gráfica comparativa"></svg><div class="cmp-tab" id="cmpTab"></div></div>';
  anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  var pt = function (k, v, r) { var an = -Math.PI / 2 + k * 2 * Math.PI / A.length; return [Math.cos(an) * r * v, Math.sin(an) * r * v]; };
  function draw() {
    var a = J[+document.getElementById("cmpA").value], b = J[+document.getElementById("cmpB").value], R = 90, g = "";
    [.25, .5, .75, 1].forEach(function (f) { g += '<polygon class="rg" points="' + A.map(function (_, k) { return pt(k, f, R).join(","); }).join(" ") + '"/>'; });
    A.forEach(function (x, k) { var p = pt(k, 1, R), q = pt(k, 1.22, R); g += '<line class="rg" x1="0" y1="0" x2="' + p[0] + '" y2="' + p[1] + '"/><text x="' + q[0] + '" y="' + q[1] + '" text-anchor="middle" dominant-baseline="middle" class="rl">' + x[0] + "</text>"; });
    var poly = function (j, cls) { return '<polygon class="' + cls + '" points="' + A.map(function (x, k) { return pt(k, Math.max(.03, x[1](j) / mx[k]), R).join(","); }).join(" ") + '"/>'; };
    document.getElementById("cmpRadar").innerHTML = g + poly(b, "rb") + poly(a, "ra");
    var fmt = function (v, d) { return d ? (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toString() : Math.round(v) + ""; };
    var wa = 0, wb = 0; A.forEach(function (x) { var va = x[1](a), vb = x[1](b); if (va > vb) wa++; else if (vb > va) wb++; });
    var veredicto = wa === wb ? "Empate: las dos ganan " + wa + " de " + A.length + " categorías." : esc(wa > wb ? a.nombre : b.nombre) + " gana " + Math.max(wa, wb) + " de " + A.length + " categorías.";
    document.getElementById("cmpTab").innerHTML = '<div class="cmp-h"><span>' + esc(a.nombre) + '</span><span></span><span>' + esc(b.nombre) + '</span></div>' + A.map(function (x) {
      var va = x[1](a), vb = x[1](b); return '<div class="cmp-r"><b class="' + (va > vb ? "win a" : "") + '">' + fmt(va, x[2]) + '</b><span>' + x[0] + '</span><b class="' + (vb > va ? "win b" : "") + '">' + fmt(vb, x[2]) + "</b></div>";
    }).join("") + '<p class="cmp-v">' + veredicto + "</p>";
  }
  document.getElementById("cmpA").addEventListener("change", draw); document.getElementById("cmpB").addEventListener("change", draw); draw();
})();
