import { caminhoImagem } from '@core/utils/imagem.util';

export interface FotoCatalogo {
  /** Caminho da versão de 960px (as outras larguras saem do mesmo nome: veja `srcsetImagem`). */
  src: string;
  /** Texto alternativo: descreve o que a foto mostra. */
  alt: string;
}

/** Descrição de cada foto de `assets/img` (origem e licença em CREDITOS.md). O nome é o do arquivo, sem a largura e a extensão. */
const DESCRICOES = {
  'cozinha-hero': 'Cozinha planejada ampla, com armários de madeira clara, ilha central e piso de madeira',
  'cozinha-1': 'Cozinha com armários de madeira, bancada de pedra clara e ilha, sob janelas no teto inclinado',
  'cozinha-2': 'Cozinha com armários em tons de madeira, nicho iluminado, revestimento de pedra e ilha com banquetas',
  'cozinha-3': 'Detalhe de cozinha planejada com armário de madeira escura, nicho com prateleiras iluminadas e torneira preta',
  'cozinha-4': 'Cozinha com painel de madeira, nicho de vidro e ilha com banqueta verde',
  'quarto-1': 'Quarto com painel ripado de madeira, closet de portas de vidro e cama de cabeceira revestida',
  'quarto-2': 'Quarto com cama, painel de madeira e estante com porta de vidro iluminada',
  'quarto-4': 'Quarto com cama, painel de madeira iluminado e guarda-roupa de portas de vidro',
  'quarto-3': 'Armário e bancada sob medida em madeira escura com laterais brancas, ao lado da cama',
  'closet-1': 'Closet com portas de correr, cabideiro, nichos e penteadeira com espelho redondo',
  'closet-2': 'Closet em L com nichos, cabideiros e iluminação embutida',
  'closet-4': 'Closet branco com armários, gavetas com puxadores, cabideiro e espelho',
  'closet-5': 'Closet com prateleiras e sapateira, cabideiros e gavetas organizadas',
  'closet-3': 'Closet claro com prateleiras, cabideiros e banco',
  'banheiro-1': 'Banheiro com dois gabinetes de madeira, bancadas de pedra e espelhos ovais',
  'banheiro-2': 'Banheiro com gabinete suspenso de madeira clara, coluna de nichos e espelho',
  'banheiro-4': 'Banheiro com gabinete suspenso de madeira sob bancada de pedra, espelho em arco e box de revestimento amadeirado',
  'banheiro-5': 'Banheiro claro com gabinete de madeira, bancada de mármore e espelho redondo',
  'banheiro-3': 'Banheiro com revestimento de pedra, bancada de madeira suspensa e cuba preta',
  'escritorio-1': 'Escritório com estante de madeira iluminada, mesa de trabalho e cadeira ergonômica',
  'escritorio-3': 'Escritório com mesa de madeira, estante embutida e janela com vista para as árvores',
  'escritorio-4': 'Home office com mesa de madeira e prateleiras flutuantes acima do monitor',
  'escritorio-2': 'Escritório com bancada de madeira ripada, janela ampla e vaso de planta',
  'oficina-1': 'Marceneiro aplainando uma peça de madeira na bancada da oficina',
  'oficina-2': 'Oficina com máquinas de corte e dois marceneiros trabalhando nas bancadas',
  'oficina-3': 'Bancada da oficina com ferramentas de marcenaria sob a luz de uma janela',
  'oficina-5': 'Marceneiro trabalhando em uma cadeira de madeira, ao fundo da oficina',
  'oficina-4': 'Parede da oficina com ferramentas manuais organizadas',
  antes: 'Cozinha antiga, com armários de madeira escura, piso xadrez e eletrodomésticos desgastados',
  depois: 'Cozinha planejada, com armários de madeira clara, bancada escura e janelas amplas',
};

export type NomeFoto = keyof typeof DESCRICOES;

/** Foto do catálogo, pronta para `[src]` e `[alt]` (a versão de 960px). */
export function foto(nome: NomeFoto): FotoCatalogo {
  return { src: caminhoImagem(nome), alt: DESCRICOES[nome] };
}

/** Larguras do hero (a foto principal tem também a de 1920px). */
export const LARGURAS_HERO: readonly number[] = [480, 960, 1600, 1920];
