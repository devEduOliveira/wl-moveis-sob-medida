import { foto, NomeFoto } from '@shared/constants/fotos.constant';
import { Ambiente } from '../../portfolio/models/projeto.model';

/** Conteúdo da home (fotos reais em assets/img; depoimentos de exemplo, veja CREDITOS.md). Trocar aqui, só neste arquivo. */
export const ROTA_ORCAMENTO = '/orcamento';
export const ROTA_PORTFOLIO = '/portfolio';
export { COMPARACOES, LEGENDA_COMPARACAO } from '../../portfolio/portfolio.conteudo';

export interface ItemPortfolio {
  imagem: string;
  alt: string;
  ambiente: string;
  titulo: string;
  rota: string;
}

export interface ItemAmbiente {
  imagem: string;
  alt: string;
  titulo: string;
  descricao: string;
  /** Ambiente do portfólio que o card abre já filtrado (`/portfolio?ambiente=...`). */
  ambiente: Ambiente;
}

export interface Depoimento {
  texto: string;
  autor: string;
  detalhe: string;
  nota: number;
}

const heroFoto = foto('home/hero/cozinha-planejada-verde-com-ilha');

export const HERO = {
  titulo: 'Móveis sob medida que cabem na sua vida',
  texto: 'Projetamos e fabricamos cada ambiente do seu jeito, do desenho à instalação.',
  imagem: heroFoto.src,
  /** Recorte em retrato da mesma foto, para o celular em pé (scripts/gerar-imagens.js, RECORTES). */
  imagemRetrato: heroFoto.src.replace(/-960\.webp$/, '-retrato-720.webp'),
  alt: heroFoto.alt,
};

const item = (nome: NomeFoto, resto: Omit<ItemPortfolio, 'imagem' | 'alt'>): ItemPortfolio => ({ imagem: foto(nome).src, alt: foto(nome).alt, ...resto });

/** Mural da home. A ordem importa: cada posição tem um tamanho (veja .mural no SCSS da página). */
export const PORTFOLIO: ItemPortfolio[] = [
  item('portfolio/closet-aberto/closet-amadeirado-led-01', { ambiente: 'Closet', titulo: 'Closet amadeirado com LED', rota: '/portfolio/closet-aberto' }),
  item('portfolio/cozinha-armario-grafite/armario-cozinha-grafite-cristaleira-01', {
    ambiente: 'Cozinha',
    titulo: 'Armários em cinza grafite',
    rota: '/portfolio/cozinha-armario-grafite',
  }),
  item('portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-01', {
    ambiente: 'Banheiro',
    titulo: 'Gabinete amadeirado',
    rota: '/portfolio/banheiro-amadeirado',
  }),
  item('portfolio/escritorio-home-office/home-office-painel-led-01', {
    ambiente: 'Escritório',
    titulo: 'Home office com LED',
    rota: '/portfolio/escritorio-home-office',
  }),
  item('portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01', {
    ambiente: 'Cozinha',
    titulo: 'Cozinha em verde-claro e madeira',
    rota: '/portfolio/cozinha-gourmet',
  }),
  item('portfolio/quarto-casal/quarto-de-casal-bege-01', { ambiente: 'Quarto', titulo: 'Quarto de casal em tons de bege', rota: '/portfolio/quarto-casal' }),
];

const ambiente = (nome: NomeFoto, resto: Omit<ItemAmbiente, 'imagem' | 'alt'>): ItemAmbiente => ({ imagem: foto(nome).src, alt: foto(nome).alt, ...resto });

export const AMBIENTES_VITRINE: ItemAmbiente[] = [
  ambiente('home/ambientes/armario-cozinha-grafite-cristaleira', {
    titulo: 'Cozinha',
    descricao: 'Armários, bancadas e ilhas pensados para a sua rotina.',
    ambiente: 'cozinha',
  }),
  ambiente('home/ambientes/quarto-de-casal-bege', {
    titulo: 'Quarto',
    descricao: 'Guarda-roupas, cabeceiras e painéis que aproveitam cada centímetro.',
    ambiente: 'quarto',
  }),
  ambiente('home/ambientes/gabinete-banheiro-amadeirado', {
    titulo: 'Banheiro',
    descricao: 'Gabinetes e nichos resistentes à umidade, com acabamento fino.',
    ambiente: 'banheiro',
  }),
  ambiente('home/ambientes/closet-amadeirado-led', {
    titulo: 'Closet',
    descricao: 'Nichos, gavetas e iluminação para deixar tudo à vista.',
    ambiente: 'closet',
  }),
  ambiente('home/ambientes/home-office-painel-led', {
    titulo: 'Escritório',
    descricao: 'Bancadas e estantes funcionais para trabalhar com conforto.',
    ambiente: 'escritório',
  }),
];

export const FUNDO_ORCAMENTO = foto('home/orcamento/closet-amadeirado-led-faixa');

/** Depoimentos de EXEMPLO, com nomes fictícios: trocar pelos de clientes reais antes de publicar. */
export const DEPOIMENTOS: Depoimento[] = [
  { texto: 'O projeto ficou exatamente como imaginei, e a entrega foi no prazo.', autor: 'Mariana S.', detalhe: 'Pinheiros, São Paulo · Cozinha', nota: 5 },
  { texto: 'Atendimento atencioso e acabamento impecável.', autor: 'Rafael T.', detalhe: 'Vila Mariana, São Paulo · Closet', nota: 5 },
  { texto: 'Aproveitaram cada canto do apartamento pequeno.', autor: 'Camila R.', detalhe: 'Moema, São Paulo · Quarto', nota: 4 },
];
