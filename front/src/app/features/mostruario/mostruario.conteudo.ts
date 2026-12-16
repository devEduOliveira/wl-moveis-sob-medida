import { caminhoImagem } from '@core/utils/imagem.util';
import { GrupoPadroes, PadraoMdf, Puxador, TipoPuxador } from './mostruario.models';

/**
 * Conteúdo do mostruário. A marcenaria trabalha SÓ com MDF.
 * Os nomes dos padrões são os dos catálogos de Duratex, Arauco, Guararapes, Berneck e Eucatex (pesquisados em dezembro de 2026);
 * as cores e texturas são aproximações genéricas desenhadas em CSS, não fotos de catálogo. Os puxadores usam fotos de banco de imagens
 * (CREDITOS.md). Troque por fotos reais da marcenaria quando houver.
 * Cor e brilho variam por lote e por tela: o cliente confere a amostra física na oficina.
 */
export const AVISO_AMOSTRAS =
  'As cores e texturas abaixo são ilustrações genéricas, só para mostrar o tipo de acabamento. Os nomes seguem os catálogos dos fabricantes; confira a amostra física na oficina antes de fechar o projeto.';

export const GRUPOS_MDF: GrupoPadroes[] = [
  { id: 'unicolores', titulo: 'Unicolores', rotulo: 'Unicolores', descricao: 'Cores lisas, para armários limpos e contemporâneos.' },
  {
    id: 'madeirados',
    titulo: 'Madeirados',
    rotulo: 'Madeirados',
    descricao: 'Veios de madeira com o calor da marcenaria, sem a manutenção da madeira maciça.',
  },
  { id: 'texturas', titulo: 'Texturas e especiais', rotulo: 'Especiais', descricao: 'Tecido, ripado, concreto e metálicos, para dar relevo e personalidade.' },
];

const p = (grupo: PadraoMdf['grupo'], fabricante: string, nome: string, cor: string, estilo: PadraoMdf['estilo'], descricao: string): PadraoMdf => ({
  grupo,
  fabricante,
  nome,
  cor,
  estilo,
  descricao,
});

export const PADROES_MDF: PadraoMdf[] = [
  // Unicolores
  p('unicolores', 'Duratex', 'Branco Diamante', '#F3F2EE', 'liso', 'Branco claro e neutro, que amplia e ilumina o ambiente.'),
  p('unicolores', 'Duratex', 'Cinza Sagrado', '#9E9D99', 'liso', 'Cinza médio, versátil para cozinhas e áreas de serviço.'),
  p('unicolores', 'Duratex', 'Preto', '#1B1B1C', 'liso', 'Preto profundo, para contraste e detalhes marcantes.'),
  p('unicolores', 'Duratex', 'Gianduia', '#5B4636', 'liso', 'Marrom achocolatado, quente e acolhedor.'),
  p('unicolores', 'Duratex', 'Ultramarino', '#2E4F7A', 'liso', 'Azul intenso, para peças de destaque.'),
  p('unicolores', 'Guararapes', 'Maxi Branco', '#F2F4F6', 'liso', 'Branco levemente azulado, que reflete bem a luz.'),
  p('unicolores', 'Guararapes', 'Nuvem', '#E4E2DD', 'liso', 'Off-white acinzentado, suave e discreto.'),
  p('unicolores', 'Guararapes', 'Cinza Perfeito', '#A5A6A6', 'liso', 'Cinza neutro de luminosidade intermediária.'),
  p('unicolores', 'Guararapes', 'Erva Mate', '#3F5240', 'liso', 'Verde escuro, para ambientes que pedem serenidade.'),
  p('unicolores', 'Guararapes', 'Areia', '#CDBFA6', 'liso', 'Bege areia, base fácil para combinar com madeiras.'),
  p('unicolores', 'Eucatex', 'Branco Max', '#F7F7F5', 'liso', 'Branco puro, clássico em armários planejados.'),
  p('unicolores', 'Eucatex', 'Preto Ônix', '#18181A', 'liso', 'Preto intenso e elegante.'),
  p('unicolores', 'Eucatex', 'Grafite Intenso', '#45474A', 'liso', 'Cinza escuro, moderno e discreto.'),
  p('unicolores', 'Eucatex', 'Cinza Supremo', '#B5B4B1', 'liso', 'Cinza claro e sofisticado.'),
  p('unicolores', 'Eucatex', 'Verde Bellagio', '#566B5A', 'liso', 'Verde acinzentado, sofisticado e atual.'),
  p('unicolores', 'Arauco', 'Cristalina', '#EFEDE8', 'liso', 'Tom levíssimo e acetinado, quase branco.'),
  p('unicolores', 'Arauco', 'Maragogi', '#DDE3E2', 'liso', 'Tom claro e frio, inspirado nas águas da Costa dos Corais.'),

  // Madeirados
  p('madeirados', 'Duratex', 'Freijó Puro', '#B5875A', 'madeira', 'Freijó dourado, de veios finos e aparência nobre.'),
  p('madeirados', 'Duratex', 'Carvalho Hanover', '#A89478', 'madeira', 'Carvalho de tom acinzentado, bem atual.'),
  p('madeirados', 'Duratex', 'Carvalho Batur', '#8E7152', 'madeira', 'Carvalho médio, de veio marcado.'),
  p('madeirados', 'Duratex', 'Cumaru Raiz', '#8A5E3B', 'madeira', 'Tom amendoado e quente, de veio expressivo.'),
  p('madeirados', 'Duratex', 'Itapuã', '#C9AE88', 'madeira', 'Madeira clara, que valoriza ambientes pequenos.'),
  p('madeirados', 'Guararapes', 'Nogueira Âmbar', '#7B4E2E', 'madeira', 'Nogueira de tom âmbar, quente e envolvente.'),
  p('madeirados', 'Guararapes', 'Nogueira Rubi', '#6A3425', 'madeira', 'Nogueira com fundo avermelhado, intensa.'),
  p('madeirados', 'Guararapes', 'Carvalho Capri', '#B8996C', 'madeira', 'Carvalho claro e leve, de veio suave.'),
  p('madeirados', 'Eucatex', 'Louro Freijó', '#A67B50', 'madeira', 'Freijó de tom médio, clássico e acolhedor.'),
  p('madeirados', 'Eucatex', 'Carvalho Tropical', '#A5835B', 'madeira', 'Carvalho de tom natural, fácil de combinar.'),
  p('madeirados', 'Eucatex', 'Nogueira Terracota', '#8B5238', 'madeira', 'Nogueira com fundo terroso e avermelhado.'),
  p('madeirados', 'Eucatex', 'Cumaru Nativo', '#7E5636', 'madeira', 'Madeira escura de veio marcado.'),
  p('madeirados', 'Arauco', 'Escarlate', '#6E3A2B', 'madeira', 'Nogueira avermelhada, profunda e marcante.'),
  p('madeirados', 'Berneck', 'Louro Freijó Grann', '#9C7549', 'madeira', 'Freijó marrom de acabamento amadeirado.'),
  p('madeirados', 'Berneck', 'Baru', '#7A5C3E', 'madeira', 'Madeira escura e sóbria, de veio contínuo.'),
  p('madeirados', 'Berneck', 'Cinamomo', '#A4825C', 'madeira', 'Madeira de tom canela, quente e suave.'),

  // Texturas e especiais
  p('texturas', 'Duratex', 'Branco Diamante Trama', '#EEEDE9', 'tecido', 'Branco com textura que lembra tecido, ao toque e ao olhar.'),
  p('texturas', 'Duratex', 'Grafite Trama', '#4A4B4E', 'tecido', 'Grafite com trama de tecido, discreto e sofisticado.'),
  p('texturas', 'Duratex', 'Titânio Trama', '#787A7D', 'tecido', 'Cinza titânio com trama delicada.'),
  p('texturas', 'Guararapes', 'Tricotê', '#CFC6B8', 'tecido', 'Textura inspirada em tricô, aconchegante.'),
  p('texturas', 'Guararapes', 'Tecido', '#BDB3A3', 'tecido', 'Textura de tecido em tom neutro.'),
  p('texturas', 'Guararapes', 'Freijó Ripado', '#A98258', 'ripado', 'Freijó com ripas em relevo, para painéis e portas.'),
  p('texturas', 'Guararapes', 'Curupixá Ripado', '#9A7B50', 'ripado', 'Ripado em tom de curupixá, de efeito marcante.'),
  p('texturas', 'Guararapes', 'Tauari Ripado', '#C2A47A', 'ripado', 'Ripado claro, que traz leveza à parede.'),
  p('texturas', 'Guararapes', 'Champagne Metallic', '#CDB88F', 'metalico', 'Acabamento metálico champagne, para detalhes.'),
  p('texturas', 'Guararapes', 'Aura', '#D8C79E', 'metalico', 'Brilho acetinado, que traz luxo e modernidade.'),
  p('texturas', 'Eucatex', 'Concreto', '#A3A29E', 'concreto', 'Efeito de concreto aparente, industrial e atual.'),
  p('texturas', 'Eucatex', 'Oxid', '#8C5A44', 'metalico', 'Efeito de metal oxidado, rústico e moderno.'),
  p('texturas', 'Berneck', 'Mostrato Micro', '#B1AEA7', 'concreto', 'Textura micro fina, que disfarça marcas de uso.'),
];

export const AVISO_PUXADORES =
  'Fotos de referência de banco de imagens, para mostrar os estilos. Modelos, medidas e acabamentos disponíveis são confirmados no orçamento.';

const puxador = (arquivo: string, tipo: TipoPuxador, nome: string, material: string, acabamento: string, descricao: string, alt: string): Puxador => ({
  tipo,
  nome,
  material,
  acabamento,
  descricao,
  foto: { src: caminhoImagem('mostruario/puxadores/puxador-' + arquivo), alt },
});

export const PUXADORES: Puxador[] = [
  puxador(
    'alca-recartilhada',
    'alca',
    'Alça recartilhada',
    'Metal',
    'Dourado escovado',
    'Barra com textura em losango, firme na mão.',
    'Duas alças douradas recartilhadas em portas brancas'
  ),
  puxador(
    'alca-longa-envelhecida',
    'alca',
    'Alça longa frisada',
    'Metal',
    'Latão envelhecido',
    'Alça comprida com frisos, para portas altas.',
    'Duas alças longas de latão envelhecido em portas cinza-claro'
  ),
  puxador(
    'alca-reta-champanhe',
    'alca',
    'Alça reta',
    'Metal',
    'Champanhe fosco',
    'Linhas retas e discretas, para portas de armário.',
    'Duas alças retas champanhe em portas rosa-claro'
  ),
  puxador(
    'alca-gaveta-champanhe',
    'alca',
    'Alça de gaveta',
    'Metal',
    'Champanhe escovado',
    'Barra horizontal com as pontas arredondadas.',
    'Duas alças horizontais champanhe em gavetas verdes'
  ),
  puxador(
    'alca-quadrada',
    'alca',
    'Alça quadrada',
    'Metal',
    'Dourado fosco',
    'Perfil quadrado em U, de visual contemporâneo.',
    'Duas alças quadradas douradas em um gabinete azul-acinzentado'
  ),
  puxador(
    'alca-couro',
    'alca',
    'Alça de couro',
    'Couro e metal',
    'Caramelo com pino escovado',
    'Tira de couro dobrada, macia ao toque.',
    'Duas alças de couro caramelo presas por pinos metálicos'
  ),
  puxador(
    'botao-niquel',
    'botao',
    'Botão redondo',
    'Metal',
    'Níquel escovado',
    'O clássico discreto para portas e gavetas.',
    'Botão redondo de níquel em uma frente cinza'
  ),
  puxador(
    'botao-dourado',
    'botao',
    'Botão disco',
    'Metal',
    'Dourado polido',
    'Disco polido, pequeno e brilhante.',
    'Botão dourado em formato de disco numa gaveta verde-escura'
  ),
  puxador(
    'botao-cobre',
    'botao',
    'Botão chato',
    'Metal',
    'Cobre acetinado',
    'Botão largo, que vira um detalhe de cor.',
    'Dois botões cor de cobre em portas verde-claro'
  ),
  puxador(
    'botao-concha',
    'botao',
    'Botão concha',
    'Metal',
    'Prata envelhecida',
    'Botão trabalhado, para móveis de estilo clássico.',
    'Botão em formato de concha numa porta de madeira antiga'
  ),
  puxador(
    'embutido-metal',
    'embutido',
    'Embutido retangular',
    'Metal',
    'Níquel fosco',
    'Encaixado na borda da gaveta, rente à frente.',
    'Puxadores retangulares embutidos em gavetas escuras'
  ),
  puxador(
    'embutido-madeira',
    'embutido',
    'Embutido de madeira',
    'Madeira',
    'Tom de teca',
    'Peça embutida na frente, de linhas retrô.',
    'Puxador de madeira embutido numa frente de gaveta'
  ),
  puxador(
    'embutido-argola',
    'embutido',
    'Argola embutida',
    'Metal',
    'Cromado',
    'Aro embutido na porta, sem peça saliente.',
    'Duas argolas cromadas embutidas em portas rosa-claro'
  ),
  puxador(
    'concha-ferro',
    'embutido',
    'Concha ornamentada',
    'Metal',
    'Ferro envelhecido',
    'Pegada por baixo, com desenho em relevo.',
    'Puxadores em concha, de ferro trabalhado, em gavetas de madeira'
  ),
  puxador(
    'perfil-slim-verde',
    'perfil',
    'Alça de borda slim',
    'Metal',
    'Verde-escuro com filete claro',
    'Chapa fina na borda da porta.',
    'Duas alças de borda verde-escuras em portas cinza'
  ),
  puxador(
    'perfil-aba-dourada',
    'perfil',
    'Aba de gaveta',
    'Metal',
    'Dourado escovado',
    'Aba no topo da gaveta: discreta e fácil de puxar.',
    'Gavetas brancas com puxadores em aba dourada no topo'
  ),
];
