/** Contador editorial dos carrosséis, com dois dígitos: `02 / 06`. `indice` começa em 0. */
export function contador(indice: number, total: number): string {
  const dois = (n: number): string => (n < 10 ? '0' + n : String(n));
  return `${dois(total ? indice + 1 : 0)} / ${dois(total)}`;
}
