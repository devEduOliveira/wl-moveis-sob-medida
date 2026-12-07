/** Larguras (em px) geradas para cada foto em `assets/img/<nome>-<largura>.webp`. */
export const LARGURAS_IMAGEM: readonly number[] = [480, 960, 1600];

const PADRAO = /^(assets\/img\/.+)-(\d+)\.webp$/;

/** Caminho da foto `assets/img/<nome>-<largura>.webp` (a largura padrão é a do meio, boa para celular e desktop). */
export function caminhoImagem(nome: string, largura = 960): string {
  return `assets/img/${nome}-${largura}.webp`;
}

/**
 * `srcset` de uma foto otimizada: troca a largura do arquivo (`-960.webp`) por cada tamanho disponível.
 * Qualquer outro caminho (SVG, URL externa) não tem versões e devolve vazio: o `<img>` usa só o `src`.
 */
export function srcsetImagem(src: string | null | undefined, larguras: readonly number[] = LARGURAS_IMAGEM): string {
  const m = PADRAO.exec(src || '');
  return m ? larguras.map((l) => `${m[1]}-${l}.webp ${l}w`).join(', ') : '';
}
