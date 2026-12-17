/** O que o navegador informa sobre a tela, a rede e a preferência de movimento. */
export interface ContextoVideo {
  larguraTela: number;
  economiaDados: boolean;
  tipoConexao: string | null;
  reduzirMovimento: boolean;
}

/** Abaixo desta largura (px) o vídeo não toca sozinho: no celular, quase sempre em rede móvel. */
export const LARGURA_MINIMA_AUTOPLAY = 768;

/**
 * O vídeo pode carregar e tocar sozinho? Só em tela de desktop/tablet, sem economia de dados, sem rede 2G/3G e sem
 * preferência por menos movimento. Nos outros casos fica o poster com o botão de assistir.
 */
export function autoplayPermitido(c: ContextoVideo): boolean {
  const redeLenta = c.tipoConexao === 'slow-2g' || c.tipoConexao === '2g' || c.tipoConexao === '3g';
  return c.larguraTela >= LARGURA_MINIMA_AUTOPLAY && !c.economiaDados && !redeLenta && !c.reduzirMovimento;
}

/** Lê o contexto no navegador (a Network Information API só existe no Chrome; nos outros vale o resto). */
export function contextoDoNavegador(): ContextoVideo {
  const conexao = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return {
    larguraTela: window.innerWidth,
    economiaDados: !!(conexao && conexao.saveData),
    tipoConexao: (conexao && conexao.effectiveType) || null,
    reduzirMovimento: typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
}
