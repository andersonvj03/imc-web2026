import { describe, expect, it } from 'vitest';
import html from '../../index.html?raw';
import { CATEGORIAS } from './categorias';

const pagina = new DOMParser().parseFromString(html, 'text/html');
const texto = (el: Element | null | undefined): string => el?.textContent?.trim() ?? '';

const SECCIONES = ['que-es', 'formula', 'categorias', 'limitaciones', 'faq', 'fuentes'];

describe('tabla de categorías', () => {
  const filas = [...pagina.querySelectorAll('.tabla-categorias tbody tr')];

  it('tiene una fila por categoría', () => {
    expect(filas).toHaveLength(CATEGORIAS.length);
  });

  it('coincide exactamente con src/content/categorias.ts', () => {
    const tabla = filas.map((fila) => ({
      id: fila.getAttribute('data-categoria'),
      etiqueta: texto(fila.querySelector('th')),
      rango: texto(fila.querySelector('td')),
    }));
    expect(tabla).toEqual(CATEGORIAS.map(({ id, etiqueta, rango }) => ({ id, etiqueta, rango })));
  });

  it('es accesible: caption y encabezados con scope', () => {
    expect(texto(pagina.querySelector('.tabla-categorias caption'))).not.toBe('');
    for (const th of pagina.querySelectorAll('.tabla-categorias th')) {
      expect(['col', 'row']).toContain(th.getAttribute('scope'));
    }
  });
});

describe('estructura del contenido', () => {
  it('tiene un único h1', () => {
    expect(pagina.querySelectorAll('h1')).toHaveLength(1);
  });

  it.each(SECCIONES)('existe la sección #%s con su h2', (id) => {
    const seccion = pagina.getElementById(id);
    expect(seccion?.tagName).toBe('SECTION');
    expect(seccion?.querySelector(':scope > h2')).not.toBeNull();
  });

  it('cada enlace del índice apunta a una sección existente y en orden', () => {
    const destinos = [...pagina.querySelectorAll('.indice a')].map((a) =>
      a.getAttribute('href')?.slice(1),
    );
    expect(destinos).toEqual(SECCIONES);
  });

  it('las secciones pueden recibir el foco al navegar por el índice', () => {
    for (const id of SECCIONES) {
      expect(pagina.getElementById(id)?.getAttribute('tabindex')).toBe('-1');
    }
  });

  it('la FAQ usa details/summary nativos con 6 preguntas', () => {
    const preguntas = pagina.querySelectorAll('#faq details > summary h3');
    expect(preguntas).toHaveLength(6);
  });

  it('las fuentes enlazan por HTTPS', () => {
    const enlaces = [...pagina.querySelectorAll('#fuentes a')];
    expect(enlaces.length).toBeGreaterThanOrEqual(3);
    for (const a of enlaces) expect(a.getAttribute('href')).toMatch(/^https:\/\//);
  });

  it('incluye el aviso de que no sustituye consejo médico', () => {
    expect(texto(pagina.querySelector('#fuentes .aviso-legal'))).toMatch(/no sustituye/);
  });
});
