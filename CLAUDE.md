# imc-web

Página web informativa en español sobre el índice de masa corporal (IMC), con calculadora integrada, para público general adulto. Sitio estático: todo se calcula en el navegador y no se guardan datos. Proyecto de portafolio.

## Stack

- Lenguaje: TypeScript estricto (`strict`, `noUncheckedIndexedAccess`), HTML semántico y CSS moderno
- Framework / runtime: ninguno en cliente (TS vanilla) empaquetado con Vite 8; Node ≥ 22 para desarrollo
- Base de datos: no aplica (sitio estático, sin backend)
- Tests: Vitest + happy-dom
- Calidad: ESLint (flat config + typescript-eslint) y Prettier
- Despliegue: GitHub Pages vía GitHub Actions → https://andersonvj03.github.io/imc-web2026/ (`base: '/imc-web2026/'`)

## Comandos

- `npm run dev` — arranca el servidor en local
- `npm test` — ejecuta los tests (deben pasar antes de cada commit)
- `npm run lint` — ESLint + Prettier (antes de cada PR)
- `npm run typecheck` — comprueba tipos con `tsc --noEmit`
- `npm run build` — typecheck + compila para producción en `dist/`
- `npm run format` — formatea con Prettier

## Estructura del proyecto

- `index.html` — página única con estructura semántica
- `src/main.ts` — punto de entrada; monta los componentes
- `src/lib/` — lógica de dominio pura del IMC (sin DOM) + sus tests
- `src/components/` — componentes de UI (calculadora, escala) + sus tests
- `src/content/` — datos y textos estáticos (categorías OMS, FAQ, fuentes)
- `src/styles/` — `tokens.css`, `base.css` y CSS por componente
- `public/` — favicon e imágenes servidas tal cual
- `spec/` — documentación SDD: constitución y features
- `.github/workflows/` — CI (lint, test, build), despliegue a Pages y Lighthouse (umbral 0,95 en las 4 categorías; config en `lighthouserc.json`)

## Convenciones

- Contenido visible y nombres de dominio en español (`calcularImc`, `clasificarImc`); `camelCase` en funciones/variables, `PascalCase` en tipos, `kebab-case` en archivos CSS, clases e ids.
- Tests junto al archivo: `imc.ts` + `imc.test.ts`. Toda función de `src/lib/` cubre fronteras de categoría y entradas inválidas.
- La lógica de dominio es pura; los componentes solo tocan DOM y delegan el cálculo.
- Errores de usuario como resultado tipado (`{ ok: true, value } | { ok: false, error }`), no con excepciones.
- Validar toda entrada antes de calcular (peso 2–400 kg, altura 50–250 cm, coma o punto decimal); errores junto al campo con `aria-invalid` y `aria-describedby`.
- IMC redondeado a 1 decimal y clasificado sobre el valor redondeado (categorías OMS en `spec/constitution/tech-stack.md`).
- Accesibilidad WCAG 2.2 AA: teclado, foco visible, `aria-live` en resultados, color nunca como único indicador, `prefers-reduced-motion`.
- UI con la skill **frontend-design**: dirección "editorial clínico cálido", tokens y tipografías (Fraunces + Instrument Sans) definidos en la constitución.
- Antes de usar APIs de Vite, Vitest o ESLint, consulta la documentación actual con el MCP **Context7**.
- Commits en español, imperativo, con prefijo convencional (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).

## No hagas

- No instales dependencias ni añadas frameworks (React, Vue…) sin avisar y justificarlo en el `plan.md` de la feature.
- No envíes, guardes ni registres datos de salud: nada de analytics, `localStorage` de mediciones ni peticiones de red con peso/altura.
- No presentes el IMC como diagnóstico ni des consejos médicos o nutricionales.
- No subas archivos `.env*`, tokens ni credenciales al repositorio.
- No uses `any` sin justificarlo en un comentario ni desactives reglas de lint globalmente.
- No modifiques `spec/constitution/` para encajar una feature: se replantea la feature.
- No hagas push con tests, typecheck o lint fallando.

## Flujo de trabajo

- Spec Driven Development: ninguna feature se programa sin su `spec.md`, `plan.md` y `tasks.md` en `spec/features/NNN-nombre/`.
- Antes de una tarea no trivial, propón un plan y espera mi OK.
- Una tarea a la vez; marca `tasks.md` al avanzar y, al terminar, dime qué cambiaste para que lo revise.
- Al cerrar una feature: valida sus criterios de aceptación y muévela a "Hecho" en `spec/constitution/roadmap.md`.
- Si no estás seguro al 80%, pregunta. No inventes.

## Documentación

- `spec/README.md` — cómo funciona el flujo SDD
- `spec/constitution/mission.md` — qué construimos, para quién, principios y qué NO es
- `spec/constitution/tech-stack.md` — stack, dominio (fórmula, categorías, validación), estilo visual y límites duros
- `spec/constitution/roadmap.md` — estado y orden de las features
- `spec/features/` — una carpeta por feature (spec, plan, tareas); plantilla en `NNN-nombre-feature/`
- Referencia OMS: https://www.who.int/es/news-room/fact-sheets/detail/obesity-and-overweight
