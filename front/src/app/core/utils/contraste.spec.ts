import { passaAA, razaoContraste } from './contraste';

describe('contraste', () => {
  it('preto sobre branco dá 21:1', () => {
    expect(razaoContraste('#000000', '#ffffff')).toBeCloseTo(21, 5);
  });

  it('não depende da ordem das cores', () => {
    expect(razaoContraste('#967544', '#1E1A17')).toBe(razaoContraste('#1E1A17', '#967544'));
  });

  it('hover #967544 contra o texto #1E1A17 dá 4.05:1 e não passa AA', () => {
    expect(razaoContraste('#967544', '#1E1A17').toFixed(2)).toBe('4.05');
    expect(passaAA('#967544', '#1E1A17')).toBe(false);
  });

  it('dourado #B08D57 contra o texto #1E1A17 passa AA', () => {
    expect(passaAA('#B08D57', '#1E1A17')).toBe(true);
  });

  it('rejeita cor fora do formato #RRGGBB', () => {
    expect(() => razaoContraste('azul', '#ffffff')).toThrowError(/Cor inválida/);
  });
});
