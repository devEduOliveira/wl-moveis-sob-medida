import { Seo } from './seo.utils';

/** Title e description de cada página fixa. As páginas de projeto montam o seu a partir do PROJETOS (projeto-pagina). */
export type PaginaFixa = 'inicio' | 'portfolio' | 'mostruario' | 'sobre' | 'orcamento' | 'depoimentos' | 'faq' | 'naoEncontrada';

export const SEO_ROTAS: Record<PaginaFixa, Seo> = {
  inicio: {
    titulo: 'Móveis planejados sob medida em MDF',
    descricao:
      'Marcenaria que projeta, fabrica e instala móveis planejados em MDF: cozinhas, quartos, banheiros, closets e home office. Veja projetos e peça seu orçamento.',
    caminho: '/',
  },
  portfolio: {
    titulo: 'Portfólio de móveis planejados',
    descricao: 'Projetos de móveis sob medida entregues pela WL: cozinhas, quartos, closets, banheiros e home office em MDF, com fotos reais e antes e depois.',
    caminho: '/portfolio',
  },
  mostruario: {
    titulo: 'Mostruário de MDF e puxadores',
    descricao:
      'Padrões de MDF unicolores, madeirados e texturas de Duratex, Arauco, Guararapes, Berneck e Eucatex, e modelos de puxadores para o seu móvel planejado.',
    caminho: '/mostruario',
  },
  sobre: {
    titulo: 'Sobre a marcenaria',
    descricao:
      'Conheça a marcenaria da WL: oficina própria, do desenho à instalação. Medição, projeto 3D, fabricação na oficina e montagem com acabamento conferido.',
    caminho: '/sobre',
  },
  orcamento: {
    titulo: 'Peça seu orçamento',
    descricao:
      'Peça o orçamento do seu móvel planejado: conte o ambiente, as medidas e envie fotos do local pelo formulário ou pelo WhatsApp. Resposta sem compromisso.',
    caminho: '/orcamento',
  },
  depoimentos: {
    titulo: 'Depoimentos de clientes',
    descricao: 'O que dizem os clientes que já têm um móvel sob medida da WL: cozinhas, quartos, closets e escritórios planejados em MDF.',
    caminho: '/depoimentos',
  },
  faq: {
    titulo: 'Perguntas frequentes',
    descricao: 'Dúvidas sobre móveis planejados em MDF: prazo de entrega, materiais, medição, projeto 3D, garantia e formas de pagamento.',
    caminho: '/faq',
  },
  naoEncontrada: {
    titulo: 'Página não encontrada',
    descricao: 'O endereço que você abriu não existe ou mudou. Volte para o início ou veja o portfólio de móveis planejados.',
    caminho: '/404',
    semIndice: true,
  },
};
