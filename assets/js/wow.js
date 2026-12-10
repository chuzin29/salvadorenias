/* © 2026 chuzin29. Portada en abanico con cartas que rotan, cartas raras (MVP) y rail de secciones. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], CAP = window.CAP; if (!J.length || !CAP) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* Cartas raras: las de jugadoras que han sido MVP de la semana */
  var mv = {}; (window.SEMANAS || []).forEach(function (s) { [s.mvp].concat((s.tambien || []).map(function (t) { return t.mvp; })).forEach(function (n) { if (n != null) mv[n] = (mv[n] || 0) + 1; }); });
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>';
  $$("#cards .card").forEach(function (c) {
    var j = J[+c.dataset.i]; if (!j || j.numero == null || !mv[j.numero]) return;
    c.classList.add("rare");
    var t = document.createElement("span"); t.className = "rare-tag"; t.innerHTML = STAR + "MVP" + (mv[j.numero] > 1 ? " ×" + mv[j.numero] : ""); c.appendChild(t);
  });
  if (window.IntersectionObserver) { var io = new IntersectionObserver(function (en) { en.forEach(function (e) { e.target.classList.toggle("in-view", e.isIntersecting); }); }, { rootMargin: "80px" }); $$("#cards .card").forEach(function (c) { io.observe(c); }); }

  /* Portada: baraja. La carta de adelante pasa sola al fondo y la siguiente sube */
  var hero = $("#heroCard"), fl = hero && hero.closest(".float");
  if (hero && fl && J.length > 2) {
    var order = J.map(function (j, i) { return i; }).filter(function (i) { return J[i].foto || J[i].accion; }).sort(function (a, b) { return (J[b].stats.ppp || 0) - (J[a].stats.ppp || 0); }).slice(0, 5);
    if (order.length < 3) order = J.map(function (j, i) { return i; }).slice(0, 5);
    var n = order.length, p = 0, els = [hero];
    for (var k = 1; k < n; k++) { var a = document.createElement("article"); a.className = "card hero-card deck-c"; a.tabIndex = -1; fl.appendChild(a); els.push(a); }
    hero.classList.add("deck-c"); fl.classList.add("fan");
    els.forEach(function (el, k) { CAP.mount(el, J[order[k]], order[k]); });
    var dots = document.createElement("div"); dots.className = "hero-dots"; dots.setAttribute("aria-hidden", "true"); dots.innerHTML = order.map(function () { return "<i></i>"; }).join(""); fl.parentNode.appendChild(dots);
    var place = function () { els.forEach(function (el, k) { var s = (k - p + n) % n; el.dataset.slot = s < 3 ? s : "h"; el.style.zIndex = n - s; el.setAttribute("aria-hidden", s ? "true" : "false"); el.tabIndex = s ? -1 : 0; }); $$("i", dots).forEach(function (d, k) { d.classList.toggle("on", k === p); }); };
    place();
    var busy = false, hover = false, visible = true;
    var next = function () {
      if (busy) return; busy = true; var old = els[p]; p = (p + 1) % n; place();
      old.style.zIndex = n + 2;
      if (old.animate && !reduce) {
        old.animate([{ transform: "translate(0,0) rotate(0)", offset: 0 }, { transform: "translate(-64%,2%) rotate(-13deg)", offset: .42 }, { transform: "translate(-64%,2%) rotate(-13deg)", offset: .5 }, { transform: "translate(0,9%) scale(.84)", opacity: 0, offset: 1 }], { duration: 950, easing: "cubic-bezier(.5,0,.2,1)" });
        setTimeout(function () { old.style.zIndex = 1; }, 470);
      } else old.style.zIndex = 1;
      setTimeout(function () { busy = false; }, 980);
    };
    fl.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hover = true; }); fl.addEventListener("pointerleave", function () { hover = false; });
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: .1 }).observe(fl); 
    var sx = null;
    fl.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    fl.addEventListener("touchend", function (e) { if (sx != null && Math.abs(e.changedTouches[0].clientX - sx) > 40) next(); sx = null; }, { passive: true });
    setInterval(function () { if (!hover && visible && !document.hidden) next(); }, 3800);
  }

  /* Rail de secciones y enlace activo del menú (cuando ya existen todas las secciones) */
  function rail() {
  var ids = [["inicio", "Inicio"], ["mvp", "MVP"], ["lideres", "Líderes"], ["jugadoras", "Tarjetas"], ["duos", "Dúos"], ["quinteto", "Quinteto"], ["equipo", "Equipo"]].filter(function (x) { var e = document.getElementById(x[0]); return e && !e.hidden; });
  var rl = document.createElement("nav"); rl.className = "rail"; rl.setAttribute("aria-label", "Secciones");
  rl.innerHTML = ids.map(function (x) { return '<a href="#' + x[0] + '" data-l="' + x[1] + '" aria-label="' + x[1] + '"></a>'; }).join(""); document.body.appendChild(rl);
  if (window.IntersectionObserver) {
    var act = new IntersectionObserver(function (en) { en.forEach(function (e) { if (!e.isIntersecting) return; var id = e.target.id; $$("a", rl).forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); }); $$(".nav-link").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); }); }); }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach(function (x) { act.observe(document.getElementById(x[0])); });
  }
  }
  if (document.readyState === "complete") setTimeout(rail, 600); else addEventListener("load", function () { setTimeout(rail, 600); });
})();
