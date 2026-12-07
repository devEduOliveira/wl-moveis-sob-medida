package br.com.wlmoveissobmedida.exception;

/** Base das exceções "não achei": o handler global devolve 404. Cada recurso tem a sua filha (ex.: {@code TarefaNotFoundException}). */
public class RecursoNaoEncontradoException extends RuntimeException {

    public RecursoNaoEncontradoException(String recurso, Object id) {
        super(recurso + " não encontrado(a): " + id);
    }
}
