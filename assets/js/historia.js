/* Compartir la tarjeta como imagen para historias (1080×1920). Botón dentro del perfil de cada jugador/a. */
(function () {
  "use strict";
  var J = window.JUGADORAS || [], EQ = window.EQUIPO || {};
  var bar = document.querySelector(".pf-tools"), share = document.getElementById("pfShare");
  if (!bar || !share) return;
  var css = function (v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); };
  var hsl = function (v, a, dl) { var p = css(v).replace(/%/g, "").split(/\s+/).map(parseFloat); return "hsla(" + p[0] + "," + p[1] + "%," + Math.max(0, Math.min(100, p[2] + (dl || 0))) + "%," + (a == null ? 1 : a) + ")"; };
  var hue = function () { return parseFloat(css("--primary")); };
  function img(src) { return new Promise(function (ok) { if (!src) return ok(null); var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function key(j) { return j.numero == null ? "j" + J.indexOf(j) : j.numero; }
  function url(j) { return location.origin + location.pathname + (EQ.id ? "?e=" + EQ.id : "") + "#perfil-" + key(j); }
  var DISP = "'Barlow Condensed','Arial Narrow',Impact,sans-serif", UI = "'Instrument Sans',system-ui,-apple-system,'Segoe UI',sans-serif";
  async function dibujar(j) {
    try { await document.fonts.ready; } catch (e) {}
    var W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var c = cv.getContext("2d");
    var ph = await img(j.modo === "foto" ? j.accion : (j.accion || j.foto)), logo = await img("assets/logo.png");
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, hsl("--primary", 1, -38)); g.addColorStop(.45, "#05070c"); g.addColorStop(1, hsl("--primary", 1, -42));
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    var r = c.createRadialGradient(W * .85, 260, 20, W * .85, 260, 700); r.addColorStop(0, hsl("--primary", .55)); r.addColorStop(1, hsl("--primary", 0)); c.fillStyle = r; c.fillRect(0, 0, W, H);
    var r2 = c.createRadialGradient(120, H - 280, 20, 120, H - 280, 640); r2.addColorStop(0, hsl("--accent", .35)); r2.addColorStop(1, hsl("--accent", 0)); c.fillStyle = r2; c.fillRect(0, 0, W, H);
    var X = 90, Y = 250, CW = 900, CH = 1260;
    c.save(); c.shadowColor = hsl("--primary", .6); c.shadowBlur = 90; rr(c, X, Y, CW, CH, 58); c.fillStyle = hsl("--primary", 1, -40); c.fill(); c.restore();
    c.save(); rr(c, X, Y, CW, CH, 58); c.clip();
    var cg = c.createLinearGradient(X, Y, X + CW, Y + CH); cg.addColorStop(0, hsl("--primary", 1, -30)); cg.addColorStop(1, "#04060b"); c.fillStyle = cg; c.fillRect(X, Y, CW, CH);
    if (ph) { var full = j.modo === "foto", s = full ? Math.max(CW / ph.width, CH / ph.height) : Math.min(CW * 1.05 / ph.width, (CH - 260) / ph.height), w = ph.width * s, h = ph.height * s; c.drawImage(ph, X + (CW - w) * .5, full ? Y + (CH - h) * .15 : Y + CH - h - 110, w, h); }
    else { c.font = "italic 900 560px " + DISP; c.textAlign = "center"; c.fillStyle = hsl("--primary", .35); c.fillText((j.nombre[0] + j.apellido[0]).toUpperCase(), X + CW / 2, Y + 640); }
    var sh = c.createLinearGradient(0, Y + 420, 0, Y + CH); sh.addColorStop(0, "rgba(3,5,10,0)"); sh.addColorStop(.62, "rgba(3,5,10,.78)"); sh.addColorStop(1, "rgba(3,5,10,.96)"); c.fillStyle = sh; c.fillRect(X, Y, CW, CH);
    c.restore();
    c.lineWidth = 5; rr(c, X, Y, CW, CH, 58); c.strokeStyle = hsl("--primary", .85, 8); c.stroke();
    if (logo) c.drawImage(logo, X + 44, Y + 44, 150, 150);
    c.textAlign = "right"; c.fillStyle = "#fff"; c.font = "700 36px " + UI; if (c.letterSpacing !== undefined) c.letterSpacing = "10px"; c.fillText("FUSALMO".replace("FUSALMO", (EQ.nombre || "").toUpperCase().split(" ")[0]), X + CW - 44, Y + 90); if (c.letterSpacing !== undefined) c.letterSpacing = "0px";
    c.textAlign = "left"; var by = Y + CH - 470;
    if (j.numero != null) { c.font = "italic 900 300px " + DISP; var ng = c.createLinearGradient(0, by - 250, 0, by); ng.addColorStop(0, hsl("--accent", 1, 14)); ng.addColorStop(1, hsl("--accent", 1, -8)); c.fillStyle = ng; c.lineWidth = 8; c.strokeStyle = "rgba(255,255,255,.9)"; c.strokeText("#" + j.numero, X + 50, by); c.fillText("#" + j.numero, X + 50, by); }
    c.fillStyle = "#fff"; c.font = "italic 600 88px Georgia,'Times New Roman',serif"; c.fillText(j.nombre, X + 50, by + 100);
    var ap = j.apellido.toUpperCase(), fz = 170; c.font = "italic 900 " + fz + "px " + DISP; while (c.measureText(ap).width > CW - 100 && fz > 60) { fz -= 6; c.font = "italic 900 " + fz + "px " + DISP; } c.fillText(ap, X + 50, by + 100 + fz * .86);
    var st = [["pj", "PJ"], ["ppp", "PPJ"], ["rpp", "RPJ"], ["app", "APJ"], ["rop", "ROB"]], bw = (CW - 100 - 4 * 14) / 5, sy = Y + CH - 150;
    st.forEach(function (q, i) { var x = X + 50 + i * (bw + 14), v = j.stats[q[0]]; rr(c, x, sy, bw, 112, 22); c.fillStyle = "rgba(255,255,255,.1)"; c.fill(); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "800 50px " + UI; c.fillText(v == null ? "—" : String(Math.round(v * 100) / 100), x + bw / 2, sy + 62); c.fillStyle = hsl("--accent", 1, 10); c.font = "700 26px " + UI; c.fillText(q[1], x + bw / 2, sy + 98); });
    c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "800 70px " + UI; c.fillText("Mira mi tarjeta", W / 2, Y + CH + 140);
    c.fillStyle = "rgba(255,255,255,.72)"; c.font = "500 36px " + UI; c.fillText((EQ.categoria || "").split(" · ")[0] + " · " + (EQ.temporada || ""), W / 2, Y + CH + 205);
    c.fillStyle = hsl("--accent", 1, 8); c.font = "700 40px " + UI; c.fillText(location.host + location.pathname.replace(/index\.html$/, "").replace(/\/$/, ""), W / 2, Y + CH + 275);
    return cv;
  }
  var btn = document.createElement("button"); btn.className = "pf-btn"; btn.id = "pfStory"; btn.type = "button"; btn.setAttribute("aria-label", "Compartir en historias"); btn.title = "Compartir en historias";
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3"/><circle cx="12" cy="12" r="3.2"/><path d="M12 6v.01"/></svg>';
  share.parentNode.insertBefore(btn, share);
  function actual() { var m = /^#perfil-(\w+)$/.exec(location.hash); if (!m) return null; return J.filter(function (j) { return String(key(j)) === m[1]; })[0] || null; }
  var busy = false;
  btn.addEventListener("click", async function () {
    var j = actual(), t = document.getElementById("pfToast"); if (!j || busy) return; busy = true;
    var say = function (m) { if (!t) return; t.textContent = m; t.classList.add("on"); setTimeout(function () { t.classList.remove("on"); }, 3200); };
    try {
      var link = url(j); try { if (navigator.clipboard) navigator.clipboard.writeText(link); } catch (e) {}
      var cv = await dibujar(j), blob = await new Promise(function (ok) { cv.toBlob(ok, "image/png"); });
      var name = "tarjeta-" + (j.nombre + "-" + j.apellido).toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png", file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: j.nombre + " " + j.apellido, text: "Mira mi tarjeta: " + link }); say("Enlace copiado: pégalo con el sticker «Enlace»"); }
      else { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); say("Imagen guardada. Súbela a tu historia; el enlace está copiado"); }
    } catch (e) { if (e && e.name !== "AbortError") say("No se pudo crear la imagen"); }
    busy = false;
  });
})();
