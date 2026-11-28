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
  { nombre: "Mariana", apellido: "Barrientos", numero: 0, posicion: "Jugadora", alt: 166, ext: { mpj:"25:54",tce:30.88,ast:1,reb:23,rec:17,blq:7 }, ap: { pj:16,ppp:4.31,rpp:3.38,app:1.25,rop:1.69,tl:30.16 }, foto: "assets/fotos/mariana-barrientos.png",
    frase: "3.83 rebotes y 2.83 robadas por juego: pura garra.",
    stats: { pj: 6, pts: 33, ppp: 5.5, rpp: 3.83, app: 0.17, rop: 2.83, tl: 44.44 } },
  { nombre: "Ruth", apellido: "Elías", numero: 7, posicion: "Jugadora", alt: 162, ext: { mpj:"35:36",tce:42,ast:8,reb:14,rec:9,blq:0 }, foto: "assets/fotos/ruth-elias.png",
    frase: "Máxima anotadora del equipo: 8.83 puntos por juego.",
    stats: { pj: 6, pts: 53, ppp: 8.83, rpp: 2.33, app: 1.33, rop: 1.5, tl: 47.83 } },
  { nombre: "Natalia", apellido: "Alvarado", numero: 11, posicion: "Jugadora", alt: 165, ext: { mpj:"08:57",tce:11.11,ast:1,reb:7,rec:0,blq:0 },
    frase: "Su entrega en cada juego se siente en toda la cancha.",
    stats: { pj: 5, pts: 2, ppp: 0.4, rpp: 1.4, app: 0.2, rop: 0, tl: 0 } },
  { nombre: "Génesis", apellido: "Menjívar", numero: 14, posicion: "Jugadora", ext: { mpj:"13:36",tce:21.43,ast:2,reb:5,rec:7,blq:0 }, ap: { pj:7,ppp:0.43,rpp:0.57,app:0.57,rop:0.29,tl:0 },
    frase: "Cada juego es un paso más. Su camino apenas empieza.",
    stats: { pj: 6, pts: 7, ppp: 1.17, rpp: 0.83, app: 0.33, rop: 1.17, tl: 25 } },
  { nombre: "María", apellido: "Rebollo", numero: 17, posicion: "Jugadora", alt: 149, ext: { mpj:"14:32",tce:16.67,ast:0,reb:8,rec:3,blq:0 }, ap: { pj:8,ppp:2.5,rpp:1.75,app:0.38,rop:0.75,tl:66.67 },
    frase: "Siempre lista para sumar al equipo.",
    stats: { pj: 5, pts: 3, ppp: 0.6, rpp: 1.6, app: 0, rop: 0.6, tl: 25 } },
  { nombre: "Camila", apellido: "Padilla", numero: 20, posicion: "Jugadora", alt: 150, ext: { mpj:"33:51",tce:38.3,ast:10,reb:17,rec:17,blq:0 }, ap: { pj:14,ppp:1.43,rpp:0.5,app:0.86,rop:1.57,tl:100 }, foto: "assets/fotos/camila-padilla.png",
    frase: "Líder en asistencias del equipo: 1.67 por juego. Siempre ve a sus compañeras.",
    stats: { pj: 6, pts: 38, ppp: 6.33, rpp: 2.83, app: 1.67, rop: 2.83, tl: 33.33 } },
  { nombre: "Isabella", apellido: "Solórzano", numero: 22, posicion: "Jugadora", alt: 157, ext: { mpj:"30:51",tce:21.74,ast:5,reb:31,rec:12,blq:1 }, ap: { pj:17,ppp:2.12,rpp:1.41,app:0.76,rop:1.29,tl:36.36 }, foto: "assets/fotos/isabella-solorzano.png",
    frase: "Reina de los rebotes: 5.17 por juego.",
    stats: { pj: 6, pts: 15, ppp: 2.5, rpp: 5.17, app: 0.83, rop: 2, tl: 25 } },
  { nombre: "Sofía", apellido: "Solórzano", numero: 28, posicion: "Jugadora", alt: 166, ext: { mpj:"33:35",tce:35.71,ast:4,reb:24,rec:11,blq:2 }, ap: { pj:14,ppp:4.07,rpp:2.93,app:0.57,rop:1,tl:35.48 }, foto: "assets/fotos/sofia-solorzano.png",
    frase: "4.17 puntos y 4 rebotes por juego. Pura entrega.",
    stats: { pj: 6, pts: 25, ppp: 4.17, rpp: 4, app: 0.67, rop: 1.83, tl: 38.46 } },
  { nombre: "Rut", apellido: "Ayala", numero: 33, posicion: "Jugadora", alt: 164, ext: { mpj:"08:31",tce:50,ast:2,reb:4,rec:0,blq:0 }, ap: { pj:9,ppp:1.56,rpp:1.67,app:0.33,rop:0.44,tl:0 }, foto: "assets/fotos/rut-ayala.png",
    frase: "Su esfuerzo en cada juego suma para todo el equipo.",
    stats: { pj: 5, pts: 4, ppp: 0.8, rpp: 0.8, app: 0.4, rop: 0, tl: 0 } }
];
