import { foto, LARGURAS_HERO } from './fotos.constant';

describe('fotos.constant', () => {
  it('devolve o caminho de 960px e o alt da foto', () => {
    expect(foto('cozinha-1')).toEqual({
      src: 'assets/img/cozinha-1-960.webp',
      alt: 'Cozinha com armários de madeira, bancada de pedra clara e ilha, sob janelas no teto inclinado',
    });
  });

  it('antes e depois seguem o mesmo padrão de nome', () => {
    expect(foto('antes').src).toBe('assets/img/antes-960.webp');
    expect(foto('depois').src).toBe('assets/img/depois-960.webp');
  });

  it('o hero tem versão de 1920px', () => {
    expect(LARGURAS_HERO[LARGURAS_HERO.length - 1]).toBe(1920);
  });
});
