# 003 · Contenido informativo

**Estado:** implementado ✅

## Qué hace

Bajo la calculadora, la página ofrece secciones de lectura con navegación interna:

1. **¿Qué es el IMC?** — definición y para qué se usa.
2. **Cómo se calcula** — fórmula con un ejemplo resuelto.
3. **Tabla de categorías OMS** — los 6 rangos con su color y descripción.
4. **Limitaciones del IMC** — masa muscular, personas mayores, embarazo, diferencias étnicas, menores de 18 años.
5. **Preguntas frecuentes** — 5–8 preguntas en acordeón (`<details>`).
6. **Fuentes** — enlaces a OMS y organismos sanitarios.
7. **Aviso** — el contenido es informativo y no sustituye consejo médico.

## Por qué

La misión es que el usuario **entienda** su resultado, no solo que lo obtenga. El contenido aporta rigor, valor educativo y posicionamiento en buscadores.

## Criterios de aceptación

- [x] Las 7 secciones existen con encabezados jerárquicos correctos (un solo `h1`, secciones `h2`).
- [x] Índice/navegación interna con enlaces ancla que mueven el foco a la sección.
- [x] La tabla de categorías es una `<table>` con `<caption>` y `<th scope>`, y sus rangos coinciden exactamente con `src/content/categorias.ts`.
- [x] La FAQ usa `<details>/<summary>` y funciona sin JavaScript.
- [x] Cada afirmación sanitaria relevante tiene una fuente enlazada (OMS como mínimo).
- [x] Textos en español neutro, frases cortas, legibles (ancho máximo 68ch).
- [x] Ningún texto da recomendaciones médicas o nutricionales personalizadas.

## Fuera de alcance

- Blog o múltiples páginas.
- Contenido sobre IMC infantil más allá de indicar que se usa otro método.
