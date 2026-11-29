const L = require("./_lib");
module.exports = L.manejar(async (b) => {
  const email = await L.verificar(b.token);
  if (typeof b.equipo !== "string") throw new L.HttpError(400, "Equipo inválido.");
  await L.guardarEquipo(b.equipo, b.datos, email);
  return { ok: true };
}, "POST");
