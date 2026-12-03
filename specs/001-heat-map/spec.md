# Spec 001 — Mapa de Calor de Prestamos

Estado: aprobada

## Contexto y objetivo

El sistema actual registra prestamos de libros y materiales en localStorage. No existe ninguna visualizacion historica de la actividad de prestamos. Esta funcionalidad añade un mapa de calor tipo GitHub que muestra, para cada dia habil de las ultimas 4 semanas, cuantos prestamos se realizaron. El objetivo es que el usuario pueda identificar rapidamente los dias con mayor actividad de prestamos.

## Usuarios

- **Bibliotecario/Alumno**: Usuario que consulta el historial de actividad de prestamos. No requiere autenticacion.

## Historias de usuario

- HU-1. Como usuario, quiero ver un mapa de calor de los ultimos 28 dias (mostrando solo dias habiles), para identificar visualmente los dias con mas prestamos.
- HU-2. Como usuario, quiero que al interactuar con un dia se muestre el numero exacto de prestamos, para obtener detalle preciso.
- HU-3. Como usuario, quiero que el mapa se muestre siempre (con celdas vacias y mensaje cuando no hay datos), para no confundir ausencia de datos con error.

## Definiciones

- **Dia habil**: Lunes a viernes. Los fines de semana no se muestran en el mapa.
- **Periodo**: Las ultimas 4 semanas calendario (28 dias), de los cuales se muestran unicamente los dias habiles (20 celdas).
- **Prestamo en periodo**: Todo prestamo cuya fecha de prestamo cae dentro de las ultimas 4 semanas calendario, incluyendo los ya devueltos.
- **Nivel de intensidad**: Valor de 0 a 4 que indica la cantidad de prestamos de un dia. 0 = sin prestamos, 1 = 1 prestamo, 2 = 2-3 prestamos, 3 = 4-5 prestamos, 4 = 6 o mas prestamos.

## Requisitos funcionales

- RF-1: EL SISTEMA DEBERA mostrar un mapa de calor con 20 celdas (4 semanas x 5 dias habiles) representando los dias habiles de las ultimas 4 semanas calendario.
- RF-2: CADA dia DEBERA tener un color segun la cantidad de prestamos registrados ese dia, con 5 niveles de intensidad: 0 = sin color (0 prestamos), 1 = verde claro (1 prestamo), 2 = verde medio (2-3 prestamos), 3 = verde oscuro (4-5 prestamos), 4 = verde muy oscuro (6 o mas prestamos).
- RF-3: CUANDO el usuario interactua con una celda (hover en desktop, clic en movil), EL SISTEMA DEBERA mostrar el numero exacto de prestamos de ese dia.
- RF-4: EL SISTEMA DEBERA incluir una leyenda que explique los 5 niveles de color con su rango de prestamos.
- RF-5: SI no hay prestamos en las ultimas 4 semanas, ENTONCES EL SISTEMA DEBERA mostrar el mapa con todas las celdas en nivel 0 (sin color) junto a un mensaje explicativo.
- RF-6: EL SISTEMA DEBERA contar todos los prestamos registrados en el periodo usando la fecha de prestamo como referencia, incluyendo los ya devueltos.
- RF-7: EL SISTEMA DEBERA mostrar unicamente los dias habiles (lunes a viernes) de las ultimas 4 semanas, excluyendo fines de semana.

## Requisitos no funcionales

- RNF-1: El mapa DEBERA renderizarse en menos de 1 segundo con hasta 1000 prestamos registrados.
- RNF-2: El mapa DEBERA ser usable en pantallas de 375px de ancho.
- RNF-3: El mapa DEBERA funcionar sin conexion a internet.

## Casos limite

- CL-1: Si un dia tiene 0 prestamos, la celda se muestra sin color (nivel 0).
- CL-2: Si un prestamo tiene fecha futura, no se cuenta en el mapa y su celda se muestra sin color.
- CL-3: Si hay prestamos de mas de 4 semanas de antiguedad, no se incluyen en el calculo.
- CL-4: Si el periodo actual incluye dias futuros (semana en curso), esas celdas se muestran sin color (nivel 0) pero ocupan su posicion en la cuadricula.
- CL-5: Si dos o mas prestamos tienen la misma fecha, todos se cuentan en el mismo dia.
- CL-6: Si un prestamo tiene fecha invalida o sin fecha, se ignora silenciosamente.
- CL-7: Si un prestamo cae exactamente en el limite de 4 semanas (dia 28 atras), se incluye en el calculo.

## Fuera de alcance

- Filtrado por tipo de material (solo total de prestamos).
- Exportacion del mapa a imagen o PDF.
- Comparacion entre periodos (mes anterior, año anterior).
- Animaciones de transicion entre periodos.
- Configuracion de umbrales de color por el usuario.
- Mostrar dias de fin de semana en la cuadricula.

## Criterios de finalizacion

- El mapa muestra correctamente los dias habiles de las ultimas 4 semanas con colores segun la cantidad de prestamos.
- La interaccion (hover en desktop, clic en movil) muestra el numero exacto de prestamos por dia.
- El mapa se muestra siempre, con celdas vacias y mensaje cuando no hay datos.
- La leyenda explica los 5 niveles de color con su rango de prestamos.
- La interfaz es usable en movil (375px).

## Dudas abiertas

(Todas las dudas han sido resueltas en la fase de clarificacion.)