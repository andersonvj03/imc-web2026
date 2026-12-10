/**
 * Calculadora de IMC: lee el formulario, delega en `src/lib/imc.ts` y pinta el resultado.
 * No guarda ni envía nada: todo ocurre en memoria.
 */
import {
  evaluar,
  formatearDecimal,
  type Campo,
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
  const errores: Record<Campo, HTMLElement> = {
    peso: obtener(raiz, '#peso-error'),
    altura: obtener(raiz, '#altura-error'),
  };
  const resultado = obtener(raiz, '#resultado');
  const valor = obtener<HTMLOutputElement>(raiz, '#imc-valor');
  const categoria = obtener(raiz, '#imc-categoria');
  const descripcion = obtener(raiz, '#imc-descripcion');
  const rango = obtener(raiz, '#imc-rango');
  const anuncio = obtener(raiz, '#imc-anuncio');
  const escala = obtener(raiz, '#escala');

  crearEscala(escala);

  function limpiarError(campo: Campo): void {
    inputs[campo].removeAttribute('aria-invalid');
    errores[campo].textContent = '';
  }

  function mostrarErrores(lista: ErrorValidacion[]): void {
    for (const { campo, mensaje } of lista) {
      inputs[campo].setAttribute('aria-invalid', 'true');
      errores[campo].textContent = mensaje;
    }
    resultado.hidden = true;
    anuncio.textContent = '';
    const primero = lista[0];
    if (primero) inputs[primero.campo].focus();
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
    CAMPOS.forEach(limpiarError);
    const res = evaluar({ peso: inputs.peso.value, altura: inputs.altura.value });
    if (res.ok) mostrarResultado(res.value);
    else mostrarErrores(res.error);
  });

  for (const campo of CAMPOS) {
    inputs[campo].addEventListener('input', () => {
      if (inputs[campo].hasAttribute('aria-invalid')) limpiarError(campo);
    });
  }
}
