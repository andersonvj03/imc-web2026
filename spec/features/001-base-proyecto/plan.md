# 001 · Base del proyecto — Plan

## Enfoque

Scaffold manual equivalente a la plantilla `vanilla-ts` de Vite (sin framework), con la configuración mínima de calidad. Documentación consultada vía Context7 (`/vitejs/vite` — despliegue estático en GitHub Pages; `/vitest-dev/vitest` — entorno `happy-dom`).

## Implementación

1. `package.json` con scripts `dev`, `build`, `preview`, `test`, `test:watch`, `lint`, `format`, `typecheck`; `engines.node >= 22`.
2. `tsconfig.json` estricto (`strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `moduleResolution: bundler`).
3. `vite.config.ts` con `base: '/imc-web2026/'` y bloque `test` de Vitest (`environment: 'happy-dom'`).
4. `eslint.config.js` (flat config, `@eslint/js` + `typescript-eslint`) y `.prettierrc.json`.
5. `index.html` semántico + `src/main.ts` + `src/styles/base.css` mínimos.
6. `src/lib/imc.ts` con la firma de dominio y un test de humo `src/lib/imc.test.ts`.
7. Workflows `.github/workflows/ci.yml` y `deploy.yml` (este último según la guía oficial de Vite).
8. `.gitignore`, `.editorconfig`, `README.md`, `.mcp.json` (Context7) y `.claude/settings.json` (plugin frontend-design).
9. `git init`, rama `main`, remoto `origin`, primer commit y push.

## Decisiones

- **Vanilla TS en vez de React/Astro** — una sola página con un formulario no justifica un framework; menos JS, mejor rendimiento y accesibilidad más directa.
- **happy-dom en vez de jsdom** — más ligero y suficiente para tests de formulario.
- **GitHub Pages con Actions** — gratis, integrado con el repo; descartado Netlify/Vercel para no añadir cuentas externas.
- **`base` absoluto `/imc-web2026/`** — el sitio vive en un subpath del usuario; si se usa dominio propio, cambiar a `'/'`.

## Riesgos

- **Versiones muy nuevas (TS 7, ESLint 10) con incompatibilidades entre plugins** — fijar versiones en `package-lock.json` y validar con `npm run lint` + `build` antes del push.
- **GitHub Pages no activado** — resuelto: activado con origen GitHub Actions.
- **Artefacto no encontrado al desplegar en el mismo job** — resuelto separando `build` y `deploy` en dos jobs.
