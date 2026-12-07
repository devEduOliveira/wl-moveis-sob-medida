import { contador } from './contador.util';

describe('contador', () => {
  it('mostra posição e total com dois dígitos', () => {
    expect(contador(1, 6)).toBe('02 / 06');
    expect(contador(11, 32)).toBe('12 / 32');
  });

  it('lista vazia fica em zero', () => {
    expect(contador(0, 0)).toBe('00 / 00');
  });
});
