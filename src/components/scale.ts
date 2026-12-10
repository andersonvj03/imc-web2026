/**
 * Escala visual de las categorías OMS con un marcador en la posición del IMC.
 * Solo DOM: las posiciones las calcula `src/lib/imc.ts`.
 */
import { CATEGORIAS, type Categoria } from '../content/categorias';
import { ESCALA, formatearDecimal, posicionEnEscala } from '../lib/imc';

/** Construye la escala dentro del contenedor (una sola vez). */
export function crearEscala(contenedor: HTMLElement): void {
  const doc = contenedor.ownerDocument;
  contenedor.setAttribute('role', 'img');
  contenedor.replaceChildren();

  const pista = doc.createElement('div');
  pista.className = 'escala-pista';

  const barra = doc.createElement('ol');
  barra.className = 'escala-barra';
  for (const categoria of CATEGORIAS) {
    const tramo = doc.createElement('li');
    tramo.className = 'escala-tramo';
    tramo.dataset['categoria'] = categoria.id;
    const desde = Math.max(categoria.min, ESCALA.min);
    const hasta = Math.min(categoria.max, ESCALA.max);
    tramo.style.setProperty('--peso', String(hasta - desde));
    tramo.title = `${categoria.etiqueta}: ${categoria.rango}`;
    barra.append(tramo);
  }

  const marcador = doc.createElement('div');
  marcador.className = 'escala-marcador';
  const valor = doc.createElement('span');
  valor.className = 'escala-valor';
  marcador.append(valor);

  pista.append(barra, marcador);

  const cortes = doc.createElement('ol');
  cortes.className = 'escala-cortes';
  for (const categoria of CATEGORIAS.slice(1)) {
    const corte = doc.createElement('li');
    corte.textContent = formatearDecimal(categoria.min).replace(',0', '');
    corte.style.setProperty('--x', `${posicionEnEscala(categoria.min)}%`);
    cortes.append(corte);
  }

  contenedor.append(pista, cortes);
}

/** Mueve el marcador al IMC dado y resalta su categoría. */
export function actualizarEscala(contenedor: HTMLElement, imc: number, categoria: Categoria): void {
  const texto = formatearDecimal(imc);
  contenedor.style.setProperty('--posicion', `${posicionEnEscala(imc)}%`);
  contenedor.setAttribute(
    'aria-label',
    `Escala de IMC de la OMS: tu valor, ${texto}, está en la categoría ${categoria.etiqueta}.`,
  );

  const valor = contenedor.querySelector('.escala-valor');
  if (valor) valor.textContent = texto;

  for (const tramo of contenedor.querySelectorAll<HTMLElement>('.escala-tramo')) {
    tramo.toggleAttribute('data-activo', tramo.dataset['categoria'] === categoria.id);
  }
}
