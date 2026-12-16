import { Seo } from '@core/seo/seo.utils';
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

/** Imagem de compartilhamento do projeto: JPG 1200x630 recortado da capa (veja o README de assets/img/compartilhado/og). */
export function imagemCompartilhamento(slug: string): string {
  return `/assets/img/compartilhado/og/${slug}.jpg`;
}

/** Title, description, canonical e Open Graph da página do projeto, só com o que o próprio projeto diz. */
export function seoDoProjeto(projeto: Projeto): Seo {
  const ambiente = projeto.ambiente === 'escritório' ? 'home office' : projeto.ambiente;
  return {
    titulo: projeto.titulo,
    descricao: `${projeto.descricao} Projeto de ${ambiente} planejado em MDF pela WL, do desenho à instalação.`,
    caminho: `/portfolio/${projeto.slug}`,
    imagem: imagemCompartilhamento(projeto.slug),
    imagemAlt: projeto.capa.alt,
    tipo: 'article',
  };
}
