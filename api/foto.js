const L = require("./_lib");
/** Sube una foto (PNG/JPG, máx. 900 KB) a assets/fotos/. El navegador ya la reduce a 720 px. */
module.exports = L.manejar(async (b) => {
  await L.verificar(b.token);
  const m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(b.dataUrl || "");
  if (!m) throw new L.HttpError(400, "La foto debe ser PNG o JPG.");
  const buf = Buffer.from(m[2], "base64");
  if (buf.length > 900 * 1024) throw new L.HttpError(413, "La foto pesa más de 900 KB.");
  const sig = m[1] === "png" ? buf.slice(0, 4).toString("hex") === "89504e47" : buf.slice(0, 2).toString("hex") === "ffd8";
  if (!sig) throw new L.HttpError(400, "El archivo no es una imagen válida.");
  const base = String(b.nombre || "foto").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "foto";
  const ruta = "assets/fotos/" + base + "-" + Date.now().toString(36) + "." + (m[1] === "png" ? "png" : "jpg");
  await L.escribirArchivo(ruta, buf, "Admin: subir foto " + base);
  return { ruta };
}, "POST");
