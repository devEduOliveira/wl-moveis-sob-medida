import { caminhoImagem, imagemResponsiva, LARGURAS_IMAGEM, srcsetImagem } from './imagem.util';

describe('imagem.util', () => {
  it('monta o caminho da foto com a largura padrão de 960px', () => {
    expect(caminhoImagem('cozinha-1')).toBe('assets/img/cozinha-1-960.webp');
  });

  it('monta o caminho da foto com a largura pedida', () => {
    expect(caminhoImagem('antes', 480)).toBe('assets/img/antes-480.webp');
  });

  it('declara as quatro larguras geradas', () => {
    expect(LARGURAS_IMAGEM).toEqual([480, 720, 960, 1600]);
  });

  it('gera o srcset com cada largura da foto', () => {
    expect(srcsetImagem('assets/img/quarto-1-960.webp')).toBe(
      'assets/img/quarto-1-480.webp 480w, assets/img/quarto-1-720.webp 720w, assets/img/quarto-1-960.webp 960w, assets/img/quarto-1-1600.webp 1600w'
    );
  });

  it('gera o srcset em AVIF e não passa da maior versão que existe (puxadores vão até 960px)', () => {
    expect(srcsetImagem('assets/img/mostruario/puxadores/puxador-alca-couro-960.webp', LARGURAS_IMAGEM, 'avif')).toBe(
      'assets/img/mostruario/puxadores/puxador-alca-couro-480.avif 480w, assets/img/mostruario/puxadores/puxador-alca-couro-720.avif 720w, ' +
        'assets/img/mostruario/puxadores/puxador-alca-couro-960.avif 960w'
    );
  });

  it('a imagem responsiva traz AVIF, WebP e width/height na proporção da foto, sempre o mesmo objeto', () => {
    const src = 'assets/img/portfolio/quarto-casal/quarto-de-casal-bege-01-960.webp';
    const i = imagemResponsiva(src);
    expect(i.avif).toContain('quarto-de-casal-bege-01-720.avif 720w');
    expect(i.webp).toContain('quarto-de-casal-bege-01-1600.webp 1600w');
    expect(i.largura).toBe(960);
    expect(i.altura).toBe(Math.round((960 * 1193) / 1600));
    expect(imagemResponsiva(src)).toBe(i);
    expect(imagemResponsiva('https://exemplo.com/x.jpg')).toEqual({ avif: '', webp: '', largura: null, altura: null });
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
