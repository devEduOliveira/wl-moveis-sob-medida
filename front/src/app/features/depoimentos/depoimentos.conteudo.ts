import { foto } from '@shared/constants/fotos.constant';

export interface DepoimentoItem {
  autor: string;
  /** Bairro e cidade do cliente. */
  local: string;
  ambiente: string;
  nota: number;
  texto: string;
  foto?: { src: string; alt: string };
}

/** Conteúdo de EXEMPLO, com nomes fictícios: trocar pelos depoimentos e fotos de clientes reais só aqui. */
export const DEPOIMENTOS_PAGINA: DepoimentoItem[] = [
  {
    autor: 'Mariana S.',
    local: 'Pinheiros, São Paulo',
    ambiente: 'Cozinha',
    nota: 5,
    texto: 'O projeto ficou exatamente como imaginei, e a entrega foi no prazo.',
    foto: foto('depoimentos/cozinha-com-ilha-exemplo'),
  },
  { autor: 'Rafael T.', local: 'Vila Mariana, São Paulo', ambiente: 'Closet', nota: 4, texto: 'Atendimento atencioso e acabamento impecável.' },
  {
    autor: 'Camila R.',
    local: 'Moema, São Paulo',
    ambiente: 'Escritório',
    nota: 5,
    texto: 'Aproveitaram cada canto do apartamento pequeno.',
    foto: foto('depoimentos/escritorio-com-estante-exemplo'),
  },
  { autor: 'Fernanda L.', local: 'Santo André, SP', ambiente: 'Quarto', nota: 5, texto: 'O guarda-roupa ficou lindo e organizado, do jeito que eu queria.' },
];
