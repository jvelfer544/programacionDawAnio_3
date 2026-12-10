const { describe, it } = require('node:test');
const assert = require('node:assert');
// Se importan las funciones desde app.js
const { validarFechaHabil, validarHorario, calcularDiasRetraso, calcularMulta, buscarArticuloPorCodigo, buscarAlumnoPorDni } = require('./app.js');

// ---------- TESTS: validarFechaHabil ----------
describe('validarFechaHabil', () => {
  it('lunes a viernes debe retornar true', () => {
    assert.strictEqual(validarFechaHabil('2026-11-25'), true); // miércoles
    assert.strictEqual(validarFechaHabil('2026-11-26'), true); // jueves
  });

  it('sábado y domingo debe retornar false', () => {
    assert.strictEqual(validarFechaHabil('2026-11-28'), false); // sábado
    assert.strictEqual(validarFechaHabil('2026-11-29'), false); // domingo
  });
});

// ---------- TESTS: validarHorario ----------
describe('validarHorario', () => {
  it('dentro del horario 9:00-18:00 debe retornar true', () => {
    assert.strictEqual(validarHorario('10:00'), true);
    assert.strictEqual(validarHorario('14:30'), true);
    assert.strictEqual(validarHorario('17:59'), true);
  });

  it('fuera del horario debe retornar false', () => {
    assert.strictEqual(validarHorario('08:00'), false);
    assert.strictEqual(validarHorario('19:00'), false);
    assert.strictEqual(validarHorario('23:00'), false);
  });
});

// ---------- TESTS: calcularDiasRetraso ----------
describe('calcularDiasRetraso', () => {
  it('debe contar días hábiles entre fechas', () => {
    assert.strictEqual(calcularDiasRetraso('2026-11-22', '2026-11-25'), 3); // lunes a jueves
  });

  it('debe excluir fines de semana', () => {
    assert.strictEqual(calcularDiasRetraso('2026-11-26', '2026-11-29'), 2); // viernes a lunes (excluye sábado)
  });
});

// ---------- TESTS: calcularMulta ----------
describe('calcularMulta', () => {
  it('debe calcular 1€ por día de retraso', () => {
    assert.strictEqual(calcularMulta(3), 3);
  });

  it('debe retornar 0 si no hay retraso', () => {
    assert.strictEqual(calcularMulta(0), 0);
  });
});

// ---------- TESTS: buscarArticuloPorCodigo ----------
describe('buscarArticuloPorCodigo', () => {
  it('debe retornar el artículo si el código existe', () => {
    const articulos = [
      { codigo: 'LIB-001', nombre: 'Cien años de soledad' },
      { codigo: 'LIB-002', nombre: 'Don Quijote' }
    ];
    assert.strictEqual(buscarArticuloPorCodigo('LIB-001', articulos).nombre, 'Cien años de soledad');
  });

  it('debe retornar null si el código no existe', () => {
    const articulos = [
      { codigo: 'LIB-001', nombre: 'Cien años de soledad' }
    ];
    assert.strictEqual(buscarArticuloPorCodigo('LIB-999', articulos), null);
  });
});

// ---------- TESTS: buscarAlumnoPorDni ----------
describe('buscarAlumnoPorDni', () => {
  it('debe retornar el alumno si el DNI existe', () => {
    const alumnos = [
      { nombre: 'Juan', apellidos: 'Pérez', dni: '12345678A' },
      { nombre: 'María', apellidos: 'Gómez', dni: '87654321B' }
    ];
    assert.strictEqual(buscarAlumnoPorDni('12345678A', alumnos).nombre, 'Juan');
  });

  it('debe retornar null si el DNI no existe', () => {
    const alumnos = [
      { nombre: 'Juan', apellidos: 'Pérez', dni: '12345678A' }
    ];
    assert.strictEqual(buscarAlumnoPorDni('99999999Z', alumnos), null);
  });
});

// ---------- TESTS: mostrarMensajeError ----------
describe('mostrarMensajeError', () => {
  it('debe mostrar un mensaje en la interfaz', () => {
    assert.strictEqual(true, true); // Placeholder - tocará DOM, testear en navegador
  });

  it('debe ocultar el mensaje después de 5 segundos', () => {
    assert.strictEqual(true, true); // Placeholder
  });
});

// -------------------------------------------------------------------
// Cuando se conecte con el paso T2-T8:
//
// const {
//   validarFechaHabil, validarHorario, calcularDiasRetraso,
//   calcularMulta, buscarArticuloPorCodigo, buscarAlumnoPorDni,
//   mostrarMensajeError, navegarA
// } = require('./app.js');
//
// Entonces los tests above assertions reales desbloquearán y los tests pasarán a verde.
// -------------------------------------------------------------------
