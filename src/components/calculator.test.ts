import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import html from '../../index.html?raw';
import { initCalculator } from './calculator';

const $ = <T extends HTMLElement = HTMLElement>(selector: string): T => {
  const elemento = document.querySelector<T>(selector);
  if (!elemento) throw new Error(`No existe ${selector}`);
  return elemento;
};

function calcular(peso: string, altura: string): void {
  $<HTMLInputElement>('#peso').value = peso;
  $<HTMLInputElement>('#altura').value = altura;
  $<HTMLFormElement>('#form-imc').dispatchEvent(
    new Event('submit', { bubbles: true, cancelable: true }),
  );
}

describe('calculadora (sobre el index.html real)', () => {
  beforeEach(() => {
    const pagina = new DOMParser().parseFromString(html, 'text/html');
    pagina.querySelectorAll('script').forEach((script) => script.remove());
    document.body.innerHTML = pagina.body.innerHTML;
    initCalculator();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('empieza con el resultado oculto', () => {
    expect($('#resultado').hidden).toBe(true);
  });

  it('70 kg y 175 cm → 22,9, Peso normal y rango 56,7–76,3 kg', () => {
    calcular('70', '175');
    expect($('#resultado').hidden).toBe(false);
    expect($('#imc-valor').textContent).toBe('22,9');
    expect($('#imc-categoria').textContent).toBe('Peso normal');
    expect($('#imc-categoria').dataset['categoria']).toBe('normal');
    expect($('#imc-rango').textContent).toBe('entre 56,7 y 76,3 kg');
  });

  it('anuncia el resultado en la región viva', () => {
    calcular('70', '175');
    const anuncio = $('#imc-anuncio');
    expect(anuncio.getAttribute('role')).toBe('status');
    expect(anuncio.textContent).toBe(
      'Tu IMC es 22,9: Peso normal. Peso saludable para tu altura: entre 56,7 y 76,3 kg.',
    );
  });

  it('acepta coma decimal', () => {
    calcular('70,5', '175');
    expect($('#imc-valor').textContent).toBe('23,0');
  });

  it('marca el tramo activo y describe la escala con texto', () => {
    calcular('95', '170'); // 32,9 → Obesidad grado I
    const activos = document.querySelectorAll<HTMLElement>('.escala-tramo[data-activo]');
    expect(activos).toHaveLength(1);
    expect(activos[0]?.dataset['categoria']).toBe('obesidad-1');
    expect($('#escala').getAttribute('aria-label')).toContain('Obesidad grado I');
  });

  it('campos vacíos → errores por campo, aria-invalid y foco en el primero', () => {
    calcular('', '');
    expect($('#peso-error').textContent).toBe('Introduce tu peso');
    expect($('#altura-error').textContent).toBe('Introduce tu altura');
    expect($('#peso').getAttribute('aria-invalid')).toBe('true');
    expect($('#peso').getAttribute('aria-describedby')).toBe('peso-error combinacion-error');
    expect(document.activeElement).toBe($('#peso'));
    expect($('#resultado').hidden).toBe(true);
  });

  it('fuera de rango → mensaje y sin resultado', () => {
    calcular('70', '300');
    expect($('#altura-error').textContent).toBe('La altura debe estar entre 50 y 250 cm');
    expect($('#peso').hasAttribute('aria-invalid')).toBe(false);
    expect(document.activeElement).toBe($('#altura'));
    expect($('#resultado').hidden).toBe(true);
  });

  it('oculta un resultado previo si el siguiente cálculo es inválido', () => {
    calcular('70', '175');
    calcular('70', '');
    expect($('#resultado').hidden).toBe(true);
    expect($('#imc-anuncio').textContent).toBe('');
  });

  it('limpia el error del campo al corregirlo', () => {
    calcular('', '175');
    const peso = $<HTMLInputElement>('#peso');
    peso.value = '7';
    peso.dispatchEvent(new Event('input', { bubbles: true }));
    expect(peso.hasAttribute('aria-invalid')).toBe(false);
    expect($('#peso-error').textContent).toBe('');
  });

  it('combinación inverosímil → error común, ambos campos inválidos, foco en peso', () => {
    calcular('2', '250');
    expect($('#combinacion-error').textContent).toMatch(/no es realista/);
    expect($('#peso').getAttribute('aria-invalid')).toBe('true');
    expect($('#altura').getAttribute('aria-invalid')).toBe('true');
    expect($('#peso-error').textContent).toBe('');
    expect(document.activeElement).toBe($('#peso'));
    expect($('#resultado').hidden).toBe(true);
  });

  it('al corregir un campo se limpia el error de combinación en ambos', () => {
    calcular('2', '250');
    const altura = $<HTMLInputElement>('#altura');
    altura.value = '25';
    altura.dispatchEvent(new Event('input', { bubbles: true }));
    expect($('#combinacion-error').textContent).toBe('');
    expect($('#peso').hasAttribute('aria-invalid')).toBe(false);
    expect(altura.hasAttribute('aria-invalid')).toBe(false);
  });

  it('al corregir un campo se conserva el error propio del otro', () => {
    calcular('', '');
    const altura = $<HTMLInputElement>('#altura');
    altura.value = '175';
    altura.dispatchEvent(new Event('input', { bubbles: true }));
    expect(altura.hasAttribute('aria-invalid')).toBe(false);
    expect($('#peso').getAttribute('aria-invalid')).toBe('true');
    expect($('#peso-error').textContent).toBe('Introduce tu peso');
  });

  it('no envía ni guarda datos', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const storageSpy = vi.spyOn(Storage.prototype, 'setItem');
    calcular('70', '175');
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
  });

  it('los campos no tienen `name`, así que un envío nativo no incluiría datos', () => {
    expect($('#peso').hasAttribute('name')).toBe(false);
    expect($('#altura').hasAttribute('name')).toBe(false);
  });
});
