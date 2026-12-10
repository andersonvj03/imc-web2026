# Roadmap

Orden y estado de las features de **imc-web**. Cada entrada apunta a su carpeta en `features/`.

## Hecho ✅

1. **[001 · Base del proyecto](../features/001-base-proyecto/spec.md)** — entorno Vite + TypeScript, tests, lint, CI y despliegue en GitHub Pages.
2. **[002 · Calculadora de IMC](../features/002-calculadora-imc/spec.md)** — formulario de peso/altura con resultado, categoría OMS, rango saludable y escala visual.
3. **[003 · Contenido informativo](../features/003-contenido-informativo/spec.md)** — qué es el IMC, tabla de categorías, limitaciones, FAQ y fuentes.
4. **[004 · Accesibilidad, SEO y rendimiento](../features/004-accesibilidad-seo/spec.md)** — auditoría WCAG 2.2 AA, metadatos, Open Graph, Lighthouse 100 y límite de IMC verosímil.

## Siguiente 🔜

_Todas las features planificadas están hechas. La siguiente se elegirá del backlog._

## Backlog / ideas 💡

- **Unidades imperiales** — alternar entre kg/cm y lb/ft-in.
- **Selector de tema manual** — botón claro/oscuro además de `prefers-color-scheme`.
- **Compartir resultado** — copiar un texto con el resultado (sin enviar datos a ningún servidor).
- **IMC infantil (2–17 años)** — percentiles por edad y sexo según tablas OMS; requiere replantear la misión antes de abordarlo.
- **Versión en inglés** — i18n del contenido.

> Cada feature nueva se crea como `features/NNN-nombre-feature/` con `spec.md`, `plan.md` y `tasks.md` antes de tocar código.
