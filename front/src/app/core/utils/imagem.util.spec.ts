import { caminhoImagem, LARGURAS_IMAGEM, srcsetImagem } from './imagem.util';

describe('imagem.util', () => {
  it('monta o caminho da foto com a largura padrão de 960px', () => {
    expect(caminhoImagem('cozinha-1')).toBe('assets/img/cozinha-1-960.webp');
  });

  it('monta o caminho da foto com a largura pedida', () => {
    expect(caminhoImagem('antes', 480)).toBe('assets/img/antes-480.webp');
  });

  it('declara as três larguras geradas', () => {
    expect(LARGURAS_IMAGEM).toEqual([480, 960, 1600]);
  });

  it('gera o srcset com cada largura da foto', () => {
    expect(srcsetImagem('assets/img/quarto-1-960.webp')).toBe(
      'assets/img/quarto-1-480.webp 480w, assets/img/quarto-1-960.webp 960w, assets/img/quarto-1-1600.webp 1600w'
    );
  });

  it('usa as larguras informadas (hero)', () => {
    expect(srcsetImagem('assets/img/cozinha-hero-960.webp', [960, 1920])).toBe(
      'assets/img/cozinha-hero-960.webp 960w, assets/img/cozinha-hero-1920.webp 1920w'
    );
  });

  it('devolve vazio para SVG, URL externa e valores ausentes', () => {
    expect(srcsetImagem('assets/design-system/exemplo.svg')).toBe('');
    expect(srcsetImagem('https://exemplo.com/foto-960.webp')).toBe('');
    expect(srcsetImagem('')).toBe('');
    expect(srcsetImagem(null)).toBe('');
    expect(srcsetImagem(undefined)).toBe('');
  });
});
