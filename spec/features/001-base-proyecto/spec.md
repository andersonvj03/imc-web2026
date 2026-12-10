# 001 · Base del proyecto

**Estado:** implementado ✅

## Qué hace

Deja listo el entorno de desarrollo de imc-web: proyecto Vite + TypeScript estricto, tests con Vitest, lint y formato, una página mínima que arranca, y despliegue automático a GitHub Pages en cada push a `main`.

## Por qué

Todas las features posteriores necesitan una base estable, con comandos y reglas de calidad definidos desde el día uno. Sin esto no se puede validar ni publicar nada.

## Criterios de aceptación

- [x] `npm install` en un clon limpio instala sin errores (Node ≥ 22).
- [x] `npm run dev` sirve una página con el título "Calculadora de IMC" y el esqueleto semántico (header, main, footer).
- [x] `npm test` ejecuta Vitest y pasa al menos un test de humo.
- [x] `npm run lint` y `npm run typecheck` terminan sin errores.
- [x] `npm run build` genera `dist/` con rutas relativas a `/imc-web2026/`.
- [x] Existe `.github/workflows/ci.yml` (lint + typecheck + test + build en PR y push) y `.github/workflows/deploy.yml` (GitHub Pages en push a `main`).
- [x] `.gitignore` excluye `node_modules/`, `dist/`, `coverage/` y `.env*`.
- [x] El repositorio está enlazado a `https://github.com/andersonvj03/imc-web2026` en la rama `main`.

## Fuera de alcance

- La calculadora y el contenido (features 002 y 003).
- Tokens de diseño completos y tipografías (se crean en 002).
