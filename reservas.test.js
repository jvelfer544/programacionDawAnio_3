const { describe, it } = require('node:test');

// MOCK: today's date for tests
const hoy = new Date('2026-11-26'); // jueves

// ---------- TESTS: verificarReservaDuplicada ----------
describe('verificarReservaDuplicada', () => {
  it('debe devolver duplicado=false cuando no hay reservas', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe devolver duplicado=true cuando hay reserva vigente del mismo libro', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe devolver duplicado=true cuando el usuario está en lista de espera del libro', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: crearReserva ----------
describe('crearReserva', () => {
  it('debe crear reserva directa con estado "activa" al instante', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe crear reserva de lista de espera con estado "pendiente"', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: unirAListaEspera ----------
describe('unirAListaEspera', () => {
  it('debe añadir usuario al final de la lista FIFO', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe crear nueva lista si no existía', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: notificarDisponibilidad ----------
describe('notificarDisponibilidad', () => {
  it('debe generar notificación con estado "enviada"', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: calcularFechaLimiteConfirmacion ----------
describe('calcularFechaLimiteConfirmacion', () => {
  it('debe devolver 24 horas corridas después de ahora', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: confirmarReserva ----------
describe('confirmarReserva', () => {
  it('debe cambiar estado a "confirmada" y calcular fechaLimiteRecogera', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: procesarNoConfirmacion ----------
describe('procesarNoConfirmacion', () => {
  it('debe expirar reserva y ofrecer null si no hay lista', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: cancelarReserva ----------
describe('cancelarReserva', () => {
  it('debe ofrecer al siguiente de la lista cuando existe', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe devolver null si no hay lista de espera', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: calcularFechaLimiteRecogera ----------
describe('calcularFechaLimiteRecogera', () => {
  it('debe calcular 24h para recoger', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe extender plazo si cae en fin de semana', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: esDiaHábil ----------
describe('esDiaHábil', () => {
  it('lunes a viernes debe retornar true', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('sábado y domingo debe retornar false', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: formatoErrorReserva ----------
describe('formatoErrorReserva', () => {
  it('debe devolver mensaje para duplicado por reserva', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe devolver mensaje para duplicado por lista de espera', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// ---------- TESTS: esFechaHábil ----------
describe('esFechaHábil', () => {
  it('debe considerar festivos al validar', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });

  it('debe retornar true para fecha hábil normal', () => {
    throw new Error('FALTA IMPLEMENTAR');
  });
});

// -------------------------------------------------------------------
// Cuando se conecte con el paso T2-T13:
//
// const {
//   verificarReservaDuplicada, crearReserva, unirAListaEspera,
//   notificarDisponibilidad, calcularFechaLimiteConfirmacion,
//   confirmarReserva, procesarNoConfirmacion, cancelarReserva,
//   calcularFechaLimiteRecogera, esDiaHábil, esFechaHábil,
//   formatoErrorReserva, obtenerFestivos
// } = require('./app.js');
//
// Entonces los throw new Error acima serán reemplazados por assertions reales
// y los tests pasarán a verde.
// -------------------------------------------------------------------
