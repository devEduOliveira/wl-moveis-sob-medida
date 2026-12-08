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
