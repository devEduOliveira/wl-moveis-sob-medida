import { srcsetImagem } from '@core/utils/imagem.util';
import { foto, LARGURAS_HERO, NomeFoto } from '@shared/constants/fotos.constant';
import { Ambiente } from '../../portfolio/models/projeto.model';
import { PROJETOS } from '../../portfolio/portfolio.conteudo';

/** Conteúdo da home (textos de exemplo; as fotos vêm de assets/img, veja CREDITOS.md). Trocar aqui, só neste arquivo. */
export const ROTA_ORCAMENTO = '/orcamento';
export const ROTA_PORTFOLIO = '/portfolio';
export { LEGENDA_COMPARACAO } from '../../portfolio/portfolio.conteudo';

export interface ItemPortfolio {
  imagem: string;
  alt: string;
  ambiente: string;
  titulo: string;
  rota: string;
}

export interface ItemServico {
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

const heroFoto = foto('cozinha-hero');

export const HERO = {
  titulo: 'Móveis sob medida que cabem na sua vida',
  texto: 'Projetamos e fabricamos cada ambiente do seu jeito, do desenho à instalação.',
  imagem: heroFoto.src,
  srcset: srcsetImagem(heroFoto.src, LARGURAS_HERO),
  alt: heroFoto.alt,
};

const item = (nome: NomeFoto, resto: Omit<ItemPortfolio, 'imagem' | 'alt'>): ItemPortfolio => ({ imagem: foto(nome).src, alt: foto(nome).alt, ...resto });

/** Mural da home. A ordem importa: cada posição tem um tamanho (veja .mural no SCSS da página). */
export const PORTFOLIO: ItemPortfolio[] = [
  item('cozinha-1', { ambiente: 'Cozinha', titulo: 'Cozinha integrada', rota: '/portfolio/cozinha-integrada' }),
  item('quarto-2', { ambiente: 'Quarto', titulo: 'Quarto de casal', rota: '/portfolio/quarto-casal' }),
  item('closet-2', { ambiente: 'Closet', titulo: 'Closet aberto', rota: '/portfolio/closet-aberto' }),
  item('banheiro-4', { ambiente: 'Banheiro', titulo: 'Banheiro da suíte', rota: '/portfolio/banheiro-suite' }),
  item('escritorio-1', { ambiente: 'Escritório', titulo: 'Home office', rota: '/portfolio/escritorio-home-office' }),
  item('cozinha-2', { ambiente: 'Cozinha', titulo: 'Cozinha gourmet', rota: '/portfolio/cozinha-gourmet' }),
];

const servico = (nome: NomeFoto, resto: Omit<ItemServico, 'imagem' | 'alt'>): ItemServico => ({ imagem: foto(nome).src, alt: foto(nome).alt, ...resto });

export const SERVICOS: ItemServico[] = [
  servico('cozinha-3', { titulo: 'Cozinha', descricao: 'Armários, bancadas e ilhas pensados para a sua rotina.', ambiente: 'cozinha' }),
  servico('quarto-1', { titulo: 'Quarto', descricao: 'Guarda-roupas, cabeceiras e painéis que aproveitam cada centímetro.', ambiente: 'quarto' }),
  servico('banheiro-1', { titulo: 'Banheiro', descricao: 'Gabinetes e nichos resistentes à umidade, com acabamento fino.', ambiente: 'banheiro' }),
  servico('closet-1', { titulo: 'Closet', descricao: 'Nichos, gavetas e iluminação para deixar tudo à vista.', ambiente: 'closet' }),
  servico('escritorio-2', { titulo: 'Escritório', descricao: 'Bancadas e estantes funcionais para trabalhar com conforto.', ambiente: 'escritório' }),
];

/** Pares de antes e depois (os mesmos do portfólio). */
export const COMPARACOES = PROJETOS.filter((p) => !!p.antes && !!p.depois);

export const OFICINA = foto('oficina-2');

/** Depoimentos de EXEMPLO, com nomes fictícios: trocar pelos de clientes reais antes de publicar. */
export const DEPOIMENTOS: Depoimento[] = [
  { texto: 'O projeto ficou exatamente como imaginei, e a entrega foi no prazo.', autor: 'Mariana S.', detalhe: 'Pinheiros, São Paulo · Cozinha', nota: 5 },
  { texto: 'Atendimento atencioso e acabamento impecável.', autor: 'Rafael T.', detalhe: 'Vila Mariana, São Paulo · Closet', nota: 5 },
  { texto: 'Aproveitaram cada canto do apartamento pequeno.', autor: 'Camila R.', detalhe: 'Moema, São Paulo · Quarto', nota: 4 },
];
