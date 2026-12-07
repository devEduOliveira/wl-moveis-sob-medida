/** Erro padronizado de API: o `ErroInterceptor` converte toda falha de HTTP neste formato. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly mensagem: string
  ) {
    super(mensagem);
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
