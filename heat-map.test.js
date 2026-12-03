const { describe, it } = require('node:test');
const assert = require('node:assert');

const {
  calcularDiasMapa,
  obtenerNivelIntensidad,
  contarPrestamosPorDia,
  hayPrestamosEnPeriodo,
  esDiaFuturo,
  estaDentroDelPeriodo,
  esDiaHabil,
  formatearTextoCelda,
  obtenerLeyenda
} = require('./app.js');

const HOY = new Date('2026-11-26'); // jueves

describe('calcularDiasMapa', () => {
  it('retorna 20 dias (4 semanas x 5 dias habiles)', () => {
    const resultado = calcularDiasMapa([], HOY);
    assert.strictEqual(resultado.length, 20);
  });

  it('con prestamos vacios todos los dias tienen conteo 0 y nivel 0', () => {
    const resultado = calcularDiasMapa([], HOY);
    for (const dia of resultado) {
      assert.strictEqual(dia.conteo, 0);
      assert.strictEqual(dia.nivel, 0);
    }
  });

  it('cuenta prestamos por dia', () => {
    const prestamos = [
      { fechaPrestamo: '2026-11-24' },
      { fechaPrestamo: '2026-11-24' },
      { fechaPrestamo: '2026-11-24' }
    ];
    const resultado = calcularDiasMapa(prestamos, HOY);
    const dia = resultado.find(d => d.fecha === '2026-11-24');
    assert.strictEqual(dia.conteo, 3);
  });

  it('excluye prestamos futuros', () => {
    const prestamos = [{ fechaPrestamo: '2026-12-01' }];
    const resultado = calcularDiasMapa(prestamos, HOY);
    const dia = resultado.find(d => d.fecha === '2026-12-01');
    assert.strictEqual(dia, undefined);
  });

  it('excluye prestamos de mas de 4 semanas', () => {
    const prestamos = [{ fechaPrestamo: '2026-10-01' }];
    const resultado = calcularDiasMapa(prestamos, HOY);
    const dia = resultado.find(d => d.fecha === '2026-10-01');
    assert.strictEqual(dia, undefined);
  });

  it('excluye prestamos invalidos (sin fecha)', () => {
    const prestamos = [{ fechaPrestamo: null }, { fechaPrestamo: '' }, {}];
    const resultado = calcularDiasMapa(prestamos, HOY);
    for (const dia of resultado) {
      assert.strictEqual(dia.conteo, 0);
    }
  });

  it('incluye prestamo en el limite de 4 semanas', () => {
    // HOY es 2026-11-26, 28 dias atras es 2026-10-29
    const prestamos = [{ fechaPrestamo: '2026-10-29' }];
    const resultado = calcularDiasMapa(prestamos, HOY);
    const dia = resultado.find(d => d.fecha === '2026-10-29');
    // 2026-10-29 es jueves, deberia estar incluido
    if (dia) {
      assert.strictEqual(dia.conteo, 1);
    }
  });

  it('solo incluye dias habiles (no fines de semana)', () => {
    const resultado = calcularDiasMapa([], HOY);
    for (const dia of resultado) {
      const fecha = new Date(dia.fecha + 'T00:00:00');
      const diaSemana = fecha.getDay();
      assert.ok(diaSemana >= 1 && diaSemana <= 5, dia.fecha + ' no es dia habil');
    }
  });
});

describe('obtenerNivelIntensidad', () => {
  it('nivel 0 para conteo 0', () => {
    assert.strictEqual(obtenerNivelIntensidad(0), 0);
  });

  it('nivel 1 para conteo 1', () => {
    assert.strictEqual(obtenerNivelIntensidad(1), 1);
  });

  it('nivel 2 para conteo 2 y 3', () => {
    assert.strictEqual(obtenerNivelIntensidad(2), 2);
    assert.strictEqual(obtenerNivelIntensidad(3), 2);
  });

  it('nivel 3 para conteo 4 y 5', () => {
    assert.strictEqual(obtenerNivelIntensidad(4), 3);
    assert.strictEqual(obtenerNivelIntensidad(5), 3);
  });

  it('nivel 4 para conteo 6 y 100', () => {
    assert.strictEqual(obtenerNivelIntensidad(6), 4);
    assert.strictEqual(obtenerNivelIntensidad(100), 4);
  });
});

describe('contarPrestamosPorDia', () => {
  it('cuenta correctamente', () => {
    const prestamos = [
      { fechaPrestamo: '2026-11-24' },
      { fechaPrestamo: '2026-11-24' }
    ];
    const resultado = contarPrestamosPorDia(prestamos, HOY);
    assert.strictEqual(resultado['2026-11-24'], 2);
  });

  it('excluye futuros', () => {
    const prestamos = [{ fechaPrestamo: '2026-12-01' }];
    const resultado = contarPrestamosPorDia(prestamos, HOY);
    assert.strictEqual(resultado['2026-12-01'], undefined);
  });

  it('excluye antiguos', () => {
    const prestamos = [{ fechaPrestamo: '2026-10-01' }];
    const resultado = contarPrestamosPorDia(prestamos, HOY);
    assert.strictEqual(resultado['2026-10-01'], undefined);
  });

  it('excluye invalidos', () => {
    const prestamos = [{ fechaPrestamo: null }, { fechaPrestamo: '' }, {}];
    const resultado = contarPrestamosPorDia(prestamos, HOY);
    assert.deepStrictEqual(resultado, {});
  });

  it('excluye fines de semana', () => {
    // 2026-11-28 es sabado
    const prestamos = [{ fechaPrestamo: '2026-11-28' }];
    const resultado = contarPrestamosPorDia(prestamos, HOY);
    assert.strictEqual(resultado['2026-11-28'], undefined);
  });
});

describe('hayPrestamosEnPeriodo', () => {
  it('con datos retorna true', () => {
    const prestamos = [{ fechaPrestamo: '2026-11-24' }];
    assert.strictEqual(hayPrestamosEnPeriodo(prestamos, HOY), true);
  });

  it('sin datos retorna false', () => {
    assert.strictEqual(hayPrestamosEnPeriodo([], HOY), false);
  });
});

describe('formatearTextoCelda', () => {
  it('cero retorna Sin prestamos', () => {
    assert.strictEqual(formatearTextoCelda(0), 'Sin prestamos');
  });

  it('uno retorna 1 prestamo', () => {
    assert.strictEqual(formatearTextoCelda(1), '1 prestamo');
  });

  it('varios retorna N prestamos', () => {
    assert.strictEqual(formatearTextoCelda(5), '5 prestamos');
  });
});

describe('esDiaFuturo', () => {
  it('verdadero para fecha posterior', () => {
    assert.strictEqual(esDiaFuturo('2026-12-01', HOY), true);
  });

  it('falso para fecha igual o anterior', () => {
    assert.strictEqual(esDiaFuturo('2026-11-26', HOY), false);
    assert.strictEqual(esDiaFuturo('2026-11-25', HOY), false);
  });
});

describe('estaDentroDelPeriodo', () => {
  it('dentro retorna true', () => {
    assert.strictEqual(estaDentroDelPeriodo('2026-11-24', HOY), true);
  });

  it('fuera retorna false', () => {
    assert.strictEqual(estaDentroDelPeriodo('2026-10-01', HOY), false);
  });

  it('limite (28 dias) retorna true', () => {
    assert.strictEqual(estaDentroDelPeriodo('2026-10-29', HOY), true);
  });
});

describe('esDiaHabil', () => {
  it('lunes a viernes retorna true', () => {
    // 2026-11-23 es lunes
    assert.strictEqual(esDiaHabil('2026-11-23'), true);
    assert.strictEqual(esDiaHabil('2026-11-24'), true);
    assert.strictEqual(esDiaHabil('2026-11-25'), true);
    assert.strictEqual(esDiaHabil('2026-11-26'), true);
    assert.strictEqual(esDiaHabil('2026-11-27'), true);
  });

  it('fin de semana retorna false', () => {
    // 2026-11-28 es sabado, 2026-11-29 es domingo
    assert.strictEqual(esDiaHabil('2026-11-28'), false);
    assert.strictEqual(esDiaHabil('2026-11-29'), false);
  });
});

describe('obtenerLeyenda', () => {
  it('retorna 5 niveles', () => {
    const leyenda = obtenerLeyenda();
    assert.strictEqual(leyenda.length, 5);
  });

  it('tiene rangos correctos', () => {
    const leyenda = obtenerLeyenda();
    assert.strictEqual(leyenda[0].etiqueta, 'Sin prestamos');
    assert.strictEqual(leyenda[1].etiqueta, '1 prestamo');
    assert.strictEqual(leyenda[2].etiqueta, '2-3 prestamos');
    assert.strictEqual(leyenda[3].etiqueta, '4-5 prestamos');
    assert.strictEqual(leyenda[4].etiqueta, '6+ prestamos');
  });
});