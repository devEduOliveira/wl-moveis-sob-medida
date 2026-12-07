import { ApiError } from './api-error.model';

describe('ApiError', () => {
  it('é um Error com status e mensagem, e continua sendo ApiError depois de lançado', () => {
    const erro = new ApiError(404, 'não achei');
    expect(erro instanceof ApiError).toBeTrue();
    expect(erro instanceof Error).toBeTrue();
    expect(erro.status).toBe(404);
    expect(erro.mensagem).toBe('não achei');
    expect(erro.message).toBe('não achei');
  });
});
