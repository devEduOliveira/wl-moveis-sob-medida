import { formatarData } from './data.util';

describe('formatarData', () => {
  it('formata como dd/mm/aaaa com zero à esquerda', () => {
    expect(formatarData(new Date(2026, 2, 5, 12).toISOString())).toBe('05/03/2026');
    expect(formatarData(new Date(2026, 10, 25, 12).toISOString())).toBe('25/11/2026');
  });

  it('devolve vazio para data inválida', () => {
    expect(formatarData('isto não é data')).toBe('');
    expect(formatarData('')).toBe('');
  });
});
