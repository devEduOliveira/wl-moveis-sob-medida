import { DIMENSOES_IMAGENS } from './dimensoes-imagens';

/** Larguras (em px) geradas para cada foto em `assets/img/<nome>-<largura>.(webp|avif)` (scripts/gerar-imagens.js). */
export const LARGURAS_IMAGEM: readonly number[] = [480, 720, 960, 1600];

const PADRAO = /^assets\/img\/(.+)-(\d+)\.webp$/;

/** Caminho da foto `assets/img/<nome>-<largura>.webp` (a largura padrão é a do meio, boa para celular e desktop). */
export function caminhoImagem(nome: string, largura = 960): string {
  return `assets/img/${nome}-${largura}.webp`;
}

/** As larguras que existem para a foto: as de `larguras` até a maior versão gerada (nenhuma foto é ampliada). */
function largurasDaFoto(nome: string, larguras: readonly number[]): readonly number[] {
  const dimensoes = DIMENSOES_IMAGENS[nome];
  return dimensoes ? larguras.filter((l) => l <= dimensoes[0]) : larguras;
}

/**
 * `srcset` de uma foto otimizada: troca a largura do arquivo (`-960.webp`) por cada tamanho disponível, em WebP ou AVIF.
 * Qualquer outro caminho (SVG, URL externa) não tem versões e devolve vazio: o `<img>` usa só o `src`.
 */
export function srcsetImagem(src: string | null | undefined, larguras: readonly number[] = LARGURAS_IMAGEM, formato: 'webp' | 'avif' = 'webp'): string {
  const m = PADRAO.exec(src || '');
  return m
    ? largurasDaFoto(m[1], larguras)
        .map((l) => `assets/img/${m[1]}-${l}.${formato} ${l}w`)
        .join(', ')
    : '';
}

/** Tudo o que um `<picture>` precisa: srcset em AVIF e em WebP e o width/height (proporção da foto) para evitar CLS. */
export interface ImagemResponsiva {
  avif: string;
  webp: string;
  largura: number | null;
  altura: number | null;
}

const cache = new Map<string, ImagemResponsiva>();

/** Versão memorizada (o template chama a cada detecção de mudanças e recebe sempre o mesmo objeto). */
export function imagemResponsiva(src: string | null | undefined): ImagemResponsiva {
  const chave = src || '';
  const salvo = cache.get(chave);
  if (salvo) {
    return salvo;
  }
  const m = PADRAO.exec(chave);
  const dimensoes = m ? DIMENSOES_IMAGENS[m[1]] : undefined;
  const largura = m && dimensoes ? Math.min(Number(m[2]), dimensoes[0]) : null;
  const resultado: ImagemResponsiva = {
    avif: srcsetImagem(chave, LARGURAS_IMAGEM, 'avif'),
    webp: srcsetImagem(chave),
    largura,
    altura: largura && dimensoes ? Math.round((largura * dimensoes[1]) / dimensoes[0]) : null,
  };
  cache.set(chave, resultado);
  return resultado;
}
