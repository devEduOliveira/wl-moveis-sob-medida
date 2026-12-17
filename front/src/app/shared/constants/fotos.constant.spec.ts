import { foto } from './fotos.constant';

describe('fotos.constant', () => {
  it('devolve o caminho de 960px e o alt da foto', () => {
    expect(foto('portfolio/closet-aberto/closet-amadeirado-led-01')).toEqual({
      src: 'assets/img/portfolio/closet-aberto/closet-amadeirado-led-01-960.webp',
      alt: 'Closet aberto em tom de madeira, com cabideiros, gavetões sem puxador aparente e iluminação em LED',
    });
  });

  it('o "antes" tem arquivo próprio; o "depois" usa o arquivo da foto do projeto, com o próprio alt', () => {
    expect(foto('antes-depois/closet/antes').src).toBe('assets/img/antes-depois/closet/antes-960.webp');
    expect(foto('antes-depois/closet/depois')).toEqual({
      src: foto('portfolio/closet-aberto/closet-amadeirado-led-01').src,
      alt: 'O closet em tom de madeira, com cabideiros, gavetas e iluminação em LED',
    });
  });

  it('o hero usa o arquivo da foto da cozinha gourmet', () => {
    expect(foto('home/hero/cozinha-planejada-verde-com-ilha').src).toBe(foto('portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01').src);
  });
});
