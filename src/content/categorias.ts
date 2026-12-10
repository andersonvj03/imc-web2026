/**
 * Categorías del IMC para adultos (≥ 18 años) según la OMS.
 * Única fuente de verdad para la calculadora, la escala y la tabla informativa.
 *
 * `min` es inclusivo y `max` exclusivo; la clasificación se hace sobre el IMC
 * ya redondeado a 1 decimal (ver `spec/constitution/tech-stack.md`).
 */
export type CategoriaId =
  'bajo-peso' | 'normal' | 'sobrepeso' | 'obesidad-1' | 'obesidad-2' | 'obesidad-3';

export interface Categoria {
  id: CategoriaId;
  etiqueta: string;
  /** Rango legible tal y como se muestra al usuario. */
  rango: string;
  min: number;
  max: number;
  descripcion: string;
}

export const CATEGORIAS: readonly Categoria[] = [
  {
    id: 'bajo-peso',
    etiqueta: 'Bajo peso',
    rango: 'Menos de 18,5',
    min: 0,
    max: 18.5,
    descripcion: 'Por debajo del rango considerado saludable para personas adultas.',
  },
  {
    id: 'normal',
    etiqueta: 'Peso normal',
    rango: '18,5 – 24,9',
    min: 18.5,
    max: 25,
    descripcion: 'Dentro del rango considerado saludable para personas adultas.',
  },
  {
    id: 'sobrepeso',
    etiqueta: 'Sobrepeso',
    rango: '25,0 – 29,9',
    min: 25,
    max: 30,
    descripcion: 'Por encima del rango considerado saludable para personas adultas.',
  },
  {
    id: 'obesidad-1',
    etiqueta: 'Obesidad grado I',
    rango: '30,0 – 34,9',
    min: 30,
    max: 35,
    descripcion: 'Dentro del rango de obesidad de grado I según la OMS.',
  },
  {
    id: 'obesidad-2',
    etiqueta: 'Obesidad grado II',
    rango: '35,0 – 39,9',
    min: 35,
    max: 40,
    descripcion: 'Dentro del rango de obesidad de grado II según la OMS.',
  },
  {
    id: 'obesidad-3',
    etiqueta: 'Obesidad grado III',
    rango: '40,0 o más',
    min: 40,
    max: Number.POSITIVE_INFINITY,
    descripcion: 'Dentro del rango de obesidad de grado III según la OMS.',
  },
];
