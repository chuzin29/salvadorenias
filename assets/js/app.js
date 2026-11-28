(function () {
  "use strict";
  var E = window.EQUIPO, J = window.JUGADORAS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var v = function (n) { return n == null ? "—" : n; };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- Tema ---------- */
  $("#themeToggle").addEventListener("click", function () {
    var d = root.getAttribute("data-theme") !== "dark";
    root.setAttribute("data-theme", d ? "dark" : "light");
    try { localStorage.setItem("cap.theme", d ? "dark" : "light"); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? "#000000" : "#fafafa";
  });

  /* ---------- Barra, progreso y tarjetas ligadas al scroll ---------- */
  var ball = $("#ball"), heroH1 = document.querySelector(".hero h1"), heroSt = document.querySelector(".hero-stage");
  function heroPar(y) { if (y > 900) return; if (heroH1) heroH1.style.transform = "translate3d(0," + (y * 0.18) + "px,0)"; if (heroSt) heroSt.style.transform = "translate3d(0," + (y * -0.06) + "px,0)"; }
  var bar = $("#scrollProgress"), top = $(".topbar"), ticking = false;
  function onScroll() {
    ticking = false;
    var h = root, max = Math.max(1, h.scrollHeight - h.clientHeight);
    var sp = h.scrollTop / max;
    bar.style.transform = "scaleX(" + sp + ")";
    if (ball) ball.style.transform = "translate3d(" + (sp * (innerWidth - 28)) + "px,0,0) rotate(" + (sp * 2400) + "deg)";
    heroPar(h.scrollTop);
    top.classList.toggle("scrolled", h.scrollTop > 8);
    if (reduce) return;
    var vh = innerHeight;
    document.querySelectorAll("#cards .card").forEach(function (c) {
      var r = c.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      var t = ((r.top + r.height / 2) / vh - 0.5) * 2;
      c.style.setProperty("--st", (-t * 6).toFixed(2) + "deg");
      c.style.setProperty("--sy", (t * 30).toFixed(1) + "%");
    });
    var hs = $(".hero-stage"); if (hs) hs.style.transform = "translateY(" + Math.min(80, h.scrollTop * 0.08).toFixed(1) + "px)";
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- Tarjeta ---------- */
  var LOGO = '<img class="logo-tl" src="assets/logo.png" alt="" draggable="false">';
  var STRK = '<svg class="strk" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f03f9c"/><stop offset="1" stop-color="#780b40"/></linearGradient></defs><g fill="url(#tg)"><path d="M0 0H42L27 8L36 11L0 40Z"/><path d="M0 4L20 0L10 12L18 15L0 28Z" opacity=".6"/><path d="M0 68L7 76L3 90L12 101L0 120Z"/><path d="M0 96L5 100L0 108Z" opacity=".7"/><path d="M100 104L100 140H58L82 131L74 126Z"/><path d="M100 120L88 140H70L95 128Z" opacity=".6"/><path d="M100 60L94 70L100 86Z" opacity=".5"/></g></svg>';
  var CROWN = '<svg viewBox="0 0 24 16" fill="none" stroke="#fff" stroke-width="1.3" stroke-linejoin="round" aria-hidden="true"><path d="M2 14h20M3 14L2 5l5 4 5-7 5 7 5-4-1 9Z"/></svg>';
  var STATS = [["pj", "PJ"], ["ppp", "PPJ"], ["rpp", "RPJ"], ["app", "APJ"], ["rop", "ROB"], ["tl", "TL%"]];
  function inner(j) {
    var full = j.accion && j.modo !== "foto", nm = j.nombre + " " + j.apellido;
    var cut = j.modo === "foto" ? '<img class="cut photo" style="object-position:'+(j.enc||"40% 0%")+'" src="' + esc(j.accion) + '" alt="' + esc(nm) + '" loading="lazy" draggable="false">'
      : j.foto ? '<img class="cut ' + (full ? "full" : "bust") + '" src="' + esc(j.foto) + '" alt="' + esc(nm) + '" loading="lazy" draggable="false">'
      : '<div class="mono" aria-hidden="true">' + esc(j.nombre.charAt(0) + j.apellido.charAt(0)) + "</div>";
    var ghost = j.modo === "foto" ? null : (j.accion || j.foto);
    var ghostImg = ghost ? '<img class="ghost-ph' + (j.accion ? "" : " bust") + '" src="' + esc(ghost) + '" alt="" loading="lazy" draggable="false">' : "";
    var fs = Math.min(15.5, 46 / (j.apellido.length * 0.47)).toFixed(1);
    var rol = j.rol || "Salvadoreña", ap = esc(j.apellido.toUpperCase());
    var st = STATS.map(function (s) { return "<div><b>" + v(j.stats[s[0]]) + "</b><span>" + s[1] + "</span></div>"; }).join("");
    var num = j.numero == null ? "" : '<span class="x3d bign" data-t="#' + esc(j.numero) + '">#' + esc(j.numero) + "</span>";
    return '<div class="card-in">' +
      '<div class="face front"><div class="bgc">' + ghostImg + STRK + '<div class="shade"></div>' + (j.modo === "foto" ? cut : "") + '</div>' + (j.modo === "foto" ? "" : cut) + LOGO +
        '<div class="tr">SALVADOREÑAS</div>' +
        '<div class="txt"><span class="fn">' + esc(j.nombre) + '</span><span class="x3d ln" data-t="' + ap + '" style="font-size:' + fs + 'cqw">' + ap + "</span>" + num + "</div>" +
        '<div class="role"><i></i>' + (rol === "Capitana" ? CROWN : "") + "<b>" + esc(rol) + "</b><i></i></div>" +
        '<div class="bl">SALVADOREÑAS<br><small>BASKETBALL CLUB</small></div><div class="br">U16 Femenino</div>' +
        '<div class="foil"></div></div>' +
      '<div class="face back"><div class="bgc">' + STRK + '<div class="shade"></div></div>' +
        '<div class="bk"><img class="logo-s" src="assets/logo.png" alt="" draggable="false"><small>' + esc(E.temporada) + '</small><span class="fn">' + esc(j.nombre) + '</span><span class="x3d ln" data-t="' + ap + '">' + ap + '</span>' +
        '<div class="sg">' + st + '</div><p class="quote">“' + esc(j.frase) + '”</p></div><div class="foil"></div></div>' +
      "</div>";
  }
  function mount(el, j, i) { el.dataset.i = i; el.setAttribute("aria-label", "Tarjeta de " + j.nombre + " " + j.apellido); el.innerHTML = inner(j); }

  var grid = $("#cards");
  J.forEach(function (j, i) {
    var a = document.createElement("article"); a.className = "card rv"; a.tabIndex = 0; a.style.setProperty("--d", ((i % 3) * 0.1) + "s");
    mount(a, j, i); grid.appendChild(a);
  });
  var best = 0; J.forEach(function (j, i) { if ((j.stats.ppp || 0) > (J[best].stats.ppp || 0)) best = i; });
  mount($("#heroCard"), J[best], best);

  /* ---------- Cinta, números y líderes ---------- */
  var STAR = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>';
  var names = J.map(function (j) { return '<b>' + esc(j.nombre) + ' <em>' + esc(j.apellido) + '</em></b><i>' + STAR + '</i>'; }).join("");
  $("#marquee").innerHTML = '<div class="mq">' + names + '</div><div class="mq">' + names + '</div>';
  $("#temp1").textContent = E.temporada;
  var totalPts = J.reduce(function (a, j) { return a + (j.stats.pts || 0); }, 0);
  var counters = [[$("#nJug"), J.length, 0], [$("#nPts"), totalPts, 0]];

  var LEAD = [["ppp", "Anotación", "pts por juego"], ["rpp", "Rebotes", "por juego"], ["app", "Asistencias", "por juego"], ["rop", "Robadas", "por juego"]];
  $("#bento").innerHTML = LEAD.map(function (l, k) {
    var bi = 0; J.forEach(function (j, i) { if ((j.stats[l[0]] || 0) > (J[bi].stats[l[0]] || 0)) bi = i; });
    var top = J[bi].stats[l[0]] || 0, tied = J.filter(function (q) { return (q.stats[l[0]] || 0) === top; });
    var j = J[bi], val = top, tie = tied.length > 1;
    return '<div class="tile rv" style="--d:' + (k * 0.08) + 's"><small>' + l[1] + (tie ? " · empate" : "") + "</small>" +
      tied.filter(function (q) { return q.foto; }).slice(0, 2).map(function (q, n) { return '<img class="big-ph' + (tie ? " t" + n : "") + '" src="' + esc(q.accion || q.foto) + '" alt="" loading="lazy" draggable="false">'; }).join("") +
      '<div><b data-to="' + val + '" data-dec="' + (String(val).split(".")[1] || "").length + '">0</b><p>' + tied.map(function (q) { return esc(q.nombre + " " + q.apellido); }).join(" y ") + '</p><span class="muted small">' + l[2] + "</span></div></div>";
  }).join("");
  $("#bento").addEventListener("pointermove", function (e) {
    var t = e.target.closest(".tile"); if (!t) return; var r = t.getBoundingClientRect();
    t.style.setProperty("--tx", ((e.clientX - r.left) / r.width * 100) + "%");
  });

  function countUp(el, to, dec) {
    if (reduce) { el.textContent = to.toFixed(dec); return; }
    var t0 = performance.now(), D = 1400;
    (function step(n) {
      var p = Math.min(1, (n - t0) / D), e = 1 - Math.pow(1 - p, 4);
      el.textContent = (to * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Revelado ---------- */
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      x.target.classList.add("in"); io.unobserve(x.target);
      counters.forEach(function (c) { if (x.target.contains(c[0])) countUp(c[0], c[1], c[2]); });
      x.target.querySelectorAll("[data-to]").forEach(function (b) { countUp(b, +b.dataset.to, +b.dataset.dec); });
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  /* ---------- Inclinación 3D con brillo (ratón y dedo) ---------- */
  function ease(c, ms) { c.classList.add("ease"); clearTimeout(c._et); c._et = setTimeout(function () { c.classList.remove("ease"); }, ms); }
  function tilt(host) {
    var down = false;
    function move(e) {
      var c = e.target.closest(".card"); if (!c || !host.contains(c)) return;
      if (e.pointerType === "touch" && !down) return;
      if (!c.classList.contains("touch-on")) ease(c, 480);
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--rx", ((0.5 - y) * 26).toFixed(1) + "deg");
      c.style.setProperty("--ry", ((x - 0.5) * 30).toFixed(1) + "deg");
      c.style.setProperty("--px", ((x - 0.5) * 2).toFixed(2)); c.style.setProperty("--py", ((y - 0.5) * 2).toFixed(2));
      c.style.setProperty("--mx", (x * 100).toFixed(0) + "%"); c.style.setProperty("--my", (y * 100).toFixed(0) + "%");
      c.classList.add("touch-on"); lastPtr = Date.now();
    }
    function reset(e) {
      down = false;
      host.querySelectorAll(".card").forEach(function (c) { if (c.classList.contains("touch-on")) ease(c, 800); c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); c.style.setProperty("--px", 0); c.style.setProperty("--py", 0); c.classList.remove("touch-on"); });
    }
    
    host.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch") down = true; move(e); });
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerup", reset); host.addEventListener("pointercancel", reset); host.addEventListener("pointerleave", reset);
  }
  tilt(document.querySelector("main")); tilt($("#lb"));
  var lastPtr = 0;
  addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    [$("#heroCard"), $("#lbCard")].forEach(function (c) {
      if (!c || e.target.closest(".card") === c) return;
      var r = c.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight || c.closest("[hidden]")) return;
      var x = Math.max(-0.5, Math.min(1.5, (e.clientX - r.left) / r.width)), y = Math.max(-0.5, Math.min(1.5, (e.clientY - r.top) / r.height));
      c.style.setProperty("--rx", ((0.5 - y) * 26).toFixed(1) + "deg"); c.style.setProperty("--ry", ((x - 0.5) * 30).toFixed(1) + "deg");
      c.style.setProperty("--px", ((x - 0.5) * 2).toFixed(2)); c.style.setProperty("--py", ((y - 0.5) * 2).toFixed(2));
      c.style.setProperty("--mx", (x * 100).toFixed(0) + "%"); c.style.setProperty("--my", (y * 100).toFixed(0) + "%");
      if (!c.classList.contains("touch-on")) ease(c, 480);
      c.classList.add("touch-on"); lastPtr = Date.now();
    });
  }, { passive: true });

  /* ---------- Visor ---------- */
  var lb = $("#lb"), lbc = $("#lbCard"), cur = 0, opener = null;
  function show(i, dir) {
    cur = (i + J.length) % J.length;
    function put() { lbc.classList.remove("flip"); lbc.style.setProperty("--rx", "0deg"); lbc.style.setProperty("--ry", "0deg"); mount(lbc, J[cur], cur); lbc.style.setProperty("--st", "0deg"); }
    if (dir && !reduce) { lbc.style.setProperty("--sx", (dir * 60) + "px"); lbc.classList.add("swap"); setTimeout(function () { put(); lbc.style.setProperty("--sx", (-dir * 60) + "px"); requestAnimationFrame(function () { requestAnimationFrame(function () { lbc.classList.remove("swap"); }); }); }, 200); }
    else put();
  }
  function open(i, from) {
    opener = from || null; lb.hidden = false; document.body.classList.add("lb-on"); show(i);
    requestAnimationFrame(function () { requestAnimationFrame(function () { lb.classList.add("open"); }); });
    $("#lbClose").focus({ preventScroll: true });
  }
  function close() {
    lb.classList.remove("open"); document.body.classList.remove("lb-on");
    setTimeout(function () { lb.hidden = true; }, reduce ? 0 : 420);
    if (opener) opener.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("main .card");
    if (c) { open(+c.dataset.i, c); return; }
    if (e.target.closest("#lbCard")) { lbc.classList.add("flipping"); lbc.classList.toggle("flip"); clearTimeout(lbc._ft); lbc._ft = setTimeout(function () { lbc.classList.remove("flipping"); }, 950); return; }
    if (e.target === lb || e.target.closest(".lb-stage") === e.target) close();
  });
  $("#lbClose").addEventListener("click", close);
  $("#lbPrev").addEventListener("click", function () { show(cur - 1, -1); });
  $("#lbNext").addEventListener("click", function () { show(cur + 1, 1); });
  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1, -1);
      else if (e.key === "ArrowRight") show(cur + 1, 1);
      else if ((e.key === "Enter" || e.key === " ") && document.activeElement === lbc) { e.preventDefault(); lbc.classList.toggle("flip"); }
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("main .card")) { e.preventDefault(); open(+e.target.dataset.i, e.target); }
  });
  /* Deslizar en el visor para cambiar de jugadora */
  var sx = null;
  lb.addEventListener("touchstart", function (e) { if (!e.target.closest("#lbCard")) sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });

  /* Parallax suave de las manchas con el ratón */
  if (!reduce && matchMedia("(hover: hover)").matches) {
    var bl = document.querySelectorAll(".blob");
    addEventListener("pointermove", function (e) {
      var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      bl.forEach(function (b, k) { b.style.translate = (x * (k + 1) * -26) + "px " + (y * (k + 1) * -26) + "px"; });
    }, { passive: true });
  }
  /* Movimiento 3D automático (y con el giroscopio del teléfono) en la portada y el visor */
  var gyro = null;
  function startGyro() {
    addEventListener("deviceorientation", function (e) { if (e.gamma != null) gyro = { a: Math.max(-1, Math.min(1, e.gamma / 22)), b: Math.max(-1, Math.min(1, (e.beta - 50) / 22)) }; }, true);
  }
  if (window.DeviceOrientationEvent && matchMedia("(pointer: coarse)").matches) {
    if (typeof DeviceOrientationEvent.requestPermission === "function") {
      var asked = false;
      document.addEventListener("click", function () {
        if (asked) return; asked = true;
        DeviceOrientationEvent.requestPermission().then(function (r) { if (r === "granted") startGyro(); }).catch(function () {});
      }, { once: false });
    } else startGyro();
  }
  {
    var lite = document.documentElement.classList.contains("lite"), fr = 0; (function loop(t) {
      if (lite && !document.body.classList.contains("lb-on")) { requestAnimationFrame(loop); return; }
      fr++; var lbOpen = document.body.classList.contains("lb-on");
      var pfOn = document.body.classList.contains("pf-on");
      var cs = pfOn ? [].slice.call(document.querySelectorAll(".pf .card")) : lbOpen ? [lbc] : [].slice.call(document.querySelectorAll(".card")).filter(function (c) { return !c.closest("[hidden]"); });
      if (!lbOpen && !pfOn && (fr & 1)) { requestAnimationFrame(loop); return; }
      if (!lbOpen && !pfOn) { var best = null, bd = 1e9; cs.forEach(function (c) { var r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (d < bd) { bd = d; best = c; } }); cs = cs.filter(function (c) { return c === best || c.id === "heroCard"; }); }
      cs.forEach(function (c) {
        if (c.classList.contains("flipping")) return;
        if (c.classList.contains("touch-on")) { if (Date.now() - lastPtr > 1200 && !c.matches(":hover") && !c.matches(":active")) c.classList.remove("touch-on"); else return; }
        var r = c.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
        var ph = (c.dataset.i | 0) * 0.9;
        var a = gyro ? gyro.a : Math.sin(t / 1500 + ph) * 0.85, bb = gyro ? gyro.b : Math.cos(t / 2100 + ph) * 0.6;
        c.style.setProperty("--ry", (a * 22).toFixed(2) + "deg"); c.style.setProperty("--rx", (-bb * 16).toFixed(2) + "deg");
        c.style.setProperty("--px", a.toFixed(3)); c.style.setProperty("--py", bb.toFixed(3));
        c.style.setProperty("--mx", (50 + a * 34).toFixed(0) + "%"); c.style.setProperty("--my", (45 + bb * 34).toFixed(0) + "%");
      });
      requestAnimationFrame(loop);
    })(0);
  }
  /* Palabras del título animadas */
  var h1 = document.querySelector(".hero h1");
  if (h1 && !reduce) { var k = 0; (function wrap(n) { [].slice.call(n.childNodes).forEach(function (c) {
    if (c.nodeType === 3) { var f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(function (t) { if (!t.trim()) { f.appendChild(document.createTextNode(t)); return; } var w = document.createElement("span"); w.className = "w"; w.style.setProperty("--k", k++); w.textContent = t; f.appendChild(w); }); n.replaceChild(f, c); }
    else if (c.nodeType === 1 && c.tagName !== "BR" && !c.classList.contains("sym")) wrap(c); }); })(h1); h1.classList.remove("rv"); h1.style.opacity = 1; h1.style.transform = "none"; h1.style.filter = "none"; }
  /* Luz que sigue al puntero en la portada */
  var hero = $("#inicio");
  if (hero && !reduce) addEventListener("pointermove", function (e) { var r = hero.getBoundingClientRect(); hero.style.setProperty("--gx", (e.clientX - r.left) + "px"); hero.style.setProperty("--gy", (e.clientY - r.top) + "px"); }, { passive: true });
  /* Confeti turquesa al abrir una tarjeta */
  function confetti() {
    if (reduce || matchMedia("(pointer: coarse)").matches) return; var cv = document.createElement("canvas"); cv.className = "confetti"; cv.width = innerWidth; cv.height = innerHeight; document.body.appendChild(cv);
    var g = cv.getContext("2d"), cols = ["#d6227e", "#ff8ec8", "#ffffff", "#780b40"], P = [];
    for (var i = 0; i < 70; i++) P.push({ x: innerWidth / 2, y: innerHeight * 0.55, vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 4, s: 4 + Math.random() * 6, r: Math.random() * 6, c: cols[i % 4] });
    var n = 0; (function f() { g.clearRect(0, 0, cv.width, cv.height); P.forEach(function (p) { p.vy += .38; p.x += p.vx; p.y += p.vy; p.r += .2; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); }); if (++n < 90) requestAnimationFrame(f); else cv.remove(); })();
  }
  var _open = open; open = function (i, from) { _open(i, from); confetti(); };
  window.CAP = { mount: mount, tilt: tilt };
  /* pausa el efecto líquido cuando el título no se ve */
  var symEl = document.querySelector(".sym");
  if (symEl && window.IntersectionObserver) new IntersectionObserver(function (en) { symEl.style.filter = en[0].isIntersecting ? "" : "none"; }).observe(symEl);
  /* Cursor con estela suave y botones magnéticos (solo con ratón) */
  if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var dot = document.createElement("i"); dot.className = "cursor"; document.body.appendChild(dot);
    var tx = 0, ty = 0, cx = 0, cy = 0, on = false;
    addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; if (!on) { on = true; cx = tx; cy = ty; dot.classList.add("on"); } }, { passive: true });
    document.addEventListener("pointerover", function (e) { dot.classList.toggle("big", !!e.target.closest("a,button,.card,.tile")); });
    (function f() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; dot.style.transform = "translate3d(" + (cx - 14) + "px," + (cy - 14) + "px,0)"; requestAnimationFrame(f); })();
    [].forEach.call(document.querySelectorAll(".pill, .stretch, .icon-btn"), function (b) {
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.22) + "px," + ((e.clientY - r.top - r.height / 2) * 0.28) + "px)"; });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }
  onScroll();
})();
