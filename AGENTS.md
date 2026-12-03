# AGENTS.md - Biblioteca del Instituto - Gestión de Préstamos

> Esta aplicación web de biblioteca gestiona préstamos de libros y materiales escolares.
> Se ejecuta abriendo `index.html` con doble clic, sin necesidad de servidor ni instalación.

## ⚠️ Reglas críticas que un agente debe respetar:

- **Fines de semana y festivos prohibidos**: No se pueden registrar préstamos ni devoluciones los sábados, domingos ni días festivos. Usa `getDiaSemana(fecha)` para validar.
- **Horario 9:00-18:00**: Las operaciones solo son válidas entre 9:00 y 18:00 hora local. Verifica la hora antes de guardar.
- **Multas por retraso**: Si la devolución es posterior a la fecha prevista sin justificación, se aplica 1€ por día de retraso. Calcula los días hábiles excluidos fines de semana.
- **Fecha local, nunca UTC**: Siempre usa la fecha y hora local del navegador. Nunca applies `new Date()` con UTC ni transforms a zona horaria.

## 📁 Estructura de archivos:

- `index.html` - Estructura de la aplicación
- `styles.css` - Estilos responsivos para móvil (375px) y desktop
- `app.js` - Lógica completa: localStorage, formularios, validaciones, cálculos de multas
- `AGENTS.md` - Esta guía para futuras sesiones
- `MEMORY.md` - Contexto acumulado de la sesión

## 🛠️ Flows clave:

### 1. Registrar alumno
- Llena los campos (nombre, apellidos, teléfono, DNI) y pulsa "Guardar alumno"
- Los datos se guardan en `localStorage` bajo la clave `alumnos`
- Alumnos disponibles se cargan automáticamente en el selector de préstamos

### 2. Catálogo y búsqueda
- El catálogo muestra todos los artículos por defecto
- El filtro "Tipo" filtra por exactamente el valor seleccionado
- El buscador hace coincidencia parcial (case-insensitive) sobre el nombre
- Ambos filtros se pueden usar combinados

### 3. Registrar préstamo
- Primero debe existir un alumno y un artículo en el catálogo
- Selecciona el artículo, el alumno y la fecha de devolución prevista
- La fecha debe ser un día hábil (lunes-viernes) dentro del horario 9:00-18:00
- Los datos se guardan en `localStorage` bajo la clave `biblioteca-prestamos`
- El préstamo aparece en el historial del artículo

### 4. Registrar devolución
- Selecciona un préstamo activo y pulsa "Registrar devolución"
- Se calcula el retraso (días hábiles entre fecha prevista y fecha real)
- Si hay retraso > 0, se muestra la multa de 1€ por día
- El artículo cambia de estado a "disponible"
- El préstamo se mueve al historial

## 💡 Decisiones de diseño:

- **localStorage**: Todos los datos se persisten en `localStorage` con la clave `biblioteca-prestamos` (estructura: `{alumnos:[], articulos:[], prestamos:[]}`)
- **Responsive**: Diseño usable en móvil (375px) y desktop, con sidebar que se colapsa en pantallas pequeñas
- **Fecha local**: Todo el código usa `new Date()` sin argumentos (hora local del navegador)
- **Validación en UI**: Las fechas inválidas (fin de semana, fuera de horario) se bloquean en la UI con mensajes claros
- **Estados de artículo**: Cada artículo tiene un estado (`disponible`, `prestado`) que se actualiza automáticamente

## 🔍 Para probar:

1. Abre `index.html` con doble clic
2. Registra un alumno usando el formulario
3. Ve al catálogo (los artículos están hardcodeados en el JS)
4. Selecciona un artículo y un alumno, elige una fecha hábil dentro del horario
5. Registra el préstamo
6. Para probar multas: modifica la fecha de devolución en `localStorage` para simular un retraso
7. Registra la devolución y verifica la multa si corresponde

## 📝 Notas para el desarrollador:

- Nunca modificar `localStorage` directamente sin pasar por las funciones de app.js
- Las validaciones de fecha deben considerar tanto el día de la semana como el horario
- El cálculo de multas usa días hábiles (excluye sábados, domingos y festivos)
- Si se añade persistencia futura con BBDD, el esquema actual de `biblioteca-prestamos` es compatible

## Comandos
- Tests: `node --test`
## Reglas
- Lee `docs/constitution.md` y la spec activa (`specs/NNN-*/`) antes de tocar código.