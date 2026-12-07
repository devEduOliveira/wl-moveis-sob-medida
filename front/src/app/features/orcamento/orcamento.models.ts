export interface DadosOrcamento {
  nome: string;
  telefone: string;
  email: string;
  ambiente: string;
  medidas: string;
  descricao: string;
}

export interface RespostaOrcamento {
  protocolo: string;
  /** Verdadeiro quando não há endpoint configurado: nada foi enviado de fato. */
  simulado: boolean;
}

export const AMBIENTES_ORCAMENTO: readonly string[] = ['Cozinha', 'Quarto', 'Banheiro', 'Closet', 'Escritório', 'Sala', 'Área de serviço', 'Outro'];

export const MAX_FOTOS = 6;
export const MAX_BYTES_FOTO = 5 * 1024 * 1024;
export const TIPOS_FOTO: readonly string[] = ['image/jpeg', 'image/png', 'image/webp'];
