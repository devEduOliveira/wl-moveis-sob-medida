package br.com.wlmoveissobmedida.exception;

/** Violação de regra de negócio (o handler global devolve 422). Não conhece HTTP. */
public class RegraDeNegocioException extends RuntimeException {

    public RegraDeNegocioException(String mensagem) {
        super(mensagem);
    }
}
