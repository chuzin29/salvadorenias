/* Botón «Donaciones» del inicio y ventana con el enlace de pago de Niu y los pasos para registrarse. */
(function () {
  "use strict";
  var PAGO = "https://niuapp.io/payment-link/l/E63B8E23-092F-4BEB-9DDE-F5AA886ABEB9", CODIGO = "BE0FNS", INFO = "https://www.niuapp.io/sv/referidos";
  var acts = document.querySelector(".hero-actions"); if (!acts) return;
  var HEART = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  var st = document.createElement("style");
  st.textContent = ".don-btn{display:inline-flex;align-items:center;gap:.35em;padding:.2rem .6rem;border-radius:999px;border:1px solid hsl(var(--line) / .6);background:transparent;color:hsl(var(--muted-foreground));opacity:.75;font:inherit;font-size:.72rem;font-weight:500;cursor:pointer;transition:background .25s,transform .25s}.don-btn svg{color:hsl(var(--accent));width:.85em;height:.85em}@media(hover:hover){.don-btn:hover{opacity:1;background:hsl(var(--accent)/.14);transform:translateY(-2px)}}" +
    ".dn{position:fixed;inset:0;z-index:950;display:grid;place-items:center;background:rgba(0,0,0,.62);padding:14px;overflow:auto}.dn[hidden]{display:none}.dn-box{width:min(460px,100%);max-height:92vh;overflow:auto;background:hsl(var(--surface));color:hsl(var(--foreground));border:1px solid hsl(var(--line));border-radius:24px;padding:22px 22px 24px;box-shadow:0 30px 90px rgba(0,0,0,.5);position:relative}" +
    ".dn-box h3{margin:0 0 8px;font-size:1.3rem}.dn-box p{margin:0 0 14px;color:hsl(var(--muted-foreground));font-size:.95rem;line-height:1.5}.dn-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:1px solid hsl(var(--line));background:hsl(var(--elevated));color:inherit;cursor:pointer;display:grid;place-items:center;padding:0}" +
    ".dn-go{display:block;text-align:center;padding:.95rem 1rem;border-radius:14px;background:hsl(var(--accent));color:var(--on-accent,#fff);font-weight:800;text-decoration:none;font-size:1.05rem}.dn hr{border:0;border-top:1px solid hsl(var(--line));margin:20px 0}" +
    ".dn-box ol{margin:0 0 14px;padding-left:1.25rem;display:grid;gap:8px;font-size:.93rem;color:hsl(var(--muted-foreground))}.dn-box ol b{color:hsl(var(--foreground))}.dn-code{display:flex;gap:8px;align-items:center;margin:0 0 12px}.dn-code code{flex:1;text-align:center;padding:.7rem;border-radius:12px;background:hsl(var(--elevated));border:1px dashed hsl(var(--accent));font-size:1.25rem;font-weight:800;letter-spacing:.2em}.dn-code button{padding:.7rem 1rem;border-radius:12px;border:0;background:hsl(var(--accent));color:var(--on-accent,#fff);font:inherit;font-weight:700;cursor:pointer}.dn-more{color:hsl(var(--foreground));font-size:.9rem}";
  document.head.appendChild(st);
  var b = document.createElement("button"); b.type = "button"; b.className = "don-btn"; b.id = "donBtn"; b.innerHTML = HEART + "Donaciones";
  acts.appendChild(b);
  var m = document.createElement("div"); m.className = "dn"; m.hidden = true; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-labelledby", "dnT");
  m.innerHTML = '<div class="dn-box"><button class="dn-x" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<h3 id="dnT">Apoya el proyecto</h3><p>Esta página se hace con cariño para los equipos. Si quieres ayudar a mantenerla y mejorarla, puedes donar con Niu. Por ahora es el único método disponible.</p>' +
    '<a class="dn-go" href="' + PAGO + '" target="_blank" rel="noopener">Donar con Niu</a><hr>' +
    '<h3 style="font-size:1.05rem">¿No tienes Niu?</h3><p style="margin-bottom:10px">Regístrate y recibe <b>$3.00 gratis</b> para empezar a usar la app. Solo escribe mi código al terminar tu registro.</p>' +
    '<ol><li><b>Descarga la app Niu</b> en tu celular.</li><li><b>Crea tu cuenta</b> con tus datos.</li><li>Al terminar tu registro, <b>escribe este código</b>:</li></ol>' +
    '<div class="dn-code"><code>' + CODIGO + '</code><button type="button" id="dnCp">Copiar</button></div>' +
    '<p style="margin-bottom:0">Es el código de referido del creador de esta página. <a class="dn-more" href="' + INFO + '" target="_blank" rel="noopener">Mira cómo funciona</a>.</p></div>';
  document.body.appendChild(m);
  var last = null;
  function abrir() { last = document.activeElement; m.hidden = false; document.body.style.overflow = "hidden"; m.querySelector(".dn-x").focus(); }
  function cerrar() { m.hidden = true; document.body.style.overflow = ""; if (last && last.focus) last.focus(); }
  b.addEventListener("click", abrir);
  m.addEventListener("click", function (e) { if (e.target === m || e.target.closest(".dn-x")) cerrar(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !m.hidden) cerrar(); });
  m.querySelector("#dnCp").addEventListener("click", function () {
    var t = this, ok = function () { t.textContent = "Copiado"; setTimeout(function () { t.textContent = "Copiar"; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(CODIGO).then(ok, function () {}); else { var r = document.createRange(); r.selectNodeContents(m.querySelector("code")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand("copy"); ok(); } catch (e) {} }
  });
})();
