import { foto } from '@shared/constants/fotos.constant';

/** Conteúdo de EXEMPLO (textos): a história real da marcenaria entra só aqui. As fotos são de assets/img (veja CREDITOS.md). */
export interface BlocoSobre {
  id: string;
  titulo: string;
  paragrafos: string[];
  foto: { src: string; alt: string };
}

export const INTRO = 'Uma marcenaria que desenha, fabrica e instala cada móvel, do primeiro rascunho à entrega.';

export const BLOCOS: BlocoSobre[] = [
  {
    id: 'historia',
    titulo: 'Nossa história',
    paragrafos: [
      'A WL Móveis Sob Medida nasceu na marcenaria, com o gosto por transformar chapas e ferragens em móveis que cabem na vida de cada cliente.',
      'Começamos com pequenos reparos e armários para vizinhos e amigos. O cuidado com o acabamento e o cumprimento dos prazos fizeram o trabalho circular de boca em boca, e hoje atendemos cozinhas, quartos, closets, banheiros e escritórios completos.',
      'Continuamos pequenos de propósito: quem desenha o seu projeto é quem acompanha a produção e confere a instalação.',
    ],
    foto: foto('oficina-4'),
  },
  {
    id: 'como-trabalhamos',
    titulo: 'Como trabalhamos',
    paragrafos: [
      'Tudo começa com uma conversa e a medição do local. Entendemos como você usa o espaço, o que precisa guardar e o que não pode faltar.',
      'Com isso, preparamos o projeto e o orçamento, ajustando o desenho até ele ficar do seu jeito. Só depois de aprovado o projeto vai para a produção.',
      'Cortamos, montamos e acabamos as peças na nossa oficina e instalamos no local, com a obra limpa e conferida no fim.',
    ],
    foto: foto('quarto-3'),
  },
  {
    id: 'so-mdf',
    titulo: 'Só MDF, bem feito',
    paragrafos: [
      'Trabalhamos somente com MDF. Escolher um único material nos deixa especialistas nele: sabemos como cada padrão corta, cola e envelhece, e quais ferragens combinam com cada peça.',
      'Usamos padrões de fabricantes conhecidos e ferragens de qualidade, porque o móvel precisa continuar bonito e firme depois de anos de uso.',
    ],
    foto: foto('cozinha-3'),
  },
];

export interface FotoOficina {
  src: string;
  alt: string;
  legenda: string;
}

const fotoOficina = (nome: 'oficina-1' | 'oficina-2' | 'oficina-3' | 'oficina-5', legenda: string): FotoOficina => ({ ...foto(nome), legenda });

export const OFICINA = {
  titulo: 'Nossa oficina',
  texto:
    'Na oficina cortamos, montamos e damos acabamento a cada peça, com máquinas e ferramentas próprias e conferência em todas as etapas. Venha conhecer e ver as amostras de perto.',
  fotos: [
    fotoOficina('oficina-1', 'Acabamento feito à mão'),
    fotoOficina('oficina-2', 'Corte e montagem'),
    fotoOficina('oficina-3', 'Bancada de trabalho'),
    fotoOficina('oficina-5', 'Detalhes de cada peça'),
  ],
};
