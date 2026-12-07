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

export type TipoPuxador = 'perfil' | 'gola' | 'cava' | 'ponto' | 'alca' | 'embutido' | 'tic-tac';

export interface Puxador {
  nome: string;
  tipo: TipoPuxador;
  material: string;
  acabamento: string;
  /** Cor do acabamento (hex), para desenhar o puxador. */
  cor: string;
  descricao: string;
}

export type IconeFerragem =
  | 'dobradica-reta'
  | 'dobradica-curva'
  | 'dobradica-supercurva'
  | 'dobradica-slow'
  | 'dobradica-165'
  | 'dobradica-perfil'
  | 'dobradica-vidro'
  | 'corredica-telescopica'
  | 'corredica-amortecedor'
  | 'corredica-oculta'
  | 'corredica-push'
  | 'corredica-reforcada'
  | 'corredica-tandembox'
  | 'pistao'
  | 'articulador'
  | 'porta-correr'
  | 'cabideiro'
  | 'aramado';

export interface Ferragem {
  nome: string;
  descricao: string;
  icone: IconeFerragem;
}

export interface CategoriaFerragem {
  id: string;
  titulo: string;
  itens: Ferragem[];
}
