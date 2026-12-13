# Salvadoreñas BC · U16 Femenino

Página-regalo con una tarjeta coleccionable (estilo póster NBA) para cada jugadora de Salvadoreñas BC (Liga de Desarrollo FESABAL, El Salvador). HTML, CSS y JS sin dependencias ni build. Es la misma página que [Capitalinas BC](https://github.com/chuzin29/capitalinas) con otros colores (rosa y negro, del escudo del club) y otras jugadoras.

## Estado actual (28/11/2026)

- Hecho: portada, cinta de nombres, números del equipo, líderes, tarjetas con 3D (puntero y giroscopio), visor con giro para ver estadísticas, modo ligero para iPhone/iPad, escudo real del club.
- Jugadoras cargadas (9): Mariana Barrientos #0, Ruth Elías #7, Natalia Alvarado #11, Génesis Menjívar #14, María Rebollo #17, Camila Padilla #20, Isabella Solórzano #22, Sofía Solórzano #28, Rut Ayala #33. Estadísticas reales del LDU16F Clausura 2026 de FESABAL (de las capturas que mandó Brandon). No inventar datos.

## Pendiente

- **Fotos que faltan:** Natalia Alvarado (#11), Génesis Menjívar (#14) y María Rebollo (#17). Mientras tanto la tarjeta muestra sus iniciales.
- **TL% y tiros de campo:** están desactualizados; hace falta la pestaña «Estadísticas de tiros» de FESABAL.
- **Jugadora de la semana:** al subir el juego 8, calcular la nueva MVP.
- **Compartir en historias:** probar en celulares reales con Instagram instalado (Android e iPhone); en iPhone puede no aparecer «Historias» directo.
- **Vista previa del enlace con imagen** (`og:image`): falta el dominio final de la página para poner el escudo.
- **Estadísticas automáticas desde FESABAL** (idea del dueño): que la web llame a los datos al cargar, sin números fijos. Falta la URL de la petición que usa el widget de Sportradar (F12 → Network → Fetch/XHR en la página de estadísticas del equipo). Si tiene CORS, se llama directo; si no, función serverless en Vercel. Alternativa: iframe del widget oficial. Ya existen `scripts/fesabal-parse.mjs` y `scripts/actualizar.mjs` (lector probado con un archivo guardado, sin conectar a la web).
1. **Faltan jugadoras del roster:** Brandon las va mandando (captura de estadísticas de FESABAL, con foto si tiene). Agregar cada una en `assets/js/jugadoras.js`.
2. **Fotos:** Génesis (#14), Natalia (#11) y María (#17) no tienen foto aún (la tarjeta muestra sus iniciales). Las demás usan la foto oficial de FESABAL con fondo transparente, que es pequeña (400 px); con fotos de acción más grandes se vería mejor (`accion: "assets/fotos/...jpg"` + `modo: "foto"`, máx. 720–900 px de ancho).
3. **Roles y posiciones:** nadie tiene `rol` (ej. "Capitana") ni posición todavía; confirmar con el club.
4. **Frase del equipo y Instagram:** no se inventó ningún lema ni enlace; el botón de Instagram se quitó hasta tener la cuenta. La tarjeta dice «U16 Femenino» donde Capitalinas tiene su lema.
5. Probar en teléfonos reales (Android e iPhone).

## Panel de admin (`/admin`)
Editor para cambiar jugadores, estadísticas, frases, fotos y MVP sin tocar el código. Solo entra la cuenta de Google del administrador (`ADMIN_EMAIL`). Al guardar, una función de Vercel (`api/`) sube el cambio al repo de GitHub y Vercel republica en menos de un minuto. No usa base de datos: los datos siguen en `assets/js/jugadoras.js`, con historial en GitHub.

**Configuración (una sola vez):**
1. **Google:** Google Cloud Console → APIs y servicios → Pantalla de consentimiento (externa; agregar el correo del admin como usuario de prueba) → Credenciales → Crear ID de cliente OAuth → «Aplicación web». En «Orígenes de JavaScript autorizados» poner la dirección de la página (ej. `https://salvadorenias.vercel.app`). Copiar el ID de cliente.
2. **GitHub:** Settings → Developer settings → Personal access tokens → Fine-grained. Solo este repositorio; permiso **Contents: Read and write**. Copiar el token (vence: renovarlo antes).
3. **Vercel:** Project → Settings → Environment Variables:
   - `GOOGLE_CLIENT_ID` = el ID de cliente
   - `ADMIN_EMAIL` = correo permitido (brandonespinoza562@gmail.com)
   - `GITHUB_TOKEN` = el token
   - `GITHUB_REPO` = `chuzin29/salvadorenias`
   Luego **Redeploy**.
4. Entrar a `/admin` con Google.

**Seguridad:** cada petición revisa el token de Google (audiencia, correo verificado y que sea exactamente `ADMIN_EMAIL`); el servidor valida y limpia todos los datos antes de escribir, solo toca `assets/js/jugadoras.js` y `assets/fotos/`, y las fotos se limitan a PNG/JPG de 900 KB. El token de GitHub nunca llega al navegador.

**Notas:** los números de camiseta no se pueden repetir; el MVP debe ser un número existente. 


## Actualizar después de cada juego

Brandon manda una captura de la tabla de estadísticas del equipo en FESABAL (LDU16F, temporada en curso). Pasos:

1. Leer la fila de cada jugadora por su número (el número identifica a la jugadora; no mezclar con otras temporadas como Apertura).
2. Actualizar `stats` en `assets/js/jugadoras.js`: `pj` = J, `pts` = PTS, `ppp` = PPJ, `rpp` = RPJ (rebotes por juego), `app` = APJ, `rop` = RPJ de robadas (segundo RPJ, después de REC), `tl` = TL%.
3. Revisar que las frases de las tarjetas siguen siendo ciertas (por ejemplo «máxima anotadora» o «líder en asistencias»): si cambió quién lidera, cambiar la frase. No inventar datos; si una cifra no se ve, dejarla como está o `null` y avisar.
4. Si cambia el nombre de la temporada, actualizar `temporada` en `EQUIPO`.
5. **Jugadora de la semana (MVP):** para cada juego nuevo, restar la tabla anterior a la nueva (Ef, PTS, REB, AST, REC de cada jugadora). MVP = mayor eficiencia (Ef) del juego; desempate, más puntos del juego. Agregar un objeto a `window.SEMANAS` en `jugadoras.js` (`juego`, `mvp` = número, `linea` {pts, reb, ast, rec, ef}, `podio` top 3 con {num, ef}; `rival` es opcional y solo si Brandon lo dice). Guardar siempre la tabla anterior (los totales actuales de `jugadoras.js`) ANTES de actualizarla. Sin datos en `SEMANAS` la sección no aparece.
6. Subir el `?v=` de `jugadoras.js` en `index.html`, agregar la entrada al registro de cambios y hacer commit como chuzin29.

## Cómo llenar las tarjetas

Edita solo `assets/js/jugadoras.js`. Campos: `nombre`, `apellido`, `numero`, `posicion`, `foto` (PNG con fondo transparente), `accion` + `modo: "foto"` (foto de acción completa), `enc` (encuadre), `rol`, `frase` y `stats` (`pj`, `pts`, `ppp`, `rpp` rebotes/juego, `app` asistencias/juego, `rop` robadas/juego, `tl` TL%). En FESABAL: PPJ = puntos por juego, el primer RPJ (después de REB) = rebotes por juego, APJ = asistencias por juego, el segundo RPJ (después de REC) = robadas por juego. Lo que quede en `null` se muestra como «—». Usa solo fotos con permiso de la jugadora y de sus padres o tutoras.

## Reglas del proyecto (si otra persona o otro Claude sigue el trabajo)

- Contenido en español, sin emojis (solo SVG). No poner créditos de «Claude» ni de dónde se basa el diseño en la página (solo el crédito discreto «creada por chuzin29»).
- Cada cambio: subir el número `?v=N` de los `<script>` y `<link>` modificados en `index.html` y agregar una entrada arriba de «Cambios (registro)» en el mismo commit.
- Commits como el dueño: `git -c user.name=chuzin29 -c user.email=chuzin29@users.noreply.github.com commit ...` y `git -c push.negotiate=true push origin main`.
- Paleta: rosa del escudo, negro y rosa claro. Titulares Barlow Condensed cursiva, texto Instrument Sans, firma en Great Vibes.

## Lecciones técnicas (vienen del proyecto de Capitalinas)

- **iPhone/Safari se recarga si se gasta mucha memoria:** fotos pequeñas, nada de filtros SVG pesados, y `html.lite` (se activa con user agent de iPhone/iPad) que quita desenfoques, 3D de la lista y efecto líquido del título.
- **`prefers-reduced-motion`:** muchos Android lo traen activado; nada necesario para ver la página debe depender de una animación (la cortina de entrada se oculta con ese ajuste).
- 3D de la tarjeta: `perspective` en la propia `.card`, capas con `translateZ`, fondo dentro de `.bgc`.
- El movimiento automático y el dedo escriben las mismas variables CSS; el bucle no toca una tarjeta con `touch-on` o `flipping`; `ease` suaviza el inicio y el final del toque.

## Probar en local

```
python3 -m http.server 8000
```

## Cambios (registro)

### 29/11/2026 · Corona de 4 picos
- La corona de MVP ahora tiene 4 picos.

### 29/11/2026 · Corona más sencilla
- Corona de 3 puntas, más pequeña, y balón más grande.

### 29/11/2026 · Corona nueva
- La corona de MVP (página e historias) ahora tiene puntitas redondas y va sobre un balón, en los colores del club.

### 29/11/2026 · Marcador del juego 7
- Salvadoreñas 41 - 10 Fusalmo 16F (28/11/2026), tomado del box score de FESABAL.

### 29/11/2026 · Podio en historias
- Botón «Compartir podio» en la sección MVP (y opción en el perfil de la MVP): imagen 1080×1920 con las 3 primeras del podio (1.ª al centro). El marcador sale cuando el juego tiene `marcador` (primero el de Salvadoreñas) y `rival` en `window.SEMANAS`.
- Las historias muestran el enlace de la página y adornos. Juego 7: línea de la 2.ª y 3.ª calculada con la diferencia de totales.

### 28/11/2026 (6) · Jugadora de la semana
- Nueva sección «La jugadora de la semana» (MVP del juego por eficiencia) con su tarjeta, números del partido y podio top 3. Código: `assets/js/semana.js`, datos: `window.SEMANAS`. Primer MVP: Ruth Elías (juego 7: 16 pts, 3 reb, 3 ast, 3 rec, Ef 12). Los juegos anteriores no se pueden calcular (no hay tablas previas).

### 28/11/2026 (5) · Estadísticas actualizadas (7 juegos)
- Actualizadas con la pestaña «Totales» de FESABAL (Isabella, Camila, Sofía, Ruth, Génesis y Mariana con 7 juegos; Natalia y Rut con 6; María sin cambios con 5). Frases ajustadas (Ruth 9.86 pts por juego; Camila 1.57 asistencias, empatada con Ruth).
- Pendiente: TL% quedó del juego anterior y se quitó «Tiros de campo» (no vienen en «Totales»): falta la pestaña «Estadísticas de tiros».

### 28/11/2026 (4) · Datos extra completos
- Perfiles con triples, eficiencia, +/- y pérdidas de la tabla del equipo en FESABAL (Clausura 2026). Campos `ext`: `tri`, `ef`, `pm`, `per`.

### 28/11/2026 (2) · Perfil individual
- «Ver perfil» en el visor: pantalla de cada jugadora con anillos, radar contra el promedio del equipo, su lugar en el equipo, datos extra y estatura. Enlace directo `#perfil-<número>`. Solo se usa la temporada Clausura 2026 (nada de Apertura) y solo datos de Salvadoreñas. No se pusieron fechas de nacimiento ni edades.

### 28/11/2026 · Primera versión (Brandon, con Claude)
- Página creada a partir del diseño de Capitalinas BC con los colores del escudo de Salvadoreñas (rosa y negro).
- 9 jugadoras con estadísticas del LDU16F Clausura 2026; 6 con foto oficial de FESABAL.
- Pendiente: resto del roster, fotos de Génesis, Natalia y María, roles, posiciones.

## Derechos de autor
© 2026 chuzin29. Todos los derechos reservados (ver `LICENSE`). Aparece en el pie de la página y en las etiquetas meta. No quitarlo ni cambiarlo.
- Compartir en historias: botón en el perfil de cada jugador/a que crea una imagen 1080×1920 de su tarjeta (`assets/js/historia.js`) y abre el menú de compartir del celular. Instagram no deja agregar el enlace desde una web: queda copiado y se pega con el sticker «Enlace».
- Panel de admin en `/admin` con inicio de sesión de Google; guarda en GitHub (ver «Panel de admin»). Faltan configurar las variables en Vercel.
- Botón «Donaciones» en el inicio (`assets/js/apoyo.js`): enlace de pago de Niu y pasos para registrarse con el código de referido.

- Compartir en historias: si la jugadora fue MVP, ofrece elegir tarjeta MVP (linea del juego) o tarjeta normal.

- Triplete galactico: la seccion de MVP muestra siempre el top 3 del podio (1.o MVP al centro). Para ver puntos/rebotes/asistencias/robadas de la 2.a y 3.a, agrega `linea: { pts, reb, ast, rec }` a sus entradas del podio.

- Perfil: seccion "Su juego se parece al de..." (parecido.js). En Fusalmo 14M solo jugadores NBA. Sin fotos de profesionales (no se descargan fotos de figuras publicas): iniciales sobre un balon.

- Duos: ahora incluye tapones y "mejor duo por categoria" (anotacion, rebotes, pase, defensa). Fusalmo usa jugadores/jugadoras segun el equipo.

- Juego 8 (Salvadoreñas 53-11 Santanecos 16F): estadisticas sumadas, MVP Ruth (Ef 22). TL% estimado con fracciones minimas.
- Rediseño aplicado: portada tipo baraja, cartas raras para las MVP, rail de secciones, entrada más rápida y puesto del equipo en las historias.
- Agregados los juegos 1 al 6 (MVP y podio de cada uno).
- Nueva sección 'Las MVP de la temporada' (podio de 5) y 'Arma tu quinteto' disponible en las tres páginas.
- MVP de la temporada rediseñada: nota de impacto (eficiencia, aporte al equipo y reconocimientos), razones, barras de aporte y juego a juego.
- Compartir como MVP de la temporada (botón en la sección y opción al compartir tarjeta) e imágenes para historias con números y apellidos cromados.
- Calendario con próximo juego, cuenta regresiva, récord y resultados.
- Nuevos: comparador frente a frente (gráfica de radar) y logros en el perfil de cada jugador.
- Juego 9 (Salvadoreñas 46-23 Santa Tecla, 12 dic): MVP Isabella #22 (Ef 12); estadísticas, frases y calendario actualizados. TL% sin cambio (FESABAL no publica intentos).
- Juego 2 vs Masferrer contado como victoria por default; récord y racha corregidos.
