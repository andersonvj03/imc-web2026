# 002 · Calculadora de IMC

**Estado:** implementado ✅

## Qué hace

En la parte superior de la página, el usuario introduce su **peso (kg)** y su **altura (cm)** y pulsa "Calcular" (o Enter). Ve al instante:

- Su IMC con 1 decimal, en grande.
- Su categoría según la OMS (p. ej. "Peso normal") con su color.
- Una **escala visual** con las 6 categorías y un marcador en su posición.
- El **rango de peso saludable** para su altura ("Entre 56,7 y 76,3 kg").
- Un aviso breve: "El IMC es orientativo y no sustituye la valoración de un profesional".

## Por qué

Es la pieza central del producto: la mayoría de visitantes llega para calcular su IMC. Sin ella la página es solo texto.

## Criterios de aceptación

- [x] 70 kg y 175 cm → muestra **22,9**, categoría **Peso normal**, rango **56,7 – 76,3 kg**.
- [x] Fronteras correctas: 18,4 → Bajo peso; 18,5 → Normal; 24,9 → Normal; 25,0 → Sobrepeso; 29,9 → Sobrepeso; 30,0 → Obesidad I; 35,0 → Obesidad II; 40,0 → Obesidad III.
- [x] Acepta coma o punto decimal ("70,5" y "70.5").
- [x] Peso fuera de 2–400 kg o altura fuera de 50–250 cm → mensaje de error junto al campo, `aria-invalid="true"`, sin resultado.
- [x] Campos vacíos → "Introduce tu peso" / "Introduce tu altura".
- [x] El resultado se anuncia a lectores de pantalla (`<output>` con `aria-live="polite"`).
- [x] Todo el flujo funciona solo con teclado; el foco es visible.
- [x] La escala usa texto además de color para cada categoría.
- [x] Responsive sin scroll horizontal desde 320 px.
- [x] Ningún dato sale del navegador ni se guarda (sin red, sin `localStorage`).
- [x] Tests unitarios de `src/lib/imc.ts` y de interacción del componente pasan.

## Fuera de alcance

- Unidades imperiales (backlog).
- IMC infantil (backlog).
- Textos explicativos largos (feature 003).
