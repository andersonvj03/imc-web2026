/**
 * Lógica de dominio del IMC. Pura: no accede al DOM ni a la red.
 * IMC = peso (kg) / altura (m)².
 */
import { CATEGORIAS, type Categoria } from '../content/categorias';

export const LIMITES = {
  peso: { min: 2, max: 400 },
  altura: { min: 50, max: 250 },
} as const;

/**
 * IMC verosímil en una persona adulta. Fuera de este intervalo la combinación de
 * peso y altura se considera un error de entrada (p. ej. 2 kg y 250 cm → 0,3).
 */
export const LIMITES_IMC = { min: 8, max: 100 } as const;

export const MENSAJE_COMBINACION =
  'Revisa los datos: la combinación de peso y altura no es realista para una persona adulta';

/** IMC normal según la OMS: de 18,5 a 24,9. */
const IMC_SALUDABLE = { min: 18.5, max: 24.9 } as const;

/** Extremos de la escala visual. Fuera de ellos el marcador se ancla al borde. */
export const ESCALA = { min: 12, max: 45 } as const;

export type Campo = 'peso' | 'altura';

/** `combinacion`: cada campo es válido por separado, pero juntos dan un IMC imposible. */
export type CampoError = Campo | 'combinacion';

export interface ErrorValidacion {
  campo: CampoError;
  mensaje: string;
}

export type Resultado<T, E> = { ok: true; value: T } | { ok: false; error: E };

export interface EntradaTexto {
  peso: string;
  altura: string;
}

export interface Medidas {
  pesoKg: number;
  alturaCm: number;
}

export interface ImcResult {
  imc: number;
  categoria: Categoria;
  rangoSaludable: { min: number; max: number };
}

/** Redondea a 1 decimal evitando errores de coma flotante (p. ej. 56,65 → 56,7). */
export function redondear1(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 10) / 10;
}

/** Convierte texto del usuario en número. Acepta coma o punto decimal. */
export function parsearNumero(texto: string): number | null {
  const limpio = texto.trim().replace(',', '.');
  if (!/^(\d+(\.\d*)?|\.\d+)$/.test(limpio)) return null;
  const numero = Number(limpio);
  return Number.isFinite(numero) ? numero : null;
}

const TEXTOS: Record<Campo, { nombre: string; unidad: string; vacio: string }> = {
  peso: { nombre: 'El peso', unidad: 'kg', vacio: 'Introduce tu peso' },
  altura: { nombre: 'La altura', unidad: 'cm', vacio: 'Introduce tu altura' },
};

function validarCampo(campo: Campo, texto: string): Resultado<number, ErrorValidacion> {
  const { nombre, unidad, vacio } = TEXTOS[campo];
  if (texto.trim() === '') return { ok: false, error: { campo, mensaje: vacio } };

  const numero = parsearNumero(texto);
  if (numero === null) {
    const ejemplo = campo === 'peso' ? '70,5' : '175';
    return {
      ok: false,
      error: { campo, mensaje: `Escribe un número válido, por ejemplo ${ejemplo}` },
    };
  }

  const { min, max } = LIMITES[campo];
  if (numero < min || numero > max) {
    return {
      ok: false,
      error: { campo, mensaje: `${nombre} debe estar entre ${min} y ${max} ${unidad}` },
    };
  }
  return { ok: true, value: numero };
}

/** Valida ambos campos y devuelve todos los errores a la vez. */
export function validarEntrada(entrada: EntradaTexto): Resultado<Medidas, ErrorValidacion[]> {
  const peso = validarCampo('peso', entrada.peso);
  const altura = validarCampo('altura', entrada.altura);
  const errores: ErrorValidacion[] = [];
  if (!peso.ok) errores.push(peso.error);
  if (!altura.ok) errores.push(altura.error);
  if (!peso.ok || !altura.ok) return { ok: false, error: errores };
  return { ok: true, value: { pesoKg: peso.value, alturaCm: altura.value } };
}

/** IMC redondeado a 1 decimal. */
export function calcularImc(pesoKg: number, alturaCm: number): number {
  const alturaM = alturaCm / 100;
  return redondear1(pesoKg / (alturaM * alturaM));
}

/** Categoría OMS de un IMC (se espera el valor ya redondeado). */
export function clasificarImc(imc: number): Categoria {
  const categoria = CATEGORIAS.find((c) => imc >= c.min && imc < c.max);
  // CATEGORIAS cubre [0, ∞); un IMC negativo no puede salir de una entrada validada.
  return categoria ?? (CATEGORIAS[0] as Categoria);
}

/** Pesos (kg) que dan un IMC normal (18,5–24,9) para una altura. */
export function rangoSaludable(alturaCm: number): { min: number; max: number } {
  const alturaM = alturaCm / 100;
  const cuadrado = alturaM * alturaM;
  return {
    min: redondear1(IMC_SALUDABLE.min * cuadrado),
    max: redondear1(IMC_SALUDABLE.max * cuadrado),
  };
}

/** Posición del IMC en la escala visual, en porcentaje (0–100). */
export function posicionEnEscala(imc: number): number {
  const relativa = (imc - ESCALA.min) / (ESCALA.max - ESCALA.min);
  return Math.min(100, Math.max(0, relativa * 100));
}

/** Valida, calcula y clasifica en un solo paso. */
export function evaluar(entrada: EntradaTexto): Resultado<ImcResult, ErrorValidacion[]> {
  const medidas = validarEntrada(entrada);
  if (!medidas.ok) return medidas;
  const { pesoKg, alturaCm } = medidas.value;
  const imc = calcularImc(pesoKg, alturaCm);
  if (imc < LIMITES_IMC.min || imc > LIMITES_IMC.max) {
    return { ok: false, error: [{ campo: 'combinacion', mensaje: MENSAJE_COMBINACION }] };
  }
  return {
    ok: true,
    value: { imc, categoria: clasificarImc(imc), rangoSaludable: rangoSaludable(alturaCm) },
  };
}

const formato = new Intl.NumberFormat('es-ES', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** Formatea con coma decimal y 1 decimal: 22.9 → "22,9". */
export function formatearDecimal(valor: number): string {
  return formato.format(valor);
}
