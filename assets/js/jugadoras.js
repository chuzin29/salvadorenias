/* Datos de las jugadoras. Edita SOLO este archivo.
   Datos de FESABAL, LDU16F Clausura 2026 (PPJ puntos, RPJ rebotes, APJ asistencias, ROB robadas por juego, TL% tiros libres).
   - Deja una estadística en null si aún no la tienes: se mostrará "—".
   - foto: PNG con fondo transparente en assets/fotos/ (ej. "assets/fotos/maria.png"); si no hay, la tarjeta muestra sus iniciales.
   - accion + modo:"foto": foto de acción completa (JPG vertical, máx. 720 px de ancho). rol: texto bajo el número (ej. "Capitana").
   - Usa fotos con permiso de la jugadora y de sus padres o tutoras. */
window.EQUIPO = {
  nombre: "Salvadoreñas BC",
  lema: "Juventud · Pasión · Talento",
  categoria: "U16 Femenino · Liga de Desarrollo FESABAL",
  instagram: "",
  temporada: "Clausura 2026"
};

window.JUGADORAS = [
  { nombre: "Mariana", apellido: "Barrientos", numero: 0, posicion: "Jugadora", alt: 166, ext: { mpj: "25:27", ast: 3, reb: 27, rec: 20, blq: 7, tri: 1, ef: 42, pm: 17, per: 2 }, foto: "assets/fotos/mariana-barrientos.png",
    frase: "3.86 rebotes y 2.86 robadas por juego: pura garra.",
    stats: { pj: 7, pts: 40, ppp: 5.71, rpp: 3.86, app: 0.43, rop: 2.86, tl: 44.44 } },
  { nombre: "Ruth", apellido: "Elías", numero: 7, posicion: "Jugadora", alt: 162, ext: { mpj: "35:56", ast: 11, reb: 17, rec: 12, blq: 1, tri: 0, ef: 42, pm: 54, per: 2 }, foto: "assets/fotos/ruth-elias.png",
    frase: "Máxima anotadora del equipo: 9.86 puntos por juego.",
    stats: { pj: 7, pts: 69, ppp: 9.86, rpp: 2.43, app: 1.57, rop: 1.71, tl: 47.83 } },
  { nombre: "Natalia", apellido: "Alvarado", numero: 11, posicion: "Jugadora", alt: 165, ext: { mpj: "09:42", ast: 3, reb: 9, rec: 0, blq: 0, tri: 0, ef: 3, pm: 16, per: 2 },
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 6, pts: 2, ppp: 0.33, rpp: 1.5, app: 0.5, rop: 0, tl: 0 } },
  { nombre: "Génesis", apellido: "Menjívar", numero: 14, posicion: "Jugadora", ext: { mpj: "13:20", ast: 2, reb: 6, rec: 7, blq: 0, tri: 0, ef: 3, pm: 40, per: 2 },
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 7, pts: 7, ppp: 1, rpp: 0.86, app: 0.29, rop: 1, tl: 25 } },
  { nombre: "María", apellido: "Rebollo", numero: 17, posicion: "Jugadora", alt: 149, ext: { mpj: "14:32", ast: 0, reb: 8, rec: 3, blq: 0, tri: 0, ef: -1, pm: 2, per: 2 },
    frase: "Siempre lista para sumar al equipo.",
    stats: { pj: 5, pts: 3, ppp: 0.6, rpp: 1.6, app: 0, rop: 0.6, tl: 25 } },
  { nombre: "Camila", apellido: "Padilla", numero: 20, posicion: "Jugadora", alt: 150, ext: { mpj: "34:14", ast: 11, reb: 20, rec: 19, blq: 0, tri: 0, ef: 33, pm: 59, per: 2 }, foto: "assets/fotos/camila-padilla.png",
    frase: "Siempre ve a sus compañeras: 1.57 asistencias por juego.",
    stats: { pj: 7, pts: 41, ppp: 5.86, rpp: 2.86, app: 1.57, rop: 2.71, tl: 33.33 } },
  { nombre: "Isabella", apellido: "Solórzano", numero: 22, posicion: "Jugadora", alt: 157, ext: { mpj: "31:43", ast: 7, reb: 33, rec: 16, blq: 1, tri: 0, ef: 27, pm: 60, per: 2 }, foto: "assets/fotos/isabella-solorzano.png",
    frase: "Reina de los rebotes: 4.71 por juego.",
    stats: { pj: 7, pts: 28, ppp: 4, rpp: 4.71, app: 1, rop: 2.29, tl: 25 } },
  { nombre: "Sofía", apellido: "Solórzano", numero: 28, posicion: "Jugadora", alt: 166, ext: { mpj: "34:17", ast: 6, reb: 32, rec: 11, blq: 3, tri: 0, ef: 33, pm: 49, per: 2 }, foto: "assets/fotos/sofia-solorzano.png",
    frase: "3.86 puntos y 4.57 rebotes por juego. Pura entrega.",
    stats: { pj: 7, pts: 27, ppp: 3.86, rpp: 4.57, app: 0.86, rop: 1.57, tl: 38.46 } },
  { nombre: "Rut", apellido: "Ayala", numero: 33, posicion: "Jugadora", alt: 164, ext: { mpj: "07:28", ast: 2, reb: 5, rec: 0, blq: 0, tri: 0, ef: 8, pm: 13, per: 1 }, foto: "assets/fotos/rut-ayala.png",
    frase: "Su esfuerzo en cada juego suma para todo el equipo.",
    stats: { pj: 6, pts: 4, ppp: 0.67, rpp: 0.83, app: 0.33, rop: 0, tl: 0 } }
];

/* Jugadora de la semana (MVP de cada juego).
   MVP = mayor eficiencia (Ef de FESABAL) del juego = Ef de la tabla nueva − Ef de la tabla anterior; desempate: más puntos del juego.
   Cada juego: { juego, rival (opcional), mvp: número, linea: {pts, reb, ast, rec, ef}, podio: [{num, ef}, ...] (top 3) }. */
window.SEMANAS = [
  { juego: 7, rival: "Fusalmo 16F", marcador: "41 - 10", mvp: 7, linea: { pts: 16, reb: 3, ast: 3, rec: 3, ef: 12 }, podio: [{ num: 7, ef: 12 }, { num: 22, ef: 11, linea: { pts: 13, reb: 2, ast: 2, rec: 4 } }, { num: 28, ef: 10, linea: { pts: 2, reb: 8, ast: 2, rec: 0 } }] }
];
