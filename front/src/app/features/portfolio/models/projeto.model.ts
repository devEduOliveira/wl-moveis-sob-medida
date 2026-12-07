export type Ambiente = 'cozinha' | 'quarto' | 'banheiro' | 'closet' | 'escritório';

export interface Imagem {
  src: string;
  alt: string;
}

/** Vídeo hospedado no YouTube (só o id) ou no Cloudinary (URL do arquivo). */
export type VideoProjeto = { tipo: 'youtube'; id: string; poster: Imagem } | { tipo: 'cloudinary'; url: string; poster: Imagem };

export interface Projeto {
  slug: string;
  titulo: string;
  ambiente: Ambiente;
  descricao: string;
  capa: Imagem;
  video: VideoProjeto;
  fotos: Imagem[];
  antes?: Imagem;
  depois?: Imagem;
}
