# Plan: Mapa de Calor de Prestamos

## 1. Archivos creados o modificados

| Archivo | Accion | Responsabilidad | RF cubiertos |
|---------|--------|-----------------|--------------|
| `app.js` | Modificar | Funciones puras de logica del mapa de calor (sin tocar DOM) + funcion de inicializacion que conecta logica con interfaz | RF-1, RF-2, RF-3, RF-5, RF-6, RF-7 |
| `index.html` | Modificar | Seccion del mapa de calor con contenedor de cuadricula y leyenda | RF-1, RF-4, RF-5 |
| `styles.css` | Modificar | Estilos de la cuadricula (5x4), 5 niveles de color, leyenda, tooltip | RF-2, RF-3, RF-4, RNF-2 |
| `AGENTS.md` | Modificar | Documentar la nueva funcionalidad (principio 2 de la constitucion) | Todos |
| `heat-map.test.js` | Crear | Tests unitarios con node --test para funciones puras | Todos |

Nota sobre principio 3 de la constitucion ("app.js nunca toca el DOM"): las funciones puras de calculo del mapa de calor no tocan el DOM. La pintura en la interfaz se delega a una funcion de renderizado separada que recibe los datos ya calculados. Esta separacion permite testear la logica con node --test sin entorno DOM.

## 2. Funciones puras de logica (con "hoy" como parametro)

Todas las funciones reciben `hoy` (Date) como parametro para facilitar testing y evitar dependencia del reloj del sistema.

| Funcion | Parametros | Retorno | RF cubierto | Descripcion |
|---------|-----------|---------|-------------|-------------|
| `calcularDiasMapa(prestamos, hoy)` | Array de prestamos, Date hoy | Array de 20 objetos `{ fecha: string (YYYY-MM-DD), conteo: number, nivel: number (0-4), esFuturo: boolean }` | RF-1, RF-6, RF-7, CL-1 a CL-7 | Calcula los 20 dias habiles de las ultimas 4 semanas (hoy incluido si es habil, excluyendo fines de semana) con conteo de prestamos por dia y nivel de intensidad |
| `obtenerNivelIntensidad(conteo)` | number conteo | number (0-4) | RF-2 | Mapea un conteo de prestamos a un nivel de intensidad segun umbrales: 0=0, 1=1, 2=2-3, 3=4-5, 4=6+ |
| `contarPrestamosPorDia(prestamos, hoy)` | Array de prestamos, Date hoy | Objeto `{ [fecha]: number }` | RF-6, CL-2, CL-3, CL-5, CL-6, CL-7 | Cuenta prestamos por fecha (fecha de prestamo), excluyendo futuros, anteriores a 4 semanas, e invalidos |
| `hayPrestamosEnPeriodo(prestamos, hoy)` | Array de prestamos, Date hoy | boolean | RF-5 | Indica si existe al menos un prestamo en las ultimas 4 semanas |
| `esDiaFuturo(fecha, hoy)` | string fecha (YYYY-MM-DD), Date hoy | boolean | CL-4 | Indica si la fecha es posterior a hoy |
| `estaDentroDelPeriodo(fecha, hoy)` | string fecha (YYYY-MM-DD), Date hoy | boolean | CL-3, CL-7 | Indica si la fecha esta dentro de las ultimas 4 semanas calendario (inclusive) |
| `esDiaHabil(fecha)` | string fecha (YYYY-MM-DD) | boolean | RF-7 | Indica si la fecha es lunes a viernes |
| `formatearTextoCelda(conteo)` | number conteo | string | RF-3 | Devuelve el texto a mostrar al interactuar (ej: "3 prestamos") |
| `obtenerLeyenda()` | (sin parametros) | Array de `{ nivel: number, etiqueta: string, color: string }` | RF-4 | Devuelve los 5 niveles con su etiqueta y color para la leyenda |

## 3. Algoritmo del mapa en pseudocodigo

```
FUNCION calcularDiasMapa(prestamos, hoy):
  fechaInicio = hoy - 27 dias  // 28 dias calendario atras
  conteos = contarPrestamosPorDia(prestamos, hoy)
  dias = []

  PARA i DESDE 0 HASTA 27:
    fecha = fechaInicio + i dias
    fechaStr = formatearFecha(fecha)  // YYYY-MM-DD
    SI NO esDiaHabil(fechaStr):
      CONTINUAR  // RF-7: solo dias habiles
    esFuturo = esDiaFuturo(fechaStr, hoy)
    conteo = esFuturo ? 0 : (conteos[fechaStr] O 0)
    nivel = obtenerNivelIntensidad(conteo)
    dias.AGREGAR({ fecha: fechaStr, conteo, nivel, esFuturo })

  DEVOLVER dias  // 20 elementos (4 semanas x 5 dias habiles)

FUNCION contarPrestamosPorDia(prestamos, hoy):
  conteos = {}
  fechaLimite = hoy - 28 dias  // limite inferior (exclusivo)

  PARA CADA prestamo EN prestamos:
    fechaPrestamo = prestamo.fechaPrestamo  // fecha de creacion del prestamo
    SI fechaPrestamo es null O fechaPrestamo es invalida:
      CONTINUAR  // CL-6: ignorar invalidos
    SI fechaPrestamo > hoy:
      CONTINUAR  // CL-2: no contar futuros
    SI fechaPrestamo <= fechaLimite:
      CONTINUAR  // CL-3: mas de 4 semanas
    SI NO esDiaHabil(fechaPrestamo):
      CONTINUAR  // RF-7: solo dias habiles
    SI conteos[fechaPrestamo] no existe:
      conteos[fechaPrestamo] = 0
    conteos[fechaPrestamo] = conteos[fechaPrestamo] + 1  // CL-5: mismo dia suma

  DEVOLVER conteos

FUNCION obtenerNivelIntensidad(conteo):
  SI conteo == 0: DEVOLVER 0
  SI conteo == 1: DEVOLVER 1
  SI conteo <= 3: DEVOLVER 2
  SI conteo <= 5: DEVOLVER 3
  DEVOLVER 4

FUNCION hayPrestamosEnPeriodo(prestamos, hoy):
  conteos = contarPrestamosPorDia(prestamos, hoy)
  DEVOLVER Object.keys(conteos).length > 0

FUNCION formatearTextoCelda(conteo):
  SI conteo == 0: DEVOLVER "Sin prestamos"
  SI conteo == 1: DEVOLVER "1 prestamo"
  DEVOLVER conteo + " prestamos"

FUNCION obtenerLeyenda():
  DEVOLVER [
    { nivel: 0, etiqueta: "Sin prestamos", color: "gris" },
    { nivel: 1, etiqueta: "1 prestamo", color: "verde claro" },
    { nivel: 2, etiqueta: "2-3 prestamos", color: "verde medio" },
    { nivel: 3, etiqueta: "4-5 prestamos", color: "verde oscuro" },
    { nivel: 4, etiqueta: "6+ prestamos", color: "verde muy oscuro" }
  ]
```

## 4. Como se pinta en la interfaz

La pintura en la interfaz es responsabilidad de una funcion de renderizado que recibe los datos ya calculados por las funciones puras. Esta funcion SI toca el DOM (necesario para pintar), pero no contiene logica de calculo.

Pasos de renderizado:
1. Llamar a `calcularDiasMapa(prestamos, hoy)` para obtener los 20 dias habiles con nivel y conteo.
2. Llamar a `hayPrestamosEnPeriodo(prestamos, hoy)` para determinar si mostrar mensaje vacio.
3. Siempre mostrar el contenedor del mapa. Si no hay prestamos: mostrar mensaje "No hay prestamos en las ultimas 4 semanas" y todas las celdas en nivel 0.
4. Si hay prestamos: crear una cuadricula de 5 columnas x 4 filas. Cada celda recibe una clase CSS segun su nivel (nivel-0 a nivel-4).
5. Para cada celda, asignar un atributo `data-conteo` con el numero exacto y un atributo `data-fecha` con la fecha.
6. Al interactuar (hover en desktop, clic en movil), leer `data-conteo` y mostrar tooltip con `formatearTextoCelda(conteo)`.
7. Renderizar la leyenda debajo del mapa usando `obtenerLeyenda()`.

Estructura visual (RF-7: solo dias habiles):
```
Lun Mar Mie Jue Vie
[ ] [ ] [ ] [ ] [ ]   <- semana 1
[ ] [ ] [ ] [ ] [ ]   <- semana 2
[ ] [ ] [ ] [ ] [ ]   <- semana 3
[ ] [ ] [ ] [ ] [ ]   <- semana 4 (hoy en la ultima celda habil)
```

RF cubiertos por esta seccion: RF-1, RF-2, RF-3, RF-4, RF-5, RF-7, RNF-2.

## 5. Decisiones tecnicas justificadas

| Decision | Justificacion | Alternativa descartada |
|----------|---------------|------------------------|
| "hoy" como parametro en todas las funciones puras | Permite testing determinista sin depender del reloj del sistema. Cubre RF-5, CL-1 a CL-7 de forma verificable. | Usar `new Date()` internamente: imposible de testear sin mockear el reloj global. |
| Niveles de intensidad con umbrales fijos (0, 1, 2-3, 4-5, 6+) | Simple, predecible, no requiere configuracion. Cubre RF-2. Ajustado para volumen de biblioteca escolar. | Umbrales dinamicos basados en percentiles: mas complejo, viola principio 1 (stack simple). |
| Contar por fecha de prestamo (no de devolucion) | "Dias con mas prestamos" implica actividad de prestamo, no de devolucion. Cubre RF-6. | Contar por fecha de devolucion: no refleja la actividad real de prestamos. |
| Mostrar solo dias habiles (5 por semana) en la cuadricula | Mantiene estructura visual limpia. Cubre RF-7. | Mostrar todos los dias (7 por semana): incluye dias sin actividad (fines de semana) que no aportan informacion. |
| Funciones puras exportables con patron condicional (module.exports si existe) | Permite usar node --test sin dependencias externas. Cubre principio 4 de la constitucion. | Usar un bundler (webpack, vite): viola principio 1 (sin dependencias). |
| Tooltip con hover en desktop y clic en movil | Cubre RF-3 en ambos entornos. | Solo hover: inusable en movil (RNF-2). Solo clic: menos fluido en desktop. |
| Mensaje vacio siempre visible junto al mapa | Cubre RF-5 y HU-3: el usuario distingue "sin datos" de "error". | Ocultar el mapa: el usuario no sabe si hay error o simplemente no hay datos. |

## 6. Estrategia de tests con node --test

Archivo de tests: `heat-map.test.js`

Tests unitarios para funciones puras (sin DOM, sin navegador):

| Test | Funcion | Casos de prueba | RF/CL cubierto |
|------|---------|-----------------|----------------|
| `test calcularDiasMapa retorna 20 dias` | calcularDiasMapa | Verificar longitud del array = 20 | RF-1 |
| `test calcularDiasMapa con prestamos vacios` | calcularDiasMapa | Todos los dias con conteo 0 y nivel 0 | RF-5, CL-1 |
| `test calcularDiasMapa cuenta prestamos por dia` | calcularDiasMapa | 3 prestamos en el mismo dia → conteo 3 | CL-5 |
| `test calcularDiasMapa excluye futuros` | calcularDiasMapa | Prestamo con fecha futura → no se cuenta, celda sin color | CL-2, CL-4 |
| `test calcularDiasMapa excluye antiguos` | calcularDiasMapa | Prestamo de hace 30 dias → no se incluye | CL-3 |
| `test calcularDiasMapa excluye invalidos` | calcularDiasMapa | Prestamo sin fecha → no se cuenta | CL-6 |
| `test calcularDiasMapa incluye limite` | calcularDiasMapa | Prestamo de hace 28 dias → se incluye | CL-7 |
| `test calcularDiasMapa solo dias habiles` | calcularDiasMapa | Ningun dia es sabado o domingo | RF-7 |
| `test obtenerNivelIntensidad nivel 0` | obtenerNivelIntensidad | conteo=0 → 0 | RF-2 |
| `test obtenerNivelIntensidad nivel 1` | obtenerNivelIntensidad | conteo=1 → 1 | RF-2 |
| `test obtenerNivelIntensidad nivel 2` | obtenerNivelIntensidad | conteo=2 → 2, conteo=3 → 2 | RF-2 |
| `test obtenerNivelIntensidad nivel 3` | obtenerNivelIntensidad | conteo=4 → 3, conteo=5 → 3 | RF-2 |
| `test obtenerNivelIntensidad nivel 4` | obtenerNivelIntensidad | conteo=6 → 4, conteo=100 → 4 | RF-2 |
| `test contarPrestamosPorDia cuenta correctamente` | contarPrestamosPorDia | 2 prestamos mismo dia → conteo 2 | RF-6, CL-5 |
| `test contarPrestamosPorDia excluye futuros` | contarPrestamosPorDia | Prestamo futuro → no aparece en resultado | CL-2 |
| `test contarPrestamosPorDia excluye antiguos` | contarPrestamosPorDia | Prestamo de hace 30 dias → no aparece | CL-3 |
| `test contarPrestamosPorDia excluye invalidos` | contarPrestamosPorDia | Prestamo sin fecha → no aparece | CL-6 |
| `test contarPrestamosPorDia excluye fines de semana` | contarPrestamosPorDia | Prestamo en sabado → no aparece | RF-7 |
| `test hayPrestamosEnPeriodo con datos` | hayPrestamosEnPeriodo | Con prestamos en periodo → true | RF-5 |
| `test hayPrestamosEnPeriodo sin datos` | hayPrestamosEnPeriodo | Sin prestamos → false | RF-5 |
| `test formatearTextoCelda cero` | formatearTextoCelda | conteo=0 → "Sin prestamos" | RF-3 |
| `test formatearTextoCelda uno` | formatearTextoCelda | conteo=1 → "1 prestamo" | RF-3 |
| `test formatearTextoCelda varios` | formatearTextoCelda | conteo=5 → "5 prestamos" | RF-3 |
| `test esDiaFuturo verdadero` | esDiaFuturo | fecha posterior a hoy → true | CL-4 |
| `test esDiaFuturo falso` | esDiaFuturo | fecha igual o anterior a hoy → false | CL-4 |
| `test estaDentroDelPeriodo dentro` | estaDentroDelPeriodo | fecha dentro de 4 semanas → true | CL-3, CL-7 |
| `test estaDentroDelPeriodo fuera` | estaDentroDelPeriodo | fecha de hace 30 dias → false | CL-3 |
| `test esDiaHabil lunes a viernes` | esDiaHabil | Lunes a viernes → true | RF-7 |
| `test esDiaHabil fin de semana` | esDiaHabil | Sabado y domingo → false | RF-7 |
| `test obtenerLeyenda retorna 5 niveles` | obtenerLeyenda | Array de longitud 5 | RF-4 |

Comando de ejecucion: `node --test heat-map.test.js`

Los tests se ejecutan con `node --test` (builtin de Node.js, sin dependencias externas, compatible con principio 4 de la constitucion). Las funciones puras se exportan con patron condicional para funcionar tanto en navegador como en Node.js.