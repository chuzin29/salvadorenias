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
  btn.innerHTML = '<img src="assets/instagram.png" alt="" width="22" height="22" draggable="false" style="width:1.35em;height:1.35em;border-radius:6px;display:block">';
  share.parentNode.insertBefore(btn, share);
  function actual() { var m = /^#perfil-(\w+)$/.exec(location.hash); if (!m) return null; return J.filter(function (j) { return String(key(j)) === m[1]; })[0] || null; }
  var st = document.createElement("style");
  st.textContent = ".hg{position:fixed;inset:0;z-index:900;display:grid;place-items:end center;background:rgba(0,0,0,.6);padding:12px}.hg[hidden]{display:none}.hg-box{width:min(440px,100%);background:hsl(var(--surface));color:hsl(var(--foreground));border:1px solid hsl(var(--line));border-radius:22px;padding:20px 20px 22px;box-shadow:0 30px 80px rgba(0,0,0,.5)}.hg-box h3{margin:0 0 10px;font-size:1.15rem}.hg-box ol{margin:0 0 14px;padding-left:1.2rem;display:grid;gap:6px;font-size:.93rem;color:hsl(var(--muted-foreground))}.hg-row{display:flex;gap:8px}.hg-row input{flex:1;min-width:0;padding:.7rem .8rem;border-radius:12px;border:1px solid hsl(var(--line));background:hsl(var(--elevated));color:inherit;font:inherit;font-size:.85rem}.hg-row button,.hg-ok{padding:.7rem 1rem;border-radius:12px;border:0;background:hsl(var(--accent));color:#fff;font:inherit;font-weight:700;cursor:pointer}.hg-ok{width:100%;margin-top:10px;background:hsl(var(--elevated));color:inherit}";
  document.head.appendChild(st);
  var hg = document.createElement("div"); hg.className = "hg"; hg.hidden = true; hg.setAttribute("role", "dialog"); hg.setAttribute("aria-modal", "true"); hg.setAttribute("aria-label", "Subir a historias");
  hg.innerHTML = '<div class="hg-box"><h3>Ahora súbela a tu historia</h3><ol><li>En Instagram, elige la imagen de tu tarjeta.</li><li>Toca el sticker <b>Enlace</b> y pega este enlace.</li><li>Quien toque el sticker entrará a esta tarjeta.</li></ol><div class="hg-row"><input id="hgUrl" readonly><button id="hgCopy" type="button">Copiar</button></div><button class="hg-ok" id="hgOk" type="button">Listo</button></div>';
  document.body.appendChild(hg);
  hg.addEventListener("click", function (e) { if (e.target === hg || e.target.id === "hgOk") hg.hidden = true; });
  addEventListener("keydown", function (e) { if (e.key === "Escape") hg.hidden = true; });
  document.getElementById("hgCopy").addEventListener("click", function () {
    var i = document.getElementById("hgUrl"), b = this; i.select(); i.setSelectionRange(0, 999);
    var ok = function () { b.textContent = "Copiado"; setTimeout(function () { b.textContent = "Copiar"; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(i.value).then(ok, function () { try { document.execCommand("copy"); ok(); } catch (e) {} }); else { try { document.execCommand("copy"); ok(); } catch (e) {} }
  });
  function guia(link) { document.getElementById("hgUrl").value = link; document.getElementById("hgCopy").textContent = "Copiar"; hg.hidden = false; }
  var busy = false;
  btn.addEventListener("click", async function () {
    var j = actual(), t = document.getElementById("pfToast"); if (!j || busy) return; busy = true;
    var say = function (m) { if (!t) return; t.textContent = m; t.classList.add("on"); setTimeout(function () { t.classList.remove("on"); }, 3200); };
    try {
      var link = url(j); try { if (navigator.clipboard) navigator.clipboard.writeText(link); } catch (e) {}
      var cv = await dibujar(j), blob = await new Promise(function (ok) { cv.toBlob(ok, "image/png"); });
      var name = "tarjeta-" + (j.nombre + "-" + j.apellido).toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png", file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); guia(link); }
      else { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); guia(link); }
    } catch (e) { if (e && e.name !== "AbortError") say("No se pudo crear la imagen"); }
    busy = false;
  });
})();
