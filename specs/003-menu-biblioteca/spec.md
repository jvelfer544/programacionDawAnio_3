# Spec: Menú Principal de Biblioteca - Gestión de Alumnos, Prestamos y Catálogo

## 1. Contexto y objetivo

La aplicación web de biblioteca ya dispone de funcionalidades completas para el registro de alumnos, préstamos de materiales, devoluciones y consulta del catálogo de artículos. El objetivo de este menú principal es proporcionar una interfaz de navegación estructurada que permita a los usuarios acceder a cada una de estas funcionalidades de manera intuitiva, desde una única entrada (abrir `index.html` con doble clic, sin servidor ni instalación).

El menú principal agrupa las cuatro operaciones críticas de la biblioteca en secciones diferenciadas, facilitando la navegación tanto en dispositivos móviles (375 px) como en desktop.

## 2. Usuarios

| Usuario | Rol en este menú |
|---------|------------------|
| Alumno | Puede acceder a las secciones de registro e consulta de materiales del catálogo. |
| Bibliotecario (implícito) | Supervisa el funcionamiento del menú y garantiza la correcta gestión de datos en `localStorage`. |

## 3. Historias de usuario

- **HU-1** Como alumno, quiero acceder al menú principal para elegir qué operación realizar (registrar alumno, registrar prestamo, etc.).
- **HU-2** Como alumno, quiero registrar mis datos personales (nombre, apellidos, teléfono, DNI) para poder solicitar préstamos.
- **HU-3** Como alumno, quiero registar un préstamo de un libro o material seleccionándolo del catálogo.
- **HU-4** Como alumno, quiero registrar la devolución de un material prestado para actualizar el estado del mismo.
- **HU-5** Como alumno, quiero consultar el catálogo de artículos disponibles para buscar y visualizar materiales.
- **HU-6** Como usuario del menú, quiero una navegación intuitiva que me permita acceder a cada funcionalidad sin confusiones.

## 4. Requisitos funcionales

### RF-1. Menú de navegación principal

**Descripción:** El sistema deberá presentar un menú principal con opciones diferenciadas para acceder a cada funcionalidad de la biblioteca.

**Criterios de aceptación (EARS):**
- Cuando el usuario abra la aplicación (`index.html` con doble clic), el menú principal deberá mostrarse con las cuatro opciones principales.
- El usuario deberá poder seleccionar una opción del menú para navegar a la funcionalidad deseada.
- El menú deberá distinguir visualmente las cuatro secciones: "Registrar Alumno", "Registrar Préstamo", "Registrar Devolución", "Catálogo".

### RF-2. Acceso a registro de alumnos

**Descripción:** El sistema deberá permitir el registro de nuevos alumnos en la base de datos local.

**Criterios de aceptación (EARS):**
- Cuando el usuario seleccione la opción "Registrar Alumno" del menú, el sistema deberá mostrar el formulario de captura de datos.
- El formulario deberá capturar nombre, apellidos, teléfono y DNI.
- Los datos se deberán guardar en `localStorage` bajo la clave `biblioteca-prestamos` en la sección de `alumnos`.

### RF-3. Acceso al catálogo y registro de prestamos

**Descripción:** El sistema deberá permitir al usuario consultar el catálogo y registrar nuevos préstamos.

**Criterios de aceptación (EARS):**
- Cuando el usuario seleccione la opción "Catálogo" del menú, el sistema deberá mostrar la lista de artículos disponibles.
- Cuando el usuario seleccione la opción "Registrar Préstamo", el sistema deberá permitir seleccionar un artículo del catálogo y un alumno registrado, y una fecha hábil (lunes-viernes) dentro del horario 9:00-18:00.
- El préstamo deberá actualizar el estado del artículo a "prestado" y guardarse en `localStorage` bajo la clave `biblioteca-prestamos` en la sección de `prestamos`.

### RF-4. Acceso al registro de devoluciones

**Descripción:** El sistema deberá permitir el registro de devoluciones de materiales prestados.

**Criterios de aceptación (EARS):**
- Cuando el usuario seleccione la opción "Registrar Devolución" del menú, el sistema deberá mostrar la lista de préstamos activos.
- El usuario deverá seleccionar un préstamo activo y registrar la fecha de devolución real.
- El sistema deberá calcular los días hábiles de retraso (excluyendo fines de semana) y mostrar la multa correspondiente (1€ por día de retraso, si aplica).
- El artículo deberá cambiar su estado a "disponible" y el préstamo deberá moverse al historial.

## 5. Requisitos no funcionales

| ID | Descripción |
|----|-------------|
| RNF-1 | La aplicación funciona sin servidor ni conexión a internet (abre con doble clic en `index.html`). |
| RNF-2 | Todos los datos se persisten en `localStorage` bajo la clave `biblioteca-prestamos`. |
| RNF-3 | La interfaz es usable en móvil (375 px) y desktop, con un menú de navegación responsivo. |
| RNF-4 | Todas las fechas y horas se manejan en hora local del navegador, nunca en UTC. |
| RNF-5 | Las operaciones de registro (alumnos, prestamos, devoluciones) solo son válidas entre las 9:00 y las 18:00, de lunes a viernes (no fines de semana ni festivos). |

## 6. Casos límite

| ID | Caso límite | Comportamiento esperado |
|----|-------------|------------------------|
| CL-1 | El usuario intenta acceder al menú fuera del horario hábil (sábado, domingo, fuera de 9:00-18:00). | El menú deberá mostrarse, pero las operaciones de préstamo y devolución deberán bloquearse con un mensaje informativo. |
| CL-2 | El usuario intenta registrar un alumlo con datos incompletos. | El sistema deberá mostrar un mensaje de error indicando los campos obligatorios faltantes. |
| CL-3 | El usuario intenta registrar un préstamo de un artículo que ya está prestado o reservado. | El sistema deberá bloquear la operación y mostrar un mensaje de que el artículo no está disponible. |
| CL-4 | El usuario intenta devolver un artículo que no está prestado. | El sistema deberá mostrar un mensaje de error indicando que no hay préstamo activo para ese artículo. |
| CL-5 | Datos duplicados en el registro de alumnos (mismo DNI). | El sistema deberá bloquear el registro y mostrar un mensaje de que ya existe un alumno con ese DNI. |

## 7. Fuera de alcance

- Diseño visual detallado ni estilos avanzados (solo funcionalidad básica de menú).
- Validación compleja de formato de DNI o teléfono (solo presencia de datos).
- Integración con servidores externos o bases de datos remotas.
- Funciones de búsqueda avanzada en el catálogo (solo visualización de la lista).
- Historial detallado de préstamos pasados (solo control de préstamos activos y devoluciones).

## 8. Criterios de finalización

- Un usuario puede abrir la aplicación y ver el menú principal con cuatro opciones claras.
- Al seleccionar "Registrar Alumno", se muestra el formulario y los datos se guardan en `localStorage`.
- Al seleccionar "Catálogo", se muestra la lista de artículos.
- Al seleccionar "Registrar Préstamo", se puede asociar un alumno y artículo, con validación de fecha hábil.
- Al seleccionar "Registrar Devolución", se puede registrar la devolución de un préstamo activo, actualizando estados.
- Los datos se persisten en `localStorage` bajo la clave `biblioteca-prestamos`.
- La interfaz es usable en móvil (375 px) y desktop.

## 9. Dudas abiertas

| # | Pregunta | Estado |
|---|----------|--------|
| 1 | ¿El menú principal deberá tener indicador visual de cuál sección está activa? | [NECESITA ACLARACIÓN] |
| 2 | ¿Deberá recordar el último módulo al que el usuario accedió para reabrirlo al iniciar la aplicación? | [NECESITA ACLARACIÓN] |
| 3 | ¿El menú deberá incluir atajos de teclado o solo navegación con mouse/touch? | [NECESITA ACLARACIÓN] |

---
*Este spec fue creado siguiendo el patrón SDD: specs/NNN-nombre/ (spec, plan, tareas). Cumple con los principios de la constitución: stack simple, spec antes de código, lógica e interfaz separadas, tests sin dependencias, datos protegidos e idioma español.*