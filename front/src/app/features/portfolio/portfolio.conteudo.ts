import { foto, NomeFoto } from '@shared/constants/fotos.constant';
import { Ambiente, Imagem, Projeto } from './models/projeto.model';

/** Conteúdo do portfólio (textos de exemplo; as fotos vêm de assets/img, veja CREDITOS.md). Trocar aqui, só neste arquivo. */
export const AMBIENTES: Ambiente[] = ['cozinha', 'quarto', 'banheiro', 'closet', 'escritório'];

export const LEGENDA_VIDEO = 'vídeo gerado a partir de fotos reais';

export const LEGENDA_COMPARACAO = 'Exemplo ilustrativo: as fotos de antes e depois são de cozinhas diferentes.';

const img = (nome: NomeFoto): Imagem => foto(nome);
const fotos = (...nomes: NomeFoto[]): Imagem[] => nomes.map(img);

// Placeholders: vídeo de demonstração público do Cloudinary e id de YouTube de exemplo.
const VIDEO_CLOUDINARY = 'https://res.cloudinary.com/demo/video/upload/dog.mp4';
const VIDEO_YOUTUBE_ID = 'aqz-KE-bpKQ';

export const PROJETOS: Projeto[] = [
  {
    slug: 'cozinha-integrada',
    titulo: 'Cozinha integrada',
    ambiente: 'cozinha',
    descricao: 'Armários até o teto e bancada contínua.',
    capa: img('cozinha-1'),
    video: { tipo: 'cloudinary', url: VIDEO_CLOUDINARY, poster: { src: img('cozinha-1').src, alt: 'Capa do vídeo da cozinha integrada' } },
    fotos: fotos('cozinha-1', 'cozinha-3', 'cozinha-4'),
    antes: img('antes'),
    depois: img('depois'),
  },
  {
    slug: 'cozinha-gourmet',
    titulo: 'Cozinha gourmet',
    ambiente: 'cozinha',
    descricao: 'Ilha central com armazenamento e nichos.',
    capa: img('cozinha-2'),
    video: { tipo: 'youtube', id: VIDEO_YOUTUBE_ID, poster: { src: img('cozinha-2').src, alt: 'Capa do vídeo da cozinha gourmet' } },
    fotos: fotos('cozinha-2', 'cozinha-hero', 'cozinha-4'),
    // Par ilustrativo: repete a única foto de "antes" que há. Trocar pelo par real do projeto.
    antes: img('antes'),
    depois: img('cozinha-hero'),
  },
  {
    slug: 'quarto-casal',
    titulo: 'Quarto de casal',
    ambiente: 'quarto',
    descricao: 'Painel de cabeceira com iluminação embutida.',
    capa: img('quarto-2'),
    video: { tipo: 'cloudinary', url: VIDEO_CLOUDINARY, poster: { src: img('quarto-2').src, alt: 'Capa do vídeo do quarto de casal' } },
    fotos: fotos('quarto-2', 'quarto-4', 'quarto-3'),
  },
  {
    slug: 'banheiro-suite',
    titulo: 'Banheiro da suíte',
    ambiente: 'banheiro',
    descricao: 'Gabinete suspenso e nichos no box.',
    capa: img('banheiro-4'),
    video: { tipo: 'cloudinary', url: VIDEO_CLOUDINARY, poster: { src: img('banheiro-4').src, alt: 'Capa do vídeo do banheiro da suíte' } },
    fotos: fotos('banheiro-4', 'banheiro-3', 'banheiro-2'),
  },
  {
    slug: 'closet-aberto',
    titulo: 'Closet aberto',
    ambiente: 'closet',
    descricao: 'Nichos, sapateira e gaveteiros sob medida.',
    capa: img('closet-2'),
    video: { tipo: 'cloudinary', url: VIDEO_CLOUDINARY, poster: { src: img('closet-2').src, alt: 'Capa do vídeo do closet aberto' } },
    fotos: fotos('closet-2', 'closet-5', 'closet-3'),
  },
  {
    slug: 'escritorio-home-office',
    titulo: 'Home office',
    ambiente: 'escritório',
    descricao: 'Bancada, estante e passagem de cabos embutida.',
    capa: img('escritorio-1'),
    video: { tipo: 'cloudinary', url: VIDEO_CLOUDINARY, poster: { src: img('escritorio-1').src, alt: 'Capa do vídeo do home office' } },
    fotos: fotos('escritorio-1', 'escritorio-3', 'escritorio-4'),
  },
];
