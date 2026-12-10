# 003 · Contenido informativo — Plan

## Enfoque

Contenido estático en HTML semántico dentro de `index.html` (mejor SEO y funciona sin JS). La tabla se genera desde `src/content/categorias.ts` para tener una única fuente de verdad; la FAQ y las fuentes viven en `src/content/` como datos.

## Implementación

1. Redactar textos en `src/content/textos.ts` / `faq.ts` / `fuentes.ts` (o directamente en HTML si no hay lógica).
2. Añadir secciones en `index.html` con ids estables (`#que-es`, `#formula`, `#categorias`, `#limitaciones`, `#faq`, `#fuentes`).
3. `src/components/categories-table.ts` — renderiza la tabla desde los datos de categorías (con fallback estático en HTML).
4. Navegación interna sticky en escritorio, colapsable en móvil.
5. Estilos editoriales: `src/styles/content.css` (medida de línea, ritmo vertical, citas destacadas).
6. Test que verifica que la tabla coincide con los datos de dominio.

## Decisiones

- **HTML estático frente a contenido inyectado** — indexable y accesible sin JS.
- **`<details>` nativo para la FAQ** — accesible por defecto, sin JS.

## Riesgos

- **Desincronización entre tabla y lógica** — test que compara ambas.
- **Afirmaciones sin respaldo** — revisar cada dato contra la fuente OMS antes de cerrar.
