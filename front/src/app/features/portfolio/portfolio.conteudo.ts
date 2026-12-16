import { foto, NomeFoto } from '@shared/constants/fotos.constant';
import { Ambiente, Imagem, Projeto } from './models/projeto.model';

/** Conteúdo do portfólio: fotos reais da marcenaria (assets/img/portfolio/<slug>/), com títulos e descrições só do que a foto mostra. */
export const AMBIENTES: Ambiente[] = ['cozinha', 'quarto', 'banheiro', 'closet', 'escritório'];

export const LEGENDA_VIDEO = 'vídeo gerado a partir de fotos reais';

export const LEGENDA_COMPARACAO = 'Imagens ilustrativas';

const img = (nome: NomeFoto): Imagem => foto(nome);
const fotos = (...nomes: NomeFoto[]): Imagem[] => nomes.map(img);

export const PROJETOS: Projeto[] = [
  {
    slug: 'quarto-casal',
    titulo: 'Quarto de casal em tons de bege',
    ambiente: 'quarto',
    descricao: 'Cabeceira em painéis verticais, criado-mudo com gavetas e armários claros.',
    capa: img('portfolio/quarto-casal/quarto-de-casal-bege-01'),
    fotos: fotos(
      'portfolio/quarto-casal/quarto-de-casal-bege-01',
      'portfolio/quarto-casal/quarto-de-casal-bege-02',
      'portfolio/quarto-casal/quarto-de-casal-bege-03'
    ),
  },
  {
    slug: 'cozinha-gourmet',
    titulo: 'Cozinha planejada em verde-claro e madeira',
    ambiente: 'cozinha',
    descricao: 'Armários em verde-claro e tom de madeira, ilha com cooktop e cristaleira iluminada.',
    capa: img('portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01'),
    fotos: fotos('portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01'),
  },
  {
    slug: 'closet-aberto',
    titulo: 'Closet amadeirado com LED',
    ambiente: 'closet',
    descricao: 'Cabideiros, gavetões sem puxador aparente e iluminação em LED.',
    capa: img('portfolio/closet-aberto/closet-amadeirado-led-01'),
    fotos: fotos('portfolio/closet-aberto/closet-amadeirado-led-01'),
  },
  {
    slug: 'banheiro-amadeirado',
    titulo: 'Gabinete de banheiro amadeirado',
    ambiente: 'banheiro',
    descricao: 'Gabinete em tom de madeira, com gavetas e nichos abertos, sob bancada branca.',
    capa: img('portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-01'),
    fotos: fotos('portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-01', 'portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-02'),
  },
  {
    slug: 'escritorio-home-office',
    titulo: 'Home office com moldura em LED',
    ambiente: 'escritório',
    descricao: 'Bancada com gavetas, moldura iluminada em volta da TV e coluna de nichos.',
    capa: img('portfolio/escritorio-home-office/home-office-painel-led-01'),
    fotos: fotos('portfolio/escritorio-home-office/home-office-painel-led-01'),
  },
  {
    slug: 'cozinha-armario-grafite',
    titulo: 'Armários de cozinha em cinza grafite',
    ambiente: 'cozinha',
    descricao: 'Armários com nichos para geladeira e fornos e cristaleira iluminada.',
    capa: img('portfolio/cozinha-armario-grafite/armario-cozinha-grafite-cristaleira-01'),
    fotos: fotos('portfolio/cozinha-armario-grafite/armario-cozinha-grafite-cristaleira-01'),
  },
];

/**
 * Pares de antes e depois do carrossel: o "depois" é a foto do projeto e o "antes" foi gerado por IA a partir dela, por isso a
 * `LEGENDA_COMPARACAO`. `razao` é largura / altura do par (as duas imagens têm o mesmo tamanho).
 */
const par = (pasta: string, titulo: string, razao: number) => ({
  titulo,
  razao,
  antes: img(`antes-depois/${pasta}/antes` as NomeFoto),
  depois: img(`antes-depois/${pasta}/depois` as NomeFoto),
});

export const COMPARACOES = [
  par('cozinha-1', 'Cozinha', 1120 / 895),
  par('closet', 'Closet', 3 / 4),
  par('banheiro', 'Banheiro', 3 / 4),
  par('escritorio', 'Escritório', 895 / 1120),
  par('cozinha-2', 'Cozinha', 3 / 4),
];
