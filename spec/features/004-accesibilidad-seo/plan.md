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

## Resultados

- **Lighthouse (CI, móvil, 3 ejecuciones):** 100 en Rendimiento, Accesibilidad, Buenas prácticas y SEO. Workflow `.github/workflows/lighthouse.yml` (action `treosh/lighthouse-ci-action@12.6.2`; se descartó la v13 por ser del mismo día) con aserciones ≥ 0,95.
- **axe-core 4.14.1:** 0 violaciones en tema claro y oscuro, con la página vacía, con resultado (FAQ abierta) y con error de combinación. Se corrigieron dos avisos de revisión manual: `aria-label` prohibido en `.formula` (eliminado) y contraste sobre el degradado de fondo (intensidad reducida al 45 %, peor caso 4,54:1).
- **Peso:** ~11 KB comprimidos sin fuentes (límite 150 KB).
- **Base configurable:** no hizo falta tocar `vite.config.ts`; Lighthouse construye con `vite build --base=./`.
- **Imágenes:** `og-image.png`, `apple-touch-icon.png` y `favicon.svg` se generaron una vez con un script Python/PIL fuera del repo usando las fuentes de `@fontsource`; si cambia el diseño, regenerarlas.
- **Pendiente manual:** prueba con lector de pantalla real (NVDA/VoiceOver).
