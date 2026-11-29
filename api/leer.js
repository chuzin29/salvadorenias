const L = require("./_lib");
/** Sin «equipo»: lista los equipos. Con «equipo»: devuelve sus datos tomados de GitHub (la fuente real). */
module.exports = L.manejar(async (b) => {
  await L.verificar(b.token);
  if (!b.equipo) return { equipos: await L.listar() };
  return L.leerEquipo(b.equipo);
}, "POST");
