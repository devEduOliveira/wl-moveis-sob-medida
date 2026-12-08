/**
 * Config única do site. Valores de EXEMPLO: trocar pelos reais (perguntas em aberto do card) só aqui.
 * Nenhum outro arquivo repete estes valores.
 */
export const SITE_CONFIG = {
  nome: 'WL Móveis sob Medida',
  telefone: '(11) 90000-0000',
  whatsapp: 'https://wa.me/5511900000000',
  email: 'contato@wlmoveis.exemplo.com.br',
  endereco: 'Rua Exemplo, 100 - Centro, São Paulo - SP',
  instagram: 'https://www.instagram.com/exemplo-wl-moveis',
  horario: 'Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h.',
  urlSite: 'https://wl-moveis-sob-medida.vercel.app',
  // TROCAR: números de EXEMPLO da faixa da página Sobre. Confirme os reais (principalmente a garantia) antes de publicar.
  numeros: {
    anosExperiencia: '10+',
    projetosEntregues: '200+',
    garantia: '5 anos',
  },
} as const;
