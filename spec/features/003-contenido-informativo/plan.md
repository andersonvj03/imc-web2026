# 003 · Contenido informativo — Plan

## Enfoque

Contenido estático en HTML semántico dentro de `index.html` (mejor SEO y funciona sin JS), incluida la tabla de categorías. Un test (`src/content/contenido.test.ts`) compara la tabla con `src/content/categorias.ts`, que sigue siendo la única fuente de verdad.

## Implementación

1. Redactar los textos directamente en `index.html`, contrastados con OMS, MedlinePlus y la consulta de expertos OMS (The Lancet, 2004).
2. Añadir secciones en `index.html` con ids estables (`#que-es`, `#formula`, `#categorias`, `#limitaciones`, `#faq`, `#fuentes`).
3. Tabla estática con `<caption>` y `<th scope>`; el color de cada fila sale de `data-categoria` (mapeo movido a `tokens.css`).
4. Índice fijo en escritorio y en forma de lista compacta en móvil; las secciones tienen `tabindex="-1"` para recibir el foco al navegar por ancla (sin JS).
5. Estilos editoriales: `src/styles/content.css` (medida de línea, ritmo vertical, citas destacadas).
6. Tests de sincronía de la tabla y de estructura (un `h1`, secciones, índice, FAQ, fuentes HTTPS).

## Decisiones

- **HTML estático frente a contenido inyectado** — indexable y accesible sin JS.
- **`<details>` nativo para la FAQ** — accesible por defecto, sin JS.
- **Tabla estática frente a generada por JS** — se descartó generarla: se indexa y se ve sin JS, y el test garantiza la sincronía.
- **Sin vista de tarjetas en móvil** — la tabla de dos columnas cabe a 320 px sin scroll horizontal (verificado).
- **Fuente CDC descartada** — su web bloquea peticiones automáticas y no se pudo verificar; se usó MedlinePlus (NIH).

## Riesgos

- **Desincronización entre tabla y lógica** — test que compara ambas.
- **Afirmaciones sin respaldo** — revisar cada dato contra la fuente OMS antes de cerrar.
