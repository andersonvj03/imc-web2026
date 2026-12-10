# 004 · Accesibilidad, SEO y rendimiento — Plan

## Enfoque

Auditoría final con Lighthouse y axe sobre el build de producción (`npm run preview`), corrigiendo hallazgos y añadiendo metadatos en `index.html`.

## Implementación

1. Metadatos, OG/Twitter y JSON-LD en `index.html`.
2. Favicon SVG e imagen OG en `public/`.
3. Enlace "Saltar al contenido" y revisión del orden de foco.
4. Precarga/subset de fuentes y revisión del tamaño del bundle.
5. Ejecutar Lighthouse y axe; corregir hasta cumplir los umbrales.
6. (Opcional) añadir chequeo automático de accesibilidad en CI.

## Decisiones

- **Sin analítica** — coherente con el principio de privacidad total.

## Riesgos

- **Fuentes web penalizan el LCP** — subset latino, `preload` de la fuente display y `swap`.
