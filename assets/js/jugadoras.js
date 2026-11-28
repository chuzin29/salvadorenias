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
  { nombre: "Mariana", apellido: "Barrientos", numero: 0, posicion: "Jugadora", foto: "assets/fotos/mariana-barrientos.png",
    frase: "3.83 rebotes y 2.83 robadas por juego: pura garra.",
    stats: { pj: 6, pts: 33, ppp: 5.5, rpp: 3.83, app: 0.17, rop: 2.83, tl: 44.44 } },
  { nombre: "Ruth", apellido: "Elías", numero: 7, posicion: "Jugadora", foto: "assets/fotos/ruth-elias.png",
    frase: "Máxima anotadora del equipo: 8.83 puntos por juego.",
    stats: { pj: 6, pts: 53, ppp: 8.83, rpp: 2.33, app: 1.33, rop: 1.5, tl: 47.83 } },
  { nombre: "Natalia", apellido: "Alvarado", numero: 11, posicion: "Jugadora",
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 5, pts: 2, ppp: 0.4, rpp: 1.4, app: 0.2, rop: 0, tl: 0 } },
  { nombre: "Génesis", apellido: "Menjívar", numero: 14, posicion: "Jugadora",
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 6, pts: 7, ppp: 1.17, rpp: 0.83, app: 0.33, rop: 1.17, tl: 25 } },
  { nombre: "María", apellido: "Rebollo", numero: 17, posicion: "Jugadora",
    frase: "Siempre lista para sumar al equipo.",
    stats: { pj: 5, pts: 3, ppp: 0.6, rpp: 1.6, app: 0, rop: 0.6, tl: 25 } },
  { nombre: "Camila", apellido: "Padilla", numero: 20, posicion: "Jugadora", foto: "assets/fotos/camila-padilla.png",
    frase: "Líder en asistencias del equipo: 1.67 por juego. Siempre ve a sus compañeras.",
    stats: { pj: 6, pts: 38, ppp: 6.33, rpp: 2.83, app: 1.67, rop: 2.83, tl: 33.33 } },
  { nombre: "Isabella", apellido: "Solórzano", numero: 22, posicion: "Jugadora", foto: "assets/fotos/isabella-solorzano.png",
    frase: "Reina de los rebotes: 5.17 por juego.",
    stats: { pj: 6, pts: 15, ppp: 2.5, rpp: 5.17, app: 0.83, rop: 2, tl: 25 } },
  { nombre: "Sofía", apellido: "Solórzano", numero: 28, posicion: "Jugadora", foto: "assets/fotos/sofia-solorzano.png",
    frase: "4.17 puntos y 4 rebotes por juego. Pura entrega.",
    stats: { pj: 6, pts: 25, ppp: 4.17, rpp: 4, app: 0.67, rop: 1.83, tl: 38.46 } },
  { nombre: "Rut", apellido: "Ayala", numero: 33, posicion: "Jugadora", foto: "assets/fotos/rut-ayala.png",
    frase: "Su esfuerzo en cada juego suma para todo el equipo.",
    stats: { pj: 5, pts: 4, ppp: 0.8, rpp: 0.8, app: 0.4, rop: 0, tl: 0 } }
];
