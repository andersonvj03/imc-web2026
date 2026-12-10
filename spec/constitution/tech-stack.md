# Tech stack y convenciones

Cómo está construido **imc-web** y las reglas que todo el código debe respetar. Ningún plan de feature debe contradecir este documento.

## Tecnologías

- **Lenguaje:** TypeScript en modo estricto (`strict`, `noUncheckedIndexedAccess`), HTML semántico y CSS moderno (custom properties, `clamp()`, container/media queries).
- **Framework / runtime:** ninguno en cliente — TypeScript "vanilla" empaquetado con **Vite 8**. Node.js ≥ 22 solo para desarrollo y build.
- **Base de datos:** no aplica (sitio 100 % estático, sin backend).
- **Tests:** **Vitest** con entorno `happy-dom` para la lógica de dominio y la interacción del DOM.
- **Calidad:** **ESLint** (flat config + `typescript-eslint`) y **Prettier**.
- **Despliegue:** **GitHub Pages** mediante GitHub Actions (`.github/workflows/deploy.yml`) en cada push a `main`. URL: `https://andersonvj03.github.io/imc-web2026/` → Vite usa `base: '/imc-web2026/'`.
- **Repositorio:** `https://github.com/andersonvj03/imc-web2026` (rama principal `main`).
- **Documentación de librerías:** consultar siempre la versión actual vía el MCP **Context7** (configurado en `.mcp.json`) antes de usar APIs de Vite, Vitest o ESLint.

## Archivos / módulos clave

- `index.html` — punto de entrada; estructura semántica de la página (header, main, secciones, footer).
- `src/main.ts` — arranque: monta la calculadora y comportamientos de la página.
- `src/lib/imc.ts` — **lógica de dominio pura** (cálculo, clasificación, rango saludable, validación). Sin acceso al DOM.
- `src/lib/imc.test.ts` — tests unitarios de la lógica de dominio.
- `src/components/` — módulos de UI (p. ej. `calculator.ts`, `scale.ts`), cada uno con su test `*.test.ts`.
- `src/content/` — textos y datos estáticos (categorías, FAQ, fuentes) separados del código de UI.
- `src/styles/` — `tokens.css` (variables de diseño), `base.css` (reset y tipografía) y estilos por componente.
- `public/` — favicon, imágenes y archivos servidos tal cual.
- `spec/` — documentación SDD (constitución y features).

## Comandos

- `npm run dev` — arranca el servidor de desarrollo de Vite.
- `npm test` — ejecuta los tests una vez (`vitest run`).
- `npm run test:watch` — tests en modo observador.
- `npm run lint` — ESLint + comprobación de Prettier.
- `npm run format` — formatea el código con Prettier.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run build` — typecheck + build de producción en `dist/`.
- `npm run preview` — sirve `dist/` en local.

## Modelo de datos / dominio

- **Fórmula:** `IMC = peso (kg) / altura (m)²`. La altura se introduce en **cm** y se convierte a metros internamente.
- **Redondeo:** el IMC se muestra con **1 decimal** (`Math.round(imc * 10) / 10`); la clasificación se hace sobre el valor **ya redondeado** para que lo que se ve y la categoría coincidan.
- **Categorías OMS (adultos ≥ 18 años):**

  | Rango IMC   | Categoría          | id           |
  | ----------- | ------------------ | ------------ |
  | < 18,5      | Bajo peso          | `bajo-peso`  |
  | 18,5 – 24,9 | Peso normal        | `normal`     |
  | 25,0 – 29,9 | Sobrepeso          | `sobrepeso`  |
  | 30,0 – 34,9 | Obesidad grado I   | `obesidad-1` |
  | 35,0 – 39,9 | Obesidad grado II  | `obesidad-2` |
  | ≥ 40,0      | Obesidad grado III | `obesidad-3` |

- **Rango de peso saludable:** `18,5 × h²` a `24,9 × h²` (h en metros), mostrado en kg con 1 decimal.
- **Validación de entradas:** peso entre **2 y 400 kg**, altura entre **50 y 250 cm**; números finitos, se acepta coma o punto decimal. Fuera de rango → error de validación con mensaje en español, nunca un IMC absurdo.
- **IMC verosímil:** aunque cada campo sea válido, si el IMC resultante queda fuera de **8–100** se rechaza con un error de combinación (`campo: 'combinacion'`) que marca ambos campos.
- **Tipos:** `ImcResult { imc: number; categoria: CategoriaId; rangoSaludable: { min: number; max: number } }`. Las funciones de dominio devuelven resultados tipados (`{ ok: true, value } | { ok: false, error }`) en lugar de lanzar excepciones para errores de usuario.

## Convenciones

- **Idioma:** contenido visible y nombres de dominio en **español** (`calcularImc`, `clasificarImc`); términos técnicos genéricos pueden ir en inglés (`render`, `init`).
- **Nombres:** `camelCase` para variables y funciones, `PascalCase` para tipos, `kebab-case` para archivos CSS, clases CSS e ids.
- **Tests:** junto al archivo (`imc.ts` + `imc.test.ts`). Toda la lógica de `src/lib/` con cobertura de casos límite (fronteras de categoría, valores mínimos/máximos, entradas inválidas).
- **Separación:** la lógica de dominio es pura y no toca el DOM; los componentes solo leen/escriben DOM y delegan el cálculo.
- **Validación:** toda entrada del usuario se valida en `src/lib/` antes de calcular; los errores se muestran junto al campo con `aria-describedby` y `aria-invalid`.
- **HTML:** semántico (`<main>`, `<section>`, `<form>`, `<output>`, `<label>`); el formulario funciona con Enter y no recarga la página.
- **Commits:** mensajes en español, en imperativo y con prefijo convencional (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).

## Estilo visual

Dirección estética (según la skill **frontend-design**): **"editorial clínico cálido"** — aspecto de revista de salud cuidada, no de plantilla genérica. Fondo papel cálido, tinta profunda, un acento con carácter y colores de categoría como único elemento cromático fuerte.

- **Tokens** (en `src/styles/tokens.css`):
  - `--color-fondo: #f6f1e9` (papel), `--color-superficie: #fffdf8`, `--color-tinta: #1d2a2e`, `--color-tinta-suave: #4b5a5e`, `--color-acento: #b3472a` (terracota).
  - Categorías (claro, ≥ 4,5:1 sobre la superficie): `--cat-bajo-peso: #2f6f96`, `--cat-normal: #2f7d4b`, `--cat-sobrepeso: #9a6a0f`, `--cat-obesidad-1: #b4561f`, `--cat-obesidad-2: #a83a2a`, `--cat-obesidad-3: #7f2535`. El modo oscuro usa variantes claras definidas en `src/styles/tokens.css`.
  - Espaciado en escala de 4 px (`--space-1` … `--space-8`), radios `--radius-s/m/l`.
  - Modo oscuro con `prefers-color-scheme: dark` redefiniendo los mismos tokens.
- **Tipografías:** display **Fraunces** (serif variable, títulos y cifra del IMC) + texto **Instrument Sans**. Prohibido Inter/Roboto/Arial como fuente principal. Cargadas con `font-display: swap` y subset latino.
- **Color nunca como único indicador:** cada categoría lleva también texto y posición en la escala.
- **Contraste:** mínimo 4,5:1 en texto y 3:1 en elementos gráficos y foco.
- **Layout:** móvil primero; breakpoints `40rem` (tablet) y `64rem` (escritorio); ancho de lectura máximo `68ch`; sin scroll horizontal a 320 px.
- **Movimiento:** transiciones sutiles (aparición del resultado, desplazamiento del marcador en la escala) y siempre respetando `prefers-reduced-motion`.

## Límites duros

- **No** enviar, guardar ni registrar datos de salud: nada de analytics con datos del formulario, `localStorage` de mediciones ni llamadas de red con peso/altura.
- **No** añadir frameworks de UI (React, Vue…) ni dependencias de runtime sin justificarlo en el `plan.md` de la feature y avisar antes.
- **No** presentar el IMC como diagnóstico ni dar consejos médicos o nutricionales.
- **No** usar `any` en TypeScript sin un comentario que lo justifique; no desactivar reglas de lint de forma global.
- **No** subir `.env*`, tokens ni credenciales al repositorio.
- **No** hacer push con tests, typecheck o lint fallando.
