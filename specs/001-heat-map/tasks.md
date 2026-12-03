# Tareas: Mapa de Calor de Prestamos

## Fase 1: Logica pura (sin DOM)

- [x] **T1. Crear heat-map.test.js con esqueleto de tests** â€” RF: Todos (CUBIERTO)
  Hecho cuando: el archivo existe con `require` de las funciones y todos los tests fallan (red).

- [ ] **T2. Implementar `obtenerNivelIntensidad(conteo)` en app.js** â€” RF: RF-2
  Hecho cuando: devuelve 0 para 0, 1 para 1, 2 para 2-3, 3 para 4-5, 4 para 6+.

- [ ] **T3. Implementar `esDiaFuturo(fecha, hoy)`, `estaDentroDelPeriodo(fecha, hoy)` y `esDiaHabil(fecha)`** â€” RF: RF-7, CL-2, CL-3, CL-4, CL-7
  Hecho cuando: los tests de fecha pasan con fechas dentro, fuera, futuras, limite y fines de semana.

- [ ] **T4. Implementar `contarPrestamosPorDia(prestamos, hoy)`** â€” RF: RF-6, CL-2, CL-3, CL-5, CL-6, CL-7
  Hecho cuando: cuenta prestamos por fecha (fecha de prestamo), excluye futuros, antiguos, invalidos y fines de semana; suma mismo dia.

- [ ] **T5. Implementar `calcularDiasMapa(prestamos, hoy)`** â€” RF: RF-1, RF-6, RF-7, CL-1 a CL-7
  Hecho cuando: devuelve array de 20 objetos (4 semanas x 5 dias habiles) con fecha, conteo, nivel y esFuturo.

- [ ] **T6. Implementar `hayPrestamosEnPeriodo(prestamos, hoy)`, `formatearTextoCelda(conteo)` y `obtenerLeyenda()`** â€” RF: RF-3, RF-4, RF-5
  Hecho cuando: los tests de texto y leyenda pasan (leyenda con 5 niveles y rangos 0, 1, 2-3, 4-5, 6+).

- [ ] **T7. Exportar funciones puras con patron condicional para node --test** â€” RF: Todos
  Hecho cuando: `node --test heat-map.test.js` ejecuta todos los tests en verde.

## Fase 2: Interfaz (HTML + CSS)

- [ ] **T8. AÃ±adir seccion del mapa de calor en index.html** â€” RF: RF-1, RF-4, RF-5
  Hecho cuando: existe un contenedor con id `mapa-calor` y un contenedor de leyenda con id `leyenda-mapa-calor`.

- [ ] **T9. AÃ±adir estilos CSS para cuadricula 5x4 y 5 niveles de color** â€” RF: RF-2, RNF-2
  Hecho cuando: las celdas se muestran en cuadricula de 5 columnas y los 5 niveles tienen colores distintos.

- [ ] **T10. AÃ±adir estilos CSS para tooltip y leyenda** â€” RF: RF-3, RF-4
  Hecho cuando: el tooltip aparece al interactuar y la leyenda muestra los 5 niveles con color y etiqueta.

## Fase 3: Renderizado (conexion logica-interfaz)

- [ ] **T11. Implementar funcion de renderizado del mapa en app.js** â€” RF: RF-1, RF-2, RF-3, RF-4, RF-5, RF-7
  Hecho cuando: al cargar la pagina, el mapa muestra 20 celdas con colores segun prestamos y leyenda visible.

- [ ] **T12. Implementar tooltip de interaccion (hover en desktop, clic en movil)** â€” RF: RF-3
  Hecho cuando: al pasar el cursor (desktop) o clicar (movil) una celda, se muestra el numero exacto de prestamos de ese dia.

- [ ] **T13. Implementar mensaje vacio cuando no hay prestamos** â€” RF: RF-5, HU-3
  Hecho cuando: con 0 prestamos en 4 semanas, el mapa se muestra con celdas vacias y mensaje "No hay prestamos en las ultimas 4 semanas".

- [ ] **T14. Conectar renderizado al ciclo de vida (carga inicial y nuevo prestamo)** â€” RF: RF-1 a RF-7
  Hecho cuando: el mapa se actualiza automaticamente al registrar un nuevo prestamo.

## Fase 4: Documentacion y verificacion

- [ ] **T15. Actualizar AGENTS.md con la nueva funcionalidad** â€” RF: Todos
  Hecho cuando: AGENTS.md documenta el mapa de calor, sus reglas y como probarlo.

- [ ] **T16. Verificacion manual en navegador (movil 375px y desktop)** â€” RNF-1, RNF-2, RNF-3
  Hecho cuando: el mapa funciona sin internet, en movil 375px y carga en menos de 1 segundo.
