export type EstiloAmostra = 'liso' | 'madeira' | 'ripado' | 'tecido' | 'concreto' | 'metalico';

export type GrupoMdf = 'unicolores' | 'madeirados' | 'texturas';

/** Um padrão de MDF do catálogo de um fabricante. A amostra é desenhada em CSS (`cor` + `estilo`) até chegarem as fotos reais. */
export interface PadraoMdf {
  nome: string;
  fabricante: string;
  grupo: GrupoMdf;
  /** Tom aproximado do padrão (hex), só para a amostra ilustrativa. */
  cor: string;
  estilo: EstiloAmostra;
  descricao: string;
}

export interface GrupoPadroes {
  id: GrupoMdf;
  titulo: string;
  /** Nome curto, para o seletor segmentado. */
  rotulo: string;
  descricao: string;
}

export type TipoPuxador = 'alca' | 'botao' | 'embutido' | 'perfil';

export interface Puxador {
  nome: string;
  tipo: TipoPuxador;
  material: string;
  acabamento: string;
  descricao: string;
  /** Foto de referência em 4:5 (assets/img/mostruario/puxadores/puxador-<nome>-960.webp; há também a de 480). */
  foto: { src: string; alt: string };
}
