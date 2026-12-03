# Spec: Diario de Estudio — Gestión de Reservas con Lista de Espera

## 1. Contexto y objetivo

La biblioteca del instituto permite a los alumnos reservar libros y materiales escolares. Cuando un libro no está disponible (está prestado o reservado por otro alumno), el alumno interesado puede unirse a una **lista de espera**. Una vez que el libro queda disponible, se notifica al primer alumno de la lista, quien dispone de un plazo limitado para confirmar y, posteriormente, para recoger el material.

El objetivo de esta funcionalidad es gestionar el flujo completo de reserva con lista de espera: notificación, plazo de confirmación, oferta al siguiente usuario en caso de no confirmación, prevención de duplicados y gestión de cancelaciones con usuarios en espera.

## 2. Usuarios

| Usuario | Rol en esta funcionalidad |
|---------|---------------------------|
| Alumno | Puede reservar un libro disponible, unirse a una lista de espera, confirmar una reserva notificada, cancelar una reserva y recoger el libro. |
| Bibliotecario (implícito) | Gestiona el catálogo, marca libros como disponibles o prestados, y supervisa las reservas activas y la lista de espera. |

## 3. Historias de usuario

- **HU-1** Como alumno, quiero reservar un libro disponible para que quede asignado a mi nombre y pueda recogerlo más tarde.
- **HU-2** Como alumno, quiero unirme a la lista de espera de un libro no disponible para ser notificado cuando quede libre.
- **HU-3** Como alumno en lista de espera, quiero recibir una notificación por correo electrónico cuando el libro quede disponible para mí.
- **HU-4** Como alumno notificado, quiero disponer de 24 horas para confirmar la reserva antes de que se ofrezca al siguiente alumno de la lista.
- **HU-5** Como alumno, quiero que el sistema me impida reservar el mismo libro dos veces para evitar duplicados.
- **HU-6** Como alumno, quiero cancelar una reserva y que, si hay usuarios en lista de espera, el libro se les ofrezca en orden.
- **HU-7** Como alumno que ha confirmado una reserva, quiero disponer de 24 horas para recoger el libro (prorrogables al siguiente día hábil o no festivo si el plazo cae fuera del horario hábil).

## 4. Requisitos funcionales

### RF-8. Plazo de confirmación

**Descripción:** El sistema deberá mantener la reserva pendiente de confirmación durante un plazo de 24 horas.

**Criterios de aceptación (EARS):**
- Cuando un usuario reciba una notificación de disponibilidad, el sistema deberá mantener la reserva pendiente durante 24 horas corridas.
- Si el usuario no confirma la reserva antes de que finalicen las 24 horas, el sistema deberá ofrecer la reserva al siguiente usuario de la lista de espera.

### RF-9. Notificaciones

**Descripción:** El sistema deberá generar y registrar notificaciones por correo electrónico para informar al usuario sobre el estado de sus reservas y listas de espera.

**Criterios de aceptación (EARS):**
- Cuando un libro quede disponible para el primer usuario de la lista de espera, el sistema deberá generar y registrar una notificación por correo electrónico.
- Cuando un usuario cancele una reserva y existan usuarios en lista de espera, el sistema deberá generar y registrar una notificación por correo electrónico al siguiente usuario de la lista.
- *(Nota: el envío real de correo electrónico queda fuera de alcance para esta versión; el sistema registra la notificación lista para enviar.)*

### RF-10. Gestión de reservas duplicadas

**Descripción:** El sistema deberá evitar reservas duplicadas del mismo libro para un mismo usuario.

**Criterios de aceptación (EARS):**
- Cuando un usuario intente reservar un libro que ya tiene reservado o para el que ya se encuentra en lista de espera, el sistema deberá mostrar un mensaje de error e impedir la operación.

## 5. Requisitos no funcionales

| ID | Descripción |
|----|-------------|
| RNF-1 | La aplicación funciona sin servidor ni conexión a internet (abre con doble clic en `index.html`). |
| RNF-2 | Todos los datos se persisten en `localStorage` bajo la clave `biblioteca-prestamos`. |
| RNF-3 | La interfaz es usable en móvil (375 px) y desktop. |
| RNF-4 | Todas las fechas y horas se manejan en hora local del navegador, nunca en UTC. |
| RNF-5 | Las operaciones de reserva (creación) y devolución solo son válidas entre las 9:00 y las 18:00, de lunes a viernes (no fines de semana ni festivos). **La confirmación de una reserva notificada está exenta de este límite y se rige por el plazo continuo de 24 h (RNF-6).** |
| RNF-6 | El plazo de 24 horas para confirmar es continuo (incluye fines de semana y festivos). |
| RNF-7 | El plazo de 24 horas para recoger el libro es continuo. Si la fecha límite cae en sábado, domingo o día festivo, se extiende a las 18:00 del siguiente día hábil. |

## 6. Casos límite

| ID | Caso límite | Comportamiento esperado |
|----|-------------|------------------------|
| CL-1 | Un usuario intenta crear una reserva de un libro diferente mientras ya tiene una reserva activa de otro libro. | Se permite (no es duplicado del mismo libro). |
| CL-2 | Un usuario intenta reservar un libro que ya tiene reservado. | El sistema muestra un mensaje de error e impide la operación (RF-10). |
| CL-3 | Un usuario intenta unirse a la lista de espera de un libro para el que ya está en lista. | El sistema muestra un mensaje de error e impide la operación (RF-10). |
| CL-4 | Un usuario cancela una reserva mientras existen usuarios en lista de espera. | Se le ofrece el libro al siguiente usuario de la lista (notificación por email + 24 h para confirmar, RF-8 y RF-9). |
| CL-5 | Un libro queda disponible y no hay usuarios en lista de espera. | El libro queda disponible para reserva directa de cualquier usuario. |
| CL-6 | Un usuario no confirma la reserva en un plazo de 24 horas desde la notificación. | El sistema ofrece la reserva al siguiente usuario de la lista de espera (RF-8). |
| CL-7 | Un usuario intenta reservar varias veces el mismo libro. | El sistema bloquea la segunda y posteriores reservas con mensaje de error (RF-10). |
| CL-8 | Un usuario confirma la reserva dentro de las 24 h. | La reserva pasa a estado "confirmada" (no activa); el usuario tiene 24 h para recoger el libro. |
| CL-9 | El plazo de 24 h para recoger el libro incluye un fin de semana o festivo. | El plazo se extiende a las 18:00 del siguiente día hábil. |
| CL-10 | Un usuario confirma la reserva pero no la recoge en el plazo. | La reserva pasa a estado "caducada", el ejemplar vuelve a disponible y, si hay lista de espera, se ofrece al siguiente. |
| CL-11 | Un usuario abandona voluntariamente la lista de espera. | Se retira de la cola; el resto reordena automáticamente y el primer pasa a primera posición. |
| CL-12 | Un usuario está en la lista de espera de varios libros a la vez. | Está permitido; no es bloqueado por RF-10 (solo impide dos reservas del mismo libro). |
| CL-13 | Una reserva notificada expira y se ofrece al siguiente, quien tampoco confirma. | El proceso se repite para el siguiente de la cola hasta que la lista quede vacía; entonces el libro queda disponible (CL-5). |

## 7. Fuera de alcance

- Envío real de correos electrónicos (la notificación se registra en el sistema como lista para enviar; el envío efectivo de email queda para una versión futura).
- Gestión de devoluciones y cálculo de multas por retraso (pertenece al flujo de préstamos existente).
- Historial de reservas pasadas por alumno.
- Filtros avanzados o búsqueda en el catálogo de reservas.
- Notificaciones push o SMS (solo correo electrónico).
- Funcionalidades que requieran dependencias externas o servidores.

## 8. Criterios de finalización

- Un alumno puede reservar un libro disponible y el sistema registra la reserva.
- Un alumno puede unirse a la lista de espera de un libro no disponible.
- Cuando un libro queda disponible, el primer usuario de la lista de espera recibe una notificación por email (registrada).
- El usuario notificado dispone de 24 horas para confirmar; si no lo hace, se ofrece al siguiente de la lista.
- El sistema impide que un usuario reserve dos veces el mismo libro (mensaje de error + bloqueo).
- Al cancelar una reserva con lista de espera, el siguiente usuario es notificado y dispone de 24 h para confirmar.
- Si no hay usuarios en lista de espera, el libro queda disponible para reserva directa.
- Una reserva confirmada (dentro de las 24 h) permite al usuario recoger el libro en un plazo de 24 h, extendido al siguiente día hábil si el plazo cae en fin de semana o festivo.
- Si el usuario no recoge el libro en el plazo, la reserva caduca y el ejemplar vuelve a disponible.

## 9. Dudas abiertas

| # | Pregunta | Estado |
|---|----------|--------|
| 1 | ¿Cuál es el estado exacto de una reserva tras la confirmación (ej. "confirmada", "pendiente_recogida") y cuándo pasa a "activa"? | **[RESPONDIDA]** Estado "confirmada" (no activa); pasa a "activa" solo tras la recogida del libro. Si no se recoge en 24 h, pasa a "caducada". |
| 2 | ¿Qué ocurre si el libro es devuelto antes de que el usuario confirme la reserva notificada? | **[RESPONDIDA]** El libro vuelve a estado "disponible"; la reserva notificada sigue activa y el usuario puede confirmarla si aún está dentro del plazo. Si ya venció el plazo, se sigue el proceso de no confirmación (expirar + ofrecer al siguiente). |
| 3 | ¿Cuánto tiempo permanece un usuario en la lista de espera antes de ser eliminado por inactividad? | **[RESPONDIDA]** No se elimina por inactividad en esta versión. El usuario permanece en la lista hasta que la cancela él mismo (CL-11). |

---

## Aclaraciones adicionales

- **RNF-5 vs RNF-6:** El límite horario 9:00–18:00 de lunes a viernes (RNF-5) se aplica únicamente a la creación de nuevas reservas y al registro de devoluciones. La confirmación de una reserva ya notificada no está sujeta a ese horario; su plazo es de 24 h continuas (RNF-6), permitiendo al usuario confirmar cualquier día dentro de ese período.
- **RNF-7 generalización:** El plazo de 24 h para recoger se extiende no solo si cae en viernes, sino si la fecha límite cae en **cualquier** día no hábil (sábado, domingo o festivo), desplazándose a las 18:00 del siguiente día hábil.
- **Transición reserva → préstamo:** Cuando el usuario recoge el libro (dentro del plazo de recogida), el ejemplar pasa a estado "prestado" y se crea un registro de préstamo con el flujo existente. Si la reserva caduca, el ejemplar vuelve a "disponible" y la reserva se cancela.
- **Confirmación directa vs notificada:** La reserva directa de un libro disponible (sin lista de espera) pasa inmediatamente a estado "activa" sin paso de confirmación ni plazo de 24 h. El plazo de 24 h de recogida empieza desde el momento de la reserva, pero no tiene la fase intermedia de "confirmación" (la reserva ya es activa al instante).
- **Calendario de festivos:** Se mantiene un array constante `FESTIVOS` con las fechas festivas del curso escolar, utilizado por RNF-5 y RNF-7 para determinar qué días son hábiles.