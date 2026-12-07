import { AMBIENTES, PROJETOS } from './portfolio.conteudo';
import { Ambiente, Projeto } from './models/projeto.model';

/** Funções puras sobre o conteúdo local do portfólio. */
export function ambienteValido(valor: string | null): Ambiente | null {
  return AMBIENTES.find((a) => a === valor) || null;
}

export function filtrarProjetos(ambiente: Ambiente | null, projetos: Projeto[] = PROJETOS): Projeto[] {
  return ambiente ? projetos.filter((p) => p.ambiente === ambiente) : projetos;
}

export function buscarProjeto(slug: string | null, projetos: Projeto[] = PROJETOS): Projeto | null {
  return projetos.find((p) => p.slug === slug) || null;
}

/** Proporções (largura / altura) das fotos abaixo do destaque, em ciclo: em 2 colunas, uma alta e uma baixa, invertendo a cada linha. */
export const PROPORCOES_MOSAICO: readonly string[] = ['4 / 5', '5 / 4', '5 / 4', '4 / 5'];

export function proporcaoMosaico(indice: number): string {
  return PROPORCOES_MOSAICO[((indice % PROPORCOES_MOSAICO.length) + PROPORCOES_MOSAICO.length) % PROPORCOES_MOSAICO.length];
}
