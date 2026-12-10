# Misión

Define la razón de ser de **imc-web**. Es la referencia que decide si una feature "encaja" o no.

## Qué construimos

Una página web informativa, en español, que explica qué es el **Índice de Masa Corporal (IMC)**, cómo se interpreta y cuáles son sus limitaciones, e incluye una **calculadora integrada** que da un resultado inmediato y contextualizado.

Piezas principales del producto:

1. **Calculadora de IMC** — el usuario introduce peso (kg) y altura (cm) y obtiene su IMC con un decimal, su categoría según la OMS y el rango de peso saludable para su altura.
2. **Escala visual de resultados** — una barra/indicador que sitúa el resultado dentro de las categorías de la OMS para que se entienda de un vistazo.
3. **Contenido informativo** — qué es el IMC, fórmula, tabla de categorías, limitaciones (masa muscular, edad, embarazo, etnia) y preguntas frecuentes.
4. **Aviso sanitario** — recordatorio visible de que el IMC es orientativo y no sustituye la valoración de un profesional de la salud.

## Para quién

- **Público general adulto (18+)** de habla hispana que quiere conocer su IMC y entender qué significa, sin registrarse ni instalar nada.
- **Estudiantes y docentes** de salud o educación física que buscan una explicación clara y una tabla de referencia.
- **Autor / portafolio** — el proyecto sirve como muestra profesional: código limpio, accesible, testeado y con diseño cuidado.

## Principios

- **Claridad antes que adorno** — el resultado y su significado deben entenderse en menos de 5 segundos; el diseño apoya la lectura, no compite con ella.
- **Rigor y honestidad** — fórmulas y rangos según la OMS, con fuentes citadas; se explican las limitaciones del IMC y nunca se presenta como diagnóstico.
- **Privacidad total** — el cálculo ocurre en el navegador; no se envían, guardan ni rastrean datos de salud.
- **Accesible y rápida para todos** — WCAG 2.2 AA, funciona con teclado y lector de pantalla, móvil primero y carga ligera (sin frameworks pesados).
- **Calidad verificable** — la lógica de cálculo está cubierta por tests; cada feature se valida contra sus criterios de aceptación.

## Qué NO es

- **No es una herramienta médica ni de diagnóstico** — no da recomendaciones de dieta, tratamiento ni planes de entrenamiento.
- **No es una calculadora pediátrica** — el IMC infantil usa percentiles por edad y sexo; queda fuera de alcance (ver backlog).
- **No tiene cuentas, historial ni backend** — no hay registro de usuarios, base de datos ni almacenamiento de mediciones.
- **No es una app de fitness** — no calcula calorías, grasa corporal ni otros índices (salvo que una feature futura lo justifique sin romper esta misión).
