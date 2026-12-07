package br.com.wlmoveissobmedida.job;

import br.com.wlmoveissobmedida.service.TarefaService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/** Job inicial: registra, todo dia às 8h (cron em application.yml), quantas tarefas continuam abertas. */
@Component
@ConditionalOnProperty(name = "app.jobs.habilitado", havingValue = "true")
public class TarefasAbertasJob {

    private static final Logger LOG = LoggerFactory.getLogger(TarefasAbertasJob.class);

    private final TarefaService service;

    public TarefasAbertasJob(TarefaService service) {
        this.service = service;
    }

    @Scheduled(cron = "${app.jobs.tarefas-abertas.cron}")
    public void executar() {
        LOG.info("Tarefas abertas: {}", service.contarAbertas());
    }
}
