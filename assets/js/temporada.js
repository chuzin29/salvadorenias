/* © 2026 chuzin29. Las MVP de la temporada: podio de 5 con quienes más han brillado en los juegos. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], EQ = window.EQUIPO || {}, S = window.SEMANAS || [], G = EQ.genero !== "m";
  var anchor = document.getElementById("mvp"); if (!anchor || !S.length || !J.length) return;
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = {};
  S.forEach(function (s) {
    (s.podio && s.podio.length ? s.podio : [{ num: s.mvp, ef: s.linea && s.linea.ef }]).slice(0, 3).forEach(function (t, k) {
      var x = T[t.num] || (T[t.num] = { num: t.num, mvp: 0, pod: 0, pts: 0, ef: 0 });
      x.pod++; x.pts += 3 - k; x.ef += t.ef || 0; if (k === 0) x.mvp++;
    });
  });
  var L = Object.keys(T).map(function (k) { var x = T[k], i = J.findIndex(function (j) { return String(j.numero) === String(x.num); }); x.i = i; return x; }).filter(function (x) { return x.i >= 0; })
    .sort(function (a, b) { return b.mvp - a.mvp || b.pts - a.pts || b.ef - a.ef; }).slice(0, 5);
  if (L.length < 3) return;
  var ORD = L.length === 5 ? [3, 1, 0, 2, 4] : L.length === 4 ? [1, 0, 2, 3] : [1, 0, 2];
  var sec = document.createElement("section"); sec.id = "temporada"; sec.className = "wrap block tp";
  var face = function (j) { return j.foto ? '<img src="' + esc(j.foto) + '" alt="" loading="lazy">' : '<span class="tp-ini">' + esc((j.nombre[0] || "") + (j.apellido[0] || "")) + "</span>"; };
  sec.innerHTML = '<span class="eyebrow">Hasta ahora</span><h2>' + (G ? "Las MVP de la temporada." : "Los MVP de la temporada.") + '</h2><p class="tp-lead">' + (G ? "Quienes más han brillado en cada juego del Clausura, contando cuántas veces fueron la mejor y cuántas pisaron el podio." : "Quienes más han brillado en cada juego del Clausura, contando cuántas veces fueron el mejor y cuántas pisaron el podio.") + '</p>' +
    '<ol class="tp-pod">' + ORD.map(function (r) {
      var x = L[r], j = J[x.i], key = j.numero == null ? "j" + x.i : j.numero;
      return '<li class="tp-p tp-r' + (r + 1) + '" style="--r:' + r + '"><a href="#perfil-' + esc(key) + '" aria-label="' + esc(j.nombre + " " + j.apellido) + ', puesto ' + (r + 1) + '">' +
        '<span class="tp-av">' + face(j) + (r === 0 ? '<svg class="tp-crown" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18l-1-11 5 4 5-8 5 8 5-4-1 11z" fill="currentColor"/></svg>' : "") + '</span>' +
        '<b class="tp-n">' + esc(j.nombre) + '</b><small class="tp-a">' + esc(j.apellido) + '</small>' +
        '<span class="tp-m">' + (x.mvp ? "<b>" + x.mvp + "</b> MVP" : "<b>" + x.pod + "</b> " + (x.pod === 1 ? "podio" : "podios")) + '</span><small class="tp-s">' + (x.mvp ? x.pod + (x.pod === 1 ? " podio" : " podios") : "&nbsp;") + '</small>' +
        '<span class="tp-base"><i>' + (r + 1) + '</i></span></a></li>';
    }).join("") + '</ol><p class="tp-note">Se ordena por veces MVP; si hay empate, por podios y luego por eficiencia.</p>';
  anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  if (reduce || !window.IntersectionObserver) { sec.classList.add("in"); return; }
  var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { sec.classList.add("in"); io.disconnect(); } }, { threshold: .25 }); io.observe(sec);
})();
