# Plan: Diario de Estudio — Gestión de Reservas con Lista de Espera

## 1. Archivos creados o modificados

| Archivo | Acción | Responsabilidad | RF cubiertos |
|---------|--------|-----------------|--------------|
| `app.js` | Modificar | Funciones puras de lógica de reservas (sin tocar DOM) + funciones de integración que conectan lógica con interfaz | RF-8, RF-9, RF-10, CL-1 a CL-13 |
| `index.html` | Modificar | Secciones de reserva, lista de espera, notificaciones y mensajes de error | RF-8, RF-9, RF-10, RNF-3 |
| `styles.css` | Modificar | Estilos para formularios de reserva, lista de espera, mensajes de error y estados | RNF-3 |
| `AGENTS.md` | Modificar | Documentar la nueva funcionalidad (principio 2 de la constitución) | Todos |
| `reservas.test.js` | Crear | Tests unitarios con node --test para funciones puras | Todos |

**Nota sobre principio 3 de la constitución** ("las funciones de cálculo puro no tocan el DOM"): las funciones puras de lógica de reservas no tocan el DOM. La pintura en la interfaz se delega a funciones de renderizado separadas que reciben los datos ya calculados. Esta separación permite testear la lógica con `node --test` sin entorno DOM.

**Nota sobre principio 5** ("datos del usuario protegidos"): los datos se guardan en `localStorage` bajo la clave `biblioteca-prestamos` con la estructura `{alumnos:[], articulos:[], prestamos:[], reservas:[], listasEspera:[], notificaciones:[]}`. Nunca se borra ni sobrescribe sin confirmación explícita.

## 2. Modelo de datos

Estructura de una reserva:

```
Reserva = {
  id: string,
  usuarioId: string (DNI del alumno),
  libroId: string (código del artículo),
  tipo: "directa" | "lista-espera",
  estado: "pendiente" | "confirmada" | "activa" | "cancelada" | "expirada",
  fechaCreacion: Date,
  fechaConfirmacion: Date (null si no confirmada),
  fechaLimiteConfirmacion: Date (null si es directa, ahora + 24h corridas),
  fechaLimiteRecogera: Date (24h desde confirmación, extendida a día hábil si aplica),
  notificaciones: [ { fecha: Date, tipo: string, estado: "enviada" | "pendiente" | "expirada" } ]
}
```

Estructura de una lista de espera:

```
ListaEspera = {
  libroId: string,
  usuarios: [ { usuarioId: string, fechaIngreso: Date } ]  // orden de llegada (FIFO)
}
```

## 3. Funciones puras de lógica (sin DOM, testeables con node --test)

Todas las funciones reciben `hoy` (Date) como parámetro para facilitar testing y evitar dependencia del reloj del sistema. Si `hoy` es fin de semana, las funciones ajustan internamente al viernes anterior (CL-8).

| Función | Parámetros | Retorno | RF cubierto | Descripción |
|---------|-----------|---------|-------------|-------------|
| `verificarReservaDuplicada(usuarioId, libroId, reservas, listas)` | string, string, Array, Array | `{ duplicado: boolean, motivo: string }` | RF-10, CL-2, CL-3, CL-7 | Indica si el usuario ya tiene reserva vigente del libro o está en lista de espera. Devuelve motivo ("ya tiene reserva" o "ya en lista de espera"). |
| `crearReserva(usuarioId, libroId, tipo, reservas, listas)` | string, string, "directa"/"lista-espera", Array, Array | Reserva nueva (objeto) o error | RF-8, RF-10, CL-1, CL-5, CL-19 | Crea una reserva (directa o de lista de espera). Verifica duplicados. Si es directa, estado "activa" al instante. |
| `unirAListaEspera(usuarioId, libroId, listas)` | string, string, Array | Array actualizado | RF-8, CL-3 | Añade el usuario al final de la lista de espera del libro. Si no existe lista, la crea. Orden FIFO. |
| `obtenerPrimeroEnListaEspera(libroId, listas)` | string, Array | string (usuarioId) o null | RF-8, RF-9, CL-4, CL-6 | Devuelve el primer usuario de la lista de espera del libro (orden de llegada). |
| `notificarDisponibilidad(usuarioId, libroId, ahora)` | string, string, Date | Notificación (objeto) | RF-9 | Genera una notificación de disponibilidad con fecha y estado "enviada". |
| `calcularFechaLimiteConfirmacion(ahora)` | Date | Date (ahora + 24h) | RF-8, RNF-6 | Calcula el límite de confirmación: 24 horas corridas desde ahora. |
| `confirmarReserva(reserva, ahora)` | Reserva, Date | Reserva actualizada | RF-8, CL-8 | Cambia el estado de "pendiente" a "confirmada". Calcula `fechaLimiteRecogera` (24h, extendida a día hábil si incluye fin de semana/festivo). |
| `procesarNoConfirmacion(libroId, ahora, listas, reservas)` | string, Date, Array, Array | `{ siguiente: string, notificacion: Notificacion }` | RF-8, CL-6, CL-10 | Si expiró el plazo, marca la reserva como "expirada" y ofrece al siguiente usuario de la lista (genera notificación). Si la lista está vacía, devuelve null. |
| `cancelarReserva(reserva, listas)` | Reserva, Array | `{ reserva: Reserva, siguiente: string, notificacion: Notificacion }` | RF-8, RF-9, CL-4, CL-11 | Cancela la reserva. Si hay lista de espera, ofrece al siguiente usuario (notificación + 24h). Si no hay lista, el libro queda disponible. |
| `calcularFechaLimiteRecogera(fechaConfirmacion, ahora, festivos)` | Date, Date, Array | Date | RF-8, CL-9, RNF-7 | Calcula 24h para recoger. Si la fecha límite cae en sábado, domingo o festivo, se extiende a las 18:00 del siguiente día hábil. |
| `esDiaHábil(fecha)` | string fecha (YYYY-MM-DD) | boolean | CL-9 | Indica si la fecha es lunes a viernes (excluye sábados, domingos y festivos). |
| `esFechaHábil(fecha, festivos)` | string fecha, Array fechas festivos | boolean | CL-9 | Indica si la fecha es hábil considerando festivos. |
| `formatoErrorReserva(duplicado)` | `{ duplicado: boolean, motivo: string }` | string | RF-10, CL-2, CL-3, CL-7 | Devuelve el mensaje de error en español para mostrar al usuario. |
| `obtenerFestivos()` | (sin parametros) | Array string | CL-9 | Devuelve el array de fechas festivas del curso escolar. |

## 4. Algoritmo en pseudocódigo

```
FUNCION verificarReservaDuplicada(usuarioId, libroId, reservas, listas):
  PARA CADA reserva EN reservas:
    SI reserva.usuarioId == usuarioId Y reserva.libroId == libroId:
      SI reserva.estado == "pendiente" O reserva.estado == "confirmada" O reserva.estado == "activa":
        DEVOLVER { duplicado: true, motivo: "ya tiene reserva" }
  PARA CADA lista EN listas:
    SI lista.libroId == libroId:
      PARA CADA usuario EN lista.usuarios:
        SI usuario.usuarioId == usuarioId:
          DEVOLVER { duplicado: true, motivo: "ya en lista de espera" }
  DEVOLVER { duplicado: false, motivo: "" }

FUNCION crearReserva(usuarioId, libroId, tipo, reservas, listas):
  duplicado = verificarReservaDuplicada(usuarioId, libroId, reservas, listas)
  SI duplicado.duplicado:
    DEVOLVER { error: true, mensaje: formatoErrorReserva(duplicado) }
  SI tipo == "lista-espera":
    listas = unirAListaEspera(usuarioId, libroId, listas)
    DEVOLVER { error: false, reserva: { id: nuevoId, usuarioId: usuarioId, libroId: libroId, tipo: "lista-espera", estado: "pendiente", fechaCreacion: ahora } }
  SI tipo == "directa":
    DEVOLVER { error: false, reserva: { id: nuevoId, usuarioId: usuarioId, libroId: libroId, tipo: "directa", estado: "activa", fechaCreacion: ahora } }

FUNCION unirAListaEspera(usuarioId, libroId, listas):
  lista = buscarListaPorLibro(libroId, listas)
  SI lista no existe:
    lista = { libroId: libroId, usuarios: [] }
    listas.AGREGAR(lista)
  lista.usuarios.AGREGAR({ usuarioId: usuarioId, fechaIngreso: ahora })
  DEVOLVER listas

FUNCION obtenerPrimeroEnListaEspera(libroId, listas):
  lista = buscarListaPorLibro(libroId, listas)
  SI lista existe Y lista.usuarios.length > 0:
    DEVOLVER lista.usuarios[0].usuarioId
  DEVOLVER null

FUNCION notificarDisponibilidad(usuarioId, libroId, ahora):
  DEVOLVER { fecha: ahora, tipo: "disponibilidad", estado: "enviada", usuarioId: usuarioId, libroId: libroId }

FUNCION calcularFechaLimiteConfirmacion(ahora):
  DEVOLVER ahora + 24 horas  // RNF-6: corridas, incluye fines de semana y festivos

FUNCION confirmarReserva(reserva, ahora):
  reserva.estado = "confirmada"
  reserva.fechaConfirmacion = ahora
  reserva.fechaLimiteRecogera = calcularFechaLimiteRecogera(ahora, ahora, obtenerFestivos())
  DEVOLVER reserva

FUNCION procesarNoConfirmacion(libroId, ahora, listas, reservas):
  PARA CADA reserva EN reservas:
    SI reserva.libroId == libroId Y reserva.estado == "pendiente" Y reserva.fechaLimiteConfirmacion < ahora:
      reserva.estado = "expirada"
      siguiente = obtenerPrimeroEnListaEspera(libroId, listas)
      SI siguiente != null:
        notificacion = notificarDisponibilidad(siguiente, libroId, ahora)
        DEVOLVER { siguiente: siguiente, notificacion: notificacion }
      SI no hay siguiente:
        DEVOLVER { siguiente: null, notificacion: null }
  DEVOLVER { siguiente: null, notificacion: null }

FUNCION cancelarReserva(reserva, listas):
  reserva.estado = "cancelada"
  siguiente = obtenerPrimeroEnListaEspera(reserva.libroId, listas)
  SI siguiente != null:
    notificacion = notificarDisponibilidad(siguiente, reserva.libroId, ahora)
    DEVOLVER { reserva: reserva, siguiente: siguiente, notificacion: notificacion }
  SI no hay siguiente:
    DEVOLVER { reserva: reserva, siguiente: null, notificacion: null }

FUNCION calcularFechaLimiteRecogera(fechaConfirmacion, ahora, festivos):
  fechaLimite = ahora + 24 horas
  SI no esDiaHábil(fechaLimite) O no esFechaHábil(fechaLimite, festivos):
    // El límite cae en fin de semana o festivo → extender
    siguiente = siguiente_dia_hábil(fechaLimite, festivos)
    // Ajustar a las 18:00 del siguiente día hábil
    DEVOLVER fechaLimite.replace(hora: 18:00, dia: siguiente)
  DEVOLVER fechaLimite

FUNCION formatoErrorReserva(duplicado):
  SI duplicado.duplicado:
    SI duplicado.motivo == "ya tiene reserva":
      DEVOLVER "Ya tiene este libro reservado. No puede reservarlo de nuevo."
    SI duplicado.motivo == "ya en lista de espera":
      DEVOLVER "Ya está en la lista de espera de este libro."
  DEVOLVER ""

FUNCION obtenerFestivos():
  DEVOLVER [ "2026-12-25", "2027-01-01", "2027-01-06" ]  // ejemplo: Navidad, Año Nuevo, Reyes
```

## 5. Cómo se pinta en la interfaz

La pintura en la interfaz es responsabilidad de funciones de renderizado que reciben los datos ya calculados por las funciones puras. Estas funciones SÍ tocan el DOM (necesario para pintar), pero no contienen lógica de cálculo.

Pasos de renderizado:

1. **Reserva directa:** el usuario selecciona un libro disponible, el sistema verifica duplicados (`verificarReservaDuplicada`), muestra mensaje de error si aplica, o registra la reserva (tipo directa → estado inmediata "activa") y muestra confirmación.
2. **Lista de espera:** el usuario intenta reservar un libro no disponible, el sistema lo une a la lista (`unirAListaEspera`) y muestra confirmación.
3. **Notificaciones:** cuando el libro queda disponible, se genera la notificación (`notificarDisponibilidad`) y se muestra en el panel de notificaciones del usuario.
4. **Confirmación:** el usuario ve la notificación, dispone de 24h (`calcularFechaLimiteConfirmacion`), y puede confirmar (`confirmarReserva`) o no. Si no confirma, se ejecuta `procesarNoConfirmacion`.
5. **Cancelación:** el usuario cancela (`cancelarReserva`), el sistema verifica lista de espera y notifica al siguiente (`cancelarReserva`).
6. **Recogida:** tras confirmar, el usuario ve el plazo de 24h para recoger (`calcularFechaLimiteRecogera`), extendido a 18:00 del siguiente día hábil si el plazo cae en fin de semana/festivo. Al recoger, el ejemplar pasa a "prestado" y la reserva a "completada".

RF cubiertos por esta sección: RF-8, RF-9, RF-10, RNF-3.

## 6. Decisiones técnicas justificadas

| Decisión | Justificación | Alternativa descartada |
|----------|---------------|------------------------|
| 24 horas corridas para confirmación (RNF-6) | Simple, predecible, sin dependencia de calendario festivo. Cubre RF-8 y CL-6. | 24 horas hábiles: más complejo, requiere gestión de festivos, viola principio 1 (stack simple). |
| 24 horas para recoger, extendidas a día hábil si cae fuera (RNF-7, CL-9) | Evita que el usuario pierda la oportunidad por caer en fin de semana/festivo. Cubre CL-9 y HU-7. | 24h fijas sin extensión: el usuario no podría recoger si el plazo cae en viernes/sábado/domingo. |
| Reserva directa → estado "activa" inmediatamente | Coherente con la naturaleza de "disponible": no hay lista de espera ni plazo de confirmación pendiente. Cubre CL-19 (reserva directa). | Estado "pendiente" previo: redundante para reservas directas y confuso para el usuario. |
| Listas de espera ordenadas por fecha de llegada (FIFO) | Justo y predecible. Cubre RF-8, CL-4, CL-6. | Aleatorio o por prioridad: menos justo, más complejo. |
| Verificación de duplicados por usuario + libro (RF-10, CL-2, CL-3, CL-7) | Cubre RF-10: mismo libro no, varios libros sí. | Verificación por usuario global: impediría reservar varios libros diferentes. |
| Notificaciones como objetos registrados (RF-9) | Registra la notificación sin depender de proveedor externo. Cubre RF-9 y fuera de alcance (envío real). | Envío real de email: viola RNF-1 (sin servidor) y principio 1. |
| Funciones puras exportables con patrón condicional (`module.exports` si existe) | Permite usar `node --test` sin dependencias externas. Cubre principio 4. | Bundler (webpack, vite): viola principio 1 (sin dependencias). |
| Modelo de datos con arrays separados (`reservas`, `listasEspera`, `notificaciones`) | Simple, normalizado, compatible con clave existente `biblioteca-prestamos`. Cubre RNF-2. | Modelo anidado complejo: más difícil de testear y mantener. |
| Cancelación ofrece al siguiente (CL-11) | Justo: el usuario que abandona deja su plaza al siguiente. | No ofrecer: el libro quedaría "bloqueado" en la cola. |
| Sin purgas automáticas por inactividad (CL-11, Duda abierta 3) | Cumple principio 5 (no borrar sin confirmación explícita). Cubre la duda abierta. | Purgas automáticas: violaría principio 5 y generaría pérdida de datos. |
| RNF-5 acotado a creación y devoluciones; confirmación exenta | El horario 9:00–18:00 (lun–vie) solo rige para transacciones de biblioteca; la confirmación de reserva notificada tiene plazo continuo (RNF-6). | Aplicar RNF-5 a confirmación: contradice RNF-6 y generaría conflictos de horario. |
| RNF-7 generalizado a cualquier día no hábil | El plazo de recogida se extiende si cae en sábado, domingo o festivo → 18:00 siguiente día hábil, no solo viernes. | Extensión solo si cae en viernes: dejaría fuera sábados y domingos. |

## 7. Estrategia de tests con node --test

Archivo de tests: `reservas.test.js`

Tests unitarios para funciones puras (sin DOM, sin navegador):

| Test | Función | Casos de prueba | RF/CL cubierto |
|------|---------|-----------------|----------------|
| `test verificarReservaDuplicada sin reserva` | verificarReservaDuplicada | Sin reservas → duplicado=false | RF-10, CL-1 |
| `test verificarReservaDuplicada con reserva vigente` | verificarReservaDuplicada | Reserva vigente del libro → duplicado=true, motivo="ya tiene reserva" | RF-10, CL-2 |
| `test verificarReservaDuplicada en lista de espera` | verificarReservaDuplicada | Usuario en lista del libro → duplicado=true, motivo="ya en lista de espera" | RF-10, CL-3 |
| `test verificarReservaDuplicada libro distinto` | verificarReservaDuplicada | Reserva de otro libro → duplicado=false (CL-1) | CL-1 |
| `test verificarReservaDuplicada reserva cancelada` | verificarReservaDuplicada | Reserva cancelada del libro → duplicado=false | CL-7 |
| `test crearReserva directa` | crearReserva | Tipo "directa" → reserva estado "activa" al instante | RF-8, CL-19 |
| `test crearReserva lista de espera` | crearReserva | Tipo "lista-espera" → reserva estado "pendiente", une a lista | RF-8, CL-3 |
| `test crearReserva bloquea duplicado` | crearReserva | Duplicado → error, no crea reserva | RF-10, CL-2, CL-7 |
| `test unirAListaEspera orden FIFO` | unirAListaEspera | Dos usuarios → primero es el primero en llegar | RF-8, CL-4 |
| `test obtenerPrimeroEnListaEspera` | obtenerPrimeroEnListaEspera | Con lista → primer usuario; sin lista → null | RF-8, RF-9, CL-4, CL-6 |
| `test notificarDisponibilidad` | notificarDisponibilidad | Genera notificación con fecha y estado "enviada" | RF-9 |
| `test calcularFechaLimiteConfirmacion` | calcularFechaLimiteConfirmacion | ahora + 24h | RF-8, RNF-6 |
| `test confirmarReserva` | confirmarReserva | Estado pasa a "confirmada", calcula fechaLimiteRecogera | RF-8, CL-8 |
| `test procesarNoConfirmacion con expiración` | procesarNoConfirmacion | Plazo vencido → reserva "expirada", ofrece al siguiente | RF-8, CL-6, CL-10 |
| `test procesarNoConfirmacion sin expiración` | procesarNoConfirmacion | Plazo vigente → no expira | RF-8, CL-6 |
| `test cancelarReserva con lista de espera` | cancelarReserva | Cancela + ofrece al siguiente con notificación | RF-8, RF-9, CL-4, CL-11 |
| `test cancelarReserva sin lista de espera` | cancelarReserva | Cancela, sin siguiente (libro disponible) | CL-5, CL-11 |
| `test calcularFechaLimiteRecogera lunes` | calcularFechaLimiteRecogera | Confirmación lunes → límite martes 24h | CL-9 |
| `test calcularFechaLimiteRecogera viernes` | calcularFechaLimiteRecogera | Confirmación viernes → extiende a lunes 18:00 | CL-9, RNF-7 |
| `test calcularFechaLimiteRecogera sábado` | calcularFechaLimiteRecogera | Confirmación sábado → extiende a lunes 18:00 | CL-9, RNF-7 |
| `test esDiaHábil lunes a viernes` | esDiaHábil | Lunes a viernes → true | CL-9 |
| `test esDiaHábil fin de semana` | esDiaHábil | Sábado y domingo → false | CL-9 |
| `test formatoErrorReserva duplicado reserva` | formatoErrorReserva | motivo="ya tiene reserva" → mensaje en español | RF-10, CL-2 |
| `test formatoErrorReserva duplicado lista` | formatoErrorReserva | motivo="ya en lista de espera" → mensaje en español | RF-10, CL-3 |
| `test formatoErrorReserva sin duplicado` | formatoErrorReserva | duplicado=false → "" (vacío) | RF-10 |
| `test esFechaHábil con festivos` | esFechaHábil | Festivo → false; fecha hábil → true | CL-9 |
| `test esFechaHábil sin festivos` | esFechaHábil | Fecha normal → true | CL-9 |

Comando de ejecución: `node --test reservas.test.js`

Los tests se ejecutan con `node --test` (builtin de Node.js, sin dependencias externas, compatible con principio 4 de la constitucion). Las funciones puras se exportan con patrón condicional para funcionar tanto en navegador como en Node.js.

## 8. Relación RF por sección

| Sección del plan | RF cubiertos |
|------------------|--------------|
| Funciones puras (T1-T14) | RF-8, RF-9, RF-10, CL-1 a CL-13 |
| Interfaz y renderizado (T15-T21) | RF-8, RF-9, RF-10, RNF-3 |
| Decisiones técnicas | Todas las RF (justificando diseño) |
| Estrategia de tests | Todas las RF (verificación coverage) |
