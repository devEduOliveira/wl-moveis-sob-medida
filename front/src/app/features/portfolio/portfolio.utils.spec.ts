import { PROJETOS } from './portfolio.conteudo';
import { ambienteValido, buscarProjeto, filtrarProjetos, proporcaoMosaico, PROPORCOES_MOSAICO } from './portfolio.utils';

describe('portfolio.utils', () => {
  it('ambienteValido aceita só os cinco ambientes', () => {
    expect(ambienteValido('cozinha')).toBe('cozinha');
    expect(ambienteValido('escritório')).toBe('escritório');
    expect(ambienteValido('sala')).toBeNull();
    expect(ambienteValido(null)).toBeNull();
  });

  it('filtrarProjetos filtra por ambiente e sem ambiente devolve todos', () => {
    expect(filtrarProjetos(null).length).toBe(PROJETOS.length);
    expect(filtrarProjetos('cozinha').map((p) => p.ambiente)).toEqual(['cozinha', 'cozinha']);
    expect(filtrarProjetos('closet').length).toBe(1);
  });

  it('buscarProjeto acha por slug e devolve null se não existe', () => {
    expect((buscarProjeto('quarto-casal') as { titulo: string }).titulo).toBe('Quarto de casal');
    expect(buscarProjeto('nada')).toBeNull();
    expect(buscarProjeto(null)).toBeNull();
  });
});

describe('proporcaoMosaico', () => {
  it('repete as proporções em ciclo, sem índice negativo quebrar', () => {
    expect(proporcaoMosaico(0)).toBe(PROPORCOES_MOSAICO[0]);
    expect(proporcaoMosaico(PROPORCOES_MOSAICO.length)).toBe(PROPORCOES_MOSAICO[0]);
    expect(proporcaoMosaico(1)).toBe(PROPORCOES_MOSAICO[1]);
    expect(proporcaoMosaico(-1)).toBe(PROPORCOES_MOSAICO[PROPORCOES_MOSAICO.length - 1]);
  });

  it('tem fotos altas e baixas (variedade de proporção)', () => {
    const razoes = PROPORCOES_MOSAICO.map((p) => {
      const [l, a] = p.split('/').map((n) => parseFloat(n));
      return l / a;
    });
    expect(razoes.some((r) => r < 1)).toBe(true);
    expect(razoes.some((r) => r > 1)).toBe(true);
  });
});
