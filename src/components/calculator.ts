/**
 * Calculadora de IMC: lee el formulario, delega en `src/lib/imc.ts` y pinta el resultado.
 * No guarda ni envía nada: todo ocurre en memoria.
 */
import {
  evaluar,
  formatearDecimal,
  type Campo,
  type CampoError,
  type ErrorValidacion,
  type ImcResult,
} from '../lib/imc';
import { actualizarEscala, crearEscala } from './scale';

function obtener<T extends HTMLElement>(raiz: ParentNode, selector: string): T {
  const elemento = raiz.querySelector<T>(selector);
  if (!elemento) throw new Error(`Calculadora: falta el elemento ${selector}`);
  return elemento;
}

const CAMPOS: readonly Campo[] = ['peso', 'altura'];

export function initCalculator(raiz: ParentNode = document): void {
  const form = obtener<HTMLFormElement>(raiz, '#form-imc');
  const inputs: Record<Campo, HTMLInputElement> = {
    peso: obtener(raiz, '#peso'),
    altura: obtener(raiz, '#altura'),
  };
  const errores: Record<CampoError, HTMLElement> = {
    peso: obtener(raiz, '#peso-error'),
    altura: obtener(raiz, '#altura-error'),
    combinacion: obtener(raiz, '#combinacion-error'),
  };
  const resultado = obtener(raiz, '#resultado');
  const valor = obtener<HTMLOutputElement>(raiz, '#imc-valor');
  const categoria = obtener(raiz, '#imc-categoria');
  const descripcion = obtener(raiz, '#imc-descripcion');
  const rango = obtener(raiz, '#imc-rango');
  const anuncio = obtener(raiz, '#imc-anuncio');
  const escala = obtener(raiz, '#escala');

  crearEscala(escala);

  /** Campos afectados por un error: el error de combinación marca ambos. */
  const afectados = (campo: CampoError): readonly Campo[] =>
    campo === 'combinacion' ? CAMPOS : [campo];

  function limpiarErrores(): void {
    for (const campo of CAMPOS) inputs[campo].removeAttribute('aria-invalid');
    for (const error of Object.values(errores)) error.textContent = '';
  }

  /** Al corregir un campo se quita su error y el de combinación (afecta a ambos). */
  function limpiarAlEditar(campo: Campo): void {
    errores[campo].textContent = '';
    errores.combinacion.textContent = '';
    for (const otro of CAMPOS) {
      if (otro === campo || errores[otro].textContent === '') {
        inputs[otro].removeAttribute('aria-invalid');
      }
    }
  }

  function mostrarErrores(lista: ErrorValidacion[]): void {
    for (const { campo, mensaje } of lista) {
      for (const afectado of afectados(campo))
        inputs[afectado].setAttribute('aria-invalid', 'true');
      errores[campo].textContent = mensaje;
    }
    resultado.hidden = true;
    anuncio.textContent = '';
    const primero = lista[0];
    if (primero) inputs[afectados(primero.campo)[0] ?? 'peso'].focus();
  }

  function mostrarResultado({ imc, categoria: cat, rangoSaludable }: ImcResult): void {
    const imcTexto = formatearDecimal(imc);
    const rangoTexto = `entre ${formatearDecimal(rangoSaludable.min)} y ${formatearDecimal(rangoSaludable.max)} kg`;

    valor.textContent = imcTexto;
    categoria.textContent = cat.etiqueta;
    categoria.dataset['categoria'] = cat.id;
    descripcion.textContent = cat.descripcion;
    rango.textContent = rangoTexto;
    actualizarEscala(escala, imc, cat);

    // Reinicia la animación de aparición en cálculos sucesivos.
    resultado.hidden = true;
    void resultado.offsetWidth;
    resultado.hidden = false;

    anuncio.textContent = `Tu IMC es ${imcTexto}: ${cat.etiqueta}. Peso saludable para tu altura: ${rangoTexto}.`;
  }

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    limpiarErrores();
    const res = evaluar({ peso: inputs.peso.value, altura: inputs.altura.value });
    if (res.ok) mostrarResultado(res.value);
    else mostrarErrores(res.error);
  });

  for (const campo of CAMPOS) {
    inputs[campo].addEventListener('input', () => {
      if (inputs[campo].hasAttribute('aria-invalid')) limpiarAlEditar(campo);
    });
  }
}
