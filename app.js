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
// AplicaciÃ³n de Biblioteca - GestiÃ³n de PrÃ©stamos
// Funciona abriendo index.html con doble clic, sin servidor ni instalaciÃ³n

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

// Event listeners cuando el DOM estÃ© listo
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
  
  // BÃºsqueda y filtro en catÃ¡logo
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
      lista.innerHTML = '<li>No hay artÃ­culos registrados</li>';
    } else {
      articulos.forEach((articulo, index) => {
        const li = document.createElement("li");
        const estadoClass = articulo.estado === ESTADOS.PRESTADO ? "prestado" : "disponible";
        const estadoTexto = articulo.estado === ESTADOS.PRESTADO ? "Prestado" : "Disponible";
        li.innerHTML = articulo.nombre + " (" + articulo.codigo + ") - <span class=\"estado " + estadoClass + "\">" + estadoTexto + "</span>";
        lista.appendChild(li);
      });
    }
    
    // Actualizar selector de artÃ­culo en prÃ©stamo
    const selectArticulo = document.getElementById("articulo-select");
    selectArticulo.innerHTML = '<option value="">Seleccione un artÃ­culo primero</option>';
    
    articulos.forEach(a => {
      const option = document.createElement("option");
      option.value = a.codigo;
      option.textContent = a.nombre + " (" + a.tipo + ")";
      selectArticulo.appendChild(option);
    });
    
    document.getElementById("articulo-select").disabled = articulos.length === 0;
  }
  
  // Formulario: Registrar prÃ©stamo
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
    
    // Validar que la fecha sea un dÃ­a hÃ¡bil
    function esDiaHabil(fechaStr) {
      const fecha = new Date(fechaStr);
      const diaSemana = fecha.getDay();
      return diaSemana >= 1 && diaSemana <= 5; // lunes-viernes
    }
    
    if (!esDiaHabil(fechaDevolucion)) {
      alert("La fecha de devoluciÃ³n debe ser un dÃ­a hÃ¡bil (lunes-viernes). Fines de semana y festivos no permitidos.");
      return;
    }
    
    const datos = obtenerDatos();
    
    // Encontrar el artÃ­culo y alumno
    const articuloObj = datos.articulos.find(a => a.codigo === articuloCodigo);
    const alumnoObj = datos.alumnos.find(a => a.dni === alumnoCodigo.split("-")[0]);
    
    if (!articuloObj || !alumnoObj) {
      alert("Error al procesar los datos");
      return;
    }
    
    // Verificar que el artÃ­culo estÃ© disponible
    if (articuloObj.estado === ESTADOS.PRESTADO) {
      alert("Este artÃ­culo ya estÃ¡ prestado. No puede solicitar otro prÃ©stamo.");
      return;
    }
    
    // Crear el prÃ©stamo
    const nuevoPrestamo = {
      articulo: articuloObj,
      alumno: alumnoObj,
      fechaDevolucionPrevista: fechaDevolucion,
      fechaDevolucionReal: null,
      multa: 0
    };
    datos.prestamos.push(nuevoPrestamo);
    
    // Actualizar estado del artÃ­culo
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
  
  // Formulario: Registrar devoluciÃ³n
  document.getElementById("devolucion-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const selectPrestamo = document.getElementById("prestamo-devolver-select");
    const prestamoCodigo = selectPrestamo.value;
    
    if (!prestamoCodigo) {
      alert("Por favor seleccione un prÃ©stamo");
      return;
    }
    
    const datos = obtenerDatos();
    const prestamoObj = datos.prestamos.find(p => p.articulo.codigo + "-" + p.alumno.dni === prestamoCodigo);
    
    if (!prestamoObj) {
      alert("PrÃ©stamo no encontrado");
      return;
    }
    
    // Marcar fecha de devoluciÃ³n real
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
    prestamoObj.multa = diasRetardo; // 1â‚¬ por dÃ­a hÃ¡bil
    
    // Cambiar estado del artÃ­culo a disponible
    const articuloObj = datos.articulos.find(a => a.tipo === prestamoObj.articulo.tipo && a.codigo === prestamoObj.articulo.codigo);
    if (articuloObj) {
      articuloObj.estado = ESTADOS.DISPONIBLE;
    }
    
    guardarDatos(datos);
    
    // Mostrar mensaje de multa si corresponde
    const mensajeRetardo = document.getElementById("mensaje-retardo");
    if (prestamoObj.multa > 0) {
      mensajeRetardo.style.display = "block";
      mensajeRetardo.textContent = "ðŸ’° Alerta: Retraso de " + prestamoObj.multa + " dÃ­a(s) â†’ multa de " + prestamoObj.multa + "â‚¬";
    } else {
      mensajeRetardo.style.display = "none";
    }
    
    // Actualizar UI
    cargarSelects();
    renderizarHistorial(datos.prestamos);
    alert("DevoluciÃ³n registrada exitosamente" + (prestamoObj.multa > 0 ? ": " + prestamoObj.multa + "â‚¬ de multa" : ""));
  });
  
  // Cargar datos iniciales
  function cargarDatosEnFormularios() {
    const datos = obtenerDatos();
    
    // ArtÃ­culos de ejemplo si estÃ¡ vacÃ­o
    if (datos.articulos.length === 0) {
      const articulosIniciales = [
        new Articulo("libro", "Cien aÃ±os de soledad", "LIB-001"),
        new Articulo("libro", "Don Quijote de la Mancha", "LIB-002"),
        new Articulo("portatil", "PortÃ¡til HP", "PT-001"),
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
    
    // Cargar alumno en prÃ©stamo y devoluciÃ³n
    const selectArticulo = document.getElementById("articulo-select");
    const selectAlumnoPrestamo = document.getElementById("alumno-select");
    const selectPrestamoDevolver = document.getElementById("prestamo-devolver-select");
    
    // Limpiar y cargar alumnos
    selectAlumnoPrestamo.innerHTML = '<option value="">Seleccione un alumno primero</option>';
    selectPrestamoDevolver.innerHTML = '<option value="">Seleccione un prÃ©stamo</option>';
    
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
    
    // Cargar artÃ­culos
    selectArticulo.innerHTML = '<option value="">Seleccione un artÃ­culo primero</option>';
    
    (datos.articulos || []).forEach((a, index) => {
      const option = document.createElement("option");
      option.value = a.tipo + "-" + a.codigo + "-" + index;
      option.textContent = a.nombre + " (" + a.tipo + ")";
      selectArticulo.appendChild(option);
    });
    
    // Habilitar/deshabilitar botones segÃºn haya datos
    const tieneAlumnos = datos.alumnos.length > 0;
    const tieneArticulos = datos.articulos.length > 0;
    
    document.getElementById("articulo-select").disabled = !tieneArticulos;
    document.getElementById("alumno-select").disabled = !tieneAlumnos;
    document.querySelector("#registrar-prestamo .btn-primary").disabled = !tieneAlumnos || !tieneArticulos;
    
    // Renderizar catÃ¡logo
    renderizarArticulos(datos.articulos);
    
    // Renderizar historial
    renderizarHistorial(datos.prestamos);
  }
  
  function renderizarArticulos(articulosFiltrados = null) {
    const lista = document.getElementById("lista-articulos");
    lista.innerHTML = "";
    
    const articulos = articulosFiltrados || (datos ? datos.articulos : []);
    
    if (!articulos || articulos.length === 0) {
      lista.innerHTML = '<li>No hay artÃ­culos registrados</li>';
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
    const vacio = document.getElementById("historial-vacÃ­o");
    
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
      li.innerHTML = "ArtÃ­culo: " + p.articulo.nombre + " - Alumno: " + p.alumno.nombre + " " + p.alumno.apellidos + " - DevoluciÃ³n prevista: " + p.fechaDevolucionPrevista + " - DevoluciÃ³n real: " + fechaReal;
      lista.appendChild(li);
    });
  }
});
}
// Exportar para node --test (patron condicional)
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calcularDiasMapa, obtenerNivelIntensidad, contarPrestamosPorDia, hayPrestamosEnPeriodo, esDiaFuturo, estaDentroDelPeriodo, esDiaHabil, formatearTextoCelda, obtenerLeyenda };
}



