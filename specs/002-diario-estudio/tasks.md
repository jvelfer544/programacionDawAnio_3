# Tareas: Diario de Estudio — Gestión de Reservas con Lista de Espera

## Fase 1: Lógica pura (sin DOM)

- [ ] **T1. Crear `reservas.test.js` con esqueleto de tests** — RF: Todos (CUBIERTO)
  Hecho cuando: el archivo existe con `require` de las funciones y todos los tests fallan (red).

- [x] **T2. Implementar `verificarReservaDuplicada(usuarioId, libroId, reservas, listas)`** — RF: RF-10, CL-2, CL-3, CL-7
  Hecho cuando: devuelve `{duplicado: false, motivo: ""}` sin reservas; `{duplicado: true, motivo: "ya tiene reserva"}` con reserva vigente; `{duplicado: true, motivo: "ya en lista de espera"}` con usuario en lista.

- [ ] **T3. Implementar `crearReserva(usuarioId, libroId, tipo, reservas, listas)`** — RF: RF-8, RF-10, CL-1, CL-5, CL-19
  Hecho cuando: crea reserva directa (estado "activa" al instante) y reserva de lista de espera (estado "pendiente"); bloquea duplicados con error.

- [ ] **T4. Implementar `unirAListaEspera(usuarioId, libroId, listas)`** — RF: RF-8, CL-3
  Hecho cuando: añade usuario al final de la lista de espera (FIFO); si no existe lista, la crea y la añade al arrays listas.

- [ ] **T5. Implementar `obtenerPrimeroEnListaEspera(libroId, listas)`** — RF: RF-8, RF-9, CL-4, CL-6
  Hecho cuando: devuelve el usuarioId del primer elemento de la lista (orden FIFO) o null si la lista está vacía.

- [ ] **T6. Implementar `notificarDisponibilidad(usuarioId, libroId, ahora)`** — RF: RF-9
  Hecho cuando: genera y retorna objeto notificación `{fecha, tipo: "disponibilidad", estado: "enviada", usuarioId, libroId}`.

- [ ] **T7. Implementar `calcularFechaLimiteConfirmacion(ahora)`** — RF: RF-8, RNF-6
  Hecho cuando: retorna Date con 24 horas corridas añadidas (incluye fines de semana y festivos).

- [ ] **T8. Implementar `confirmarReserva(reserva, ahora)`** — RF: RF-8, CL-8
  Hecho cuando: cambia estado a "confirmada", calcula `fechaLimiteRecogera` mediante `calcularFechaLimiteRecogera`.

- [ ] **T9. Implementar `procesarNoConfirmacion(libroId, ahora, listas, reservas)`** — RF: RF-8, CL-6, CL-10
  Hecho cuando: si la reserva está pendiente y venció su límite ( `fechaLimiteConfirmacion < ahora` ), la marca como "expirada" y retorna `{siguiente: usuarioId, notificacion}`; si no hay siguiente, retorna null.

- [ ] **T10. Implementar `cancelarReserva(reserva, listas)`** — RF: RF-8, RF-9, CL-4, CL-11
  Hecho cuando: cambia estado a "cancelada"; si hay usuario en lista de espera del libro, retorna `{reserva, siguiente: usuarioId, notificacion}`; si no, retorna `{reserva, siguiente: null, notificacion: null}`.

- [ ] **T11. Implementar `calcularFechaLimiteRecogera(fechaConfirmacion, ahora, festivos)`** — RF: CL-9, RNF-7
  Hecho cuando: retorna Date 24h después; si cae en fin de semana o festivo, se extiende a 18:00 del siguiente día hábil.

- [ ] **T12. Implementar `esDiaHábil(fecha)`** — RF: CL-9
  Hecho cuando: retorna true para lunes a viernes, false para sábado y domingo.

- [ ] **T13. Implementar `esFechaHábil(fecha, festivos)`** — RF: CL-9
  Hecho cuando: retorna true si la fecha es hábil (lun-vie y no festivo), false si es fin de semana o festivo.

- [ ] **T14. Implementar `formatoErrorReserva(duplicado)`** — RF: RF-10, CL-2, CL-3, CL-7
  Hecho cuando: retorna "Ya tiene este libro reservado. No puede reservarlo de nuevo." si motivo="ya tiene reserva"; retorna "Ya está en la lista de espera de este libro." si motivo="ya en lista de espera"; retorna "" si duplicado=false.

## Fase 2: Interfaz (HTML + CSS)

- [ ] **T15. Añadir sección de reserva y lista de espera en `index.html`** — RF: RF-8, RF-10, RNF-3
  Hecho cuando: existe un formulario para reservar un libro (directa o lista de espera) con campos obligatorios y un contenedor para mostrar la lista de espera.

- [ ] **T16. Añadir sección de notificaciones y confirmación en `index.html`** — RF: RF-8, RF-9
  Hecho cuando: existe un panel de notificaciones que muestra el mensaje de disponibilidad, el plazo de 24h y un botón de confirmar.

- [ ] **T17. Añadir estilos CSS para formularios, lista de espera, mensajes de error y estados** — RF: RNF-3
  Hecho cuando: los formularios, listas y mensajes se muestran correctamente en móvil (375px) y desktop; los colores y estilos coinciden con la spec.

## Fase 3: Renderizado (conexión lógica-interfaz)

- [ ] **T18. Implementar función de renderizado de reserva en `app.js`** — RF: RF-8, RF-10, CL-1 a CL-7, CL-19
  Hecho cuando: al intentar reservar, verifica duplicados, muestra mensaje de error o registra la reserva según sea directa o de lista de espera.

- [ ] **T19. Implementar función de renderizado de lista de espera y notificaciones** — RF: RF-8, RF-9, CL-4, CL-6, CL-11
  Hecho cuando: al liberar un libro (devolución o cancelación), notifica al primero de la lista y muestra el plazo de 24h para confirmar.

- [ ] **T20. Implementar función de renderizado de cancelación y recogida** — RF: RF-8, CL-4, CL-8, CL-9, CL-11
  Hecho cuando: cancelar ofrece al siguiente; confirmar muestra plazo de recogida extendido a día hábil si aplica; recoger pasa ejemplar a préstamo y reserva a completada.

- [ ] **T21. Conectar renderizado al ciclo de vida (carga inicial, nuevo préstamo, devolución)** — RF: RF-8, RF-9, RF-10
  Hecho cuando: el sistema actualiza reservas y listas automáticamente al registrar préstamos o devoluciones; los estados se mantienen coherentes.

## Fase 4: Documentación y verificación

- [ ] **T22. Actualizar `AGENTS.md` con la nueva funcionalidad** — RF: Todos
  Hecho cuando: `AGENTS.md` documenta el Diario de Estudio, sus reglas (24h, viernes→lunes/día hábil, duplicados) y cómo probarlo.

- [ ] **T23. Verificación manual en navegador (móvil 375px y desktop)** — RNF-1, RNF-2, RNF-3
  Hecho cuando: reservas, listas de espera, notificaciones y cancelaciones funcionan sin internet, en móvil 375px, con fechas locales.

- [ ] **T24. Ejecutar `node --test reservas.test.js` y corregir tests en rojo** — RF: Todos
  Hecho cuando: todos los tests de lógica pura pasan (verde); los tests de integración/ interfaz que fallen son exclusivamente por pending de UI y no por lógica.
