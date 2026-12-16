/**
 * Config única do site. Valores de EXEMPLO: trocar pelos reais (perguntas em aberto do card) só aqui.
 * Nenhum outro arquivo repete estes valores: o SEO (title, meta, Open Graph, JSON-LD), o robots.txt, o sitemap.xml e o
 * llms.txt leem daqui (os três arquivos da raiz são gerados no build por scripts/gerar-arquivos-raiz.js).
 */

/** Endereço da oficina, em partes (vai assim para o JSON-LD). */
const ENDERECO = {
  rua: 'Rua Exemplo, 100',
  bairro: 'Centro',
  cidade: 'São Paulo',
  uf: 'SP',
  cep: '01000-000',
} as const;

export const SITE_CONFIG = {
  nome: 'WL Móveis sob Medida',
  /** Resumo usado na description padrão, no JSON-LD e no llms.txt. */
  descricao: 'Marcenaria de móveis planejados sob medida em MDF: cozinhas, quartos, banheiros, closets e home office, do projeto 3D à instalação.',
  telefone: '(11) 90000-0000',
  /** O mesmo telefone no formato internacional (JSON-LD). */
  telefoneInternacional: '+55-11-90000-0000',
  whatsapp: 'https://wa.me/5511900000000',
  email: 'contato@wlmoveis.exemplo.com.br',
  endereco: `${ENDERECO.rua} - ${ENDERECO.bairro}, ${ENDERECO.cidade} - ${ENDERECO.uf}`,
  enderecoPostal: ENDERECO,
  /** Cidades atendidas (JSON-LD `areaServed` e llms.txt). */
  areaAtendida: ['São Paulo'],
  instagram: 'https://www.instagram.com/exemplo-wl-moveis',
  horario: 'Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h.',
  /** O mesmo horário, estruturado para o JSON-LD (dias em inglês, como o schema.org pede). */
  horarios: [
    { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '08:00', fecha: '18:00' },
    { dias: ['Saturday'], abre: '08:00', fecha: '12:00' },
  ],
  /**
   * URL base do site, sem barra no fim. É o ÚNICO lugar com o domínio: canonical, Open Graph, JSON-LD, sitemap.xml,
   * robots.txt e llms.txt são montados a partir dela.
   */
  urlSite: 'https://wl-moveis-sob-medida.vercel.app',
  /** Imagem padrão de compartilhamento (1200x630, JPG: o WhatsApp não mostra WebP em todos os aparelhos). */
  imagemCompartilhamento: '/assets/img/compartilhado/og-image.jpg',
  /** Cor do navegador no celular e do manifest (a cor da marca no tema claro). */
  corTema: '#3b2a20',
  // TROCAR: números de EXEMPLO da faixa da página Sobre. Confirme os reais (principalmente a garantia) antes de publicar.
  numeros: {
    anosExperiencia: '10+',
    projetosEntregues: '200+',
    garantia: '5 anos',
  },
} as const;
