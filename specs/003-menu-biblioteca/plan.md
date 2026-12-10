# Plan: Menú Principal de Biblioteca - Gestión de Alumnos, Prestamos y Catálogo

## 1. Archivos creados o modificados

| Archivo | Acción | Responsabilidad | RF cubiertos |
|---------|--------|-----------------|--------------|
| `index.html` | Modificar | Añadir estructura del menú principal con 4 secciones navegables | RF-1, RF-2, RF-3, RF-4 |
| `styles.css` | Modificar | Estilos del menú responsive para móvil (375px) y desktop | RNF-3 |
| `app.js` | Modificar | Añadir funciones de navegación y conexión con localStorage | RF-2, RF-3, RF-4 |
| `AGENTS.md` | Modificar | Documentar la nueva funcionalidad (principio 2 de la constitución) | Todos |

**Nota sobre principio 3 de la constitución** ("las funciones de cálculo puro no tocan el DOM"): las funciones de navegación y conexión con localStorage tocan el DOM (son responsabilizad de la capa de presentación), pero contienen lógica de negocio pura para la gestión de datos. El renderizado del menú se delega a funciones de vista separadas.

**Nota sobre principio 5** ("datos del usuario protegidos"): los datos se guardan en `localStorage` bajo la clave `biblioteca-prestamos` con la estructura `{alumnos:[], articulos:[], prestamos:[], devoluciones:[]}`. Nunca se borra ni sobrescribe sin confirmación explícita.

## 2. Modelo de datos

Estructura de datos en localStorage:

```
{
  "alumnos": [
    { "nombre": "", "apellidos": "", "telefono": "", "dni": "" }
  ],
  "articulos": [
    { "codigo": "", "nombre": "", "estado": "disponible" | "prestado" }
  ],
  "prestamos": [
    { "alumnoId": "", "articuloId": "", "fechaPrestamo": "", "fechaDevolucionReal": "" }
  ],
  "devoluciones": [
    { "prestamoId": "", "fechaDevolucionReal": "", "multa": number }
  ]
}
```

## 3. Funciones puras de lógica (sin DOM, testeables con node --test)

Las siguientes funciones contienen lógica de negocio pura y pueden testearse con `node --test` sin necesidad de entorno DOM. La navegación y renderizado del menú es responsabilidad de funciones separadas.

| Función | Parámetros | Retorno | RF cubierto | Descripción |
|---------|-----------|---------|-------------|-------------|
| `validarFechaHabil(fecha)` | string fecha (YYYY-MM-DD) | boolean | RNF-5 | Indica si la fecha es lunes a viernes (excluye sábados y domingos). |
| `validarHorario(hora)` | string hora (HH:mm) | boolean | RNF-5 | Indica si la hora está entre 9:00 y 18:00. |
| `calcularDiasRetraso(fechaPrestamo, fechaDevolucionReal)` | string, string | number | RF-4 | Calcula los días hábiles entre fecha de prestamo y fecha de devolucion real (excluye fines de semana). |
| `calcularMulta(diasRetraso)` | number | number | RF-4 | Calcula la multa (1€ por día de retraso). |
| `formatearFecha(fechaISO)` | string ISO | string (YYYY-MM-DD) | RF-2, RF-3 | Formatea la fecha para display en la UI, manteniendo hora local. |
| `buscarArticuloPorCodigo(codigo, articulos)` | string, Array | object | RF-3 | Busca un artículo en el catálogo por su código, retorna el objeto o null. |
| `buscarAlumnoPorDni(dni, alumnos)` | string, Array | object | RF-2 | Busca un alumno en la lista por DNI, retorna el objeto o null. |
| `mostrarMensajeError(mensaje)` | string | void | RF-1, RF-2, RF-3, RF-4 | Muestra un mensaje en la interfaz (responsable de tocar DOM, pero sin lógica de negocio). |

## 4. Algoritmo en pseudocódigo

```
FUNCION validarFechaHabil(fecha):
  fechaObj = new Date(fecha)
  diaSemana = fechaObj.getDay()  // 0=domingo, 6=sabado, 1=lunes, ... 5=viernes
  SI diaSemana >= 1 Y diaSemana <= 5:
    DEVOLVER true
  SINO:
    DEVOLVER false

FUNCION validarHorario(hora):
  SI hora >= "09:00" Y hora <= "18:00":
    DEVOLVER true
  SINO:
    DEVOLVER false

FUNCION calcularDiasRetraso(fechaPrestamo, fechaDevolucionReal):
  dias = 0
  fechaActual = new Date(fechaPrestamo)
  FIN MIENTRLA fechaActual <= fechaDevolucionReal:
    SI validarFechaHabil(fechaActual):
      dias = dias + 1
    fechaActual = sumaUnDia(fechaActual)
  DEVOLVER dias

FUNCION calcularMulta(diasRetraso):
  SI diasRetraso > 0:
    DEVOLVER diasRetraso * 1  // 1€ por día
  SINO:
    DEVOLVER 0

FUNCION buscarArticuloPorCodigo(codigo, articulos):
  PARA cada articulo EN articulos:
    SI articulo.codigo == codigo:
      DEVOLVER articulo
  DEVOLVER null

FUNCION buscarAlumnoPorDni(dni, alumnos):
  PARA cada alumno EN alumnos:
    SI alumno.dni == dni:
      DEVOLVER alumno
  DEVOLVER null

FUNCION mostrarMensajeError(mensaje):
  // Esta función toca el DOM para mostrar el mensaje
  // Es responsabilidad de la capa de vista
  elemento = document.getElementById("mensaje-error")
  elemento.innerText = mensaje
  elemento.classList.add("visible")
  // Ocultar después de 5 segundos
  SET timeout(OCULTAR elemento, 5000)

FUNCION navegarA(seccion):
  // Cambia el estado visible en la UI
  OCULTAR todas las secciones
  MOSTRAR sección correspondiente a "seccion"
```

## 5. Cómo se pinta en la interfaz

El menú principal se renderiza en `index.html` como una barra de navegación superior o lateral con cuatro botones/opciones:

1. **"Registrar Alumno"** - Navega al formulario de captura de datos.
2. **"Catálogo"** - Muestra la lista de artículos con su estado.
3. **"Registrar Préstamo"** - Formulario para asociar alumno + artículo + fecha.
4. **"Registrar Devolución"** - Lista de préstamos activos para seleccionar y registrar devolución.

Las funciones de vista (renderizado) SÍ tocan el DOM para mostrar/ocultar secciones y mostrar mensajes, pero no contienen la lógica de cálculo pure. Esta separación permite testear la lógica con `node --test` sin dependencias del navegador.

RF cubiertos por esta sección: RF-1, RF-2, RF-3, RF-4, RNF-3.

## 6. Decisiones técnicas justificadas

| Decisión | Justificación | Alternativa descartada |
|----------|---------------|------------------------|
| Menú principal con 4 opciones distintas | Facilita al usuario identificar rápidamente cada funcionalidad. Violaría principio 1 (stack simple) si intentáramos integrar todo en una sola pantalla abrumadora. | Menú único con muchas opciones: confuso para el usuario, especialmente en móvil. |
| Datos en localStorage con estructura fija | Compatible con el principio 5 (datos protegidos, clave única por dominio) y evita dependencias de BBDD. | Almacenamiento en cookies: limitado en tamaño y difícil de estructurar. |
| Validación de fecha hábil y horario en funciones puras | Permite testear con `node --test` sin entorno DOM. Violaría principio 4 si integráramos validación solo en código DOM. | Validación solo en código DOM: imposible testear con node --test. |
| Funciones de navegación que tocan DOM pero no lógica | Cumple principio 3 (lógica e interfaz separadas): la lógica pura no toca DOM, pero las funciones de vista sí. | Lógica pura que toca DOM: viola principio 3 y dificulta testing. |
| Multa de 1€ por día de retraso, calculado con días hábiles | Simple y coherente con el sistema original de biblioteca. Multa basada en días calendario: confundiría al usuario sobre qué días cuentan. | Multa proporcional al importe del material: requeriría precios de materiales, fuera de alcance. |
| Estructura de datos en localStorage anidada por categorías | Mantiene compatibilidad con la estructura existente `biblioteca-prestamos` y facilita la evolución futura. | Estructura plana: dificulta separar conceptos de alumnos, articulos, prestamos. |

## 6. Estrategia de tests con node --test

Archivo de tests: `menu-biblioteca.test.js` (por crear en implementación)

Tests unitarios para funciones puras (sin DOM, sin navegador):

| Test | Función | Casos de prueba | RF/CL cubierto |
|------|---------|-----------------|----------------|
| `test validarFechaHábil true` | validarFechaHábil | Fecha lunes-viernes → true | RNF-5, CL-1 |
| `test validarFechaHábil false` | validarFechaHábil | Fecha sábado-domingo → false | RNF-5, CL-1 |
| `test validarHorario dentro` | validarHorario | "10:00" → true | RNF-5 |
| `test validarHorario fuera` | validarHorario | "08:00" o "19:00" → false | RNF-5 |
| `test calcularDíasRetraso simple` | calcularDiasRetraso | Prestamo lunes, devolución miércoles → 3 días | RF-4, CL-1 |
| `test calcularDíasRetraso fin de semana` | calcularDiasRetraso | Prestamo viernes, devolución lunes → 2 días (excluye sábado) | RF-4, CL-1 |
| `test calcularMulta positivo` | calcularMulta | 3 días → 3 | RF-4 |
| `test calcularMulta cero` | calcularMulta | 0 días → 0 | RF-4 |
| `test buscarArticuloPorCodigo` | buscarArticuloPorCodigo | Código existente → objeto; código inexistente → null | RF-3 |
| `test buscarAlumnoPorDni` | buscarAlumnoPorDni | DNI existente → objeto; DNI inexistente → null | RF-2 |
| `test formatearFecha` | formatearFecha | "2026-11-26" → "24-11-2026" (formato display) | RF-2 |

Comando de ejecución: `node --test menu-biblioteca.test.js`

Los tests se ejecutan con `node --test` (builtin de Node.js, sin dependencias externas, compatible con principio 4 de la constitucion). Las funciones puras se separan de las funciones de vista para poder testearlas independientemente.

## 8. Relación RF por sección

| Sección del plan | RF cubiertos |
|------------------|--------------|
| Funciones puras (validación, cálculo, búsqueda) | RF-2, RF-3, RF-4, RNF-5, CL-1 a CL-5 |
| Navegación y renderizado (index.html + app.js) | RF-1, RF-2, RF-3, RF-4 |
| Decisiones técnicas | Todas las RF (justificando diseño) |
| Estrategia de tests | RF-2, RF-3, RF-4 (coverage de tests) |
