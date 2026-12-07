package br.com.wlmoveissobmedida.queue;

import br.com.wlmoveissobmedida.domain.entity.Tarefa;

/** O que o serviço precisa do mundo de fora para avisar que algo aconteceu. Quem usa depende desta interface, não do broker. */
public interface NotificacaoProducer {

    void tarefaCriada(Tarefa tarefa);
}
