import { foto } from './fotos.constant';

describe('fotos.constant', () => {
  it('devolve o caminho de 960px e o alt da foto', () => {
    expect(foto('portfolio/closet-aberto/closet-amadeirado-led-01')).toEqual({
      src: 'assets/img/portfolio/closet-aberto/closet-amadeirado-led-01-960.webp',
      alt: 'Closet aberto em tom de madeira, com cabideiros, gavetões sem puxador aparente e iluminação em LED',
    });
  });

  it('antes e depois seguem o mesmo padrão de nome', () => {
    expect(foto('antes-depois/cozinha-exemplo-01/antes').src).toBe('assets/img/antes-depois/cozinha-exemplo-01/antes-960.webp');
    expect(foto('antes-depois/cozinha-exemplo-01/depois').src).toBe('assets/img/antes-depois/cozinha-exemplo-01/depois-960.webp');
  });
});
