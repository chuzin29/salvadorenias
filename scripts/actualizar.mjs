/* Abre la página de estadísticas de FESABAL, lee la tabla y actualiza assets/js/estadisticas.js y data/historial.json.
   Uso: node scripts/actualizar.mjs [archivo.html]   (con un archivo .html solo lee ese archivo, sin navegador). */
import fs from "node:fs";
import { parseTabla, parseEquipo, nombreEquipo } from "./fesabal-parse.mjs";
const cfg = JSON.parse(fs.readFileSync("scripts/config.json", "utf8"));
const num = (v) => { const n = parseFloat(String(v).replace(",", ".")); return Number.isFinite(n) ? n : null; };
let totales = "", tiros = "";
if (process.argv[2]) totales = fs.readFileSync(process.argv[2], "utf8");
else {
  const { chromium } = await import("playwright");
  const b = await chromium.launch(), p = await b.newPage({ locale: "es-ES", viewport: { width: 1400, height: 1000 } });
  await p.goto(cfg.url, { waitUntil: "networkidle", timeout: 90000 });
  await p.waitForSelector("table", { timeout: 60000 });
  totales = await p.content();
  try { await p.getByRole("button", { name: /Estadísticas de tiros/i }).first().click(); await p.waitForTimeout(3000); tiros = await p.content(); } catch (e) { console.log("Sin pestaña de tiros:", e.message); }
  await b.close();
}
const T = parseTabla(totales);
if (T.length < 3) { console.error("No se pudo leer la tabla de jugadoras; no se cambia nada."); process.exit(1); }
const X = tiros ? parseTabla(tiros) : [];
const prev = fs.existsSync("assets/js/estadisticas.js") ? JSON.parse(fs.readFileSync("assets/js/estadisticas.js", "utf8").replace(/^[^{]*/, "").replace(/;\s*$/, "")) : {};
const jugadoras = T.map((r) => ({ nombre: r.Nombre, totales: r, tiros: X.find((x) => x.Nombre === r.Nombre) || (prev.jugadoras || []).find((q) => q.nombre === r.Nombre)?.tiros || null }));
const hist = fs.existsSync("data/historial.json") ? JSON.parse(fs.readFileSync("data/historial.json", "utf8")) : [];
const juego = Math.max(...T.map((r) => num(r.J) || 0));
const snap = Object.fromEntries(T.map((r) => [r.Nombre, { J: num(r.J), PTS: num(r.PTS), AST: num(r.AST), REB: num(r.REB), REC: num(r.REC), BLQ: num(r.BLQ), Ef: num(r.Ef) }]));
const last = hist[hist.length - 1];
if (!last || juego > last.juego) hist.push({ juego, jugadoras: snap });
else if (juego === last.juego) last.jugadoras = snap;
const out = { equipo: nombreEquipo(totales) || cfg.equipo, estadisticasEquipo: parseEquipo(totales), jugadoras, historial: hist };
const body = JSON.stringify(out);
const old = JSON.stringify({ ...prev, actualizado: undefined });
if (JSON.stringify({ ...out, actualizado: undefined }) === old) { console.log("Sin cambios."); process.exit(0); }
out.actualizado = new Date().toISOString();
fs.writeFileSync("assets/js/estadisticas.js", "/* Generado por scripts/actualizar.mjs desde FESABAL. No editar a mano. */\nwindow.FESABAL = " + JSON.stringify(out, null, 1) + ";\n");
fs.writeFileSync("data/historial.json", JSON.stringify(hist, null, 1) + "\n");
console.log("Actualizado: juego", juego, "·", jugadoras.length, "jugadoras");
