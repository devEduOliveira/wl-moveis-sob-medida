/** Luminância relativa (WCAG 2.x) de uma cor `#RRGGBB`. */
export function luminancia(hex: string): number {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) {
    throw new Error('Cor inválida (esperado #RRGGBB): ' + hex);
  }
  const canais = [0, 2, 4].map((i) => {
    const c = parseInt(m[1].substr(i, 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * canais[0] + 0.7152 * canais[1] + 0.0722 * canais[2];
}

/** Razão de contraste WCAG entre duas cores (de 1 a 21). */
export function razaoContraste(a: string, b: string): number {
  const la = luminancia(a);
  const lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Mínimo AA para texto normal. */
export const CONTRASTE_AA = 4.5;

export function passaAA(a: string, b: string): boolean {
  return razaoContraste(a, b) >= CONTRASTE_AA;
}
