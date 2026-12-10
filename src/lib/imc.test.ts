import { describe, expect, it } from 'vitest';
import { calcularImc } from './imc';

describe('calcularImc', () => {
  it('calcula el IMC con un decimal (70 kg, 175 cm → 22,9)', () => {
    expect(calcularImc(70, 175)).toBe(22.9);
  });
});
