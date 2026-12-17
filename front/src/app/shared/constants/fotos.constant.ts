import { caminhoImagem } from '@core/utils/imagem.util';

export interface FotoCatalogo {
  /** Caminho da versão de 960px (as outras larguras saem do mesmo nome: veja `srcsetImagem`). */
  src: string;
  /** Texto alternativo: descreve o que a foto mostra. */
  alt: string;
}

/** Descrição de cada foto de `assets/img` (origem e licença em CREDITOS.md). O nome é o caminho dentro de `assets/img`, sem a largura e a extensão. */
const DESCRICOES = {
  'home/hero/cozinha-planejada-verde-com-ilha': 'Cozinha planejada com armários verde-claros e em tom de madeira, ilha com cooktop e cristaleira iluminada',
  'home/ambientes/armario-cozinha-grafite-cristaleira': 'Armários de cozinha cinza grafite com nichos para geladeira e fornos e cristaleira iluminada',
  'home/ambientes/quarto-de-casal-bege': 'Quarto de casal em tons de bege, com cabeceira em painéis verticais, criado-mudo e porta espelhada',
  'home/ambientes/gabinete-banheiro-amadeirado': 'Gabinete de banheiro em tom de madeira, com gavetas, nichos abertos e bancada branca',
  'home/ambientes/closet-amadeirado-led': 'Closet em tom de madeira, com cabideiros, gavetas e iluminação em LED',
  'home/ambientes/home-office-painel-led': 'Home office com bancada em tom de madeira, moldura com LED e coluna de nichos',
  'home/orcamento/closet-amadeirado-led-faixa': 'Gavetas e bancadas de um closet em tom de madeira',
  'portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01':
    'Cozinha planejada com armários verde-claros e em tom de madeira, ilha com cooktop e cristaleira iluminada',
  'portfolio/cozinha-armario-grafite/armario-cozinha-grafite-cristaleira-01':
    'Armários de cozinha cinza grafite até perto do teto, com nichos para geladeira e fornos e cristaleira iluminada',
  'portfolio/quarto-casal/quarto-de-casal-bege-01': 'Quarto de casal com cabeceira em painéis verticais, criados-mudos e guarda-roupa claro ao fundo',
  'portfolio/quarto-casal/quarto-de-casal-bege-02': 'Quarto de casal com cabeceira em painéis verticais, criado-mudo com gavetas e porta espelhada',
  'portfolio/quarto-casal/quarto-de-casal-bege-03': 'Quarto de casal visto da entrada, com armário de portas de correr espelhadas ao lado da cama',
  'portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-01':
    'Gabinete de banheiro em tom de madeira, com nichos abertos, duas gavetas, bancada branca e armário espelhado',
  'portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-02': 'O mesmo banheiro visto de lado, com o gabinete em tom de madeira, espelho e box',
  'portfolio/closet-aberto/closet-amadeirado-led-01': 'Closet aberto em tom de madeira, com cabideiros, gavetões sem puxador aparente e iluminação em LED',
  'portfolio/escritorio-home-office/home-office-painel-led-01': 'Home office com bancada em tom de madeira, moldura com LED em volta da TV e coluna de nichos',
  'sobre/home-office-painel-led': 'Bancada de trabalho em tom de madeira, com moldura iluminada em LED e coluna de nichos',
  'sobre/marceneiro-aplainando-madeira': 'Marceneiro aplainando uma peça de madeira na bancada da oficina',
  'depoimentos/cozinha-com-ilha-exemplo': 'Cozinha com armários em tons de madeira, nicho iluminado, revestimento de pedra e ilha com banquetas',
  'depoimentos/escritorio-com-estante-exemplo': 'Escritório com estante de madeira iluminada, mesa de trabalho e cadeira ergonômica',
  'antes-depois/cozinha-1/antes': 'Imagem ilustrativa da cozinha com a ilha, antes da instalação dos armários',
  'antes-depois/cozinha-1/depois': 'A cozinha com armários verde-claros e em tom de madeira, ilha com cooktop e cristaleira iluminada',
  'antes-depois/closet/antes': 'Imagem ilustrativa do cômodo vazio, antes do closet',
  'antes-depois/closet/depois': 'O closet em tom de madeira, com cabideiros, gavetas e iluminação em LED',
  'antes-depois/banheiro/antes': 'Imagem ilustrativa do banheiro sem gabinete, espelho e bancada',
  'antes-depois/banheiro/depois': 'O banheiro com gabinete em tom de madeira, bancada branca e armário espelhado',
  'antes-depois/escritorio/antes': 'Imagem ilustrativa do canto vazio, antes do home office',
  'antes-depois/escritorio/depois': 'O home office com bancada em tom de madeira, moldura com LED e coluna de nichos',
  'antes-depois/cozinha-2/antes': 'Imagem ilustrativa da parede vazia, antes dos armários de cozinha',
  'antes-depois/cozinha-2/depois': 'Os armários de cozinha em cinza grafite, com nichos para geladeira e fornos e cristaleira iluminada',
};

export type NomeFoto = keyof typeof DESCRICOES;

/**
 * Usos que mostram a mesma foto de outro nome: apontam para o arquivo dele (um arquivo por foto, baixado uma vez só), mas
 * mantêm o próprio texto alternativo. O "depois" de cada comparativo é a foto 01 do projeto, e o hero é a da cozinha gourmet.
 */
const MESMO_ARQUIVO: { [nome in NomeFoto]?: NomeFoto } = {
  'home/hero/cozinha-planejada-verde-com-ilha': 'portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01',
  'antes-depois/cozinha-1/depois': 'portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01',
  'antes-depois/closet/depois': 'portfolio/closet-aberto/closet-amadeirado-led-01',
  'antes-depois/banheiro/depois': 'portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-01',
  'antes-depois/escritorio/depois': 'portfolio/escritorio-home-office/home-office-painel-led-01',
  'antes-depois/cozinha-2/depois': 'portfolio/cozinha-armario-grafite/armario-cozinha-grafite-cristaleira-01',
};

/** Foto do catálogo, pronta para `[src]` e `[alt]` (a versão de 960px). */
export function foto(nome: NomeFoto): FotoCatalogo {
  return { src: caminhoImagem(MESMO_ARQUIVO[nome] || nome), alt: DESCRICOES[nome] };
}
