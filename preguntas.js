/* =====================================================================
   CazaFallos SQL · Banco de preguntas (generado)
   ---------------------------------------------------------------------
   Cada pregunta enseña un script con las líneas numeradas y hay que
   decir en qué línea está el fallo.
     p    → enunciado.  code → script.  o → opciones (la correcta, primera).
     c    → índice de la correcta.  e → explicación.  t → segundos.
   Las 4 opciones se ordenan solas de menor a mayor número de línea.
   ===================================================================== */

const NIVELES = [
  {
    "id": "sintaxis",
    "nombre": "Sintaxis",
    "titulo": "Comas, paréntesis y palabras",
    "descripcion": "Comas que sobran o faltan, punto y coma, palabras mal escritas, tipos y el orden de create database y use.",
    "icono": "🐚",
    "color": "#2ec4d6",
    "porPartida": 10,
    "preguntas": [
      {
        "p": "Este script da un error de sintaxis (1064). ¿En qué línea está el fallo?",
        "code": "create table if not exists autor(\n    id int auto_increment primary key,\n    nombre varchar(60) not null,\n    nacionalidad varchar(40) not null,\n);",
        "o": [
          "Línea 4",
          "Línea 3",
          "Línea 2",
          "Línea 1"
        ],
        "c": 0,
        "e": "Línea 4. Sobra la coma al final de la última columna. Cada columna lleva coma menos la última.",
        "t": 45
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists editorial(\n    id int auto_increment primary key,\n    nombre varchar(60) not null\n    web varchar(100) not null,\n    ciudad varchar(50) not null\n);",
        "o": [
          "Línea 3",
          "Línea 4",
          "Línea 5",
          "Línea 2"
        ],
        "c": 0,
        "e": "Línea 3. Falta la coma después de `nombre varchar(60) not null`. MariaDB lee `web` como si siguiera la definición de `nombre`.",
        "t": 45
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create database if not exists biblioteca\ncharacter set utf8mb4\ncollate utf8mb4_unicode_ci;\n\nuse biblioteca;\n\ncreate tabel if not exists alumno(\n    id int auto_increment primary key,\n    nia varchar(10) not null unique\n);",
        "o": [
          "Línea 7",
          "Línea 1",
          "Línea 5",
          "Línea 8"
        ],
        "c": 0,
        "e": "Línea 7. `tabel` está mal escrito: es `create table`. Error 1064 de sintaxis.",
        "t": 60
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists socio(\n    id int auto_increment primary key,\n    dni char(9) not null unique,\n    nombre varchar not null,\n    email varchar(100) not null\n);",
        "o": [
          "Línea 4",
          "Línea 5",
          "Línea 2",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 4. En MariaDB, `varchar` necesita la longitud máxima: `varchar(60)`.",
        "t": 45
      },
      {
        "p": "Al ejecutar sale el error 1075 «there can be only one auto column and it must be defined as a key». ¿En qué línea está el fallo?",
        "code": "create table if not exists tarifa(\n    id int auto_increment,\n    nombre varchar(40) not null,\n    precio_mensual decimal(6,2) not null\n);",
        "o": [
          "Línea 2",
          "Línea 4",
          "Línea 1",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 2. Una columna `auto_increment` tiene que ser clave: `id int auto_increment primary key`.",
        "t": 45
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists monitor(\n    id int auto_increment primay key,\n    dni char(9) not null unique,\n    nombre varchar(60) not null,\n    especialidad varchar(40) not null\n);",
        "o": [
          "Línea 2",
          "Línea 5",
          "Línea 4",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 2. `primay` está mal escrito: es `primary key`.",
        "t": 45
      },
      {
        "p": "La primera tabla se crea bien, pero la segunda da error. ¿En qué línea está el fallo de verdad?",
        "code": "create table if not exists especie(\n    id int auto_increment primary key,\n    nombre varchar(40) not null\n)\n\ncreate table if not exists vacuna(\n    id int auto_increment primary key,\n    nombre varchar(60) not null\n);",
        "o": [
          "Línea 4",
          "Línea 3",
          "Línea 6",
          "Línea 8"
        ],
        "c": 0,
        "e": "Línea 4. Falta el `;` al cerrar `especie`. MariaDB junta las dos sentencias y el error aparece más abajo, aunque el fallo está arriba.",
        "t": 60
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create database if not exists gimnasio\ncharacter set utf8mb4\ncollate utf8mb4_unicode_ci;\n\nuse gimnasio\n\ncreate table if not exists tarifa(\n    id int auto_increment primary key\n);",
        "o": [
          "Línea 5",
          "Línea 1",
          "Línea 3",
          "Línea 7"
        ],
        "c": 0,
        "e": "Línea 5. Falta el `;` después de `use gimnasio`.",
        "t": 60
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists libro(\n    id int auto_increment primary key,\n    titulo varchar(100) not null,\n    id_editorial int not null,\n    constraint fk_libro_editorial\n    foreign key id_editorial\n    references editorial(id)\n);",
        "o": [
          "Línea 6",
          "Línea 2",
          "Línea 3",
          "Línea 4"
        ],
        "c": 0,
        "e": "Línea 6. Las columnas de la clave foránea van entre paréntesis: `foreign key (id_editorial)`.",
        "t": 60
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists producto(\n    id int auto_increment primary key,\n    nombre varchar(60) not null,\n    precio decimal(8,2) not null,\n    stock int not null default 0,\n    descripcion txt\n);",
        "o": [
          "Línea 6",
          "Línea 3",
          "Línea 2",
          "Línea 4"
        ],
        "c": 0,
        "e": "Línea 6. El tipo es `text`, no `txt`.",
        "t": 45
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create database if not exist tienda\ncharacter set utf8mb4\ncollate utf8mb4_unicode_ci;\n\nuse tienda;",
        "o": [
          "Línea 1",
          "Línea 2",
          "Línea 3",
          "Línea 5"
        ],
        "c": 0,
        "e": "Línea 1. Es `if not exists`, con s final.",
        "t": 45
      },
      {
        "p": "Error 1253: «COLLATION is not valid for CHARACTER SET». ¿En qué línea está el fallo?",
        "code": "create database if not exists cine\ncharacter set utf8mb4\ncollate utf8_unicode_ci;\n\nuse cine;",
        "o": [
          "Línea 3",
          "Línea 1",
          "Línea 2",
          "Línea 5"
        ],
        "c": 0,
        "e": "Línea 3. La collation debe ser del mismo juego de caracteres: `utf8mb4_unicode_ci`.",
        "t": 45
      },
      {
        "p": "Error 1049 «Unknown database». ¿En qué línea está el fallo?",
        "code": "use biblioteca;\n\ncreate database if not exists biblioteca\ncharacter set utf8mb4\ncollate utf8mb4_unicode_ci;\n\ncreate table if not exists autor(\n    id int auto_increment primary key\n);",
        "o": [
          "Línea 1",
          "Línea 3",
          "Línea 5",
          "Línea 7"
        ],
        "c": 0,
        "e": "Línea 1. No se puede usar una base de datos que todavía no existe: `use` va después de `create database`.",
        "t": 60
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists clase(\n    id int auto_increment primary key,\n    nombre varchar(40) not null,\n    dia_semana varchar(10) not null,\n    hora time not null,\n    plazas int not null default 20,\n    sala_grande boolean not null default 'si'\n);",
        "o": [
          "Línea 7",
          "Línea 6",
          "Línea 4",
          "Línea 2"
        ],
        "c": 0,
        "e": "Línea 7. Un `boolean` guarda 1 o 0. El valor por defecto es `false` (o `true`), no un texto: error 1067 «Invalid default value».",
        "t": 60
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists alumno(\n    id int auto_increment primary key,\n    nia varchar(10) not null unique,\n    nombre varchar(60) not null,\n    apellidos varchar(80) not null,\n    email varchar(100) not null\n;",
        "o": [
          "Línea 7",
          "Línea 1",
          "Línea 2",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 7. Falta el paréntesis que cierra la tabla: `);`.",
        "t": 45
      }
    ]
  },
  {
    "id": "restricciones",
    "nombre": "Restricciones",
    "titulo": "Claves y reglas",
    "descripcion": "Claves foráneas que no encajan, not null, unique, check, on delete y convenciones de tipos.",
    "icono": "🐬",
    "color": "#ffb547",
    "porPartida": 10,
    "preguntas": [
      {
        "p": "Error 150 «Foreign key constraint is incorrectly formed». ¿En qué línea está el fallo?",
        "code": "create table if not exists libro(\n    id int auto_increment primary key,\n    isbn char(13) not null unique,\n    titulo varchar(100) not null,\n    id_editorial varchar(10) not null,\n    constraint fk_libro_editorial\n    foreign key (id_editorial)\n    references editorial(id)\n);",
        "o": [
          "Línea 5",
          "Línea 3",
          "Línea 4",
          "Línea 7"
        ],
        "c": 0,
        "e": "Línea 5. La FK tiene que ser del mismo tipo que el `id` al que apunta: `id_editorial int not null`.",
        "t": 60
      },
      {
        "p": "Error 150 al crear la tabla. ¿En qué línea está el fallo?",
        "code": "create table if not exists mascota(\n    id int auto_increment primary key,\n    nombre varchar(60) not null,\n    id_cliente int not null,\n    constraint fk_mascota_cliente\n    foreign key (id_cliente)\n    references cliente(id_cliente)\n);",
        "o": [
          "Línea 7",
          "Línea 6",
          "Línea 4",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 7. En `cliente` la clave primaria se llama `id`: `references cliente(id)`.",
        "t": 60
      },
      {
        "p": "No da error, pero incumple nuestra regla de oro. ¿En qué línea está el fallo?",
        "code": "create table if not exists clase(\n    id int auto_increment primary key,\n    nombre varchar(40) not null,\n    hora time not null,\n    id_monitor int,\n    constraint fk_clase_monitor\n    foreign key (id_monitor)\n    references monitor(id)\n);",
        "o": [
          "Línea 5",
          "Línea 4",
          "Línea 3",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 5. Ninguna FK puede quedar a NULL: `id_monitor int not null`.",
        "t": 60
      },
      {
        "p": "Error 1068 «Multiple primary key defined». ¿En qué línea está el fallo?",
        "code": "create table if not exists autor_libro(\n    id_autor int not null primary key,\n    id_libro int not null primary key,\n    constraint fk_autor_libro_autor\n    foreign key (id_autor) references autor(id),\n    constraint fk_autor_libro_libro\n    foreign key (id_libro) references libro(id)\n);",
        "o": [
          "Línea 3",
          "Línea 2",
          "Línea 5",
          "Línea 7"
        ],
        "c": 0,
        "e": "Línea 3. Solo hay una clave primaria. Si la forman dos columnas, se escribe una vez: `primary key (id_autor, id_libro)`.",
        "t": 60
      },
      {
        "p": "Relación 1:1 (1,1)-(0,1): un empleado es responsable de una sala como mucho. ¿En qué línea está el fallo?",
        "code": "create table if not exists sala(\n    id int auto_increment primary key,\n    nombre varchar(50) not null,\n    id_empleado int not null,\n    constraint fk_sala_empleado\n    foreign key (id_empleado)\n    references empleado(id)\n);",
        "o": [
          "Línea 4",
          "Línea 3",
          "Línea 7",
          "Línea 5"
        ],
        "c": 0,
        "e": "Línea 4. Sin `unique` sería una 1:N. Debe ser `id_empleado int not null unique`.",
        "t": 60
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "create table if not exists vehiculo(\n    id int auto_increment primary key,\n    bastidor char(17) not null unique,\n    matricula varchar(10) auto_increment,\n    color varchar(20) not null,\n    km int not null\n);",
        "o": [
          "Línea 4",
          "Línea 6",
          "Línea 5",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 4. `auto_increment` solo vale para columnas enteras que son clave. La matrícula es texto: `matricula varchar(10) not null`.",
        "t": 45
      },
      {
        "p": "No da error, pero el DNI era el identificador del cliente en el E/R. ¿En qué línea está el fallo?",
        "code": "create table if not exists cliente(\n    id int auto_increment primary key,\n    dni char(9) not null,\n    nombre varchar(60) not null,\n    email varchar(100) not null\n);",
        "o": [
          "Línea 3",
          "Línea 4",
          "Línea 5",
          "Línea 2"
        ],
        "c": 0,
        "e": "Línea 3. Los identificadores del E/R pasan a ser únicos: `dni char(9) not null unique`.",
        "t": 45
      },
      {
        "p": "Error al crear la tabla. ¿En qué línea está el fallo?",
        "code": "create table if not exists enigma(\n    id int auto_increment primary key,\n    nombre varchar(50) not null,\n    id_sala int not null,\n    constraint fk_enigma_sala\n    foreign key (id_sala)\n    references sala(id)\n    on delete set null\n);",
        "o": [
          "Línea 8",
          "Línea 6",
          "Línea 3",
          "Línea 5"
        ],
        "c": 0,
        "e": "Línea 8. `set null` pondría `id_sala` a NULL, pero la columna es `not null`. Si los enigmas se borran con la sala, es `on delete cascade`.",
        "t": 60
      },
      {
        "p": "La segunda tabla da error 121 «Duplicate key on write». ¿En qué línea está el fallo?",
        "code": "create table if not exists socio(\n    id int auto_increment primary key,\n    id_tarifa int not null,\n    constraint fk_socio_tarifa\n    foreign key (id_tarifa) references tarifa(id)\n);\ncreate table if not exists clase(\n    id int auto_increment primary key,\n    id_monitor int not null,\n    constraint fk_socio_tarifa\n    foreign key (id_monitor) references monitor(id)\n);",
        "o": [
          "Línea 10",
          "Línea 4",
          "Línea 9",
          "Línea 11"
        ],
        "c": 0,
        "e": "Línea 10. Dos restricciones no pueden llamarse igual en la misma base de datos. Debe ser `fk_clase_monitor`.",
        "t": 60
      },
      {
        "p": "No da error, pero no impide guardar precios negativos. ¿En qué línea está el fallo?",
        "code": "create table if not exists servicio(\n    id int auto_increment primary key,\n    nombre varchar(60) not null,\n    precio decimal(7,2) not null\n    check (precio < 0)\n);",
        "o": [
          "Línea 5",
          "Línea 2",
          "Línea 4",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 5. La condición está al revés: debe cumplirse lo correcto, `check (precio >= 0)`.",
        "t": 45
      },
      {
        "p": "No da error, pero el multivaluado deja repetir el mismo teléfono en el mismo cliente. ¿En qué línea está el fallo?",
        "code": "create table if not exists cliente_telefono(\n    id_cliente int not null,\n    telefono varchar(15) not null,\n    primary key (id_cliente),\n    constraint fk_cliente_telefono_cliente\n    foreign key (id_cliente)\n    references cliente(id)\n);",
        "o": [
          "Línea 4",
          "Línea 6",
          "Línea 5",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 4. Al revés: con PK solo en `id_cliente`, cada cliente tendría un único teléfono. La clave es `primary key (id_cliente, telefono)`.",
        "t": 60
      },
      {
        "p": "No da error, pero falla una de nuestras convenciones. ¿En qué línea está el fallo?",
        "code": "create table if not exists plato(\n    id int auto_increment primary key,\n    nombre varchar(60) not null,\n    precio float not null,\n    id_restaurante int not null,\n    constraint fk_plato_restaurante\n    foreign key (id_restaurante)\n    references restaurante(id)\n);",
        "o": [
          "Línea 4",
          "Línea 3",
          "Línea 2",
          "Línea 7"
        ],
        "c": 0,
        "e": "Línea 4. El dinero va en `decimal`: `precio decimal(6,2) not null`. `float` es aproximado y puede perder céntimos.",
        "t": 60
      },
      {
        "p": "No da error, pero el teléfono está mal pensado. ¿En qué línea está el fallo?",
        "code": "create table if not exists repartidor(\n    id int auto_increment primary key,\n    dni char(9) not null unique,\n    nombre varchar(60) not null,\n    telefono int not null,\n    vehiculo varchar(20) not null\n);",
        "o": [
          "Línea 5",
          "Línea 3",
          "Línea 2",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 5. Un teléfono es texto: no se opera con él, puede empezar por 0 o llevar «+34». `telefono varchar(15)`.",
        "t": 45
      },
      {
        "p": "Error de sintaxis. ¿En qué línea está el fallo?",
        "code": "create table if not exists pedido(\n    id int auto_increment primary key,\n    fecha_hora datetime not null,\n    id_cliente int not null,\n    constraint fk_pedido_cliente\n    foreign key (id_cliente)\n    references cliente(id),\n);",
        "o": [
          "Línea 7",
          "Línea 6",
          "Línea 4",
          "Línea 5"
        ],
        "c": 0,
        "e": "Línea 7. La coma sobra: la restricción es lo último de la tabla.",
        "t": 60
      }
    ]
  },
  {
    "id": "diseno",
    "nombre": "Del diagrama al script",
    "titulo": "Orden y diseño",
    "descripcion": "Orden de creación y borrado, N:M, (0,1), reflexivas, roles, referencias circulares y alter table.",
    "icono": "🦭",
    "color": "#ff6b9a",
    "porPartida": 10,
    "preguntas": [
      {
        "p": "¿En qué línea está el fallo? (las tablas `socio` y `tarifa` están vacías)",
        "code": "drop table if exists tarifa;\ndrop table if exists socio_clase;\ndrop table if exists socio;\ndrop table if exists clase;",
        "o": [
          "Línea 1",
          "Línea 2",
          "Línea 3",
          "Línea 4"
        ],
        "c": 0,
        "e": "Línea 1. `socio` todavía apunta a `tarifa`, así que no se puede borrar. Las hijas se borran primero: `tarifa` va después de `socio`.",
        "t": 45
      },
      {
        "p": "Error 150 al ejecutar el script. ¿Qué `create table` está en mal sitio? Marca su línea.",
        "code": "create table if not exists socio(\n    id int auto_increment primary key,\n    id_tarifa int not null,\n    constraint fk_socio_tarifa\n    foreign key (id_tarifa) references tarifa(id)\n);\n\ncreate table if not exists tarifa(\n    id int auto_increment primary key,\n    nombre varchar(40) not null\n);",
        "o": [
          "Línea 1",
          "Línea 5",
          "Línea 8",
          "Línea 9"
        ],
        "c": 0,
        "e": "Línea 1. `socio` apunta a `tarifa`, que todavía no existe. El padre se crea antes que la hija.",
        "t": 60
      },
      {
        "p": "`alumno_libro` es una N:M con atributos (las fechas del préstamo). Según nuestro convenio, ¿qué línea sobra o está mal?",
        "code": "create table if not exists alumno_libro(\n    id_alumno int not null,\n    id_libro int not null,\n    fecha_prestamo date not null,\n    fecha_devolucion date not null,\n    primary key (id_alumno, id_libro),\n    constraint fk_alumno_libro_alumno\n    foreign key (id_alumno) references alumno(id),\n    constraint fk_alumno_libro_libro\n    foreign key (id_libro) references libro(id)\n);",
        "o": [
          "Línea 6",
          "Línea 3",
          "Línea 10",
          "Línea 8"
        ],
        "c": 0,
        "e": "Línea 6. Las N:M con atributos llevan su propio `id int auto_increment primary key`, como una entidad más. Así además un alumno puede pedir el mismo libro otra vez.",
        "t": 60
      },
      {
        "p": "1:N con (0,1) en el lado 1: hay jugadores sin equipo. ¿En qué línea está el fallo?",
        "code": "create table if not exists equipo_jugador(\n    id_jugador int not null,\n    id_equipo int not null,\n    primary key (id_jugador, id_equipo),\n    constraint fk_equipo_jugador_jugador\n    foreign key (id_jugador) references jugador(id),\n    constraint fk_equipo_jugador_equipo\n    foreign key (id_equipo) references equipo(id)\n);",
        "o": [
          "Línea 4",
          "Línea 7",
          "Línea 8",
          "Línea 5"
        ],
        "c": 0,
        "e": "Línea 4. La PK es solo la clave del lado N: `primary key (id_jugador)`. Así cada jugador está, como mucho, en un equipo.",
        "t": 60
      },
      {
        "p": "Reflexiva: un empleado tiene, como mucho, un coordinador, que también es empleado. ¿En qué línea está el fallo?",
        "code": "create table if not exists empleado_coordinador(\n    id_empleado int not null primary key,\n    id_coordinador int not null,\n    constraint fk_emp_coord_empleado\n    foreign key (id_empleado) references empleado(id),\n    constraint fk_emp_coord_coordinador\n    foreign key (id_coordinador) references coordinador(id)\n);",
        "o": [
          "Línea 7",
          "Línea 6",
          "Línea 5",
          "Línea 2"
        ],
        "c": 0,
        "e": "Línea 7. No existe la tabla `coordinador`: el coordinador es otro empleado. `references empleado(id)`.",
        "t": 60
      },
      {
        "p": "Vuelo con aeropuerto de origen y de destino. ¿En qué línea está el fallo?",
        "code": "create table if not exists vuelo(\n    id int auto_increment primary key,\n    codigo varchar(10) not null unique,\n    id_origen int not null,\n    id_destino int not null,\n    constraint fk_vuelo_origen\n    foreign key (id_origen) references aeropuerto(id),\n    constraint fk_vuelo_destino\n    foreign key (id_origen) references aeropuerto(id)\n);",
        "o": [
          "Línea 9",
          "Línea 7",
          "Línea 5",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 9. La segunda restricción debe usar `id_destino`. Tal como está, el destino no se comprueba.",
        "t": 60
      },
      {
        "p": "No da error, pero los teléfonos de un cliente borrado se quedarían sin sentido. ¿Qué línea cambiarías?",
        "code": "create table if not exists cliente_telefono(\n    id_cliente int not null,\n    telefono varchar(15) not null,\n    primary key (id_cliente, telefono),\n    constraint fk_cliente_telefono_cliente\n    foreign key (id_cliente)\n    references cliente(id)\n);",
        "o": [
          "Línea 7",
          "Línea 6",
          "Línea 5",
          "Línea 4"
        ],
        "c": 0,
        "e": "Línea 7. Hay que añadir `on delete cascade` a la FK: al borrar el cliente se borran también sus teléfonos.",
        "t": 60
      },
      {
        "p": "La N:M `vacuna_especie` no tiene atributos. No da error, pero ¿qué línea falta corregir?",
        "code": "create table if not exists vacuna_especie(\n    id_vacuna int not null,\n    id_especie int not null,\n    constraint fk_vacuna_especie_vacuna\n    foreign key (id_vacuna) references vacuna(id),\n    constraint fk_vacuna_especie_especie\n    foreign key (id_especie) references especie(id)\n);",
        "o": [
          "Línea 3",
          "Línea 5",
          "Línea 2",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 3. Falta la clave primaria: después de `id_especie` va `primary key (id_vacuna, id_especie),`. Sin ella se pueden repetir las parejas.",
        "t": 60
      },
      {
        "p": "Al insertar datos, ninguna fecha de devolución pasa el `check`. ¿En qué línea está el fallo?",
        "code": "create table if not exists prestamo(\n    id int auto_increment primary key,\n    fecha_prestamo date not null,\n    fecha_devolucion date not null,\n    constraint chk_prestamo_fechas\n    check (fecha_prestamo > fecha_devolucion)\n);",
        "o": [
          "Línea 6",
          "Línea 3",
          "Línea 5",
          "Línea 2"
        ],
        "c": 0,
        "e": "Línea 6. Está al revés: la devolución es posterior al préstamo. `check (fecha_prestamo < fecha_devolucion)`.",
        "t": 45
      },
      {
        "p": "¿En qué línea está el fallo?",
        "code": "alter table socio add column fecha_nac date;\nalter table socio modify column telefono varchar(20) not null;\nalter table socio drop column fecha_nac;\nalter table clase drop foreign key id_monitor;",
        "o": [
          "Línea 4",
          "Línea 1",
          "Línea 2",
          "Línea 3"
        ],
        "c": 0,
        "e": "Línea 4. Para quitar una FK se usa el nombre de la restricción: `drop foreign key fk_clase_monitor`.",
        "t": 45
      },
      {
        "p": "`hotel` y `empleado` se apuntan entre sí. Error 150 en la primera tabla. ¿En qué línea está el fallo?",
        "code": "create table if not exists hotel(\n    id int auto_increment primary key,\n    nombre varchar(60) not null,\n    id_empleado int not null unique,\n    constraint fk_hotel_empleado\n    foreign key (id_empleado) references empleado(id)\n);\ncreate table if not exists empleado(\n    id int auto_increment primary key,\n    id_hotel int not null,\n    constraint fk_empleado_hotel\n    foreign key (id_hotel) references hotel(id)\n);",
        "o": [
          "Línea 6",
          "Línea 4",
          "Línea 8",
          "Línea 12"
        ],
        "c": 0,
        "e": "Línea 6. `empleado` aún no existe. Se crean las dos tablas y esta FK se añade al final con `alter table hotel add constraint … foreign key … references empleado(id)`.",
        "t": 60
      },
      {
        "p": "Partido con equipo local y visitante. ¿En qué línea está el fallo?",
        "code": "create table if not exists partido(\n    id int auto_increment primary key,\n    fecha date not null,\n    id_equipo int not null,\n    id_visitante int not null,\n    constraint fk_partido_local\n    foreign key (id_equipo) references equipo(id),\n    constraint fk_partido_visitante\n    foreign key (id_visitante) references equipo(id)\n);",
        "o": [
          "Línea 4",
          "Línea 9",
          "Línea 5",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 4. Dos FK a la misma tabla se nombran por su rol: `id_local` e `id_visitante`. Con `id_equipo` no se sabe cuál de los dos es.",
        "t": 60
      },
      {
        "p": "El script se ejecuta bien la primera vez, pero falla la segunda. ¿En qué línea está el fallo?",
        "code": "create database if not exists academia\ncharacter set utf8mb4\ncollate utf8mb4_unicode_ci;\nuse academia;\ncreate table aula(\n    id int auto_increment primary key,\n    numero int not null\n);",
        "o": [
          "Línea 5",
          "Línea 1",
          "Línea 4",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 5. Sin `if not exists`, la segunda vez sale el error 1050 «Table already exists»: `create table if not exists aula(`.",
        "t": 60
      },
      {
        "p": "1:N con (1,1) en el lado 1: todo curso pertenece a un idioma. ¿En qué línea está el fallo?",
        "code": "create table if not exists idioma(\n    id int auto_increment primary key,\n    nombre varchar(40) not null,\n    id_curso int not null,\n    constraint fk_idioma_curso\n    foreign key (id_curso) references curso(id)\n);",
        "o": [
          "Línea 4",
          "Línea 5",
          "Línea 2",
          "Línea 6"
        ],
        "c": 0,
        "e": "Línea 4. La FK va en el lado N: es `curso` quien lleva `id_idioma`. Un idioma tiene muchos cursos, así que no puede guardar uno solo.",
        "t": 45
      }
    ]
  }
];
