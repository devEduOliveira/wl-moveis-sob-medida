import { PROJETOS } from './portfolio.conteudo';

declare const require: {
  context(caminho: string, recursivo: boolean, filtro: RegExp): { keys(): string[]; (chave: string): unknown };
};

const raiz = require.context('!!raw-loader!../../../../', false, /^\.\/routes\.txt$/);

describe('routes.txt (prerender do detalhe)', () => {
  it('lista /portfolio/<slug> para cada projeto', () => {
    const bruto = raiz('./routes.txt') as unknown;
    const texto = typeof bruto === 'string' ? bruto : (bruto as { default: string }).default;
    const linhas = texto
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.startsWith('/portfolio/'))
      .sort();
    expect(linhas).toEqual(PROJETOS.map((p) => '/portfolio/' + p.slug).sort());
  });
});
