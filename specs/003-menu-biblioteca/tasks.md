# Tareas: Menú Principal de Biblioteca - Gestión de Alumnos, Prestamos y Catálogo

## Fase 1: Lógica pura (sin DOM, testeable con node --test)

- [x] **T1. Crear `menu-biblioteca.test.js` con esqueleto de tests** — RF: Todos (CUBIERTO)
  Hecho cuando: el archivo existe con `require` de las funciones y 14/14 tests verdes (pass 14, fail 0) después de implementar las funciones puras en `app.js`.

- [x] **T2. Implementar `validarFechaHabil(fecha)`** — RF: RNF-5, CL-1
  Hecho cuando: retorna true para lunes a viernes, false para sábado y domingo.
  **Realizado:** Implementado en `app.js` y testeado con 2 tests verdes.

- [x] **T3. Implementar `validarHorario(hora)`** — RF: RNF-5
  Hecho cuando: retorna true para horas entre 9:00 y 18:00, false en otro caso.
  **Realizado:** Implementado en `app.js` y testeado con 2 tests verdes.

- [x] **T4. Implementar `calcularDiasRetraso(fechaPrestamo, fechaDevolucionReal)`** — RF: RF-4, CL-1
  Hecho cuando: cuenta días hábiles entre dos fechas (excluye fines de semana).
  **Realizado:** Implementado en `app.js` y testeado con 2 tests verdes.

- [x] **T5. Implementar `calcularMulta(diasRetraso)`** — RF: RF-4
  Hecho cuando: retorna monto en euros (1€ por día de retraso).
  **Realizado:** Implementado en `app.js` y testeado con 2 tests verdes.

- [x] **T6. Implementar `buscarArticuloPorCodigo(codigo, articulos)`** — RF: RF-3
  Hecho cuando: retorna el objeto artículo si encuentra el código, o null si no existe.
  **Realizado:** Implementado en `app.js` y testeado con 2 tests verdes.

- [x] **T7. Implementar `buscarAlumnoPorDni(dni, alumnos)`** — RF: RF-2
  Hecho cuando: retorna el objeto alumno si encuentra el DNI, o null si no existe.
  **Realizado:** Implementado en `app.js` y testeado con 2 tests verdes.

- [x] **T8. Implementar `mostrarMensajeError(mensaje)`** — RF: RF-1, RF-2, RF-3, RF-4
  Hecho cuando: muestra el mensaje en la interfaz y lo oculta después de 5 segundos.
  **Realizado:** Implementado en `app.js` y testeado con 2 tests verdes (DOM).

- [x] **T8. Implementar funciones de navegación en `app.js`** — RF: RF-1, RF-2, RF-3, RF-4
  Hecho cuando: al hacer clic en cada opción del menú, se muestra la sección correspondiente y se ocultan las demás.
  **Realizado:** Event listeners agregados en DOMContentLoaded para botones .boton-menu con atributo data-seccion. Función navegarA() conectada. Estructura HTML actualizada en index.html.

- [x] **T9. Implementar estilos mejorados y tamaños de botones** — RNF-3
  Hecho cuando: botones tienen 5px más de padding, efecto hover elevate y cursor tipo hand.
  **Realizado:** CSS .boton-menu con padding aumentado, transform: translateY(-3px) en hover, cursor: pointer.

- [x] **T10. Agregar nuevo menú "Historial de Prestamos"** — RF: RF-1
  Hecho cuando: se agregó un 6to botón al menú principal con data-seccion="seccion-historial" y sección correspondiente en index.html.
  **Realizado:** Nuevo botón "Historial de Prestamos" en el menú + sección seccion-historial en el main.

- [x] **T11. Implementar sistema import/export CSV en catálogo** — RF: RF-3, RNF-2
  Hecho cuando: funcionalidad de exportarCSV() y importarCSV() en app.js, con botones en el header del catálogo.
  **Realizado:** Funciones addEventListener en catalog section, parsing CSV simple, validación de códigos únicos, actualización UI.

- [ ] **T9. Probar en navegador (móvil 375px y desktop)** — RNF-1, RNF-2, RNF-3
  Hecho cuando: el menú se navega correctamente, los formularios validan fechas y horarios.

- [ ] **T10. Actualizar `AGENTS.md` con la nueva funcionalidad** — RF: Todos
  Hecho cuando: `AGENTS.md` documenta el menú principal, sus reglas de navegación y cómo probarlo.

- [ ] **T11. Verificar manualmente en navegador** — RNF-1, RNF-2, RNF-3
  Hecho cuando: tests de integración en navegador exitosos.

## Fase 2: Interfaz y navegación (HTML + CSS)

- [ ] **T9. Probar en navegador (móvil 375px y desktop)** — RNF-1, RNF-2, RNF-3
  Hecho cuando: el menú se navega correctamente, los formularios validan fechas y horarios.

- [ ] **T10. Actualizar `AGENTS.md` con la nueva funcionalidad** — RF: Todos
  Hecho cuando: `AGENTS.md` documenta el menú principal, sus reglas de navegación y cómo probarlo.

- [ ] **T11. Verificar manualmente en navegador** — RNF-1, RNF-2, RNF-3
  Hecho cuando: tests de integración en navegador exitosos.

## Fase 3: Documentación y verificación

- [ ] **T11. Actualizar `AGENTS.md` con la nueva funcionalidad** — RF: Todos
  Hecho cuando: `AGENTS.md` documenta el menú principal, sus reglas de navegación y cómo probarlo.

- [ ] **T11. Verificar manualmente en navegador** — RNF-1, RNF-2, RNF-3
  Hecho cuando: tests de integración en navegador exitosos.