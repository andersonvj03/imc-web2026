/**
 * Lógica de dominio del IMC. Pura: no accede al DOM.
 * IMC = peso (kg) / altura (m)². La implementación completa llega en la feature 002.
 */
export function calcularImc(pesoKg: number, alturaCm: number): number {
  const alturaM = alturaCm / 100;
  return Math.round((pesoKg / (alturaM * alturaM)) * 10) / 10;
}
