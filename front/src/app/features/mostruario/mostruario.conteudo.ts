import { CategoriaFerragem, GrupoPadroes, PadraoMdf, Puxador } from './mostruario.models';

/**
 * Conteúdo do mostruário. A marcenaria trabalha SÓ com MDF.
 * Os nomes dos padrões são os dos catálogos de Duratex, Arauco, Guararapes, Berneck e Eucatex (pesquisados em dezembro de 2026);
 * as cores e texturas são aproximações genéricas desenhadas em CSS, não fotos de catálogo. Troque por fotos reais da marcenaria quando houver.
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

export const PUXADORES: Puxador[] = [
  {
    nome: 'Perfil J Slim',
    tipo: 'perfil',
    material: 'Alumínio',
    acabamento: 'Anodizado fosco',
    cor: '#B9BBBD',
    descricao: 'Perfil contínuo no topo da porta, sem furar a frente.',
  },
  {
    nome: 'Perfil J Preto',
    tipo: 'perfil',
    material: 'Alumínio',
    acabamento: 'Preto fosco',
    cor: '#232324',
    descricao: 'Mesma pegada do perfil J, em preto para contraste.',
  },
  {
    nome: 'Perfil L Champagne',
    tipo: 'perfil',
    material: 'Alumínio',
    acabamento: 'Champagne anodizado',
    cor: '#C8B28C',
    descricao: 'Perfil em L para a quina de portas e gavetas.',
  },
  {
    nome: 'Perfil U Bronze',
    tipo: 'perfil',
    material: 'Alumínio',
    acabamento: 'Bronze escovado',
    cor: '#7C6248',
    descricao: 'Perfil em U, para encaixe entre duas portas.',
  },
  {
    nome: 'Gola Horizontal',
    tipo: 'gola',
    material: 'Alumínio',
    acabamento: 'Anodizado natural',
    cor: '#C4C6C8',
    descricao: 'Cava em gola ao longo da porta: visual limpo, sem peça saliente.',
  },
  {
    nome: 'Gola Vertical Preta',
    tipo: 'gola',
    material: 'Alumínio',
    acabamento: 'Preto fosco',
    cor: '#262627',
    descricao: 'Gola na vertical, para armários altos e despensas.',
  },
  {
    nome: 'Gola Dourada',
    tipo: 'gola',
    material: 'Alumínio',
    acabamento: 'Dourado escovado',
    cor: '#B89A5A',
    descricao: 'Gola com acabamento dourado, para um toque de brilho.',
  },
  {
    nome: 'Cava Usinada',
    tipo: 'cava',
    material: 'MDF',
    acabamento: 'Mesmo padrão da porta',
    cor: '#6F6A63',
    descricao: 'Cava fresada direto na porta de MDF: o puxador some.',
  },
  {
    nome: 'Cava Oval',
    tipo: 'cava',
    material: 'MDF',
    acabamento: 'Mesmo padrão da porta',
    cor: '#6F6A63',
    descricao: 'Cava oval no centro da porta, confortável para a mão.',
  },
  {
    nome: 'Concha Embutida',
    tipo: 'embutido',
    material: 'Zamac',
    acabamento: 'Níquel escovado',
    cor: '#B7B9BB',
    descricao: 'Concha redonda embutida, ideal para portas de correr.',
  },
  {
    nome: 'Concha Retangular',
    tipo: 'embutido',
    material: 'Alumínio',
    acabamento: 'Preto fosco',
    cor: '#262627',
    descricao: 'Puxador embutido retangular, rente à porta.',
  },
  {
    nome: 'Ponto Redondo',
    tipo: 'ponto',
    material: 'Zamac',
    acabamento: 'Dourado fosco',
    cor: '#B89A5A',
    descricao: 'Botão redondo, discreto, para gavetas e portas pequenas.',
  },
  {
    nome: 'Ponto Latão',
    tipo: 'ponto',
    material: 'Latão',
    acabamento: 'Bronze envelhecido',
    cor: '#8A6A44',
    descricao: 'Botão de latão com aspecto envelhecido.',
  },
  { nome: 'Ponto Quadrado', tipo: 'ponto', material: 'Alumínio', acabamento: 'Preto fosco', cor: '#262627', descricao: 'Botão quadrado de linhas retas.' },
  {
    nome: 'Alça Reta Slim',
    tipo: 'alca',
    material: 'Aço inox',
    acabamento: 'Escovado',
    cor: '#BFC1C3',
    descricao: 'Alça fina e reta, a mais usada em cozinhas.',
  },
  {
    nome: 'Alça Tubular',
    tipo: 'alca',
    material: 'Alumínio',
    acabamento: 'Preto fosco',
    cor: '#262627',
    descricao: 'Alça redonda, para guarda-roupas e portas altas.',
  },
  {
    nome: 'Alça Barra Dourada',
    tipo: 'alca',
    material: 'Latão',
    acabamento: 'Dourado escovado',
    cor: '#B89A5A',
    descricao: 'Alça em barra, com presença e brilho suave.',
  },
  {
    nome: 'Tic-tac Redondo',
    tipo: 'tic-tac',
    material: 'ABS com mola metálica',
    acabamento: 'Cromado',
    cor: '#D2D4D6',
    descricao: 'Abre com um toque na porta: sem puxador aparente.',
  },
  {
    nome: 'Tic-tac Slim',
    tipo: 'tic-tac',
    material: 'Aço inox',
    acabamento: 'Escovado',
    cor: '#BFC1C3',
    descricao: 'Versão fina do sistema push, para portas sem cava.',
  },
];

export const FERRAGENS: CategoriaFerragem[] = [
  {
    id: 'dobradicas',
    titulo: 'Dobradiças',
    itens: [
      { nome: 'Dobradiça reta', icone: 'dobradica-reta', descricao: 'Porta sobreposta que cobre toda a lateral do móvel.' },
      { nome: 'Dobradiça curva', icone: 'dobradica-curva', descricao: 'Porta que cobre metade da lateral, para dois móveis lado a lado.' },
      { nome: 'Dobradiça supercurva', icone: 'dobradica-supercurva', descricao: 'Porta embutida, alinhada dentro do vão do móvel.' },
      { nome: 'Dobradiça com amortecedor (slow)', icone: 'dobradica-slow', descricao: 'Fecha devagar e em silêncio, sem batida.' },
      { nome: 'Dobradiça 165°', icone: 'dobradica-165', descricao: 'Abertura ampla, para acessar o interior por completo.' },
      {
        nome: 'Dobradiça para porta de perfil de alumínio',
        icone: 'dobradica-perfil',
        descricao: 'Feita para a moldura estreita de portas com perfil e vidro.',
      },
      { nome: 'Dobradiça para porta de vidro', icone: 'dobradica-vidro', descricao: 'Fixa o vidro por presilha, sem furar nem usar moldura.' },
    ],
  },
  {
    id: 'corredicas',
    titulo: 'Corrediças',
    itens: [
      { nome: 'Telescópica comum', icone: 'corredica-telescopica', descricao: 'Par de trilhos laterais com roldanas, para gavetas do dia a dia.' },
      { nome: 'Telescópica com amortecedor', icone: 'corredica-amortecedor', descricao: 'Mesma corrediça, com fechamento suave e silencioso.' },
      { nome: 'Oculta (invisível)', icone: 'corredica-oculta', descricao: 'Fica sob a gaveta e não aparece, com acabamento limpo.' },
      { nome: 'Push-to-open', icone: 'corredica-push', descricao: 'A gaveta abre com um toque na frente, sem puxador.' },
      { nome: 'Reforçada (heavy duty)', icone: 'corredica-reforcada', descricao: 'Suporta cargas altas, para gavetas de panelas e ferramentas.' },
      { nome: 'Tandembox', icone: 'corredica-tandembox', descricao: 'Sistema com laterais metálicas e corrediça embutida, de movimento firme.' },
    ],
  },
  {
    id: 'outros',
    titulo: 'Outros',
    itens: [
      { nome: 'Pistão a gás', icone: 'pistao', descricao: 'Sustenta portas basculantes abertas e amortece o movimento.' },
      { nome: 'Articulador basculante', icone: 'articulador', descricao: 'Levanta a porta para cima, sem bater no rosto ou no teto.' },
      { nome: 'Sistema de porta de correr', icone: 'porta-correr', descricao: 'Trilho e roldanas para portas deslizantes de armário.' },
      { nome: 'Cabideiro', icone: 'cabideiro', descricao: 'Barra para cabides, fixa ou com altura regulável.' },
      { nome: 'Aramados', icone: 'aramado', descricao: 'Cestos, sapateiras e porta-temperos em arame.' },
    ],
  },
];
