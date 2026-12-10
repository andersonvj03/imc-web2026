import { describe, expect, it } from 'vitest';
import { CATEGORIAS } from '../content/categorias';
import {
  calcularImc,
  clasificarImc,
  evaluar,
  formatearDecimal,
  MENSAJE_COMBINACION,
  parsearNumero,
  posicionEnEscala,
  rangoSaludable,
  validarEntrada,
} from './imc';

describe('parsearNumero', () => {
  it.each([
    ['70', 70],
    ['70,5', 70.5],
    ['70.5', 70.5],
    ['  175  ', 175],
    ['70.', 70],
    [',5', 0.5],
  ])('convierte "%s" en %d', (texto, esperado) => {
    expect(parsearNumero(texto)).toBe(esperado);
  });

  it.each(['', 'abc', '70kg', '-5', '1e3', '7,0,5', '70 5', 'Infinity'])(
    'rechaza "%s"',
    (texto) => {
      expect(parsearNumero(texto)).toBeNull();
    },
  );
});

describe('validarEntrada', () => {
  it('acepta valores dentro de rango', () => {
    expect(validarEntrada({ peso: '70,5', altura: '175' })).toEqual({
      ok: true,
      value: { pesoKg: 70.5, alturaCm: 175 },
    });
  });

  it('acepta los extremos exactos de los límites', () => {
    expect(validarEntrada({ peso: '2', altura: '50' }).ok).toBe(true);
    expect(validarEntrada({ peso: '400', altura: '250' }).ok).toBe(true);
  });

  it('pide ambos campos cuando están vacíos', () => {
    expect(validarEntrada({ peso: '', altura: '  ' })).toEqual({
      ok: false,
      error: [
        { campo: 'peso', mensaje: 'Introduce tu peso' },
        { campo: 'altura', mensaje: 'Introduce tu altura' },
      ],
    });
  });

  it.each([
    ['1.9', '175', 'peso', 'El peso debe estar entre 2 y 400 kg'],
    ['400.1', '175', 'peso', 'El peso debe estar entre 2 y 400 kg'],
    ['70', '49', 'altura', 'La altura debe estar entre 50 y 250 cm'],
    ['70', '251', 'altura', 'La altura debe estar entre 50 y 250 cm'],
  ])('rechaza fuera de rango (peso %s, altura %s)', (peso, altura, campo, mensaje) => {
    expect(validarEntrada({ peso, altura })).toEqual({ ok: false, error: [{ campo, mensaje }] });
  });

  it('explica el formato cuando no es un número', () => {
    const resultado = validarEntrada({ peso: 'setenta', altura: '175' });
    expect(resultado.ok).toBe(false);
    if (!resultado.ok) expect(resultado.error[0]?.mensaje).toMatch(/número válido/);
  });
});

describe('calcularImc', () => {
  it('calcula el IMC con un decimal (70 kg, 175 cm → 22,9)', () => {
    expect(calcularImc(70, 175)).toBe(22.9);
  });

  it('redondea correctamente al decimal más cercano', () => {
    expect(calcularImc(99.84, 200)).toBe(25); // 24,96 → 25,0
    expect(calcularImc(99.8, 200)).toBe(25); // 24,95 → 25,0
    expect(calcularImc(99.76, 200)).toBe(24.9); // 24,94 → 24,9
  });
});

describe('clasificarImc', () => {
  it.each([
    [10, 'bajo-peso'],
    [18.4, 'bajo-peso'],
    [18.5, 'normal'],
    [24.9, 'normal'],
    [25, 'sobrepeso'],
    [29.9, 'sobrepeso'],
    [30, 'obesidad-1'],
    [34.9, 'obesidad-1'],
    [35, 'obesidad-2'],
    [39.9, 'obesidad-2'],
    [40, 'obesidad-3'],
    [80, 'obesidad-3'],
  ])('IMC %d → %s', (imc, id) => {
    expect(clasificarImc(imc).id).toBe(id);
  });

  it('las categorías son contiguas y sin huecos', () => {
    CATEGORIAS.slice(1).forEach((categoria, i) => {
      expect(categoria.min).toBe(CATEGORIAS[i]?.max);
    });
  });
});

describe('rangoSaludable', () => {
  it('175 cm → 56,7 a 76,3 kg', () => {
    expect(rangoSaludable(175)).toEqual({ min: 56.7, max: 76.3 });
  });
});

describe('posicionEnEscala', () => {
  it('ancla los extremos y escala linealmente entre 12 y 45', () => {
    expect(posicionEnEscala(5)).toBe(0);
    expect(posicionEnEscala(12)).toBe(0);
    expect(posicionEnEscala(28.5)).toBe(50);
    expect(posicionEnEscala(45)).toBe(100);
    expect(posicionEnEscala(60)).toBe(100);
  });
});

describe('evaluar', () => {
  it('caso de referencia: 70 kg y 175 cm', () => {
    const resultado = evaluar({ peso: '70', altura: '175' });
    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;
    expect(resultado.value.imc).toBe(22.9);
    expect(resultado.value.categoria.etiqueta).toBe('Peso normal');
    expect(resultado.value.rangoSaludable).toEqual({ min: 56.7, max: 76.3 });
  });

  it('clasifica sobre el valor redondeado (24,96 se ve 25,0 → sobrepeso)', () => {
    const resultado = evaluar({ peso: '99,84', altura: '200' });
    expect(resultado.ok && resultado.value.categoria.id).toBe('sobrepeso');
  });

  it('devuelve los errores de validación sin calcular', () => {
    expect(evaluar({ peso: '', altura: '175' }).ok).toBe(false);
  });

  it.each([
    ['2', '250', 'IMC 0,3'],
    ['400', '120', 'IMC 277,8'],
    ['5,7', '85', 'IMC 7,9'],
    ['72,3', '85', 'IMC 100,1'],
  ])('rechaza combinaciones inverosímiles (%s kg, %s cm → %s)', (peso, altura) => {
    expect(evaluar({ peso, altura })).toEqual({
      ok: false,
      error: [{ campo: 'combinacion', mensaje: MENSAJE_COMBINACION }],
    });
  });

  it.each([
    ['5,8', '85'], // IMC 8,0
    ['72,2', '85'], // IMC 99,9
  ])('acepta los extremos verosímiles (%s kg, %s cm)', (peso, altura) => {
    expect(evaluar({ peso, altura }).ok).toBe(true);
  });
});

describe('formatearDecimal', () => {
  it('usa coma decimal y siempre un decimal', () => {
    expect(formatearDecimal(22.9)).toBe('22,9');
    expect(formatearDecimal(25)).toBe('25,0');
  });
});
