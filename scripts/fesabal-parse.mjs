/* Lee el HTML de la página de estadísticas de FESABAL (widget de Sportradar ya dibujado). Sin dependencias. */
const decode = (s) => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const clean = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
const cells = (row) => [...row.matchAll(/<t[dh][\s\S]*?<\/t[dh]>/g)].map((c) => decode(c[0].replace(/<[^>]+>/g, "")).trim());

/** Primera tabla cuyo encabezado empieza con "Nombre". Devuelve [{nombre, <columna>: valor...}] (columnas repetidas llevan sufijo _2). */
export function parseTabla(html) {
  for (const t of clean(html).matchAll(/<table[\s\S]*?<\/table>/g)) {
    const rows = [...t[0].matchAll(/<tr[\s\S]*?<\/tr>/g)].map((r) => cells(r[0]));
    if (!rows.length || rows[0][0] !== "Nombre") continue;
    const seen = {}, head = rows[0].map((h) => { seen[h] = (seen[h] || 0) + 1; return seen[h] > 1 ? h + "_" + seen[h] : h; });
    return rows.slice(1).filter((r) => r.length === head.length && r[0]).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
  }
  return [];
}

/** Estadísticas del equipo (pares «etiqueta|valor» entre «Estadísticas de puntuación» y «Jugador Estadísticas»). */
export function parseEquipo(html) {
  const txt = decode(clean(html).replace(/<[^>]+>/g, "|")).replace(/\|+/g, "|");
  const a = txt.indexOf("Juego Cancha|"), b = txt.indexOf("|Jugador Estadísticas");
  if (a < 0 || b < 0 || b < a) return {};
  const p = txt.slice(a + 13, b).split("|"), o = {};
  for (let i = 0; i + 1 < p.length; i += 2) o[p[i]] = p[i + 1];
  return o;
}
export const nombreEquipo = (html) => (/<h1[^>]*sw-team-banner-name[^>]*>([^<]*)</.exec(html) || [])[1] || "";
