import { PROJETOS } from './portfolio.conteudo';
import { ambienteValido, buscarProjeto, filtrarProjetos } from './portfolio.utils';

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
    expect((buscarProjeto('quarto-casal') as { titulo: string }).titulo).toBe('Quarto de casal em tons de bege');
    expect(buscarProjeto('nada')).toBeNull();
    expect(buscarProjeto(null)).toBeNull();
  });
});
