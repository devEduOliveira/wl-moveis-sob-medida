package br.com.wlmoveissobmedida.exception;

/** Não existe tarefa com o id pedido. */
public class TarefaNotFoundException extends RecursoNaoEncontradoException {

    public TarefaNotFoundException(Long id) {
        super("Tarefa", id);
    }
}
