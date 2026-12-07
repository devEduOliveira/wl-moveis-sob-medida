package br.com.wlmoveissobmedida.queue;

import br.com.wlmoveissobmedida.domain.entity.Tarefa;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

/** Implementação inicial: só registra em log, para rodar sem broker. */
@Component
class NotificacaoProducerLogImpl implements NotificacaoProducer {

    private static final Logger LOG = LoggerFactory.getLogger(NotificacaoProducerLogImpl.class);

    @Override
    public void tarefaCriada(Tarefa tarefa) {
        LOG.info("Tarefa criada (notificação simulada): id={}", tarefa.getId());
    }
}
