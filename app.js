// Funciones puras del mapa de calor (sin DOM, testeables con node --test)
function navegarA(seccion) {
  // Ocultar todas las secciones
  const secciones = document.querySelectorAll(".seccion");
  secciones.forEach((s) => (s.style.display = "none"));
  
  // Mostrar la sección seleccionada
  const sectionElement = document.getElementById(seccion);
  if (sectionElement) {
    sectionElement.style.display = "block";
  }
}

function inicializarAplicacion() {
  // Aquí iría la inicialización del menú principal
  // Los event listeners se añadirían en el DOMContentLoaded
}

// Funciones puras del mapa de calor (sin DOM, testeables con node --test)
function calcularDiasMapa(prestamos, hoy) { }
function obtenerNivelIntensidad(conteo) { }
function contarPrestamosPorDia(prestamos, hoy) { }
function hayPrestamosEnPeriodo(prestamos, hoy) { }
function esDiaFuturo(fecha, hoy) { }
function estaDentroDelPeriodo(fecha, hoy) { }
function esDiaHabil(fecha) { }
function formatearTextoCelda(conteo) { }
function obtenerLeyenda() { }

function verificarReservaDuplicada(usuarioId, libroId, reservas, listas) {
  // CL-2, CL-3, CL-7: verificar si el usuario ya tiene reserva vigente del libro o está en lista de espera
  for (const reserva of reservas) {
    if (reserva.usuarioId === usuarioId && reserva.libroId === libroId &&
        (reserva.estado === 'pendiente' || reserva.estado === 'confirmada' || reserva.estado === 'activa')) {
      return { duplicado: true, motivo: 'ya tiene reserva' };
    }
  }
  // Normalizar listas a array si es un objeto solitario
  const listaArray = Array.isArray(listas) ? listas : [listas];
  for (const lista of listaArray) {
    if (lista.libroId === libroId) {
      for (const usuario of lista.usuarios) {
        if (usuario.usuarioId === usuarioId) {
          return { duplicado: true, motivo: 'ya en lista de espera' };
        }
      }
    }
  }
  return { duplicado: false, motivo: '' };
}

function validarFechaHabil(fecha) {
  const fechaObj = new Date(fecha);
  const diaSemana = fechaObj.getDay(); // 0=domingo, 6=sabado, 1=lunes, ... 5=viernes
  return diaSemana >= 1 && diaSemana <= 5;
}

function validarHorario(hora) {
  return hora >= "09:00" && hora <= "18:00";
}

function calcularDiasRetraso(fechaPrestamo, fechaDevolucionReal) {
  const inicio = new Date(fechaPrestamo);
  const fin = new Date(fechaDevolucionReal);
  let dias = 0;
  let actual = new Date(inicio);
  while (actual <= fin) {
    if (validarFechaHabil(actual.toISOString().split('T')[0])) {
      dias++;
    }
    actual = new Date(actual);
    actual.setDate(actual.getDate() + 1);
  }
  return dias;
}

function calcularMulta(diasRetraso) {
  return diasRetraso > 0 ? diasRetraso * 1 : 0;
}

function buscarArticuloPorCodigo(codigo, articulos) {
  for (const articulo of articulos) {
    if (articulo.codigo === codigo) {
      return articulo;
    }
  }
  return null;
}

function buscarAlumnoPorDni(dni, alumnos) {
  for (const alumno of alumnos) {
    if (alumno.dni === dni) {
      return alumno;
    }
  }
  return null;
}
// Aplicación de Biblioteca - Gestión de Préstamos
// Funciona abriendo index.html con doble clic, sin servidor ni instalación

const STORAGE_KEY = "biblioteca-prestamos";
const ESTADOS = { DISPONIBLE: "disponible", PRESTADO: "prestado" };

function inicializarDatos() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ alumnos: [], articulos: [], prestamos: [] }));
  }
}

function obtenerDatos() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
}

function guardarDatos(datos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
}

// Exportar datos a archivo JSON
function exportarDatos() {
  const datos = obtenerDatos();
  const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'biblioteca-respaldo-' + new Date().toISOString().split('T')[0] + '.json';
  a.click();
  URL.revokeObjectURL(url);
}

// Importar datos desde archivo JSON
function importarDatos() {
  const input = document.createElement('input');
  input.type = 'file';
  accept = '.json';
  input.onchange = e => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    const lector = new FileReader();
    lector.onload = f => {
      try {
        const datos = JSON.parse(f.target.result);
        // Validar estructura mínima
        if (datos.alumnos || datos.articulos || datos.prestamos) {
          if (confirm('¿Importar estos datos y reemplazar los actuales? Se perderán los datos no incluidos en el archivo.')) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
            cargarDatosEnFormularios();
            alert('Datos importados exitosamente');
          }
        } else {
          alert('Archivo JSON inválido: falta la estructura esperada.');
        }
      } catch (err) {
        alert('Error al leer el archivo: ' + err.message);
      }
    };
    lector.readAsText(archivo);
  };
  input.click();
}

// Funciones de import/export CSV
function exportarCSV() {
  const datos = obtenerDatos();
  if (!datos || !datos.articulos || datos.articulos.length === 0) {
    alert('No hay datos para exportar');
    return;
  }
  // Crear contenido CSV
  const header = 'Tipo,Nombre,Código,Estado\n';
  const rows = datos.articulos.map(a => `${a.tipo},${a.nombre},${a.codigo},${a.estado}`).join('\n');
  const csvContent = header + rows;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'biblioteca-articulos-' + new Date().toISOString().split('T')[0] + '.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function importarCSV() {
  const input = document.createElement('input');
  input.type = 'file';
  accept = '.csv';
  input.onchange = e => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    const lector = new FileReader();
    lector.onload = f => {
      try {
        const texto = f.target.result;
        // Parser CSV simple (líneas separadas por salto, campos por coma)
        const lineas = texto.split('\n').filter(l => l.trim()).map(l => l.split(',').map(c => c.trim()));
        if (lineas.length > 1) { // Más de header
          const articulosImportados = lineas.slice(1).map(f => {
            // Formato esperado: Tipo,Nombre,Código,Estado
            // Si el campo estado está vacío, ponemos "disponible" por defecto
            const estado = f[3] || 'disponible';
            return new Articulo(f[0] || 'libro', f[1] || '', f[2] || '', estado);
          });
          // Verificar códigos duplicados
          const datos = obtenerDatos();
          let duplicados = false;
          articulosImportados.forEach(a => {
            if (buscarArticuloPorCodigo(a.codigo, datos.articulos)) {
              duplicados = true;
            }
          });
          if (duplicados) {
            alert('Ya existen artículos con algunos de los códigos importados. Los códigos deben ser únicos.');
            return;
          }
          // Agregar artículos importados
          datos.articulos.push(...articulosImportados);
          guardarDatos(datos);
          cargarDatosEnFormularios();
          // Navegar automáticamente al catálogo después de importar
          navegarA('seccion-catalogo');
          alert('Artículos importados exitosamente: ' + articulosImportados.length + ' nuevos');
        } else {
          alert('Archivo CSV inválido: no se detectaron datos.');
        }
      } catch (err) {
        alert('Error al leer el archivo CSV: ' + err.message);
      }
    };
    lector.readAsText(archivo);
  };
  input.click();
}

// Descargar plantilla CV de libros
function descargarPlantillaCV() {
  // Plantilla con lista real de libros predefinidos
  const libros = [
    { tipo: 'libro', nombre: 'Cien años de soledad', codigo: 'LIB-001', estado: 'disponible' },
    { tipo: 'libro', nombre: 'Don Quijote de la Mancha', codigo: 'LIB-002', estado: 'disponible' },
    { tipo: 'portatil', nombre: 'Portátil HP', codigo: 'PT-001', estado: 'disponible' },
    { tipo: 'sala', nombre: 'Sala de estudio A', codigo: 'SAL-001', estado: 'disponible' },
    { tipo: 'impresora-3d', nombre: 'Impresora 3D', codigo: 'IMP-001', estado: 'disponible' }
  ];
  // Crear contenido CSV con encabezado y filas de libros
  const header = 'Tipo,Nombre,Código,Estado\n';
  const rows = libros.map(a => `${a.tipo},${a.nombre},${a.codigo},${a.estado}`).join('\n');
  const csvContent = header + rows;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'plantilla-cv-libros-' + new Date().toISOString().split('T')[0] + '.csv';
  a.click();
  URL.revokeObjectURL(url);
}

// Formulario: Registrar artículo - se moverá a DOMContentLoaded

// Formulario: Registrar alumno

// Artículo constructor
function Articulo(tipo, nombre, codigo) {
  this.tipo = tipo;
  this.nombre = nombre;
  this.codigo = codigo;
  this.estado = ESTADOS.DISPONIBLE;
}

// Inicializar datos y formularios
function cargarDatosEnFormularios() {
  const datos = obtenerDatos();
  
  // Artículos de ejemplo si está vacío
  if (datos.articulos.length === 0) {
    const articulosIniciales = [
      new Articulo("libro", "Cien años de soledad", "LIB-001"),
      new Articulo("libro", "Don Quijote de la Mancha", "LIB-002"),
      new Articulo("portatil", "Portátil HP", "PT-001"),
      new Articulo("sala", "Sala de estudio A", "SAL-001"),
      new Articulo("impresora-3d", "Impresora 3D", "IMP-001")
    ];
    datos.articulos = articulosIniciales;
    guardarDatos(datos);
  }
  
  cargarSelects();
  renderizarCatalogo(datos.articulos);
}

// Renderizar catálogo de artículos
function renderizarCatalogo(articulos) {
  const lista = document.getElementById("lista-articulos");
  const selectArticulo = document.getElementById("articulo-select");
  const selectPrestamoDevolver = document.getElementById("prestamo-devolver-select");
  
  lista.innerHTML = "";
  selectArticulo.innerHTML = '<option value="">Seleccione un artículo primero</option>';
  selectPrestamoDevolver.innerHTML = '<option value="">Seleccione un préstamo</option>';
  
  if (!articulos || articulos.length === 0) {
    lista.innerHTML = '<li style="text-align: center; color: #a0aec0;">No hay artículos registrados</li>';
    return;
  }
  
  articulos.forEach((articulo, index) => {
    const li = document.createElement("li");
    const estadoClass = articulo.estado === ESTADOS.PRESTADO ? "prestado" : "disponible";
    const estadoTexto = articulo.estado === ESTADOS.PRESTADO ? "Prestado" : "Disponible";
    const badge = articulo.estado === ESTADOS.PRESTADO ? '<span class="badge badge-prestado">Prestado</span>' : '<span class="badge badge-disponible">Disponible</span>';
    
    li.innerHTML = articulo.nombre + " (" + articulo.codigo + ") " + badge + " - <span class=\"estado " + estadoClass + "\">" + estadoTexto + "</span>";
    lista.appendChild(li);
    
    // Agregar opciones a selectores
    const option1 = document.createElement("option");
    option1.value = articulo.codigo + "-" + index;
    option1.textContent = articulo.nombre + " (" + articulo.tipo + ")";
    selectArticulo.appendChild(option1);
    
    const option2 = document.createElement("option");
    option2.value = articulo.codigo + "-" + index;
    option2.textContent = articulo.nombre + " (" + articulo.tipo + ")";
    selectPrestamoDevolver.appendChild(option2);
  });
  
  // Botones de exportar/importar
  const datos = obtenerDatos();
  const articuloCount = datos.articulos ? datos.articulos.length : 0;
  const alumnoCount = datos.alumnos ? datos.alumnos.length : 0;
  const prestamoCount = datos.prestamos ? datos.prestamos.length : 0;
  
  // Agregar controles de export/import al header o footer
  const header = document.querySelector('header');
  if (header) {
    const controles = document.createElement('div');
    controles.style.marginTop = '1rem';
    controles.style.display = 'flex';
    controles.style.gap = '1rem';
    controles.style.flexWrap = 'wrap';
    controles.innerHTML = `
      <button class="btn-secondary" onclick="exportarDatos()" style="background: #63b3e8; box-shadow: 0 4px 14px rgba(99, 179, 232, 0.4);">
        📥 Exportar Respaldo
      </button>
      <button class="btn-secondary" onclick="importarDatos()" style="background: #a0aec0; box-shadow: 0 4px 14px rgba(160, 174, 192, 0.4);">
        📤 Importar Respaldo
      </button>
      <span style="font-size: 0.8rem; color: #a0aec0;">${articuloCount} art. | ${alumnoCount} alumnos | ${prestamoCount} préstamos</span>
    `;
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    header.insertBefore(controles, header.firstChild);
  }
}

// Formulario: Registrar alumno
if (typeof document !== "undefined") { document.addEventListener("DOMContentLoaded", function() {
  inicializarDatos();
  
  // Formulario: Registrar alumno
  const alumnoForm = document.getElementById("alumno-form");
  if (alumnoForm) {
    alumnoForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const apellidos = document.getElementById("apellidos").value.trim();
      const telefono = document.getElementById("telefono").value.trim();
      const dni = document.getElementById("dni").value.trim();
      if (!nombre || !apellidos || !telefono || !dni) {
        alert("Por favor completa todos los campos");
        return;
      }
      const datos = obtenerDatos();
      datos.alumnos.push({ nombre, apellidos, telefono, dni });
      guardarDatos(datos);
      cargarSelects();
      alumnoForm.reset();
    });
  }
  
  // Formulario: Registrar artículo
  const articuloForm = document.getElementById("articulo-form");
  if (articuloForm) {
    articuloForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const tipo = document.getElementById("articulo-tipo").value;
      const nombre = document.getElementById("articulo-nombre").value.trim();
      const codigo = document.getElementById("articulo-codigo").value.trim();
      
      if (!tipo || !nombre || !codigo) {
        alert("Por favor completa todos los campos del artículo");
        return;
      }
      
      // Verificar que el código no exista ya
      const datos = obtenerDatos();
      if (buscarArticuloPorCodigo(codigo, datos.articulos)) {
        alert("Ya existe un artículo con ese código. Por favor usa un código único.");
        return;
      }
      
      // Crear nuevo artículo
      const nuevoArticulo = new Articulo(tipo, nombre, codigo);
      datos.articulos.push(nuevoArticulo);
      guardarDatos(datos);
      
      // Actualizar interfaz
      cargarDatosEnFormularios();
      alert("Artículo guardado exitosamente: " + nombre + " (" + codigo + ")");
    });
  }
  
  // Búsqueda y filtro en catálogo
  document.getElementById("buscador").addEventListener("input", filtrarArticulos);
  document.getElementById("filtro-tipo").addEventListener("change", filtrarArticulos);
  
  function filtrarArticulos() {
    const busqueda = document.getElementById("buscador").value.toLowerCase();
    const tipo = document.getElementById("filtro-tipo").value;
    const datos = obtenerDatos();
    let articulos = datos.articulos;
    
    if (tipo) {
      articulos = articulos.filter(a => a.tipo === tipo);
    }
    
    articulos = articulos.filter(a => a.nombre.toLowerCase().includes(busqueda));
    
    const lista = document.getElementById("lista-articulos");
    lista.innerHTML = "";
    
    if (!articulos || articulos.length === 0) {
      lista.innerHTML = '<li>No hay artículos registrados</li>';
    } else {
      articulos.forEach((articulo, index) => {
        const li = document.createElement("li");
        const estadoClass = articulo.estado === ESTADOS.PRESTADO ? "prestado" : "disponible";
        const estadoTexto = articulo.estado === ESTADOS.PRESTADO ? "Prestado" : "Disponible";
        li.innerHTML = articulo.nombre + " (" + articulo.codigo + ") - <span class=\"estado " + estadoClass + "\">" + estadoTexto + "</span>";
        lista.appendChild(li);
      });
    }
    
    // Actualizar selector de artículo en préstamo
    const selectArticulo = document.getElementById("articulo-select");
    selectArticulo.innerHTML = '<option value="">Seleccione un artículo primero</option>';
    
    articulos.forEach(a => {
      const option = document.createElement("option");
      option.value = a.codigo;
      option.textContent = a.nombre + " (" + a.tipo + ")";
      selectArticulo.appendChild(option);
    });
    
    document.getElementById("articulo-select").disabled = articulos.length === 0;
  }
  
  // Formulario: Registrar préstamo
  document.getElementById("prestamo-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const articuloSelect = document.getElementById("articulo-select");
    const alumnoSelect = document.getElementById("alumno-select");
    const fechaInput = document.getElementById("fecha-devolucion");
    
    const articuloCodigo = articuloSelect.value;
    const alumnoCodigo = alumnoSelect.value;
    const fechaDevolucion = fechaInput.value;
    
    if (!articuloCodigo || !alumnoCodigo || !fechaDevolucion) {
      alert("Por favor completa todos los campos");
      return;
    }
    
    // Validar que la fecha sea un día hábil
    function esDiaHabil(fechaStr) {
      const fecha = new Date(fechaStr);
      const diaSemana = fecha.getDay();
      return diaSemana >= 1 && diaSemana <= 5; // lunes-viernes
    }
    
    if (!esDiaHabil(fechaDevolucion)) {
      alert("La fecha de devolución debe ser un día hábil (lunes-viernes). Fines de semana y festivos no permitidos.");
      return;
    }
    
    const datos = obtenerDatos();
    
    // Encontrar el artículo y alumno
    const articuloObj = datos.articulos.find(a => a.codigo === articuloCodigo);
    const alumnoObj = datos.alumnos.find(a => a.dni === alumnoCodigo.split("-")[0]);
    
    if (!articuloObj || !alumnoObj) {
      alert("Error al procesar los datos");
      return;
    }
    
    // Verificar que el artículo esté disponible
    if (articuloObj.estado === ESTADOS.PRESTADO) {
      alert("Este artículo ya está prestado. No puede solicitar otro préstamo.");
      return;
    }
    
    // Crear el préstamo
    const nuevoPrestamo = {
      articulo: articuloObj,
      alumno: alumnoObj,
      fechaDevolucionPrevista: fechaDevolucion,
      fechaDevolucionReal: null,
      multa: 0
    };
    datos.prestamos.push(nuevoPrestamo);
    
    // Actualizar estado del artículo
    articuloObj.estado = ESTADOS.PRESTADO;
    
    guardarDatos(datos);
    
    // Actualizar UI
    cargarSelects();
    document.getElementById("prestamo-form").reset();
    document.getElementById("articulo-select").disabled = true;
    document.getElementById("alumno-select").disabled = true;
    document.querySelector("#registrar-prestamo .btn-primary").disabled = true;
    
    // Mostrar en historial
    renderizarHistorial(datos.prestamos);
  });
  
  // Formulario: Registrar devolución
  document.getElementById("devolucion-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const selectPrestamo = document.getElementById("prestamo-devolver-select");
    const prestamoCodigo = selectPrestamo.value;
    
    if (!prestamoCodigo) {
      alert("Por favor seleccione un préstamo");
      return;
    }
    
    const datos = obtenerDatos();
    const prestamoObj = datos.prestamos.find(p => p.articulo.codigo + "-" + p.alumno.dni === prestamoCodigo);
    
    if (!prestamoObj) {
      alert("Préstamo no encontrado");
      return;
    }
    
    // Marcar fecha de devolución real
    const hoy = new Date();
    const hoyStr = hoy.toISOString().split("T")[0]; // YYYY-MM-DD formato local
    prestamoObj.fechaDevolucionReal = hoyStr;
    
    // Calcular multa si hay retraso
    function diasHabilEntre(fechaInicioStr, fechaFinStr) {
      const inicio = new Date(fechaInicioStr);
      const fin = new Date(fechaFinStr);
      fin.setHours(23, 59, 59);
      let dias = 0;
      const actual = new Date(inicio);
      while (actual <= fin) {
        const diaSemana = actual.getDay();
        if (diaSemana >= 1 && diaSemana <= 5) {
          dias++;
        }
        actual.setDate(actual.getDate() + 1);
      }
      return dias;
    }
    
    const diasRetardo = diasHabilEntre(prestamoObj.fechaDevolucionPrevista, hoyStr);
    prestamoObj.multa = diasRetardo; // 1€ por día hábil
    
    // Cambiar estado del artículo a disponible
    const articuloObj = datos.articulos.find(a => a.tipo === prestamoObj.articulo.tipo && a.codigo === prestamoObj.articulo.codigo);
    if (articuloObj) {
      articuloObj.estado = ESTADOS.DISPONIBLE;
    }
    
    guardarDatos(datos);
    
    // Mostrar mensaje de multa si corresponde
    const mensajeRetardo = document.getElementById("mensaje-retardo");
    if (prestamoObj.multa > 0) {
      mensajeRetardo.style.display = "block";
      mensajeRetardo.textContent = "💰 Alerta: Retraso de " + prestamoObj.multa + " día(s) → multa de " + prestamoObj.multa + "€";
    } else {
      mensajeRetardo.style.display = "none";
    }
    
    // Actualizar UI
    cargarSelects();
    renderizarHistorial(datos.prestamos);
    alert("Devolución registrada exitosamente" + (prestamoObj.multa > 0 ? ": " + prestamoObj.multa + "€ de multa" : ""));
  });
  
  // Cargar datos iniciales
  function cargarDatosEnFormularios() {
    const datos = obtenerDatos();
    
    // Artículos de ejemplo si está vacío
    if (datos.articulos.length === 0) {
      const articulosIniciales = [
        new Articulo("libro", "Cien años de soledad", "LIB-001"),
        new Articulo("libro", "Don Quijote de la Mancha", "LIB-002"),
        new Articulo("portatil", "Portátil HP", "PT-001"),
        new Articulo("sala", "Sala de estudio A", "SAL-001"),
        new Articulo("impresora-3d", "Impresora 3D", "IMP-001")
      ];
      datos.articulos = articulosIniciales;
      guardarDatos(datos);
    }
    
    cargarSelects();
  }
  
  function Articulo(tipo, nombre, codigo) {
    this.tipo = tipo;
    this.nombre = nombre;
    this.codigo = codigo;
    this.estado = ESTADOS.DISPONIBLE;
  }
  
  function cargarSelects() {
    const datos = obtenerDatos();
    
    // Cargar alumno en préstamo y devolución
    const selectArticulo = document.getElementById("articulo-select");
    const selectAlumnoPrestamo = document.getElementById("alumno-select");
    const selectPrestamoDevolver = document.getElementById("prestamo-devolver-select");
    
    // Limpiar y cargar alumnos
    selectAlumnoPrestamo.innerHTML = '<option value="">Seleccione un alumno primero</option>';
    selectPrestamoDevolver.innerHTML = '<option value="">Seleccione un préstamo</option>';
    
    (datos.alumnos || []).forEach((a, index) => {
      const option1 = document.createElement("option");
      option1.value = a.dni + "-" + index;
      option1.textContent = a.nombre + " " + a.apellidos;
      selectAlumnoPrestamo.appendChild(option1);
      
      const option2 = document.createElement("option");
      option2.value = a.dni + "-" + index;
      option2.textContent = a.nombre + " " + a.apellidos;
      selectPrestamoDevolver.appendChild(option2);
    });
    
    // Cargar artículos
    selectArticulo.innerHTML = '<option value="">Seleccione un artículo primero</option>';
    
    (datos.articulos || []).forEach((a, index) => {
      const option = document.createElement("option");
      option.value = a.tipo + "-" + a.codigo + "-" + index;
      option.textContent = a.nombre + " (" + a.tipo + ")";
      selectArticulo.appendChild(option);
    });
    
    // Habilitar/deshabilitar botones según haya datos
    const tieneAlumnos = datos.alumnos.length > 0;
    const tieneArticulos = datos.articulos.length > 0;
    
    document.getElementById("articulo-select").disabled = !tieneArticulos;
    document.getElementById("alumno-select").disabled = !tieneAlumnos;
    document.querySelector("#registrar-prestamo .btn-primary").disabled = !tieneAlumnos || !tieneArticulos;
    
    // Renderizar catálogo
    renderizarArticulos(datos.articulos);
    
    // Renderizar historial
    renderizarHistorial(datos.prestamos);
  }
  
  function renderizarArticulos(articulosFiltrados = null) {
    const lista = document.getElementById("lista-articulos");
    lista.innerHTML = "";
    
    const articulos = articulosFiltrados || (datos ? datos.articulos : []);
    
    if (!articulos || articulos.length === 0) {
      lista.innerHTML = '<li>No hay artículos registrados</li>';
      return;
    }
    
    articulos.forEach((articulo, index) => {
      const li = document.createElement("li");
      const estadoClass = articulo.estado === ESTADOS.PRESTADO ? "prestado" : "disponible";
      const estadoTexto = articulo.estado === ESTADOS.PRESTADO ? "Prestado" : "Disponible";
      li.innerHTML = articulo.nombre + " ([" + articulo.codigo + "]) - <span class=\"estado " + estadoClass + "\">" + estadoTexto + "</span>";
      lista.appendChild(li);
    });
  }
  
  function renderizarHistorial(prestamos) {
    const lista = document.getElementById("lista-historial");
    const vacio = document.getElementById("historial-vacío");
    
    if (!prestamos || prestamos.length === 0) {
      vacio.style.display = "block";
      lista.innerHTML = "";
      return;
    }
    
    vacio.style.display = "none";
    lista.innerHTML = "";
    
    prestamos.forEach((p, index) => {
      const li = document.createElement("li");
      const fechaReal = p.fechaDevolucionReal ? new Date(p.fechaDevolucionReal).toLocaleDateString() : "No devuelto";
      li.innerHTML = "Artículo: " + p.articulo.nombre + " - Alumno: " + p.alumno.nombre + " " + p.alumno.apellidos + " - Devolución prevista: " + p.fechaDevolucionPrevista + " - Devolución real: " + fechaReal;
      lista.appendChild(li);
    });
  }
  
  // Event listeners para el menú principal dentro del DOMContentLoaded
  const menuPrincipal = document.getElementById("menu-principal");
  if (menuPrincipal) {
    const botonesMenu = menuPrincipal.querySelectorAll(".boton-menu");
    botonesMenu.forEach((boton) => {
      boton.addEventListener("click", () => {
        const seccion = boton.getAttribute("data-seccion");
        navegarA(seccion);
      });
    });
  }
  
  // Inicializar: mostrar la sección de registro de alumnos al cargar
  const seccionAlumno = document.getElementById("seccion-alumno");
  if (seccionAlumno) {
    navegarA("seccion-alumno");
  }
});
}
// Exportar para node --test (patron condicional)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calcularDiasMapa, obtenerNivelIntensidad, contarPrestamosPorDia, hayPrestamosEnPeriodo, esDiaFuturo, estaDentroDelPeriodo, esDiaHabil, formatearTextoCelda, obtenerLeyenda, verificarReservaDuplicada, validarFechaHabil, validarHorario, calcularDiasRetraso, calcularMulta, buscarArticuloPorCodigo, buscarAlumnoPorDni };
}




