# CazaFallos SQL · ¿En qué línea está el fallo?

Concurso tipo Kahoot para clase con 43 scripts de MariaDB que tienen un fallo. La pantalla enseña el script con las líneas numeradas y cada alumno responde desde el móvil **en qué línea está el fallo**. Al corregir, la línea se marca en rojo y aparece la explicación. **la pantalla digital** enseña las preguntas, el
tiempo y el ranking, y **cada alumno responde desde su móvil** a la vez.

| Archivo | Para qué |
|---|---|
| `profe.html` | **Pantalla de clase** (la abres tú en el ordenador del aula) |
| `index.html` | **Móvil del alumno** (a donde lleva el QR) |
| `preguntas.js` | Las preguntas de los 3 niveles (Sintaxis, Restricciones y Del diagrama al script): aquí añades o cambias |
| `red.js`, `estilos.css` | Conexión y estilos comunes (no hace falta tocarlos) |

## 1. Subirlo a GitHub Pages

1. GitHub → **New repository** → nombre `cazafallos` → **Public** → *Create*.
2. **Add file → Upload files** → arrastra los 5 archivos → *Commit changes*.
3. **Settings → Pages** → *Source*: **Deploy from a branch** · *Branch*: **main** · **/ (root)** → *Save*.
4. En un par de minutos tendrás:
   - Pantalla de clase: `https://TU-USUARIO.github.io/cazafallos/profe.html`
   - Alumnos: `https://TU-USUARIO.github.io/cazafallos/` (aunque lo normal es que entren con el QR)

## 2. Jugar en clase

1. En el ordenador del aula abre **`profe.html`** a pantalla completa (F11).
2. Elige el **nivel**, el **número de preguntas** y el **tiempo** → **Crear partida**.
3. Sale un **QR** y un **PIN**. Los alumnos escanean el QR (o entran en la dirección y escriben el PIN),
   ponen su apodo, eligen un avatar y aparecen en la pantalla.
   - Pulsa sobre un nombre para **expulsarlo** (por ejemplo, si el apodo no es adecuado).
   - Se puede entrar con la partida empezada; si un móvil recarga, recupera sus puntos.
4. **¡Empezar!** Cada pregunta:
   - Primero se muestra solo el enunciado unos segundos para leerlo.
   - Luego aparecen las opciones y en los móviles los botones de colores.
   - Cuando responden todos o se acaba el tiempo, se corrige: gráfico de respuestas,
     respuesta correcta y explicación. Cada móvil ve si ha acertado, los puntos y su puesto.
   - **Ver clasificación** → top 5 con subidas y bajadas → **Siguiente pregunta**.
5. Al final: **podio** animado, tabla completa y botón para **descargar los resultados en CSV**
   (se abre en Excel). **Revancha** juega otra ronda con los mismos alumnos.

Atajo: en la pantalla de clase, **Enter** o **barra espaciadora** pulsan el botón principal de cada momento.

**Puntos:** como en Kahoot, entre 1000 y 500 por acierto según la rapidez, más +100 por
cada acierto seguido (máximo +500).

## 3. Antes del primer día: prueba de 2 minutos

La conexión usa un **servidor MQTT público y gratuito** (HiveMQ): no hay que crear cuentas
ni configurar nada. Aun así, pruébalo una vez **con la wifi del centro**:

1. Abre `profe.html` en el ordenador y crea una partida.
2. Únete con tu móvil escaneando el QR.
3. Si aparece tu nombre en la pantalla, todo funciona. ✔

Si no conecta:
- En la configuración de `profe.html`, cambia **Servidor** a **Alternativo (EMQX)** y vuelve a probar.
  El QR ya lleva el servidor elegido, así que los móviles se conectan al mismo.
- Algunas redes de centros bloquean estas conexiones. En ese caso, que los alumnos usen
  los **datos del móvil**, o comparte datos desde tu móvil al ordenador del aula.

**Modo local (sin internet):** elige *Servidor → Local*. Sirve para ensayar en tu
ordenador. Abre `profe.html` en una pestaña y `index.html` en otras del mismo navegador.
En este modo no se pueden unir móviles.

## Añadir o cambiar preguntas

Todo está en `preguntas.js`. Cada pregunta tiene este formato:

```js
{
  "p": "¿En qué línea está el fallo?",
  "code": "create table if not exists autor(\n    id int auto_increment primary key,\n    nombre varchar(60) not null,\n);",
  "o": ["Línea 3", "Línea 1", "Línea 2", "Línea 4"],   // la correcta, la primera
  "c": 0,
  "e": "Línea 3. Sobra la coma al final de la última columna.",
  "t": 45                                               // segundos
},
```

- Las líneas se numeran solas empezando por 1 (cada `\n` es una línea nueva).
- Pon siempre la correcta la primera (`c: 0`): las opciones se ordenan solas de menor a mayor.
- Si las opciones no son del tipo «Línea N», funcionan como un Kahoot normal y se barajan.

Después, vuelve a subir `preguntas.js` a GitHub.

## Bueno saber

- No recargues `profe.html` en mitad de una partida: la partida vive en esa pestaña (el
  navegador te avisará si lo intentas).
- El servidor es público: los mensajes no llevan datos personales (solo apodo, avatar y
  respuestas) y la respuesta correcta no se envía a los móviles hasta la corrección.
