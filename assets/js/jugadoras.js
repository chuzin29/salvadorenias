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
  { nombre: "Mariana", apellido: "Barrientos", numero: 0, posicion: "Jugadora", alt: 166, ext: { mpj: "25:42", ast: 7, reb: 32, rec: 27, blq: 7, tri: 1, ef: 64, pm: 63, per: 2 }, foto: "assets/fotos/mariana-barrientos.png",
    frase: "3.56 rebotes y 3 robadas por juego: pura garra.",
    stats: { pj: 9, pts: 60, ppp: 6.67, rpp: 3.56, app: 0.78, rop: 3, tl: 53.85 } },
  { nombre: "Ruth", apellido: "Elías", numero: 7, posicion: "Jugadora", alt: 162, ext: { mpj: "36:38", ast: 14, reb: 24, rec: 19, blq: 2, tri: 1, ef: 72, pm: 118, per: 2 }, foto: "assets/fotos/ruth-elias.png",
    frase: "Máxima anotadora del equipo: 11.44 puntos por juego.",
    stats: { pj: 9, pts: 103, ppp: 11.44, rpp: 2.67, app: 1.56, rop: 2.11, tl: 47.83 } },
  { nombre: "Natalia", apellido: "Alvarado", numero: 11, posicion: "Jugadora", alt: 165, ext: { mpj: "10:10", ast: 4, reb: 13, rec: 0, blq: 0, tri: 0, ef: 5, pm: 31, per: 2 },
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 8, pts: 2, ppp: 0.25, rpp: 1.63, app: 0.5, rop: 0, tl: 0 } },
  { nombre: "Génesis", apellido: "Menjívar", numero: 14, posicion: "Jugadora", ext: { mpj: "13:52", ast: 3, reb: 9, rec: 7, blq: 0, tri: 0, ef: 2, pm: 60, per: 2 },
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 9, pts: 8, ppp: 0.89, rpp: 1, app: 0.33, rop: 0.78, tl: 25 } },
  { nombre: "María", apellido: "Rebollo", numero: 17, posicion: "Jugadora", alt: 149, ext: { mpj: "14:32", ast: 0, reb: 8, rec: 3, blq: 0, tri: 0, ef: -1, pm: 2, per: 2 },
    frase: "Siempre lista para sumar al equipo.",
    stats: { pj: 5, pts: 3, ppp: 0.6, rpp: 1.6, app: 0, rop: 0.6, tl: 25 } },
  { nombre: "Camila", apellido: "Padilla", numero: 20, posicion: "Jugadora", alt: 150, ext: { mpj: "34:13", ast: 18, reb: 24, rec: 28, blq: 0, tri: 0, ef: 52, pm: 124, per: 2 }, foto: "assets/fotos/camila-padilla.png",
    frase: "Siempre ve a sus compañeras: 2 asistencias por juego.",
    stats: { pj: 9, pts: 53, ppp: 5.89, rpp: 2.67, app: 2, rop: 3.11, tl: 25 } },
  { nombre: "Isabella", apellido: "Solórzano", numero: 22, posicion: "Jugadora", alt: 157, ext: { mpj: "32:48", ast: 13, reb: 43, rec: 25, blq: 1, tri: 0, ef: 54, pm: 115, per: 2 }, foto: "assets/fotos/isabella-solorzano.png",
    frase: "Reina de los rebotes: 4.78 por juego.",
    stats: { pj: 9, pts: 49, ppp: 5.44, rpp: 4.78, app: 1.44, rop: 2.78, tl: 40 } },
  { nombre: "Sofía", apellido: "Solórzano", numero: 28, posicion: "Jugadora", alt: 166, ext: { mpj: "33:09", ast: 11, reb: 44, rec: 12, blq: 4, tri: 0, ef: 45, pm: 98, per: 2 }, foto: "assets/fotos/sofia-solorzano.png",
    frase: "4 puntos y 4.89 rebotes por juego. Pura entrega.",
    stats: { pj: 9, pts: 36, ppp: 4, rpp: 4.89, app: 1.22, rop: 1.33, tl: 40 } },
  { nombre: "Rut", apellido: "Ayala", numero: 33, posicion: "Jugadora", alt: 164, ext: { mpj: "07:23", ast: 3, reb: 7, rec: 0, blq: 0, tri: 0, ef: 8, pm: 24, per: 1 }, foto: "assets/fotos/rut-ayala.png",
    frase: "Su esfuerzo en cada juego suma para todo el equipo.",
    stats: { pj: 8, pts: 6, ppp: 0.75, rpp: 0.88, app: 0.38, rop: 0, tl: 0 } }
];

/* Jugadora de la semana (MVP de cada juego).
   MVP = mayor eficiencia (Ef de FESABAL) del juego = Ef de la tabla nueva − Ef de la tabla anterior; desempate: más puntos del juego.
   Cada juego: { juego, rival (opcional), mvp: número, linea: {pts, reb, ast, rec, ef}, podio: [{num, ef}, ...] (top 3) }. */
window.SEMANAS = [
  { juego: 1, rival: "Capitalinos 503 16F", marcador: "22 - 17", mvp: 0, linea: { pts: 4, reb: 5, ast: 0, rec: 2, ef: 10 }, podio: [{ num: 0, ef: 10 }, { num: 22, ef: 3, linea: { pts: 4, reb: 5, ast: 0, rec: 3 } }, { num: 28, ef: 3, linea: { pts: 2, reb: 4, ast: 1, rec: 0 } }] },
  { juego: 2, rival: "Masferrer 16F", marcador: "21 - 34", mvp: 22, linea: { pts: 4, reb: 5, ast: 0, rec: 4, ef: 4 }, podio: [{ num: 22, ef: 4 }, { num: 20, ef: 1, linea: { pts: 6, reb: 3, ast: 1, rec: 0 } }, { num: 17, ef: 1, linea: { pts: 1, reb: 2, ast: 0, rec: 1 } }] },
  { juego: 3, rival: "Wonder BKB Academy 16F", marcador: "20 - 32", mvp: 0, linea: { pts: 11, reb: 2, ast: 0, rec: 3, ef: 13 }, podio: [{ num: 0, ef: 13 }, { num: 11, ef: 0, linea: { pts: 0, reb: 0, ast: 0, rec: 0 } }, { num: 17, ef: -1, linea: { pts: 0, reb: 3, ast: 0, rec: 0 } }] },
  { juego: 4, rival: "Sivar Sports Academy 16F", marcador: "16 - 17", mvp: 33, linea: { pts: 2, reb: 1, ast: 1, rec: 0, ef: 4 }, podio: [{ num: 33, ef: 4 }, { num: 7, ef: 3, linea: { pts: 9, reb: 2, ast: 0, rec: 1 } }, { num: 0, ef: 2, linea: { pts: 3, reb: 3, ast: 0, rec: 4 } }] },
  { juego: 5, rival: "Gorillaz 16F", marcador: "31 - 30", mvp: 20, linea: { pts: 12, reb: 4, ast: 2, rec: 5, ef: 18 }, podio: [{ num: 20, ef: 18 }, { num: 7, ef: 9, linea: { pts: 11, reb: 2, ast: 2, rec: 1 } }, { num: 14, ef: 5, linea: { pts: 5, reb: 1, ast: 0, rec: 3 } }] },
  { juego: 6, rival: "Ravens San Julián 16F", marcador: "72 - 21", mvp: 28, linea: { pts: 19, reb: 3, ast: 2, rec: 6, ef: 26 }, podio: [{ num: 28, ef: 26 }, { num: 20, ef: 22, linea: { pts: 14, reb: 3, ast: 5, rec: 8 } }, { num: 7, ef: 21, linea: { pts: 17, reb: 3, ast: 3, rec: 3 } }] },
  { juego: 7, rival: "Fusalmo 16F", marcador: "41 - 10", mvp: 7, linea: { pts: 16, reb: 3, ast: 3, rec: 3, ef: 12 }, podio: [{ num: 7, ef: 12 }, { num: 22, ef: 11, linea: { pts: 13, reb: 2, ast: 2, rec: 4 } }, { num: 28, ef: 10, linea: { pts: 2, reb: 8, ast: 2, rec: 0 } }] },
  { juego: 8, rival: "Santanecos 16F", marcador: "53 - 11", mvp: 7, linea: { pts: 20, reb: 3, ast: 3, rec: 5, ef: 22 }, podio: [{ num: 7, ef: 22 }, { num: 22, ef: 15, linea: { pts: 13, reb: 4, ast: 5, rec: 5 } }, { num: 20, ef: 12, linea: { pts: 6, reb: 3, ast: 6, rec: 6 } }] },
  { juego: 9, rival: "Santa Tecla Imdels 16F", marcador: "46 - 23", mvp: 22, linea: { pts: 8, reb: 6, ast: 1, rec: 4, ef: 12 }, podio: [{ num: 22, ef: 12 }, { num: 0, ef: 11, linea: { pts: 13, reb: 4, ast: 1, rec: 2 } }, { num: 7, ef: 8, linea: { pts: 14, reb: 4, ast: 0, rec: 2 } }] },
];

/* Calendario del Clausura. Los puntos van siempre "nosotras primero". */
window.CALENDARIO = [
  { juego: 1, fecha: "2026-10-11", rival: "Capitalinos 503", a: 22, b: 17 },
  { juego: 2, fecha: "2026-10-17", rival: "Masferrer", a: 21, b: 34, def: true, local: true },
  { juego: 3, fecha: "2026-10-25", rival: "Wonder BKB Academy", a: 20, b: 32 },
  { juego: 4, fecha: "2026-11-07", rival: "Sivar Sports Academy", a: 16, b: 17, local: true },
  { juego: 5, fecha: "2026-11-15", rival: "Gorillaz", a: 31, b: 30, local: true },
  { juego: 6, fecha: "2026-11-22", rival: "Ravens San Julián", a: 72, b: 21 },
  { juego: 7, fecha: "2026-11-28", rival: "Fusalmo", a: 41, b: 10, local: true },
  { juego: 8, fecha: "2026-12-06", rival: "Santanecos", a: 53, b: 11 },
  { juego: 9, fecha: "2026-12-12", rival: "Santa Tecla Imdels", a: 46, b: 23, local: true }
];
