# 002 · Calculadora de IMC — Plan

## Enfoque

Lógica pura y testeada en `src/lib/imc.ts`; componente de UI que solo lee el formulario, llama al dominio y pinta el resultado. HTML progresivo: el `<form>` existe en `index.html` y el TS lo mejora. Diseño según la dirección "editorial clínico cálido" de la constitución (usar la skill **frontend-design**).

## Implementación

1. `src/lib/imc.ts` — `parsearNumero(texto)`, `validarEntrada({ peso, altura })`, `calcularImc(peso, alturaCm)`, `clasificarImc(imc)`, `rangoSaludable(alturaCm)`, `evaluar(entrada): Resultado<ImcResult, ErrorValidacion[]>`.
2. `src/content/categorias.ts` — datos de las 6 categorías (id, etiqueta, min, max, descripción corta).
3. `src/lib/imc.test.ts` — casos de fronteras, redondeo, validación y parseo.
4. `src/styles/tokens.css` — tokens de color, tipografía, espaciado (constitución) + modo oscuro.
5. Tipografías Fraunces (eje `opsz`) + Instrument Sans con `@fontsource-variable/*` 5.3.1 (aprobado), importadas en `src/main.ts`.
6. `index.html` — sección `#calculadora` con `<form>`, `<label>`, inputs `inputmode="decimal"`, `<output>`.
7. `src/components/calculator.ts` — `initCalculator(root)`: submit, errores por campo, render del resultado.
8. `src/components/scale.ts` — escala de 6 tramos con marcador posicionado (clamp 12–45 de IMC).
9. `src/components/calculator.test.ts` — interacción con happy-dom.
10. Estilos `src/styles/calculator.css` y `scale.css`; animación del marcador con `prefers-reduced-motion`.

## Decisiones

- **Clasificar sobre el valor redondeado** — evita mostrar "25,0" con categoría "Normal".
- **`type="text"` + `inputmode="decimal"`** en vez de `type="number"` — admite coma decimal en locales españoles y evita el scroll accidental.
- **Resultado tipado sin excepciones** — los errores de usuario son esperables, no excepcionales.
- **Escala lineal 12–45** — fuera de ese rango el marcador se ancla en los extremos.

## Riesgos

- **Errores de coma flotante en fronteras** — redondear a 1 decimal antes de clasificar y testear cada frontera.
- **Colores de categoría con contraste insuficiente en modo oscuro** — verificar 3:1 en ambos temas.

## Notas de implementación

- **Campos sin `name`** — si el formulario se enviara sin JavaScript, el navegador no incluiría peso ni altura en la URL: ningún dato sale del dispositivo.
- **Anuncio separado del panel visual** — un `<p role="status">` oculto resume el resultado en una frase; los errores por campo se leen al recibir foco vía `aria-describedby` (sin `aria-live` para no duplicar).
- **Colores de categoría ajustados** — los valores de la constitución se oscurecieron en modo claro para alcanzar ≥ 4,5:1 sobre la tarjeta y poder usarse como texto (ver `src/styles/tokens.css`).
- **Marcador limitado a los bordes** — `clamp()` evita que la etiqueta del valor se salga de la tarjeta en IMC extremos.
