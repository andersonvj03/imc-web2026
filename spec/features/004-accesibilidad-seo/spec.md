# 004 · Accesibilidad, SEO y rendimiento

**Estado:** propuesta

## Qué hace

Pule la página para que sea encontrable, compartible, rápida y usable por cualquier persona: metadatos, tarjeta para redes sociales, favicon, auditoría de accesibilidad y optimización de carga.

## Por qué

Un proyecto de portafolio se juzga también por su calidad técnica visible (Lighthouse, accesibilidad). Además, el público de una herramienta de salud es amplio e incluye personas con discapacidad.

## Criterios de aceptación

- [ ] Lighthouse (móvil) ≥ 95 en Rendimiento, Accesibilidad, Buenas prácticas y SEO.
- [ ] 0 errores en axe DevTools.
- [ ] `<title>`, `meta description`, `lang="es"`, canonical, Open Graph y Twitter Card con imagen 1200×630.
- [ ] Datos estructurados JSON-LD (`WebPage` / `MedicalWebPage` con aviso).
- [ ] Favicon SVG + `apple-touch-icon`.
- [ ] Enlace "Saltar al contenido" visible al recibir foco.
- [ ] Navegable al 200 % de zoom y con `prefers-reduced-motion` respetado.
- [ ] Peso total de la página < 150 KB comprimida (sin contar fuentes) y fuentes con `font-display: swap`.

## Fuera de alcance

- Analítica o cookies (prohibidas por la constitución).
- Internacionalización (backlog).
