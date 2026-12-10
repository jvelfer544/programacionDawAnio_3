# MEMORY.md - Contexto de la sesion

## Proyecto
Aplicacion web para la biblioteca del instituto, gestion de prestamos de libros y materiales (portatiles, salas, impresoras 3D).

## Estado actual
Se han creado los 5 archivos base:
- index.html - Estructura con 4 secciones: registrar alumno, catalogo con busqueda/filtro, registrar prestamo, registrar devolucion + historial
- styles.css - Estilos responsivos para movil (375px) y desktop
- app.js - Logica completa: localStorage, formularios, validaciones, calculos de multas
- AGENTS.md - Guia para futuras sesiones con reglas criticas y flows
- MEMORY.md - Contexto acumulado de la sesion

## Reglas criticas (de AGENTS.md)
- Fines de semana y festivos prohibidos para prestamos/devoluciones
- Horario 9:00-18:00 hora local
- Multa de 1 euro por dia de retraso (dias habiles)
- Fecha local, nunca UTC

## Flows implementados
1. Registrar alumno: Campos nombre, apellidos, telefono, DNI -> guardar en localStorage clave alumnos
2. Catalogo y busqueda: Input de busqueda + select de filtro por tipo, renderiza lista de articulos con estado
3. Registrar prestamo: Seleccionar articulo y alumno + fecha habil (lunes-viernes), validar que articulo este disponible, guardar en localStorage clave biblioteca-prestamos, actualizar estado articulo a prestado
4. Registrar devolucion: Seleccionar prestamo activo, calcular dias habiles de retraso, mostrar multa si corresponde, cambiar articulo a disponible, mover prestamo al historial

## Datos de prueba (hardcodeados en app.js)
5 articulos iniciales: Cien aÃ±os de soledad (LIB-001), Don Quijote de la Mancha (LIB-002), Portatil HP (PT-001), Sala de estudio A (SAL-001), Impresora 3D (IMP-001)

## Fase SDD: 001-heat-map

### Clarificacion (completada)
Se resolvieron 5 dudas abiertas y 3 contradicciones detectadas en revision QA:
1. Dias habiles: solo lunes a viernes (5 dias), no todos los dias de la semana.
2. Umbrales de intensidad: 0=0, 1=1, 2=2-3, 3=4-5, 4=6+ prestamos.
3. Mapa siempre se muestra, con celdas vacias y mensaje cuando no hay datos.
4. Interaccion: hover en desktop, clic en movil.
5. Fecha de referencia: fecha de prestamo (no de devolucion).

### Spec actualizada
- 20 celdas (4 semanas x 5 dias habiles) en lugar de 28.
- RF-7 actualizado: solo dias habiles.
- CL-6 y CL-7 aÃ±adidos (prestamos invalidos, limite de 4 semanas).
- Dudas abiertas resueltas.

### Plan actualizado
- calcularDiasMapa retorna 20 dias.
- obtenerNivelIntensidad con nuevos umbrales.
- esDiaHabil aÃ±adida como funcion pura.
- 32 tests en heat-map.test.js (todos en rojo).

### Tareas actualizadas
- 16 tareas en 4 fases.
- T1 completada (tests en rojo).
- T2-T16 pendientes.

### Siguiente paso
Implementar T2: obtenerNivelIntensidad(conteo) con los umbrales clarificados.


## Constitucion actualizada
- Revisada y aprobada por el usuario.
- Copiada a docs/constitution.md (ubicacion estandar del flujo SDD).
- Cambios: Principio 2 ahora menciona specs/NNN-nombre/. Principio 3 clarifica que son funciones de calculo puro. Principio 4 menciona node --test. Principio 5 especifica clave biblioteca-prestamos.

## Fase SDD: 002-diario-estudio (Diario de Estudio — Reservas con lista de espera)

### Clarificacion (completada - 5 preguntas)
1. Libro disponible sin lista de espera → Opcion A: disponible para reserva directa.
2. Duplicados → Opcion B: varios libros diferentes permitidos, no dos del mismo libro.
3. Cancelar con lista de espera → Opcion A: ofrecer al siguiente (email + 24h).
4. 24h confirmacion → Opcion A: corridas (sin considerar fines de semana ni horario).
5. Confirmar reserva → Opcion B: estado "confirmada" (no activa), 24h para recoger, fin de semana/festivo → extender a 18:00 siguiente día hábil.

### Spec creada y QA revisada (specs/002-diario-estudio/spec.md)
- RF-8: Plazo de confirmacion (24h corridas, ofrecer al siguiente si no confirma).
- RF-9: Notificaciones (generar y registrar email; envío real fuera de alcance).
- RF-10: Reservas duplicadas (error + bloqueo si ya tiene reserva vigente o esta en lista).
- RNF-5 acotado: límite horario 9:00-18:00 (lun-vie) solo para creación de reservas y devoluciones; confirmación exenta.
- RNF-7 generalizado: plazo recogida 24h; si límite cae en fin de semana/festivo → extender a 18:00 siguiente día hábil.
- CL-1 a CL-13 cubiertos (se añadieron CL-10, CL-11, CL-12).
- Dudas abiertas: todas respondidas en el apartado "Aclaraciones adicionales" de la spec.

### Plan creado y alineado (specs/002-diario-estudio/plan.md)
- Modelo de datos: Reserva {id, usuarioId, libroId, tipo, estado, fechas, notificaciones}, ListaEspera {libroId, usuarios[] (FIFO)}.
- 14 funciones puras: verificarReservaDuplicada, crearReserva, unirAListaEspera, obtenerPrimeroEnListaEspera, notificarDisponibilidad, calcularFechaLimiteConfirmacion, confirmarReserva, procesarNoConfirmacion, cancelarReserva, calcularFechaLimiteRecogera, esDiaHábil, esFechaHábil, formatoErrorReserva, obtenerFestivos.
- 24 tests en reservas.test.js (todos en rojo, esperados al iniciar).

### Tareas creadas y alineadas (specs/002-diario-estudio/tasks.md)
- 24 tareas en 4 fases (Fase 1: logica pura T1-T14, Fase 2: interfaz T15-T17, Fase 3: renderizado T18-T21, Fase 4: doc/verificacion T22-T24).
- Todas pendientes; T1-T2 crearán esqueleto tests (rojo) y T24 los dejará verdes (lógica pura).

## Fase SDD: 003-menu-biblioteca (Menú Principal de Biblioteca)

### Spec creada (specs/003-menu-biblioteca/spec.md)
- RF-1: Menú de navegación principal con 4 opciones.
- RF-2: Acceso al registro de alumnos.
- RF-3: Acceso al catálogo y registro de prestamos.
- RF-4: Acceso al registro de devoluciones.
- RNF-3: Interfaz usable en móvil y desktop.
- CL-1 a CL-5 cubiertos.
- Dudas abiertas: 3 marcadas [NECESITA ACLARACIÓN].

### Plan creado y alineado (specs/003-menu-biblioteca/plan.md)
- Modelo de datos: estructura {alumnos, articulos, prestamos, devoluciones} en localStorage.
- 8 funciones puras: validarFechaHabil, validarHorario, calcularDiasRetraso, calcularMulta, buscarArticuloPorCodigo, buscarAlumnoPorDni, mostrarMensajeError, navegarA.
- 15 tareas en 4 fases (Fase 1: lógica pura T1-T8, Fase 2: interfaz T9-T11, Fase 3: conexión T12-T13, Fase 4: doc/verificación T14-T15).
- T1-T8 tests en rojo inicialmente, T9-T14 progreso hacia verde.

### Tareas creadas y alineadas (specs/003-menu-biblioteca/tasks.md)
- 15 tareas en 4 fases (Fase 1: lógica pura T1-T8, Fase 2: interfaz T9-T11, Fase 3: renderizado T12-T13, Fase 4: doc/verificación T14-T15).
- Todas pendientes.

### Siguiente paso
Todas las modificaciones completadas: botones 5px más grandes con efecto elevar y cursor mano, nuevo menú "Historial de Prestamos", y sistema de import/export CSV en catálogo. 14/14 tests menu-biblioteca.test.js verdes. Proximo: Verificar funcionamiento completo en navegador (T9-T11) y actualizar AGENTS.md.

